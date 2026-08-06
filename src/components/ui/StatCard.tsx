import React from 'react';
import { Box, Typography } from '@mui/material';

interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ value, label, sublabel, icon }) => {
  return (
    <Box
      className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 group backdrop-blur-md"
      sx={{
        backgroundColor: '#131D3B',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          borderColor: 'rgba(200, 90, 50, 0.4)',
          boxShadow: '0 16px 36px -10px rgba(0, 0, 0, 0.5)',
        },
      }}
    >
      {/* Decorative background glow node */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#C85A32]/10 rounded-full blur-xl group-hover:bg-[#C85A32]/20 transition-all pointer-events-none" />

      <div className="flex items-start justify-between mb-4">
        <Typography
          variant="h3"
          className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-white group-hover:text-[#FF8C61] transition-colors"
        >
          {value}
        </Typography>
        {icon && (
          <div className="p-3 rounded-xl bg-slate-900/90 text-[#C85A32] border border-slate-800 backdrop-blur-sm group-hover:border-[#C85A32]/40 transition-colors">
            {icon}
          </div>
        )}
      </div>

      <Typography variant="subtitle2" className="text-slate-200 font-bold text-base">
        {label}
      </Typography>

      {sublabel && (
        <Typography variant="caption" className="text-slate-400 text-xs block mt-1.5 leading-relaxed">
          {sublabel}
        </Typography>
      )}
    </Box>
  );
};
