import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Shipment, SimulationSpeed } from '@/types';
import { fetchShipmentByTrackingNumber } from '../api/tracking.api';

interface TrackingState {
  currentShipment: Shipment | null;
  activeTrackingNumber: string;
  isLoading: boolean;
  error: string | null;
  isSimulatingLive: boolean;
  simulationSpeed: SimulationSpeed;
  searchHistory: string[];
}

const loadHistory = (): string[] => {
  const defaults = ['SW-849204-US', 'SW-104928-EU', 'SW-773019-ASIA'];
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = localStorage.getItem('serveway_tracking_history');
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : defaults;
  } catch {
    return defaults;
  }
};

const initialState: TrackingState = {
  currentShipment: null,
  activeTrackingNumber: 'SW-849204-US',
  isLoading: false,
  error: null,
  isSimulatingLive: false,
  simulationSpeed: 600,
  searchHistory: loadHistory(),
};

export const searchShipment = createAsyncThunk(
  'tracking/searchShipment',
  async (trackingNumber: string, { rejectWithValue }) => {
    try {
      const result = await fetchShipmentByTrackingNumber(trackingNumber);
      if (!result) {
        return rejectWithValue('No shipment found for this tracking number.');
      }
      return result;
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Failed to search shipment. Please try again.'
      );
    }
  }
);

export const trackingSlice = createSlice({
  name: 'tracking',
  initialState,
  reducers: {
    setActiveTrackingNumber: (state, action: PayloadAction<string>) => {
      state.activeTrackingNumber = action.payload;
    },
    toggleLiveSimulation: (state) => {
      state.isSimulatingLive = !state.isSimulatingLive;
    },
    setSimulationSpeed: (state, action: PayloadAction<SimulationSpeed>) => {
      state.simulationSpeed = action.payload;
    },
    appendSimulatedPing: (state) => {
      const s = state.currentShipment;
      if (!s || s.status === 'Delivered' || s.status === 'Exception') {
        state.isSimulatingLive = false;
        return;
      }
      const prevProgress = s.routeProgress ?? 40;
      const totalMins = s.totalDurationMinutes ?? 300;
      // Each 3s real-time tick advances (3 * simulationSpeed / 60) simulated minutes
      const simMinutesStep = (3 * state.simulationSpeed) / 60;
      const progressStep = Math.max(0.2, (simMinutesStep / totalMins) * 100);
      const nextProgress = Math.min(100, Number((prevProgress + progressStep).toFixed(1)));
      s.routeProgress = nextProgress;

      if (s.originCoordinates && s.destinationCoordinates) {
        const t = nextProgress / 100;
        const lat = s.originCoordinates.lat + (s.destinationCoordinates.lat - s.originCoordinates.lat) * t;
        const lng = s.originCoordinates.lng + (s.destinationCoordinates.lng - s.originCoordinates.lng) * t;
        s.liveCoordinates = {
          lat: Number(lat.toFixed(3)),
          lng: Number(lng.toFixed(3)),
          locationName:
            nextProgress >= 100
              ? s.destination
              : nextProgress >= 75
              ? `Approaching ${s.destinationCoordinates.code} Terminal`
              : `Active Corridor (${nextProgress}% complete)`,
        };
      }

      if (nextProgress >= 100) {
        s.status = 'Delivered';
        s.customsStatus = 'Cleared';
        s.speedLabel = '0 kts • Arrived at Destination';
        state.isSimulatingLive = false;
        s.proofOfDelivery = s.proofOfDelivery || {
          podId: `POD-${Math.floor(100000 + Math.random() * 900000)}`,
          signedBy: s.recipient,
          deliveredAt: `Today • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          dropOffLocation: s.destination,
          conditionNote: 'Seal intact • Electronic POD verified',
        };
      } else if (nextProgress >= 75) {
        s.status = 'Out for Delivery';
        s.customsStatus = 'Cleared';
        s.speedLabel = '36 km/h • Final Mile Dispatch';
      }

      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const pingEvent = {
        id: `ping-${Date.now()}`,
        title: nextProgress >= 100 ? 'Delivered & Proof of Delivery Signed' : 'Live GPS Telemetry Ping',
        location: s.liveCoordinates?.locationName || 'En-route Checkpoint',
        timestamp: `Today • ${timeNow}`,
        description:
          nextProgress >= 100
            ? `Signed by ${s.proofOfDelivery?.signedBy} • ${s.proofOfDelivery?.podId}`
            : `Route ${nextProgress}% complete • Sensor nominal, Container Locked.`,
        status: s.status,
        completed: true,
        current: true,
      };
      s.timeline = s.timeline.map((evt) => ({ ...evt, current: false }));
      s.timeline.push(pingEvent);
    },
    advanceShipmentStage: (state) => {
      const s = state.currentShipment;
      if (!s) return;
      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const nextStageMap: Record<string, { status: typeof s.status; progress: number; title: string; desc: string }> = {
        'Order Placed': { status: 'Picked Up', progress: 25, title: 'Picked Up by Carrier', desc: 'Manifest scanned at origin gate.' },
        'Picked Up': { status: 'In Transit', progress: 55, title: 'In Transit Corridor', desc: 'Departed regional hub toward destination.' },
        'In Transit': { status: 'Out for Delivery', progress: 82, title: 'Out for Final Delivery', desc: 'Assigned to local EV delivery van.' },
        'Out for Delivery': { status: 'Delivered', progress: 100, title: 'Delivered & POD Verified', desc: 'Package handed off and signed.' },
      };
      const next = nextStageMap[s.status];
      if (!next) return;
      s.status = next.status;
      s.routeProgress = next.progress;
      if (next.status === 'Out for Delivery' || next.status === 'Delivered') {
        s.customsStatus = 'Cleared';
      }
      if (next.status === 'Delivered') {
        state.isSimulatingLive = false;
        s.speedLabel = '0 kts • Arrived at Destination';
        s.proofOfDelivery = s.proofOfDelivery || {
          podId: `POD-${Math.floor(100000 + Math.random() * 900000)}`,
          signedBy: s.recipient,
          deliveredAt: `Today • ${timeNow}`,
          dropOffLocation: s.destination,
          conditionNote: 'Seal intact • Electronic POD verified',
        };
      }
      if (s.originCoordinates && s.destinationCoordinates) {
        const t = next.progress / 100;
        s.liveCoordinates = {
          lat: Number((s.originCoordinates.lat + (s.destinationCoordinates.lat - s.originCoordinates.lat) * t).toFixed(3)),
          lng: Number((s.originCoordinates.lng + (s.destinationCoordinates.lng - s.originCoordinates.lng) * t).toFixed(3)),
          locationName: next.progress >= 100 ? s.destination : `Active Corridor (${next.progress}% complete)`,
        };
      }
      s.timeline = s.timeline.map((evt) => ({ ...evt, current: false }));
      s.timeline.push({
        id: `stage-${Date.now()}`,
        title: next.title,
        location: s.liveCoordinates?.locationName || s.destination,
        timestamp: `Today • ${timeNow}`,
        description: next.desc,
        status: next.status,
        completed: true,
        current: true,
      });
    },
    triggerExceptionHold: (state) => {
      const s = state.currentShipment;
      if (!s || s.status === 'Delivered') return;
      state.isSimulatingLive = false;
      s.status = 'Exception';
      s.customsStatus = 'Inspection Hold';
      s.exceptionReason = 'Customs Commercial Invoice verification requested by destination port authority.';
      s.speedLabel = '0 kts • Held at Customs Gate';
      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      s.timeline = s.timeline.map((evt) => ({ ...evt, current: false }));
      s.timeline.push({
        id: `exc-${Date.now()}`,
        title: 'Customs Inspection Hold',
        location: s.liveCoordinates?.locationName || 'Customs Clearance Gate',
        timestamp: `Today • ${timeNow}`,
        description: s.exceptionReason,
        status: 'Exception',
        completed: false,
        current: true,
      });
    },
    resolveExceptionHold: (state) => {
      const s = state.currentShipment;
      if (!s || s.status !== 'Exception') return;
      s.status = (s.routeProgress ?? 0) >= 75 ? 'Out for Delivery' : 'In Transit';
      s.customsStatus = 'Cleared';
      s.exceptionReason = undefined;
      s.speedLabel = 'Resumed • Customs Cleared';
      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      s.timeline = s.timeline.map((evt) => ({ ...evt, current: false }));
      s.timeline.push({
        id: `clr-${Date.now()}`,
        title: 'Customs Hold Cleared — Transit Resumed',
        location: s.liveCoordinates?.locationName || 'Customs Clearance Gate',
        timestamp: `Today • ${timeNow}`,
        description: 'Electronic commercial invoice accepted. Cargo released for onward movement.',
        status: s.status,
        completed: true,
        current: true,
      });
    },
    addToHistory: (state, action: PayloadAction<string>) => {
      if (!state.searchHistory.includes(action.payload)) {
        state.searchHistory.unshift(action.payload);
        if (state.searchHistory.length > 5) {
          state.searchHistory.pop();
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchShipment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchShipment.fulfilled, (state, action) => {
        state.isLoading = false;
        const s = { ...action.payload };
        if (s.launchedAt && s.totalDurationMinutes && s.status !== 'Exception' && s.status !== 'Delivered') {
          const elapsedMins = Math.max(0, (Date.now() - Date.parse(s.launchedAt)) / 60000);
          const computed = Math.min(100, Math.max(0, Number(((elapsedMins / s.totalDurationMinutes) * 100).toFixed(1))));
          s.routeProgress = computed;
          if (s.originCoordinates && s.destinationCoordinates) {
            const t = computed / 100;
            s.liveCoordinates = {
              lat: Number((s.originCoordinates.lat + (s.destinationCoordinates.lat - s.originCoordinates.lat) * t).toFixed(3)),
              lng: Number((s.originCoordinates.lng + (s.destinationCoordinates.lng - s.originCoordinates.lng) * t).toFixed(3)),
              locationName: computed >= 100 ? s.destination : `En-route (${computed}% of ${Math.round((s.totalDurationMinutes / 60) * 10) / 10}h window)`,
            };
          }
          if (computed >= 100) {
            s.status = 'Delivered';
            s.customsStatus = 'Cleared';
            s.proofOfDelivery = s.proofOfDelivery || {
              podId: `POD-${Math.floor(100000 + Math.random() * 900000)}`,
              signedBy: s.recipient,
              deliveredAt: `Completed • ${new Date(Date.parse(s.launchedAt) + s.totalDurationMinutes * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
              dropOffLocation: s.destination,
              conditionNote: 'Delivered on schedule • Electronic POD verified',
            };
          } else if (computed >= 75) {
            s.status = 'Out for Delivery';
            s.customsStatus = 'Cleared';
          } else if (computed >= 15) {
            s.status = 'In Transit';
          }
        }
        state.currentShipment = s;
        state.activeTrackingNumber = s.trackingNumber;
        if (!state.searchHistory.includes(s.trackingNumber)) {
          state.searchHistory.unshift(s.trackingNumber);
          if (state.searchHistory.length > 5) {
            state.searchHistory.pop();
          }
          if (typeof window !== 'undefined') {
            localStorage.setItem('serveway_tracking_history', JSON.stringify(state.searchHistory));
          }
        }
      })
      .addCase(searchShipment.rejected, (state, action) => {
        state.isLoading = false;
        state.currentShipment = null;
        state.error = action.payload as string;
      });
  },
});

export const {
  setActiveTrackingNumber,
  toggleLiveSimulation,
  setSimulationSpeed,
  appendSimulatedPing,
  advanceShipmentStage,
  triggerExceptionHold,
  resolveExceptionHold,
  addToHistory,
} = trackingSlice.actions;

export default trackingSlice.reducer;
