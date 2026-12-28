import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Paper, Avatar, Button } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  const milestones = [
    { year: '2010', title: 'Founded in Chicago', desc: 'Started with 5 regional trucks and a single 10,000 sq ft warehouse facility.' },
    { year: '2015', title: 'Transatlantic Expansion', desc: 'Opened European freight gateway in Hamburg Port, Germany.' },
    { year: '2020', title: 'Automated Telematics', desc: 'Integrated real-time satellite GPS & temperature-controlled reefer monitoring.' },
    { year: '2026', title: '100% EV Last-Mile Fleet', desc: 'Transitioned urban delivery fleets to zero-emission electric vans.' },
  ];

  const values = [
    { icon: <SpeedIcon fontSize="large" className="text-[#C85A32]" />, title: 'Uncompromising Velocity', desc: 'Guaranteed strict delivery windows with live WebSocket tracking updates.' },
    { icon: <SecurityIcon fontSize="large" className="text-sky-400" />, title: 'Maximum Cargo Integrity', desc: 'Automated climate controls and sealed tamper-evident containers.' },
    { icon: <PrecisionManufacturingIcon fontSize="large" className="text-emerald-400" />, title: 'Smart Telematics', desc: 'Deep API connectivity with enterprise ERP and WMS platforms.' },
    { icon: <PublicIcon fontSize="large" className="text-amber-400" />, title: 'Sustainable Freight', desc: 'Reducing global carbon footprints through optimized multimodal routes.' },
  ];

  const leadership = [
    { name: 'Elena Rostova', role: 'Chief Executive Officer', avatar: '/office-woman-avatar.png' },
    { name: 'Marcus Vance', role: 'Head of Global Operations', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80' },
    { name: 'Dr. Hiroshi Tanaka', role: 'VP of Telematics Engineering', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  ];

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-about.png')` }} />

      <Container maxWidth="xl" className="relative z-10">
        {/* Editorial Brand Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            Pioneering Precision Logistics
          </span>
          <Typography variant="h1" className="font-editorial text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Connecting Global Trade through Tech & Telematics
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
            ServeWay Logistics was built on a single directive: eliminate supply chain opacity. Today, we orchestrate seamless air, ocean, and last-mile freight across 220+ countries.
          </Typography>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((v, i) => (
            <Paper key={i} className="p-6 rounded-2xl border border-slate-800 space-y-3 glass-card" sx={{ backgroundColor: '#131D3B' }}>
              <div className="mb-3">{v.icon}</div>
              <Typography variant="h5" className="font-editorial text-xl font-bold text-white">
                {v.title}
              </Typography>
              <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
            </Paper>
          ))}
        </div>

        {/* Growth Timeline */}
        <div className="max-w-4xl mx-auto mb-20">
          <Typography variant="h2" className="font-editorial text-3xl font-bold text-white text-center mb-10">
            16-Year Milestone Journey
          </Typography>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <div key={i} className="p-5 rounded-xl bg-slate-900 border border-slate-800 relative">
                <span className="text-2xl font-bold text-[#C85A32] block font-mono mb-1">{m.year}</span>
                <h4 className="font-bold text-white text-sm mb-2">{m.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div className="max-w-4xl mx-auto mb-20">
          <Typography variant="h2" className="font-editorial text-3xl font-bold text-white text-center mb-10">
            Executive Leadership
          </Typography>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {leadership.map((leader, i) => (
              <Paper key={i} className="p-6 rounded-2xl border border-slate-800 text-center space-y-4 glass-card" sx={{ backgroundColor: '#131D3B' }}>
                <Avatar src={leader.avatar} sx={{ width: 80, height: 80, mx: 'auto', border: '2px solid #C85A32' }} />
                <div>
                  <h4 className="font-editorial text-lg font-bold text-white">{leader.name}</h4>
                  <p className="text-xs text-[#C85A32] font-semibold mt-0.5">{leader.role}</p>
                </div>
              </Paper>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <Paper className="p-8 md:p-12 rounded-2xl border border-slate-800 text-center max-w-4xl mx-auto glass-panel">
          <Typography variant="h3" className="font-editorial text-3xl font-bold text-white mb-4">
            Ready to Partner with ServeWay?
          </Typography>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-8">
            Explore our global logistics hub network or join our growing engineering team building zero-emission freight technology.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="contained"
              onClick={() => navigate('/contact')}
              endIcon={<ArrowForwardIcon />}
              sx={{ backgroundColor: '#C85A32', py: 1.2, px: 3, fontWeight: 700, '&:hover': { backgroundColor: '#B54D27' } }}
            >
              Contact Partnership Desk
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/quote')}
              sx={{ borderColor: 'rgba(255, 255, 255, 0.25)', color: '#FFF', py: 1.2, px: 3, fontWeight: 600, '&:hover': { borderColor: '#C85A32', backgroundColor: 'rgba(200, 90, 50, 0.1)' } }}
            >
              Request Enterprise Quote
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/locations')}
              sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: '#FFF', py: 1.2, px: 3, fontWeight: 600, '&:hover': { borderColor: '#C85A32', backgroundColor: 'rgba(200, 90, 50, 0.1)' } }}
            >
              Explore Hub Locations
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/careers')}
              sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: '#FFF', py: 1.2, px: 3, fontWeight: 600, '&:hover': { borderColor: '#C85A32', backgroundColor: 'rgba(200, 90, 50, 0.1)' } }}
            >
              Join Careers Team
            </Button>
          </div>
        </Paper>
      </Container>
    </div>
  );
};
