import React from 'react';
import { Container, Typography } from '@mui/material';
import { ContactForm } from '../components/ContactForm';
import { OfficeLocations } from '../components/OfficeLocations';
import { FaqAccordion } from '../components/FaqAccordion';

export const ContactPage: React.FC = () => {
  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-contact.webp')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            24/7 Global Dispatch & Support
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Contact ServeWay Operations
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            Reach our regional logistics hubs in Chicago, Hamburg, or Singapore for custom freight quotes and account support.
          </Typography>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <OfficeLocations />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <FaqAccordion />
        </div>
      </Container>
    </div>
  );
};
