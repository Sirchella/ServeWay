import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { QuoteFormData, QuoteResult } from '@/types';

interface QuoteState {
  currentResult: QuoteResult | null;
  savedQuotes: QuoteResult[];
  isCalculating: boolean;
  lastFormData: QuoteFormData | null;
}

const initialState: QuoteState = {
  currentResult: null,
  savedQuotes: [],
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
      const volWeight = (data.lengthCm * data.widthCm * data.heightCm) / 5000;
      const billableWeight = Math.max(data.weightKg, volWeight);

      let serviceMultiplier = 1.0;
      let estDays = '3 - 5 Business Days';

      if (data.serviceType === 'Express Delivery') {
        serviceMultiplier = 1.7;
        estDays = '1 - 2 Business Days';
      } else if (data.serviceType === 'Freight') {
        serviceMultiplier = 1.35;
        estDays = '4 - 7 Business Days';
      } else if (data.serviceType === 'International Shipping') {
        serviceMultiplier = 1.5;
        estDays = '3 - 6 Business Days';
      }

      const baseRate = Math.round(120 + billableWeight * 3.8 * serviceMultiplier);
      const fuelSurcharge = Math.round(baseRate * 0.12);
      const insuranceCost = data.needsInsurance ? 95 : 0;
      const hazmatFee = data.isHazardous ? 180 : 0;
      const tempFee = data.isTemperatureControlled ? 210 : 0;
      const subtotal = baseRate + fuelSurcharge + insuranceCost + hazmatFee + tempFee;
      const taxes = Math.round(subtotal * 0.08);
      const totalAmount = subtotal + taxes;

      const carbonFootprint = Math.round(billableWeight * 1.65);

      const expDate = new Date();
      expDate.setDate(expDate.getDate() + 14);

      const result: QuoteResult = {
        quoteId: `SWQ-${Math.floor(100000 + Math.random() * 900000)}`,
        totalAmount,
        currency: 'USD',
        estimatedDays: estDays,
        carbonFootprintKg: carbonFootprint,
        breakdown: {
          baseRate,
          fuelSurcharge,
          insuranceCost: insuranceCost + hazmatFee + tempFee,
          taxes,
        },
        expiresAt: expDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      };

      state.currentResult = result;
      state.savedQuotes.unshift(result);
      state.isCalculating = false;
    },
    clearCurrentQuote: (state) => {
      state.currentResult = null;
    },
  },
});

export const { calculateQuote, clearCurrentQuote } = quoteSlice.actions;
export default quoteSlice.reducer;
