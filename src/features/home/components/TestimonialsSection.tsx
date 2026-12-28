import React from 'react';
import { Container, Typography, Paper, Rating, Avatar } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { useTranslation } from 'react-i18next';

export const TestimonialsSection: React.FC = () => {
  const { t } = useTranslation();

  const testimonials = [
    {
      quote:
        'ServeWay transformed our transatlantic supply chain. Their real-time telemetry and ocean reefer monitoring eliminated perishability risk completely for our pharmaceutical shipments.',
      author: 'Dr. Helena Vance',
      role: 'VP of Global Logistics, BioPharma Alliance',
      avatar: '/office-woman-avatar.webp',
      rating: 5,
      location: 'Geneva, Switzerland',
    },
    {
      quote:
        'The instant shipping quote calculator is incredibly precise. We get guaranteed rates and carbon offset metrics in seconds, streamlining our monthly enterprise logistics planning.',
      author: 'Marcus Lindqvist',
      role: 'Supply Chain Director, Nordic Industrial Group',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      location: 'Stockholm, Sweden',
    },
    {
      quote:
        'Their EV last-mile fleet in London and Paris reduced our urban carbon footprint while delivering a 99.8% on-time window success rate. Remarkable partner.',
      author: 'Sophie Laurent',
      role: 'Head of Operations, Luxe Retail International',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      location: 'Paris, France',
    },
  ];

  return (
    <section className="py-20 bg-[#080D1F] border-t border-slate-800/80 relative">
      <Container maxWidth="xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            {t('testimonials.badge')}
          </span>
          <Typography variant="h2" className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-3">
            {t('testimonials.title')}
          </Typography>
          <p className="text-slate-400 text-sm sm:text-base">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <Paper
              key={idx}
              className="p-8 rounded-2xl h-full flex flex-col justify-between border border-slate-800 relative overflow-hidden glass-card"
              sx={{
                backgroundColor: '#131D3B',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
              }}
            >
              <FormatQuoteIcon className="text-slate-800 text-6xl absolute top-4 right-4 pointer-events-none" />

              <div>
                <Rating value={item.rating} readOnly size="small" className="mb-4 text-amber-400" />
                <Typography variant="body1" className="text-slate-300 italic text-base leading-relaxed mb-6 relative z-10">
                  "{item.quote}"
                </Typography>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800 relative z-10">
                <Avatar
                  src={item.avatar}
                  sx={{
                    width: 48,
                    height: 48,
                    border: '2px solid #C85A32',
                    boxShadow: '0 0 10px rgba(200, 90, 50, 0.3)',
                  }}
                />
                <div>
                  <Typography variant="subtitle2" className="text-white font-bold text-sm">
                    {item.author}
                  </Typography>
                  <Typography variant="caption" className="text-slate-400 text-xs block">
                    {item.role} • <span className="text-[#C85A32]">{item.location}</span>
                  </Typography>
                </div>
              </div>
            </Paper>
          ))}
        </div>
      </Container>
    </section>
  );
};
