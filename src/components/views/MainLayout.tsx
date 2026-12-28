import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../ui/Navbar';
import { Footer } from '../ui/Footer';
import { useAppSelector } from '@/store';

export const MainLayout: React.FC = () => {
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  return (
    <div
      className={`min-h-screen flex flex-col selection:bg-[#C85A32] selection:text-white transition-colors ${
        isDark ? 'bg-[#0B132B] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <Navbar />
      <main className="grow pt-28.75 sm:pt-31.25">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
