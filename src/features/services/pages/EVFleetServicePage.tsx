import React from 'react';
import { Container, Typography, Paper, Button, Chip } from '@mui/material';
import ElectricCarIcon from '@mui/icons-material/ElectricCar';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate, Link } from 'react-router-dom';

export const EVFleetServicePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Chip label="Zero-Emission Logistics" size="small" sx={{ bgcolor: 'rgba(52, 211, 153, 0.15)', color: '#34D399', fontWeight: 700, mb: 2 }} />
          <Typography variant="h1" className="font-editorial text-3xl sm:text-5xl font-bold text-white mb-4">
            EV Last-Mile Fleet & Urban Courier
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-base">
            100% electric delivery vans and zero-emission cargo fleets providing quiet, sustainable same-day urban deliveries across 220+ metropolitan centers.
          </Typography>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <Paper className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl glass-panel">
            <div className="h-72 sm:h-96 w-full relative">
              <img src="/srv-ev-van.webp" alt="Electric Delivery Fleet" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B132B] via-[#0B132B]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">100% Electric Commercial Vans</h3>
                  <p className="text-slate-300 text-sm">Powered by DC fast-charging depots and real-time battery range optimization algorithms.</p>
                </div>
                <Button
                  variant="contained"
                  onClick={() => navigate('/quote')}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ backgroundColor: '#C85A32', fontWeight: 700, py: 1.2, px: 3, '&:hover': { backgroundColor: '#B54D27' } }}
                >
                  Calculate EV Cargo Rates
                </Button>
              </div>
            </div>
          </Paper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <Paper className="p-8 rounded-2xl border border-slate-800 glass-card space-y-4" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <EnergySavingsLeafIcon fontSize="large" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-white">85% Carbon Emissions Reduction</h3>
            <p className="text-sm text-slate-300">
              Replacing diesel delivery vans with zero-emission EV fleets cuts CO₂ emissions by over 85% per parcel while unlocking low-emission city zone privileges.
            </p>
          </Paper>

          <Paper className="p-8 rounded-2xl border border-slate-800 glass-card space-y-4" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <ElectricCarIcon fontSize="large" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-white">Dynamic Urban Route Dispatch</h3>
            <p className="text-sm text-slate-300">
              AI route optimization algorithms match delivery windows, traffic density, and charger availability for 99.4% on-time recipient deliveries.
            </p>
          </Paper>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button
            component={Link}
            to="/quote?service=Last-Mile%20Delivery"
            variant="contained"
            sx={{ backgroundColor: '#C85A32', color: '#FFF', fontWeight: 700, py: 1.5, px: 4, fontSize: '0.95rem', '&:hover': { backgroundColor: '#B54D27' } }}
          >
            Calculate EV Last-Mile Quote
          </Button>
          <Button
            component="a"
            href="https://wa.me/14439622122"
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            startIcon={<WhatsAppIcon />}
            sx={{ backgroundColor: '#25D366', color: '#FFF', fontWeight: 700, py: 1.5, px: 4, fontSize: '0.95rem', '&:hover': { backgroundColor: '#128C7E' } }}
          >
            Chat with EV Dispatch Team (+1 443 962-2122)
          </Button>
        </div>
      </Container>
    </div>
  );
};
