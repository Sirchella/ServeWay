import React from 'react';
import { Container, Typography, Paper, Button, Chip } from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate, Link } from 'react-router-dom';

export const AirOceanServicePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Chip label="Worldwide Freight Infrastructure" size="small" sx={{ bgcolor: 'rgba(200, 90, 50, 0.15)', color: '#FF8C61', fontWeight: 700, mb: 2 }} />
          <Typography variant="h1" className="font-editorial text-3xl sm:text-5xl font-bold text-white mb-4">
            Air & Ocean Cargo Logistics
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-base">
            High-capacity international charter flights, ocean container ships, and temperature-controlled reefer cargo across 220+ countries.
          </Typography>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <Paper className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl glass-panel">
            <div className="h-72 sm:h-96 w-full relative">
              <img src="/srv-air-freight.webp" alt="Air Cargo Fleet" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B132B] via-[#0B132B]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">Boeing 777-F & Ocean Container Fleet</h3>
                  <p className="text-slate-300 text-sm">Automated satellite telemetry with door-seal sensor monitoring.</p>
                </div>
                <Button
                  variant="contained"
                  onClick={() => navigate('/quote')}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ backgroundColor: '#C85A32', fontWeight: 700, py: 1.2, px: 3, '&:hover': { backgroundColor: '#B54D27' } }}
                >
                  Calculate Air & Ocean Rates
                </Button>
              </div>
            </div>
          </Paper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <Paper className="p-8 rounded-2xl border border-slate-800 glass-card space-y-4" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-rust-500/20 text-[#C85A32] flex items-center justify-center">
              <FlightTakeoffIcon fontSize="large" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-white">Express Air Cargo Charters</h3>
            <p className="text-sm text-slate-300">
              Direct airport-to-airport express charters with guaranteed 24-to-48 hour worldwide delivery SLAs. Temperature monitoring for high-value pharma and electronics.
            </p>
          </Paper>

          <Paper className="p-8 rounded-2xl border border-slate-800 glass-card space-y-4" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <DirectionsBoatIcon fontSize="large" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-white">FCL & LCL Maritime Ocean Lines</h3>
            <p className="text-sm text-slate-300">
              Full Container Load (FCL) and Less than Container Load (LCL) consolidation routes connecting major maritime hubs across Chicago, Hamburg, Singapore, and Paris.
            </p>
          </Paper>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button
            component={Link}
            to="/quote?service=Freight"
            variant="contained"
            sx={{ backgroundColor: '#C85A32', color: '#FFF', fontWeight: 700, py: 1.5, px: 4, fontSize: '0.95rem', '&:hover': { backgroundColor: '#B54D27' } }}
          >
            Calculate Air & Ocean Quote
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
            Chat with Air & Ocean Dispatch (+1 443 962-2122)
          </Button>
        </div>
      </Container>
    </div>
  );
};
