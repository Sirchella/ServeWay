import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTranslation } from 'react-i18next';

export const FaqAccordion: React.FC = () => {
  const { t } = useTranslation();
  const faqs = [
    {
      q: 'How frequently are real-time GPS telemetry updates refreshed?',
      a: 'Maritime ocean vessel tracking updates every 15 minutes via satellite pings. Air freight updates at every airport scan, and EV last-mile vans stream live GPS location every 30 seconds.',
    },
    {
      q: 'What tracking number formats does ServeWay support?',
      a: 'Standard tracking numbers follow the format SW-######-XX (e.g. SW-849204-US). You can also look up shipments using master air waybill (MAWB) numbers or container numbers.',
    },
    {
      q: 'How are instant shipping quote rates calculated?',
      a: 'Quotes are calculated using billable weight (actual vs. volumetric weight L×W×H/5000), real-time fuel index surcharges, insurance add-ons, and destination port customs clearance tariffs.',
    },
    {
      q: 'Does ServeWay provide customs brokerage clearance?',
      a: 'Yes. As an Authorized Economic Operator (AEO) certified carrier, our customs specialists handle tariff classification, duty optimization, and import/export documentation clearance.',
    },
  ];

  return (
    <div className="mt-12">
      <Typography variant="h3" className="font-editorial text-2xl font-bold text-white text-center mb-8">
        {t('contact.faqTitle')}
      </Typography>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, idx) => (
          <Accordion
            key={idx}
            elevation={0}
            sx={{
              backgroundColor: '#131D3B',
              borderColor: 'rgba(255, 255, 255, 0.08)',
              borderWidth: 1,
              borderRadius: '12px !important',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#C85A32' }} />}>
              <Typography variant="subtitle1" className="font-bold text-white text-sm sm:text-base">
                {faq.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0, pb: 2.5 }}>
              <Typography variant="body2" className="text-slate-300 text-sm leading-relaxed">
                {faq.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
};
