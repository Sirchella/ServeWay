import type { Shipment } from '@/types';

const MOCK_SHIPMENTS: Record<string, Shipment> = {
  'SW-849204-US': {
    trackingNumber: 'SW-849204-US',
    origin: 'Chicago O’Hare Cargo Gate (ORD)',
    destination: 'Hamburg Maritime Terminal (HAM)',
    estimatedDelivery: 'Aug 10, 2026, 14:00 CET',
    serviceType: 'Priority Air Freight & Telematics Escort',
    status: 'In Transit',
    weightKg: 1250,
    dimensions: '120 x 80 x 160 cm',
    carrier: 'Boeing 747-8F Air Cargo Charter',
    sender: 'Global BioPharma Corp (Chicago, USA)',
    recipient: 'EuroMed Logistics Hub (Hamburg, DE)',
    liveCoordinates: {
      lat: 42.854,
      lng: -35.211,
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
    weightKg: 18400,
    dimensions: '20ft High-Cube Maritime Reefer',
    carrier: 'Container Vessel Poseidon IX',
    sender: 'Nordic Industrial Supplies (Rotterdam, NL)',
    recipient: 'Pacific Rim Trade Alliance (Singapore)',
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
    weightKg: 14.5,
    dimensions: '40 x 30 x 25 cm',
    carrier: 'ServeWay EV Van #209',
    sender: 'Luxe Fashion House (Paris, FR)',
    recipient: 'Mme. Claire Dubois',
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
};

export const fetchShipmentByTrackingNumber = async (trackingNumber: string): Promise<Shipment> => {
  // Simulate network delay
  await new Promise((res) => setTimeout(res, 350));

  const normalized = trackingNumber.trim().toUpperCase();

  if (MOCK_SHIPMENTS[normalized]) {
    return MOCK_SHIPMENTS[normalized];
  }

  // Fallback: Dynamically generate realistic tracking record for any input!
  return {
    trackingNumber: normalized,
    origin: 'Global Logistics Hub Gateway',
    destination: 'Destination Receiving Facility',
    estimatedDelivery: 'Aug 12, 2026, 12:00 CET',
    serviceType: 'Express Freight & Telematics Tracking',
    status: 'In Transit',
    weightKg: 850,
    dimensions: '100 x 80 x 120 cm',
    carrier: 'ServeWay Global Express Fleet',
    sender: 'Enterprise Shipper Account',
    recipient: 'Verified Receiving Party',
    liveCoordinates: {
      lat: 40.712,
      lng: -74.006,
      locationName: 'Active Transit Vector Corridor',
    },
    timeline: [
      {
        id: 'dyn-1',
        title: 'Shipment Manifest Registered & Sealed',
        location: 'Origin Gate Center',
        timestamp: 'Aug 06, 2026 - 08:00 Local',
        description: 'Automated barcode scanner verified package weigh-in.',
        status: 'Order Placed',
        completed: true,
      },
      {
        id: 'dyn-2',
        title: 'Dispatched to Primary Transit Corridor',
        location: 'Regional Cargo Gate',
        timestamp: 'Aug 06, 2026 - 10:30 Local',
        description: 'Carrier loaded package into sealed freight container.',
        status: 'In Transit',
        completed: true,
        current: true,
      },
      {
        id: 'dyn-3',
        title: 'Scheduled for Urban Last-Mile Arrival',
        location: 'Destination Depot',
        timestamp: 'Estimated Aug 12, 12:00 Local',
        description: 'Will be assigned to EV urban delivery fleet upon disembarkation.',
        status: 'Out for Delivery',
        completed: false,
      },
    ],
  };
};
