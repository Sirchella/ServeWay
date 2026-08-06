import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../ui/Navbar';
import { Footer } from '../ui/Footer';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B132B] text-slate-100 selection:bg-[#C85A32] selection:text-white">
      <Navbar />
      <main className="grow pt-28.75 sm:pt-31.25">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
