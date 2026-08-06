import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { calculateQuote } from '../store/quote.slice';
import { QuoteForm } from '../components/QuoteForm';
import { QuoteResultSummary } from '../components/QuoteResultSummary';

export const QuotePage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { currentResult } = useAppSelector((state) => state.quote);

  const initialServiceParam = searchParams.get('service') || '';

  useEffect(() => {
    if (initialServiceParam) {
      dispatch(
        calculateQuote({
          originCountry: 'United States',
          originCity: 'Chicago (ORD)',
          destinationCountry: 'Germany',
          destinationCity: 'Hamburg (HAM)',
          weightKg: 250,
          lengthCm: 80,
          widthCm: 60,
          heightCm: 50,
          serviceType: initialServiceParam,
          isHazardous: false,
          isTemperatureControlled: true,
          needsInsurance: true,
        })
      );
    }
  }, [initialServiceParam, dispatch]);

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-quote.png')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            {t('quote.badge')}
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            {t('quote.title')}
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            {t('quote.subtitle')}
          </Typography>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          <div className="lg:col-span-7">
            <QuoteForm initialService={initialServiceParam} />
          </div>
          <div className="lg:col-span-5 sticky top-24">
            <QuoteResultSummary result={currentResult} />
          </div>
        </div>
      </Container>
    </div>
  );
};
