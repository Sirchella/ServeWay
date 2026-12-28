import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Card, CardContent, CardMedia, Button } from '@mui/material';
import DirectionsBoatOutlinedIcon from '@mui/icons-material/DirectionsBoatOutlined';
import FlightTakeoffOutlinedIcon from '@mui/icons-material/FlightTakeoffOutlined';
import WarehouseOutlinedIcon from '@mui/icons-material/WarehouseOutlined';
import ElectricBoltOutlinedIcon from '@mui/icons-material/ElectricBoltOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const FeatureHighlights: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Global Air & Ocean Freight',
      desc: 'FCL & LCL cargo consolidation with real-time maritime telemetry, climate-monitored reefers, and customs duty management.',
      icon: <DirectionsBoatOutlinedIcon fontSize="medium" className="text-[#C85A32]" />,
      image: '/srv-ocean-ship.webp',
      tag: 'International',
    },
    {
      title: 'Priority Express Delivery',
      desc: 'Time-critical air charter and courier dispatches guaranteeing under 48-hour transit between major continent hubs.',
      icon: <FlightTakeoffOutlinedIcon fontSize="medium" className="text-sky-400" />,
      image: '/srv-air-freight.webp',
      tag: 'Urgent Cargo',
    },
    {
      title: 'Automated Smart Warehousing',
      desc: 'Automated high-density storage facilities featuring API-integrated WMS, pick-and-pack robotics, and cold chain locks.',
      icon: <WarehouseOutlinedIcon fontSize="medium" className="text-emerald-400" />,
      image: '/srv-warehouse.webp',
      tag: 'Fulfillment',
    },
    {
      title: 'EV Urban Last-Mile Fleet',
      desc: 'Zero-emission urban electric vans providing quiet, recipient-scheduled final delivery windows in major metropolitan areas.',
      icon: <ElectricBoltOutlinedIcon fontSize="medium" className="text-amber-400" />,
      image: '/srv-ev-van.webp',
      tag: '100% Electric',
    },
  ];

  return (
    <section className="py-20 bg-[#0B132B] relative overflow-hidden">
      <Container maxWidth="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
              Capabilities & Solutions
            </span>
            <Typography variant="h2" className="font-editorial text-3xl sm:text-4xl font-bold text-white">
              End-to-End Logistics Infrastructure
            </Typography>
          </div>
          <Button
            variant="outlined"
            onClick={() => navigate('/services')}
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderColor: 'rgba(255, 255, 255, 0.2)',
              color: '#F8FAFC',
              '&:hover': {
                borderColor: '#C85A32',
                backgroundColor: 'rgba(200, 90, 50, 0.1)',
              },
            }}
          >
            View Full Service Catalog
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <Card
              key={idx}
              className="h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 group cursor-pointer overflow-hidden"
              onClick={() => navigate('/services')}
              sx={{
                backgroundColor: '#131D3B',
                borderColor: 'rgba(255, 255, 255, 0.08)',
                '&:hover': {
                  borderColor: 'rgba(200, 90, 50, 0.4)',
                  boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.5)',
                },
              }}
            >
              {/* Feature Header Image */}
              <div className="relative h-44 overflow-hidden">
                <CardMedia
                  component="img"
                  image={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#131D3B] via-[#131D3B]/40 to-transparent" />
                <span className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-700 backdrop-blur-sm">
                  {item.tag}
                </span>
                <div className="absolute bottom-3 left-4 p-2 rounded-lg bg-slate-900/90 border border-slate-800 backdrop-blur-sm">
                  {item.icon}
                </div>
              </div>

              <CardContent className="p-6 pt-4">
                <Typography
                  variant="h5"
                  className="font-editorial text-xl font-bold text-white mb-3 group-hover:text-[#C85A32] transition-colors"
                >
                  {item.title}
                </Typography>

                <Typography variant="body2" className="text-slate-400 text-sm leading-relaxed mb-4">
                  {item.desc}
                </Typography>
              </CardContent>

              <div className="px-6 pb-6 pt-0 mt-auto">
                <span className="inline-flex items-center text-xs font-semibold text-[#C85A32] group-hover:underline gap-1">
                  Explore Details <ArrowForwardIcon fontSize="inherit" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
