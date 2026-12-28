import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ServiceItem } from '@/types';

interface ServicesState {
  activeCategory: string;
  selectedService: ServiceItem | null;
  servicesList: ServiceItem[];
}

const MOCK_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Global Air & Ocean Freight',
    category: 'freight',
    description: 'Full-container load (FCL) and less-than-container load (LCL) consolidation across 140+ countries.',
    iconName: 'DirectionsBoat',
    image: '/srv-ocean-ship.webp',
    features: ['Real-time vessel telematics', 'Customs clearance handling', 'Temperature-controlled cargo reefers', 'Port-to-port and door-to-door'],
    transitTime: '3 - 7 Days (Air) / 12 - 24 Days (Ocean)',
    basePrice: 'From $450',
    popular: true,
  },
  {
    id: 'srv-2',
    title: 'Priority Express Delivery',
    category: 'express',
    description: 'Time-critical international air charter and expedited courier solutions for urgent shipments.',
    iconName: 'FlightTakeoff',
    image: '/srv-air-freight.webp',
    features: ['Next-flight-out dispatch', 'Dedicated courier escort', 'End-to-end milestone notifications', 'Money-back delivery guarantee'],
    transitTime: '24 - 48 Hours',
    basePrice: 'From $85',
    popular: true,
  },
  {
    id: 'srv-3',
    title: 'Smart Warehousing & Fulfillment',
    category: 'warehousing',
    description: 'High-density automated fulfillment centers equipped with WMS API integration and cold chain storage.',
    iconName: 'Warehouse',
    image: '/srv-warehouse.webp',
    features: ['Pick & pack automation', 'SKU inventory monitoring', 'Cross-docking facilities', 'Climate & humidity control'],
    transitTime: 'On-Demand Dispatch',
    basePrice: 'From $12/pallet/mo',
  },
  {
    id: 'srv-4',
    title: 'Electric Last-Mile Delivery',
    category: 'lastmile',
    description: 'Zero-emission urban delivery fleets ensuring quiet, precise, and sustainable door delivery.',
    iconName: 'LocalShipping',
    image: '/srv-ev-van.webp',
    features: ['100% EV van fleet', 'Dynamic route optimization', 'Recipient SMS window selection', 'Contactless delivery options'],
    transitTime: 'Same Day / Next Day',
    basePrice: 'From $15',
  },
  {
    id: 'srv-5',
    title: 'International Customs Brokerage',
    category: 'international',
    description: 'Full-compliance tariff classification, duty optimization, and automated import/export documentation.',
    iconName: 'AssignmentReturn',
    image: '/srv-customs.webp',
    features: ['Authorized Economic Operator (AEO)', 'Bonded warehouse access', 'Duty deferment management', 'Global trade audit prep'],
    transitTime: 'Same Day Clearance',
    basePrice: 'From $110',
  },
];

const initialState: ServicesState = {
  activeCategory: 'all',
  selectedService: null,
  servicesList: MOCK_SERVICES,
};

export const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.activeCategory = action.payload;
    },
    setSelectedService: (state, action: PayloadAction<ServiceItem | null>) => {
      state.selectedService = action.payload;
    },
  },
});

export const { setCategory, setSelectedService } = servicesSlice.actions;
export default servicesSlice.reducer;
