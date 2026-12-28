export type ShipmentStatus =
  | 'Order Placed'
  | 'Picked Up'
  | 'In Transit'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Exception';

export interface TimelineEvent {
  id: string;
  title: string;
  location: string;
  timestamp: string;
  description: string;
  status: ShipmentStatus;
  completed: boolean;
  current?: boolean;
  driverName?: string;
  phone?: string;
  vehicleNo?: string;
}

export type CustomsStatus = 'Pending' | 'Submitted' | 'Inspection Hold' | 'Cleared';
export type SimulationSpeed = 1 | 300 | 600;

export interface ProofOfDelivery {
  podId: string;
  signedBy: string;
  deliveredAt: string;
  dropOffLocation: string;
  conditionNote: string;
}

export interface Shipment {
  trackingNumber: string;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  serviceType: string;
  status: ShipmentStatus;
  customsStatus?: CustomsStatus;
  exceptionReason?: string;
  weightKg: number;
  dimensions: string;
  carrier: string;
  sender: string;
  recipient: string;
  routeProgress?: number;
  launchedAt?: string;
  totalDurationMinutes?: number;
  totalStops?: number;
  speedLabel?: string;
  originCoordinates?: { lat: number; lng: number; code: string };
  destinationCoordinates?: { lat: number; lng: number; code: string };
  proofOfDelivery?: ProofOfDelivery;
  timeline: TimelineEvent[];
  liveCoordinates?: {
    lat: number;
    lng: number;
    locationName: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'freight' | 'express' | 'warehousing' | 'lastmile' | 'international';
  description: string;
  iconName: string;
  image?: string;
  features: string[];
  transitTime: string;
  basePrice: string;
  popular?: boolean;
}

export type ServiceTypeKey =
  | 'Express Delivery'
  | 'Freight'
  | 'International Shipping'
  | 'Last-Mile Delivery'
  | 'Warehousing'
  | 'Customs Brokerage';

export type Incoterm = 'EXW' | 'FOB' | 'CIF' | 'DAP' | 'DDP';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface QuoteFormData {
  originCountry: string;
  originCity: string;
  destinationCountry: string;
  destinationCity: string;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  packageCount?: number;
  serviceType: ServiceTypeKey | string;
  incoterm?: Incoterm;
  currency?: CurrencyCode;
  declaredValue?: number;
  isHazardous: boolean;
  isTemperatureControlled: boolean;
  needsInsurance: boolean;
}

export interface QuoteResult {
  quoteId: string;
  totalAmount: number;
  currency: CurrencyCode;
  estimatedDays: string;
  carbonFootprintKg: number;
  billableWeightKg: number;
  volumetricWeightKg: number;
  incoterm: Incoterm;
  routeSummary: string;
  serviceType: string;
  breakdown: {
    baseRate: number;
    fuelSurcharge: number;
    insuranceCost: number;
    hazmatFee: number;
    tempControlFee: number;
    taxes: number;
  };
  expiresAt: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  department: string;
  message: string;
}

export interface OfficeLocation {
  id: string;
  region: 'North America' | 'Europe' | 'Asia Pacific';
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}
