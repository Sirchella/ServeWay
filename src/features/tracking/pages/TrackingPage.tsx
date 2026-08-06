import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Alert, CircularProgress, Paper, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { searchShipment } from '../store/tracking.slice';
import { TrackingSearchBar } from '../components/TrackingSearchBar';
import { TrackingTimeline } from '../components/TrackingTimeline';
import { ShipmentDetailsCard } from '../components/ShipmentDetailsCard';
import { LiveSimulationToggle } from '../components/LiveSimulationToggle';

export const TrackingPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { currentShipment, isLoading, error, activeTrackingNumber } = useAppSelector(
    (state) => state.tracking
  );

  useEffect(() => {
    const queryId = searchParams.get('id');
    const targetId = queryId || activeTrackingNumber || 'SW-849204-US';
    dispatch(searchShipment(targetId));
  }, [searchParams, activeTrackingNumber, dispatch]);

  const handleSearchSubmit = (id: string) => {
    dispatch(searchShipment(id));
    navigate(`/tracking?id=${encodeURIComponent(id)}`);
  };

  return (
    <div className="py-12 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-tracking.png')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            Real-Time Shipment Intelligence
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-3">
            {t('tracking.title')}
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            {t('tracking.subtitle')}
          </Typography>
        </div>

        {/* Search Bar Widget */}
        <div className="max-w-2xl mx-auto mb-10">
          <TrackingSearchBar onSearch={handleSearchSubmit} />
        </div>

        {/* Loading Spinner */}
        {isLoading && (
          <div className="py-16 text-center">
            <CircularProgress sx={{ color: '#C85A32' }} size={48} />
            <Typography variant="body2" className="text-slate-400 text-sm mt-4 font-mono">
              Connecting to Satellite Telemetry Node...
            </Typography>
          </div>
        )}

        {/* Error Alert */}
        {error && !isLoading && (
          <div className="max-w-2xl mx-auto mb-8">
            <Alert severity="error" sx={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#F87171' }}>
              {error}
            </Alert>
          </div>
        )}

        {/* Shipment Results Container */}
        {currentShipment && !isLoading && (
          <div className="space-y-8 max-w-6xl mx-auto">
            {/* Live WebSocket Simulation Control Bar */}
            <LiveSimulationToggle />

            {/* Shipment Overview Details Card */}
            <ShipmentDetailsCard shipment={currentShipment} />

            {/* Stepper Timeline & Milestone Log */}
            <TrackingTimeline timeline={currentShipment.timeline} />

            {/* Quick Actions CTA */}
            <Paper className="p-6 md:p-8 rounded-2xl border border-slate-800 text-center glass-panel">
              <Typography variant="h4" className="font-editorial text-2xl font-bold text-white mb-2">
                Need Custom Transport Services?
              </Typography>
              <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
                Calculate instant freight rates or contact our 24/7 global dispatch team for priority charters.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  variant="contained"
                  onClick={() => navigate('/quote')}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ backgroundColor: '#C85A32', py: 1.2, px: 3, fontWeight: 700, '&:hover': { backgroundColor: '#B54D27' } }}
                >
                  Calculate Instant Rate Quote
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/contact')}
                  sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: '#FFF', py: 1.2, px: 3, fontWeight: 600, '&:hover': { borderColor: '#C85A32', backgroundColor: 'rgba(200, 90, 50, 0.1)' } }}
                >
                  Contact Dispatch Desk
                </Button>
              </div>
            </Paper>
          </div>
        )}
      </Container>
    </div>
  );
};
