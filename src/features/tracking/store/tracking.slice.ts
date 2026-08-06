import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Shipment } from '@/types';
import { fetchShipmentByTrackingNumber } from '../api/tracking.api';

interface TrackingState {
  currentShipment: Shipment | null;
  activeTrackingNumber: string;
  isLoading: boolean;
  error: string | null;
  isSimulatingLive: boolean;
  searchHistory: string[];
}

const initialState: TrackingState = {
  currentShipment: null,
  activeTrackingNumber: 'SW-849204-US',
  isLoading: false,
  error: null,
  isSimulatingLive: false,
  searchHistory: ['SW-849204-US', 'SW-104928-EU', 'SW-773019-ASIA'],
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
      return rejectWithValue('Failed to search shipment. Please try again.');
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
    appendSimulatedPing: (state) => {
      if (state.currentShipment && state.currentShipment.timeline) {
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const pingEvent = {
          id: `ping-${Date.now()}`,
          title: 'Live GPS Telemetry Ping',
          location: state.currentShipment.liveCoordinates?.locationName || 'En-route Checkpoint',
          timestamp: `Today • ${timeNow}`,
          description: 'Live sensor payload received: Speed 62 mph, Humidity 42%, Container Locked.',
          status: state.currentShipment.status,
          completed: true,
          current: true,
        };
        state.currentShipment.timeline = state.currentShipment.timeline.map((evt) => ({
          ...evt,
          current: false,
        }));
        state.currentShipment.timeline.push(pingEvent);
      }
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
        state.currentShipment = action.payload;
        state.activeTrackingNumber = action.payload.trackingNumber;
      })
      .addCase(searchShipment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setActiveTrackingNumber,
  toggleLiveSimulation,
  appendSimulatedPing,
  addToHistory,
} = trackingSlice.actions;

export default trackingSlice.reducer;
