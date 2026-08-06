import React from 'react';
import { Container, Typography } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PublicIcon from '@mui/icons-material/Public';
import VerifiedIcon from '@mui/icons-material/Verified';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import { useTranslation } from 'react-i18next';
import { StatCard } from '@/components/ui/StatCard';

export const TrustStatsSection: React.FC = () => {
  const { t } = useTranslation();

  const stats = [
    {
      icon: <LocalShippingIcon className="text-[#C85A32]" />,
      value: t('stats.shipments'),
      label: t('stats.shipmentsLabel'),
      subtext: t('stats.shipmentsSub'),
    },
    {
      icon: <PublicIcon className="text-sky-400" />,
      value: t('stats.countries'),
      label: t('stats.countriesLabel'),
      subtext: t('stats.countriesSub'),
    },
    {
      icon: <VerifiedIcon className="text-emerald-400" />,
      value: t('stats.ontime'),
      label: t('stats.ontimeLabel'),
      subtext: t('stats.ontimeSub'),
    },
    {
      icon: <WarehouseIcon className="text-amber-400" />,
      value: t('stats.hubs'),
      label: t('stats.hubsLabel'),
      subtext: t('stats.hubsSub'),
    },
  ];

  return (
    <section className="py-20 bg-[#0B132B] border-t border-slate-800/80 relative">
      <Container maxWidth="xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            Proven Performance Metrics
          </span>
          <Typography variant="h2" className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-3">
            {t('stats.title')}
          </Typography>
          <Typography variant="body1" className="text-slate-400 text-sm sm:text-base">
            {t('stats.subtitle')}
          </Typography>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <StatCard
              key={idx}
              icon={item.icon}
              value={item.value}
              label={item.label}
              sublabel={item.subtext}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
