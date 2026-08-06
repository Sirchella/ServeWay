import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/views/MainLayout';
import { HomePage } from '@/features/home/pages/HomePage';
import { TrackingPage } from '@/features/tracking/pages/TrackingPage';
import { ServicesPage } from '@/features/services/pages/ServicesPage';
import { AirOceanServicePage } from '@/features/services/pages/AirOceanServicePage';
import { ExpressServicePage } from '@/features/services/pages/ExpressServicePage';
import { WarehousingServicePage } from '@/features/services/pages/WarehousingServicePage';
import { EVFleetServicePage } from '@/features/services/pages/EVFleetServicePage';
import { CustomsServicePage } from '@/features/services/pages/CustomsServicePage';
import { QuotePage } from '@/features/quote/pages/QuotePage';
import { LocationsPage } from '@/features/locations/pages/LocationsPage';
import { InsightsPage } from '@/features/insights/pages/InsightsPage';
import { CareersPage } from '@/features/careers/pages/CareersPage';
import { AboutPage } from '@/features/about/pages/AboutPage';
import { ContactPage } from '@/features/contact/pages/ContactPage';
import { TermsPage } from '@/features/legal/pages/TermsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="tracking" element={<TrackingPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/air-ocean" element={<AirOceanServicePage />} />
        <Route path="services/express" element={<ExpressServicePage />} />
        <Route path="services/warehousing" element={<WarehousingServicePage />} />
        <Route path="services/ev-fleet" element={<EVFleetServicePage />} />
        <Route path="services/customs" element={<CustomsServicePage />} />
        <Route path="quote" element={<QuotePage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};
