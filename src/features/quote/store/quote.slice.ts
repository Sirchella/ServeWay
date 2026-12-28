import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CurrencyCode, Incoterm, QuoteFormData, QuoteResult } from '@/types';

const CURRENCY_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

const REGION_ZONE: Record<string, string> = {
  'United States': 'NA',
  Canada: 'NA',
  Brazil: 'SA',
  Germany: 'EU',
  'United Kingdom': 'EU',
  France: 'EU',
  Spain: 'EU',
  Japan: 'APAC',
  Singapore: 'APAC',
  Australia: 'APAC',
};

const loadSavedQuotes = (): QuoteResult[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('serveway_saved_quotes');
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed)
      ? parsed.filter((q): q is QuoteResult => Boolean(q && q.quoteId && q.breakdown && typeof q.totalAmount === 'number'))
      : [];
  } catch {
    return [];
  }
};

interface QuoteState {
  currentResult: QuoteResult | null;
  savedQuotes: QuoteResult[];
  isCalculating: boolean;
  lastFormData: QuoteFormData | null;
}

const initialState: QuoteState = {
  currentResult: null,
  savedQuotes: loadSavedQuotes(),
  isCalculating: false,
  lastFormData: null,
};

export const quoteSlice = createSlice({
  name: 'quote',
  initialState,
  reducers: {
    calculateQuote: (state, action: PayloadAction<QuoteFormData>) => {
      state.isCalculating = true;
      state.lastFormData = action.payload;

      const data = action.payload;
      const pkgCount = Math.max(1, data.packageCount || 1);
      const volWeight = ((data.lengthCm * data.widthCm * data.heightCm) / 5000) * pkgCount;
      const billableWeight = Math.max(data.weightKg, volWeight);

      let serviceMultiplier = 1.0;
      let estDays = '3 - 5 Business Days';

      switch (data.serviceType) {
        case 'Express Delivery':
          serviceMultiplier = 1.7;
          estDays = '1 - 2 Business Days';
          break;
        case 'Freight':
          serviceMultiplier = 1.35;
          estDays = '4 - 7 Business Days';
          break;
        case 'International Shipping':
          serviceMultiplier = 1.5;
          estDays = '3 - 6 Business Days';
          break;
        case 'Last-Mile Delivery':
          serviceMultiplier = 0.85;
          estDays = 'Same Day / Next Day';
          break;
        case 'Warehousing':
          serviceMultiplier = 0.65;
          estDays = 'On-Demand Fulfillment';
          break;
        case 'Customs Brokerage':
          serviceMultiplier = 0.9;
          estDays = 'Same Day Clearance';
          break;
        default:
          break;
      }

      // Lane distance factor based on origin/destination zones
      const originZone = REGION_ZONE[data.originCountry] || 'GLOBAL';
      const destZone = REGION_ZONE[data.destinationCountry] || 'GLOBAL';
      const isDomestic = data.originCountry === data.destinationCountry;
      const laneFactor = isDomestic ? 0.65 : originZone === destZone ? 0.9 : 1.25;

      const incoterm: Incoterm = data.incoterm || 'DAP';
      const incotermFactor = incoterm === 'DDP' ? 1.12 : incoterm === 'CIF' ? 1.05 : 1.0;

      const currency: CurrencyCode = data.currency || 'USD';
      const fx = CURRENCY_RATES[currency] || 1;

      const baseRateUsd = Math.round((120 + billableWeight * 3.8 * serviceMultiplier * laneFactor) * incotermFactor);
      const fuelSurchargeUsd = Math.round(baseRateUsd * 0.12);
      const declaredVal = Math.max(0, data.declaredValue || 0);
      const insuranceCostUsd = data.needsInsurance
        ? Math.max(95, Math.round(declaredVal * 0.015))
        : 0;
      const hazmatFeeUsd = data.isHazardous ? 180 : 0;
      const tempFeeUsd = data.isTemperatureControlled ? 210 : 0;
      const subtotalUsd = baseRateUsd + fuelSurchargeUsd + insuranceCostUsd + hazmatFeeUsd + tempFeeUsd;
      const taxRate = isDomestic ? 0.06 : incoterm === 'DDP' ? 0.11 : 0.08;
      const taxesUsd = Math.round(subtotalUsd * taxRate);

      const convert = (usd: number) => Math.round(usd * fx);
      const baseRate = convert(baseRateUsd);
      const fuelSurcharge = convert(fuelSurchargeUsd);
      const insuranceCost = convert(insuranceCostUsd);
      const hazmatFee = convert(hazmatFeeUsd);
      const tempControlFee = convert(tempFeeUsd);
      const taxes = convert(taxesUsd);
      const totalAmount = baseRate + fuelSurcharge + insuranceCost + hazmatFee + tempControlFee + taxes;

      const carbonFootprint = Math.round(billableWeight * (isDomestic ? 0.85 : 1.65));

      const expDate = new Date();
      expDate.setDate(expDate.getDate() + 14);

      const result: QuoteResult = {
        quoteId: `SWQ-${Math.floor(100000 + Math.random() * 900000)}`,
        totalAmount,
        currency,
        estimatedDays: estDays,
        carbonFootprintKg: carbonFootprint,
        billableWeightKg: Math.round(billableWeight * 10) / 10,
        volumetricWeightKg: Math.round(volWeight * 10) / 10,
        incoterm,
        routeSummary: `${data.originCity}, ${data.originCountry} → ${data.destinationCity}, ${data.destinationCountry}`,
        serviceType: data.serviceType,
        breakdown: {
          baseRate,
          fuelSurcharge,
          insuranceCost,
          hazmatFee,
          tempControlFee,
          taxes,
        },
        expiresAt: expDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      };

      state.currentResult = result;
      state.savedQuotes = [result, ...state.savedQuotes].slice(0, 10);
      if (typeof window !== 'undefined') {
        localStorage.setItem('serveway_saved_quotes', JSON.stringify(state.savedQuotes));
      }
      state.isCalculating = false;
    },
    selectSavedQuote: (state, action: PayloadAction<string>) => {
      const found = state.savedQuotes.find((q) => q.quoteId === action.payload);
      if (found) {
        state.currentResult = found;
      }
    },
    clearCurrentQuote: (state) => {
      state.currentResult = null;
    },
  },
});

export const { calculateQuote, selectSavedQuote, clearCurrentQuote } = quoteSlice.actions;
export default quoteSlice.reducer;
