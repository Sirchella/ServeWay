import React, { useEffect, Component } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Button } from '@mui/material';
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
import { AdminPage } from '@/features/admin/pages/AdminPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

class RouteErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60dvh] flex flex-col items-center justify-center p-6 text-center gap-4">
          <p className="text-slate-200 text-sm">A new version of ServeWay was deployed or the connection dropped.</p>
          <Button variant="contained" onClick={() => window.location.reload()} sx={{ backgroundColor: '#C85A32' }}>
            Reload Page
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}

export const AppRoutes: React.FC = () => {
  return (
    <RouteErrorBoundary>
      <ScrollToTop />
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
          <Route path="admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </RouteErrorBoundary>
  );
};
