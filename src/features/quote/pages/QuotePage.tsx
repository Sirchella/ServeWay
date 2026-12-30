import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, Chip } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { selectSavedQuote } from '../store/quote.slice';
import { QuoteForm } from '../components/QuoteForm';
import { QuoteResultSummary } from '../components/QuoteResultSummary';
import { isSupabaseConfigured, sbUpsert } from '@/lib/supabaseRest';

export const QuotePage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { currentResult, savedQuotes } = useAppSelector((state) => state.quote);

  const initialServiceParam = searchParams.get('service') || '';

  useEffect(() => {
    if (!currentResult) return;
    if (isSupabaseConfigured()) {
      sbUpsert('quotes', { quote_id: currentResult.quoteId, data: currentResult }, 'quote_id').catch(() => {});
      return;
    }
    axios.post('/api/quotes', currentResult, { timeout: 2000 }).catch(() => {
      // Ignore if backend is offline; quote is already persisted in localStorage
    });
  }, [currentResult]);

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-quote.webp')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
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

        {savedQuotes.length > 0 && (
          <div className="max-w-6xl mx-auto mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 mr-1">Recent Quotes:</span>
            {savedQuotes.slice(0, 5).map((q) => (
              <Chip
                key={q.quoteId}
                label={`${q.quoteId} (${q.currency} ${q.totalAmount})`}
                onClick={() => dispatch(selectSavedQuote(q.quoteId))}
                size="small"
                sx={{
                  bgcolor: currentResult?.quoteId === q.quoteId ? 'rgba(200, 90, 50, 0.25)' : 'rgba(255,255,255,0.06)',
                  color: '#F8FAFC',
                  border: '1px solid',
                  borderColor: currentResult?.quoteId === q.quoteId ? '#C85A32' : 'rgba(255,255,255,0.12)',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        )}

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
