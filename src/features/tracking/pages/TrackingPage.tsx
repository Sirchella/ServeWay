import React, { useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Alert, CircularProgress, Paper, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { searchShipment, appendSimulatedPing, resolveExceptionHold } from '../store/tracking.slice';
import { TrackingSearchBar } from '../components/TrackingSearchBar';
import { TrackingTimeline } from '../components/TrackingTimeline';
import { ShipmentDetailsCard } from '../components/ShipmentDetailsCard';
import { LiveSimulationToggle } from '../components/LiveSimulationToggle';
import { LiveRouteMap } from '../components/LiveRouteMap';
import VerifiedIcon from '@mui/icons-material/Verified';

export const TrackingPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { currentShipment, isLoading, error, activeTrackingNumber, isSimulatingLive } = useAppSelector(
    (state) => state.tracking
  );

  useEffect(() => {
    const queryId = searchParams.get('id');
    const targetId = queryId || activeTrackingNumber || 'SW-849204-US';
    dispatch(searchShipment(targetId));
  }, [searchParams, activeTrackingNumber, dispatch]);

  useEffect(() => {
    if (!isSimulatingLive || !currentShipment) return;
    const interval = setInterval(() => {
      dispatch(appendSimulatedPing());
    }, 3000);
    return () => clearInterval(interval);
  }, [isSimulatingLive, currentShipment, dispatch]);

  const notifiedCloseRef = useRef<string | null>(null);
  const isCloseBy =
    Boolean(currentShipment) &&
    currentShipment?.status !== 'Delivered' &&
    currentShipment?.status !== 'Exception' &&
    (currentShipment?.status === 'Out for Delivery' || (currentShipment?.routeProgress ?? 0) >= 75);

  useEffect(() => {
    if (!isCloseBy || !currentShipment) return;
    if (notifiedCloseRef.current === currentShipment.trackingNumber) return;
    try {
      const subs = JSON.parse(localStorage.getItem('serveway_alert_subs') || '{}');
      if (subs[currentShipment.trackingNumber] && 'Notification' in window && Notification.permission === 'granted') {
        notifiedCloseRef.current = currentShipment.trackingNumber;
        new Notification('ServeWay: Your Package Is Close By!', {
          body: `${currentShipment.trackingNumber} is Out for Delivery (${currentShipment.speedLabel || 'Approaching your stop'}).`,
          icon: '/favicon.svg',
        });
      }
    } catch {
      // ignore notification errors
    }
  }, [isCloseBy, currentShipment]);

  const handleSearchSubmit = (id: string) => {
    dispatch(searchShipment(id));
    navigate(`/tracking?id=${encodeURIComponent(id)}`);
  };

  return (
    <div className="py-12 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-tracking.webp')` }} />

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
              {typeof error === 'string'
                ? error
                : 'No shipment found for this tracking number. Please verify your ID and try again.'}
            </Alert>
          </div>
        )}

        {/* Shipment Results Container */}
        {currentShipment && !isLoading && (
          <div className="space-y-8 max-w-6xl mx-auto">
            {/* Live WebSocket Simulation Control Bar */}
            <LiveSimulationToggle />

            {/* Driver Close By / Arriving Soon Alert Banner */}
            {isCloseBy && currentShipment && (
              <Alert
                severity="info"
                sx={{
                  backgroundColor: 'rgba(200, 90, 50, 0.14)',
                  color: '#FDBA74',
                  border: '1px solid rgba(200, 90, 50, 0.45)',
                }}
                action={
                  <Button
                    component="a"
                    href="https://wa.me/14439622122"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="inherit"
                    size="small"
                    variant="outlined"
                  >
                    Message Dispatch
                  </Button>
                }
              >
                <strong>Your Package Is Close By!</strong> {currentShipment.trackingNumber} is out for final delivery ({currentShipment.routeProgress ?? 80}% complete).
              </Alert>
            )}

            {/* Exception / Customs Hold Alert Banner */}
            {currentShipment.status === 'Exception' && (
              <Alert
                severity="warning"
                sx={{
                  backgroundColor: 'rgba(245, 158, 11, 0.12)',
                  color: '#FCD34D',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                }}
                action={
                  <Button
                    color="inherit"
                    size="small"
                    variant="outlined"
                    onClick={() => dispatch(resolveExceptionHold())}
                  >
                    Submit Clearance Docs
                  </Button>
                }
              >
                <strong>Customs Inspection Hold:</strong> {currentShipment.exceptionReason}
              </Alert>
            )}

            {/* Proof of Delivery (POD) Card when Delivered */}
            {currentShipment.status === 'Delivered' && currentShipment.proofOfDelivery && (
              <Paper
                elevation={0}
                className="p-5 md:p-6 rounded-2xl border border-emerald-500/30 glass-panel"
                sx={{ backgroundColor: 'rgba(16, 185, 129, 0.08)' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <VerifiedIcon className="text-emerald-400 mt-0.5" fontSize="large" />
                    <div>
                      <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-400 block">
                        Proof of Delivery Verified • {currentShipment.proofOfDelivery.podId}
                      </span>
                      <Typography variant="h6" className="font-editorial font-bold text-white">
                        Signed by {currentShipment.proofOfDelivery.signedBy}
                      </Typography>
                      <p className="text-xs text-slate-300 mt-1">
                        {currentShipment.proofOfDelivery.dropOffLocation} • {currentShipment.proofOfDelivery.deliveredAt}
                      </p>
                      <p className="text-xs text-emerald-300 mt-0.5">
                        {currentShipment.proofOfDelivery.conditionNote}
                      </p>
                    </div>
                  </div>
                </div>
              </Paper>
            )}

            {/* Interactive Live Route Telemetry Map */}
            <LiveRouteMap shipment={currentShipment} />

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
