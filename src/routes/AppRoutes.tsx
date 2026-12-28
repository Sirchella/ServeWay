import React, { Suspense, lazy, useEffect, Component } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CircularProgress, Button } from '@mui/material';
import { MainLayout } from '@/components/views/MainLayout';

const HomePage = lazy(() => import('@/features/home/pages/HomePage').then((m) => ({ default: m.HomePage })));
const TrackingPage = lazy(() => import('@/features/tracking/pages/TrackingPage').then((m) => ({ default: m.TrackingPage })));
const ServicesPage = lazy(() => import('@/features/services/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const AirOceanServicePage = lazy(() => import('@/features/services/pages/AirOceanServicePage').then((m) => ({ default: m.AirOceanServicePage })));
const ExpressServicePage = lazy(() => import('@/features/services/pages/ExpressServicePage').then((m) => ({ default: m.ExpressServicePage })));
const WarehousingServicePage = lazy(() => import('@/features/services/pages/WarehousingServicePage').then((m) => ({ default: m.WarehousingServicePage })));
const EVFleetServicePage = lazy(() => import('@/features/services/pages/EVFleetServicePage').then((m) => ({ default: m.EVFleetServicePage })));
const CustomsServicePage = lazy(() => import('@/features/services/pages/CustomsServicePage').then((m) => ({ default: m.CustomsServicePage })));
const QuotePage = lazy(() => import('@/features/quote/pages/QuotePage').then((m) => ({ default: m.QuotePage })));
const LocationsPage = lazy(() => import('@/features/locations/pages/LocationsPage').then((m) => ({ default: m.LocationsPage })));
const InsightsPage = lazy(() => import('@/features/insights/pages/InsightsPage').then((m) => ({ default: m.InsightsPage })));
const CareersPage = lazy(() => import('@/features/careers/pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const AboutPage = lazy(() => import('@/features/about/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('@/features/contact/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const TermsPage = lazy(() => import('@/features/legal/pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const AdminPage = lazy(() => import('@/features/admin/pages/AdminPage').then((m) => ({ default: m.AdminPage })));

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

const PageLoader = () => (
  <div className="min-h-[60dvh] flex items-center justify-center">
    <CircularProgress sx={{ color: '#C85A32' }} />
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <RouteErrorBoundary>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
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
      </Suspense>
    </RouteErrorBoundary>
  );
};
