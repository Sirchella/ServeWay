import React from 'react';
import FlightIcon from '@mui/icons-material/Flight';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';

export const LiveShippingBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-25">
      {/* Background Animated Flight Path Lines */}
      <svg className="absolute w-full h-full stroke-slate-700/40" fill="none">
        {/* Ocean & Land Route Vectors */}
        <path
          d="M -100 150 Q 300 50, 700 250 T 1500 100"
          strokeDasharray="6 6"
          strokeWidth="1.5"
          className="animate-pulse"
        />
        <path
          d="M -50 450 Q 500 350, 1100 550 T 1900 350"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <path
          d="M 100 800 C 400 600, 900 750, 1600 600"
          strokeDasharray="8 8"
          strokeWidth="1.5"
        />
      </svg>

      {/* 1. Flying Cargo Airplane 1 (West to East Flight Corridor) */}
      <div className="absolute top-[12%] animate-flight-east flex items-center gap-1.5 text-sky-400">
        <FlightIcon className="rotate-45 text-2xl drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
        <div className="w-16 h-0.5 bg-linear-to-r from-sky-400/80 to-transparent rounded-full" />
        <span className="text-[10px] font-mono tracking-wider font-bold text-sky-300 bg-sky-950/80 px-1.5 py-0.5 rounded border border-sky-800/60">
          FL-902 (Air Freight)
        </span>
      </div>

      {/* 2. Flying Cargo Airplane 2 (Diagonal Altitude Corridor) */}
      <div className="absolute top-[35%] animate-flight-diagonal flex items-center gap-1.5 text-[#C85A32]">
        <FlightIcon className="rotate-30 text-3xl drop-shadow-[0_0_10px_rgba(200,90,50,0.8)]" />
        <div className="w-24 h-0.5 bg-linear-to-r from-[#C85A32]/80 to-transparent rounded-full" />
        <span className="text-[10px] font-mono tracking-wider font-bold text-[#FF8C61] bg-rust-950/80 px-1.5 py-0.5 rounded border border-[#C85A32]/60">
          SW-702 (Express Air)
        </span>
      </div>

      {/* 3. Moving Cargo Truck 1 (Highway Lane Eastbound) */}
      <div className="absolute top-[68%] animate-drive-east flex items-center gap-2 text-amber-400">
        <LocalShippingIcon className="text-xl drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
        <div className="w-10 h-0.5 bg-linear-to-r from-amber-400 to-transparent" />
        <span className="text-[9px] font-mono font-bold bg-amber-950/80 px-1.5 py-0.5 rounded text-amber-300 border border-amber-800/60">
          EV Truck #402
        </span>
      </div>

      {/* 4. Moving Heavy Freight Truck 2 (Highway Lane Westbound) */}
      <div className="absolute top-[82%] animate-drive-west flex items-center gap-2 text-emerald-400">
        <span className="text-[9px] font-mono font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded text-emerald-300 border border-emerald-800/60">
          Heavy Freight #109
        </span>
        <div className="w-10 h-0.5 bg-linear-to-l from-emerald-400 to-transparent" />
        <LocalShippingIcon className="text-2xl scale-x-[-1] drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
      </div>

      {/* 5. Sailing Maritime Ocean Container Ship */}
      <div className="absolute top-[50%] animate-sail-east flex items-center gap-2 text-[#C85A32]">
        <DirectionsBoatIcon className="text-3xl drop-shadow-[0_0_12px_rgba(200,90,50,0.9)]" />
        <div className="w-20 h-0.75 bg-linear-to-r from-[#C85A32] to-transparent rounded-full" />
        <span className="text-[10px] font-mono font-bold bg-slate-900 px-2 py-0.5 rounded text-[#FF8C61] border border-slate-700">
          Vessel Poseidon IX (Sea Fleet)
        </span>
      </div>

      {/* Radar Pulse Targets */}
      <div className="absolute top-1/4 left-1/3 w-8 h-8 rounded-full border border-sky-400/60 animate-ping" />
      <div className="absolute top-2/3 right-1/4 w-10 h-10 rounded-full border border-[#C85A32]/60 animate-ping" />
    </div>
  );
};
