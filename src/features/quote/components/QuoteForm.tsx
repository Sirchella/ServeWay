import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  Paper,
  Typography,
} from '@mui/material';
import CalculateIcon from '@mui/icons-material/Calculate';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/store';
import { calculateQuote } from '../store/quote.slice';
import type { QuoteFormData } from '@/types';

const COUNTRIES = [
  'United States',
  'Germany',
  'United Kingdom',
  'France',
  'Japan',
  'Singapore',
  'Canada',
  'Spain',
  'Australia',
  'Brazil',
];

const SERVICE_OPTIONS = [
  { value: 'Express Delivery', label: 'Priority Express Courier (1-2 Days)' },
  { value: 'Freight', label: 'Air & Ocean Freight (3-7 Days)' },
  { value: 'International Shipping', label: 'Standard International Shipping (3-6 Days)' },
  { value: 'Last-Mile Delivery', label: 'Metropolitan EV Last-Mile (Same-Day)' },
  { value: 'Warehousing', label: 'Smart Warehousing & Fulfillment' },
  { value: 'Customs Brokerage', label: 'International Customs Brokerage' },
];

const INCOTERM_OPTIONS = ['EXW', 'FOB', 'CIF', 'DAP', 'DDP'] as const;
const CURRENCY_OPTIONS = ['USD', 'EUR', 'GBP'] as const;

const validationSchema = Yup.object({
  originCountry: Yup.string().required('Origin country is required'),
  originCity: Yup.string().required('Origin city is required'),
  destinationCountry: Yup.string().required('Destination country is required'),
  destinationCity: Yup.string().required('Destination city is required'),
  weightKg: Yup.number().min(0.5, 'Minimum weight is 0.5kg').required('Weight is required'),
  lengthCm: Yup.number().min(1, 'Min 1 cm').required('Length is required'),
  widthCm: Yup.number().min(1, 'Min 1 cm').required('Width is required'),
  heightCm: Yup.number().min(1, 'Min 1 cm').required('Height is required'),
  packageCount: Yup.number().min(1, 'Min 1 unit').required('Required'),
  declaredValue: Yup.number().min(0, 'Cannot be negative'),
  serviceType: Yup.string().required('Service level is required'),
});

interface QuoteFormProps {
  initialService?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ initialService }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const validInitialService = SERVICE_OPTIONS.some((o) => o.value === initialService)
    ? initialService!
    : 'Freight';

  const formik = useFormik<QuoteFormData>({
    enableReinitialize: true,
    initialValues: {
      originCountry: 'United States',
      originCity: 'Chicago (ORD)',
      destinationCountry: 'Germany',
      destinationCity: 'Hamburg (HAM)',
      weightKg: 250,
      lengthCm: 80,
      widthCm: 60,
      heightCm: 50,
      packageCount: 1,
      serviceType: validInitialService,
      incoterm: 'DAP',
      currency: 'USD',
      declaredValue: 5000,
      isHazardous: false,
      isTemperatureControlled: true,
      needsInsurance: true,
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(calculateQuote(values));
    },
  });

  return (
    <Paper className="p-6 md:p-8 rounded-2xl border border-slate-800 glass-panel">
      <Typography variant="h3" sx={{ mb: 3 }} className="font-editorial text-2xl font-bold text-white">
        {t('quote.title')}
      </Typography>

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
        {/* Origin & Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            select
            fullWidth
            id="originCountry"
            name="originCountry"
            label={t('quote.originCountry')}
            value={formik.values.originCountry}
            onChange={formik.handleChange}
            error={formik.touched.originCountry && Boolean(formik.errors.originCountry)}
            helperText={formik.touched.originCountry && formik.errors.originCountry}
          >
            {COUNTRIES.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            id="originCity"
            name="originCity"
            label={t('quote.originCity')}
            value={formik.values.originCity}
            onChange={formik.handleChange}
            error={formik.touched.originCity && Boolean(formik.errors.originCity)}
            helperText={formik.touched.originCity && formik.errors.originCity}
          />

          <TextField
            select
            fullWidth
            id="destinationCountry"
            name="destinationCountry"
            label={t('quote.destCountry')}
            value={formik.values.destinationCountry}
            onChange={formik.handleChange}
            error={formik.touched.destinationCountry && Boolean(formik.errors.destinationCountry)}
            helperText={formik.touched.destinationCountry && formik.errors.destinationCountry}
          >
            {COUNTRIES.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            id="destinationCity"
            name="destinationCity"
            label={t('quote.destCity')}
            value={formik.values.destinationCity}
            onChange={formik.handleChange}
            error={formik.touched.destinationCity && Boolean(formik.errors.destinationCity)}
            helperText={formik.touched.destinationCity && formik.errors.destinationCity}
          />
        </div>

        {/* Cargo Specs & Dimensions */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <TextField
            fullWidth
            type="number"
            id="weightKg"
            name="weightKg"
            label={t('quote.weight')}
            value={formik.values.weightKg}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.weightKg && Boolean(formik.errors.weightKg)}
            helperText={formik.touched.weightKg && formik.errors.weightKg}
          />
          <TextField
            fullWidth
            type="number"
            id="lengthCm"
            name="lengthCm"
            label={t('quote.length')}
            value={formik.values.lengthCm}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.lengthCm && Boolean(formik.errors.lengthCm)}
            helperText={formik.touched.lengthCm && formik.errors.lengthCm}
          />
          <TextField
            fullWidth
            type="number"
            id="widthCm"
            name="widthCm"
            label={t('quote.width')}
            value={formik.values.widthCm}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.widthCm && Boolean(formik.errors.widthCm)}
            helperText={formik.touched.widthCm && formik.errors.widthCm}
          />
          <TextField
            fullWidth
            type="number"
            id="heightCm"
            name="heightCm"
            label={t('quote.height')}
            value={formik.values.heightCm}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.heightCm && Boolean(formik.errors.heightCm)}
            helperText={formik.touched.heightCm && formik.errors.heightCm}
          />
        </div>

        {/* Commercial Terms, Units, Currency & Declared Value */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <TextField
            fullWidth
            type="number"
            id="packageCount"
            name="packageCount"
            label="Pallets / Units"
            value={formik.values.packageCount}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.packageCount && Boolean(formik.errors.packageCount)}
            helperText={formik.touched.packageCount && formik.errors.packageCount}
          />
          <TextField
            select
            fullWidth
            id="incoterm"
            name="incoterm"
            label="Incoterm"
            value={formik.values.incoterm}
            onChange={formik.handleChange}
          >
            {INCOTERM_OPTIONS.map((term) => (
              <MenuItem key={term} value={term}>
                {term}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            fullWidth
            id="currency"
            name="currency"
            label="Currency"
            value={formik.values.currency}
            onChange={formik.handleChange}
          >
            {CURRENCY_OPTIONS.map((cur) => (
              <MenuItem key={cur} value={cur}>
                {cur}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            type="number"
            id="declaredValue"
            name="declaredValue"
            label="Declared Value"
            value={formik.values.declaredValue}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.declaredValue && Boolean(formik.errors.declaredValue)}
            helperText={formik.touched.declaredValue && formik.errors.declaredValue}
          />
        </div>

        {/* Service Type Selection */}
        <TextField
          select
          fullWidth
          id="serviceType"
          name="serviceType"
          label={t('quote.serviceType')}
          value={formik.values.serviceType}
          onChange={formik.handleChange}
        >
          {SERVICE_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        {/* Special Handling Checkboxes */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <FormControlLabel
            control={
              <Checkbox
                id="isHazardous"
                name="isHazardous"
                checked={formik.values.isHazardous}
                onChange={formik.handleChange}
                sx={{ color: '#C85A32', '&.Mui-checked': { color: '#C85A32' } }}
              />
            }
            label={<span className="text-xs text-slate-300">{t('quote.hazardous')}</span>}
          />
          <br />
          <FormControlLabel
            control={
              <Checkbox
                id="isTemperatureControlled"
                name="isTemperatureControlled"
                checked={formik.values.isTemperatureControlled}
                onChange={formik.handleChange}
                sx={{ color: '#C85A32', '&.Mui-checked': { color: '#C85A32' } }}
              />
            }
            label={<span className="text-xs text-slate-300">{t('quote.tempControlled')}</span>}
          />
          <br />
          <FormControlLabel
            control={
              <Checkbox
                id="needsInsurance"
                name="needsInsurance"
                checked={formik.values.needsInsurance}
                onChange={formik.handleChange}
                sx={{ color: '#C85A32', '&.Mui-checked': { color: '#C85A32' } }}
              />
            }
            label={<span className="text-xs text-slate-300">{t('quote.insurance')}</span>}
          />
        </div>

        {/* Submit */}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          startIcon={<CalculateIcon />}
          sx={{
            backgroundColor: '#C85A32',
            py: 1.6,
            fontWeight: 700,
            fontSize: '1rem',
            '&:hover': { backgroundColor: '#B54D27' },
          }}
        >
          {t('quote.calculateButton')}
        </Button>
      </form>
    </Paper>
  );
};
