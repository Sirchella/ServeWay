import axios from 'axios';
import type { Shipment } from '@/types';
import { isSupabaseConfigured, sbSelect } from '@/lib/supabaseRest';

const MOCK_SHIPMENTS: Record<string, Shipment> = {
  'SW-849204-US': {
    trackingNumber: 'SW-849204-US',
    origin: 'Chicago O’Hare Cargo Gate (ORD)',
    destination: 'Hamburg Maritime Terminal (HAM)',
    estimatedDelivery: 'Aug 10, 2026, 14:00 CET',
    serviceType: 'Priority Air Freight & Telematics Escort',
    status: 'In Transit',
    customsStatus: 'Submitted',
    weightKg: 1250,
    dimensions: '120 x 80 x 160 cm',
    carrier: 'Boeing 747-8F Air Cargo Charter',
    sender: 'Global BioPharma Corp (Chicago, USA)',
    recipient: 'EuroMed Logistics Hub (Hamburg, DE)',
    routeProgress: 52,
    totalDurationMinutes: 480,
    speedLabel: '540 kts • 36,000 ft',
    originCoordinates: { lat: 41.974, lng: -87.907, code: 'ORD' },
    destinationCoordinates: { lat: 53.551, lng: 9.993, code: 'HAM' },
    liveCoordinates: {
      lat: 47.76,
      lng: -38.95,
      locationName: 'Mid-Atlantic Altitude Corridor (36,000 ft)',
    },
    timeline: [
      {
        id: 'evt-1',
        title: 'Order Placed & Cargo Manifest Sealed',
        location: 'Chicago Distribution Gate #4',
        timestamp: 'Aug 06, 2026 - 06:30 EST',
        description: 'Package inspected, barcoded, and temperature sensors activated.',
        status: 'Order Placed',
        completed: true,
      },
      {
        id: 'evt-2',
        title: 'Picked Up & Transferred to Runway Terminal',
        location: 'O’Hare International Air Cargo Terminal',
        timestamp: 'Aug 06, 2026 - 09:15 EST',
        description: 'Palletized cargo loaded into air freighter container reefer.',
        status: 'Picked Up',
        completed: true,
      },
      {
        id: 'evt-3',
        title: 'In Transit Flight Departed',
        location: 'Mid-Atlantic Airspace Corridor',
        timestamp: 'Aug 06, 2026 - 11:45 EST',
        description: 'Flight SW-702 en route to Frankfurt / Hamburg hub.',
        status: 'In Transit',
        completed: true,
        current: true,
      },
      {
        id: 'evt-4',
        title: 'Out for Urban Delivery',
        location: 'Hamburg Central Dispatch Depot',
        timestamp: 'Pending Disembarkation',
        description: 'Assigned to EV Van Fleet #402 for final delivery window.',
        status: 'Out for Delivery',
        completed: false,
      },
      {
        id: 'evt-5',
        title: 'Final Delivery & Signature Verification',
        location: 'EuroMed Facility (Hamburg)',
        timestamp: 'Estimated Aug 10, 14:00 CET',
        description: 'Recipient signature and temperature log audit.',
        status: 'Delivered',
        completed: false,
      },
    ],
  },
  'SW-104928-EU': {
    trackingNumber: 'SW-104928-EU',
    origin: 'Rotterdam Port Terminal Gate 3',
    destination: 'Singapore Changi Gateway (SIN)',
    estimatedDelivery: 'Aug 18, 2026, 10:30 SGT',
    serviceType: 'Ocean Freight FCL Container',
    status: 'In Transit',
    customsStatus: 'Cleared',
    weightKg: 18400,
    dimensions: '20ft High-Cube Maritime Reefer',
    carrier: 'Container Vessel Poseidon IX',
    sender: 'Nordic Industrial Supplies (Rotterdam, NL)',
    recipient: 'Pacific Rim Trade Alliance (Singapore)',
    routeProgress: 44,
    totalDurationMinutes: 1440,
    speedLabel: '18.5 kts • Heading 118°',
    originCoordinates: { lat: 51.924, lng: 4.477, code: 'RTM' },
    destinationCoordinates: { lat: 1.352, lng: 103.819, code: 'SIN' },
    liveCoordinates: {
      lat: 12.451,
      lng: 43.689,
      locationName: 'Red Sea Maritime Corridor',
    },
    timeline: [
      {
        id: 'evt-1',
        title: 'Container Loaded & Sealed',
        location: 'Rotterdam Sea Terminal',
        timestamp: 'Aug 02, 2026 - 14:00 CET',
        description: '20ft reefer loaded and customs seal verified.',
        status: 'Order Placed',
        completed: true,
      },
      {
        id: 'evt-2',
        title: 'Vessel Departed Port',
        location: 'North Sea Exit Channel',
        timestamp: 'Aug 03, 2026 - 08:30 CET',
        description: 'Vessel Poseidon IX underway toward Suez Canal.',
        status: 'In Transit',
        completed: true,
        current: true,
      },
    ],
  },
  'SW-773019-ASIA': {
    trackingNumber: 'SW-773019-ASIA',
    origin: 'Paris CDG Freight Terminal',
    destination: 'Rue du Commerce, Paris 75015',
    estimatedDelivery: 'Aug 06, 2026, 17:00 CET',
    serviceType: 'Electric Van Last-Mile Express',
    status: 'Out for Delivery',
    customsStatus: 'Cleared',
    weightKg: 14.5,
    dimensions: '40 x 30 x 25 cm',
    carrier: 'ServeWay EV Van #209',
    sender: 'Luxe Fashion House (Paris, FR)',
    recipient: 'Mme. Claire Dubois',
    routeProgress: 82,
    totalDurationMinutes: 300,
    totalStops: 20,
    speedLabel: '34 km/h • 4 stops away',
    originCoordinates: { lat: 49.009, lng: 2.547, code: 'CDG' },
    destinationCoordinates: { lat: 48.846, lng: 2.293, code: 'PAR' },
    liveCoordinates: {
      lat: 48.856,
      lng: 2.352,
      locationName: 'Paris Urban Sector 15',
    },
    timeline: [
      {
        id: 'evt-1',
        title: 'Order Confirmed',
        location: 'CDG Express Hub',
        timestamp: 'Aug 06, 2026 - 07:00 CET',
        description: 'Sorted for same-day urban dispatch.',
        status: 'Order Placed',
        completed: true,
      },
      {
        id: 'evt-2',
        title: 'Loaded on EV Van #209',
        location: 'Paris Depot',
        timestamp: 'Aug 06, 2026 - 11:15 CET',
        description: 'Driver Jean Dupont assigned.',
        status: 'Picked Up',
        completed: true,
      },
      {
        id: 'evt-3',
        title: 'Out for Delivery',
        location: 'Paris 15th Arrondissement',
        timestamp: 'Aug 06, 2026 - 13:40 CET',
        description: 'Driver 4 stops away from destination.',
        status: 'Out for Delivery',
        completed: true,
        current: true,
      },
    ],
  },
  'SW-900112-DEL': {
    trackingNumber: 'SW-900112-DEL',
    origin: 'Singapore Changi Cargo Hub (SIN)',
    destination: 'Tokyo Haneda Distribution Center (HND)',
    estimatedDelivery: 'Delivered Aug 05, 2026, 09:42 JST',
    serviceType: 'Priority Air Freight & Cold Chain',
    status: 'Delivered',
    customsStatus: 'Cleared',
    weightKg: 420,
    dimensions: '100 x 80 x 100 cm',
    carrier: 'ServeWay Air Charter SW-318',
    sender: 'Pacific BioTech Labs (Singapore)',
    recipient: 'Kanto Medical Supply (Tokyo, JP)',
    routeProgress: 100,
    speedLabel: '0 kts • Arrived at Gate',
    originCoordinates: { lat: 1.364, lng: 103.991, code: 'SIN' },
    destinationCoordinates: { lat: 35.549, lng: 139.779, code: 'HND' },
    proofOfDelivery: {
      podId: 'POD-900112',
      signedBy: 'K. Takahashi',
      deliveredAt: 'Aug 05, 2026 - 09:42 JST',
      dropOffLocation: 'Tokyo Haneda Receiving Bay #2 (Cold Vault)',
      conditionNote: 'Seal intact • Cold chain maintained at +3.1°C',
    },
    liveCoordinates: {
      lat: 35.549,
      lng: 139.779,
      locationName: 'Tokyo Haneda Receiving Bay #2',
    },
    timeline: [
      {
        id: 'del-1',
        title: 'Order Placed & Cold-Chain Sealed',
        location: 'Singapore Changi Gate #7',
        timestamp: 'Aug 03, 2026 - 16:00 SGT',
        description: 'Temp logger calibrated at +2°C to +4°C.',
        status: 'Order Placed',
        completed: true,
      },
      {
        id: 'del-2',
        title: 'Air Charter Departed',
        location: 'Changi International Airport',
        timestamp: 'Aug 03, 2026 - 22:15 SGT',
        description: 'Loaded on flight SW-318.',
        status: 'In Transit',
        completed: true,
      },
      {
        id: 'del-3',
        title: 'Out for Final Delivery',
        location: 'Tokyo Bay EV Depot',
        timestamp: 'Aug 05, 2026 - 07:30 JST',
        description: 'Dispatched via EV Refrigerated Van #108.',
        status: 'Out for Delivery',
        completed: true,
      },
      {
        id: 'del-4',
        title: 'Delivered & Proof of Delivery Signed',
        location: 'Kanto Medical Supply (Tokyo)',
        timestamp: 'Aug 05, 2026 - 09:42 JST',
        description: 'Signed by K. Takahashi • POD #POD-900112 • Cold chain intact (+3.1°C).',
        status: 'Delivered',
        completed: true,
        current: true,
      },
    ],
  },
};

export const getLocalCustomShipments = (): Record<string, Shipment> => {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem('serveway_custom_shipments') || '{}') as Record<string, Shipment>;
  } catch {
    return {};
  }
};

export const fetchShipmentByTrackingNumber = async (trackingNumber: string): Promise<Shipment> => {
  const normalized = trackingNumber.trim().toUpperCase();

  if (typeof window !== 'undefined' && isSupabaseConfigured()) {
    try {
      const rows = await sbSelect<{ data: Shipment }>(
        'shipments',
        `tracking_number=eq.${encodeURIComponent(normalized)}&select=data`
      );
      if (rows.length > 0 && rows[0].data?.trackingNumber) {
        return rows[0].data;
      }
    } catch {
      // Fall through to /api or local mocks
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const res = await axios.get<Shipment>(`/api/shipments/${encodeURIComponent(normalized)}`, {
        timeout: 2500,
      });
      if (res.data && typeof res.data === 'object' && 'trackingNumber' in res.data) {
        return res.data;
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        const localCustom = getLocalCustomShipments();
        if (localCustom[normalized]) {
          return localCustom[normalized];
        }
        if (MOCK_SHIPMENTS[normalized]) {
          return MOCK_SHIPMENTS[normalized];
        }
        const rawError = (err.response.data as { error?: unknown })?.error;
        const msg = typeof rawError === 'string' ? rawError : undefined;
        throw new Error(
          msg ||
            `No shipment found matching "${normalized}". Please verify your tracking ID or try a sample: SW-849204-US, SW-104928-EU, SW-773019-ASIA, or SW-900112-DEL.`,
          { cause: err }
        );
      }
      // Backend offline — fall through to local mock & custom data
    }
  }

  await new Promise((res) => setTimeout(res, 250));

  const localCustom = getLocalCustomShipments();
  if (localCustom[normalized]) {
    return localCustom[normalized];
  }

  if (MOCK_SHIPMENTS[normalized]) {
    return MOCK_SHIPMENTS[normalized];
  }

  throw new Error(
    `No shipment found matching "${normalized}". Please verify your tracking ID or try a sample: SW-849204-US, SW-104928-EU, SW-773019-ASIA, or SW-900112-DEL.`
  );
};

export const getAllSeededShipments = (): Shipment[] => {
  return Object.values({ ...MOCK_SHIPMENTS, ...getLocalCustomShipments() });
};
