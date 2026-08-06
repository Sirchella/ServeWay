import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import type { ServiceItem } from '@/types';
import { useAppSelector } from '@/store';

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect }) => {
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const getIcon = (name: string) => {
    switch (name) {
      case 'DirectionsBoat':
        return <DirectionsBoatIcon fontSize="medium" className="text-[#C85A32]" />;
      case 'FlightTakeoff':
        return <FlightTakeoffIcon fontSize="medium" className="text-sky-400" />;
      case 'Warehouse':
        return <WarehouseIcon fontSize="medium" className="text-emerald-400" />;
      case 'LocalShipping':
        return <LocalShippingIcon fontSize="medium" className="text-amber-400" />;
      default:
        return <AssignmentReturnIcon fontSize="medium" className="text-purple-400" />;
    }
  };

  return (
    <Card
      className={`h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 group overflow-hidden ${
        isDark ? 'glass-card' : 'glass-panel-light'
      }`}
      sx={{
        backgroundColor: isDark ? 'rgba(19, 29, 59, 0.75)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(16px)',
        borderColor: service.popular ? '#C85A32' : isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(11, 19, 43, 0.08)',
        borderWidth: service.popular ? 2 : 1,
        position: 'relative',
        '&:hover': {
          borderColor: 'rgba(200, 90, 50, 0.5)',
          boxShadow: isDark
            ? '0 20px 45px -10px rgba(0, 0, 0, 0.6), 0 0 25px -5px rgba(200, 90, 50, 0.25)'
            : '0 20px 40px -10px rgba(0, 0, 0, 0.1)',
        },
      }}
    >
      {/* Service Header Image */}
      {service.image && (
        <div className="relative h-48 overflow-hidden">
          <CardMedia
            component="img"
            image={service.image}
            alt={service.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className={`absolute inset-0 bg-linear-to-t ${isDark ? 'from-[#131D3B] via-[#131D3B]/40' : 'from-white via-white/40'} to-transparent`} />
          
          {service.popular && (
            <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-[#C85A32] text-white shadow-md">
              Most Popular
            </span>
          )}

          <div className={`absolute bottom-3 left-4 p-2 rounded-xl backdrop-blur-md border ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
            {getIcon(service.iconName)}
          </div>
        </div>
      )}

      <CardContent className="p-6 pt-4">
        <Typography variant="h4" className={`font-editorial text-xl font-bold mb-2 group-hover:text-[#C85A32] transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {service.title}
        </Typography>

        <Typography variant="body2" className={`text-xs sm:text-sm leading-relaxed mb-5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {service.description}
        </Typography>

        <div className="space-y-2 mb-4">
          {service.features.map((feat, idx) => (
            <div key={idx} className={`flex items-center gap-2 text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <CheckCircleOutlinedIcon fontSize="inherit" className="text-[#C85A32]" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </CardContent>

      <div className={`px-6 pb-6 border-t mt-auto pt-4 flex items-center justify-between ${isDark ? 'border-slate-800/80' : 'border-slate-200'}`}>
        <div>
          <span className={`text-[11px] block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Est. Transit: {service.transitTime}</span>
          <span className={`text-sm font-bold block ${isDark ? 'text-white' : 'text-slate-900'}`}>{service.basePrice}</span>
        </div>

        <Button
          variant="contained"
          size="small"
          onClick={() => onSelect(service)}
          endIcon={<ArrowForwardIcon fontSize="small" />}
          sx={{
            backgroundColor: '#C85A32',
            py: 1,
            px: 2,
            fontWeight: 600,
            fontSize: '0.8125rem',
            '&:hover': { backgroundColor: '#B54D27' },
          }}
        >
          View Specs
        </Button>
      </div>
    </Card>
  );
};
