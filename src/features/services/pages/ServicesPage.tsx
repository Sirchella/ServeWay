import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Typography, Tabs, Tab, Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { setCategory, setSelectedService } from '../store/services.slice';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import type { ServiceItem } from '@/types';

export const ServicesPage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { activeCategory, selectedService, servicesList } = useAppSelector(
    (state) => state.services
  );

  const catParam = searchParams.get('cat');

  useEffect(() => {
    if (catParam) {
      dispatch(setCategory(catParam));
    }
  }, [catParam, dispatch]);

  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    dispatch(setCategory(newValue));
  };

  const handleSelectService = (service: ServiceItem) => {
    dispatch(setSelectedService(service));
  };

  const handleCloseModal = () => {
    dispatch(setSelectedService(null));
  };

  const filteredServices =
    activeCategory === 'all'
      ? servicesList
      : servicesList.filter((s) => s.category === activeCategory);

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual Overlay */}
      <div
        className="absolute top-0 right-0 w-full h-125 bg-cover bg-center opacity-25 mix-blend-luminosity pointer-events-none"
        style={{ backgroundImage: `url('/pg-services.webp')` }}
      />
      <div className="absolute top-0 inset-x-0 h-125 bg-linear-to-b from-[#0B132B]/60 via-transparent to-[#0B132B] pointer-events-none" />

      <Container maxWidth="xl" className="relative z-10">
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            {t('services.badge')}
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {t('services.title')}
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            {t('services.subtitle')}
          </Typography>
        </div>

        {/* Feature Hero Showcase Image Banner */}
        <div className="max-w-5xl mx-auto mb-14">
          <Paper className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative group glass-panel">
            <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
              <img
                src="/pg-services.webp"
                alt="Worldwide Logistics & Freight Infrastructure"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B132B] via-[#0B132B]/30 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-[#C85A32] text-white shadow-md mb-2 inline-block">
                    Worldwide Network Operational
                  </span>
                  <h3 className="font-editorial text-xl sm:text-3xl font-bold text-white">
                    Integrated Multimodal Cargo Fleet
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
                    Connecting 500+ cargo gates, ocean reefer lines, and EV last-mile fleets across 220+ countries.
                  </p>
                </div>
              </div>
            </div>
          </Paper>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-12">
          <Tabs
            value={activeCategory}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              maxWidth: '100%',
              '& .MuiTabs-indicator': { backgroundColor: '#C85A32', height: 3, borderRadius: 1.5 },
              '& .MuiTab-root': {
                color: '#94A3B8',
                fontWeight: 600,
                fontSize: '0.875rem',
                textTransform: 'none',
                px: 3,
                '&.Mui-selected': { color: '#C85A32' },
              },
            }}
          >
            <Tab label={t('services.filterAll')} value="all" />
            <Tab label={t('services.filterFreight')} value="freight" />
            <Tab label={t('services.filterExpress')} value="express" />
            <Tab label={t('services.filterWarehousing')} value="warehousing" />
            <Tab label={t('services.filterLastmile')} value="lastmile" />
            <Tab label={t('services.filterCustoms')} value="international" />
          </Tabs>
        </div>

        {/* Service Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={handleSelectService}
            />
          ))}
        </div>

        {/* Specs Preview Modal */}
        <ServiceDetailModal
          service={selectedService}
          onClose={handleCloseModal}
        />
      </Container>
    </div>
  );
};
