import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';
import GavelIcon from '@mui/icons-material/Gavel';
import SecurityIcon from '@mui/icons-material/Security';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

export const TermsPage: React.FC = () => {
  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      <Container maxWidth="lg" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            Legal Compliance & Conditions
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Terms of Carriage & Privacy Policy
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            Worldwide shipping standards, cargo declared value insurance liabilities, and international customs compliance protocols.
          </Typography>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Paper className="p-6 rounded-2xl border border-slate-800 glass-card text-center space-y-3" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-rust-500/20 text-[#C85A32] flex items-center justify-center mx-auto">
              <GavelIcon fontSize="large" />
            </div>
            <h3 className="font-bold text-white text-lg">Terms of Service</h3>
            <p className="text-xs text-slate-300">
              Governs all air cargo, maritime ocean freight, and express parcel transport contracts issued by ServeWay Logistics Inc.
            </p>
          </Paper>

          <Paper className="p-6 rounded-2xl border border-slate-800 glass-card text-center space-y-3" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto">
              <SecurityIcon fontSize="large" />
            </div>
            <h3 className="font-bold text-white text-lg">Global Privacy Policy</h3>
            <p className="text-xs text-slate-300">
              Compliant with GDPR, CCPA, and international data protection laws for enterprise shipper accounts and live telematics logs.
            </p>
          </Paper>

          <Paper className="p-6 rounded-2xl border border-slate-800 glass-card text-center space-y-3" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <VerifiedUserIcon fontSize="large" />
            </div>
            <h3 className="font-bold text-white text-lg">Customs Compliance</h3>
            <p className="text-xs text-slate-300">
              Authorized Economic Operator (AEO) certified guidelines for CBP (USA), EU Douanes, and FTZ international trade gates.
            </p>
          </Paper>
        </div>

        <Paper className="p-8 sm:p-10 rounded-3xl border border-slate-800 space-y-6 glass-panel" sx={{ backgroundColor: '#131D3B' }}>
          <Box className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <h4 className="text-xl font-bold text-white font-editorial">1. Scope of Operations & Bill of Lading</h4>
            <p>
              All shipments dispatched through ServeWay Logistics Inc. across 220+ countries and territories are subject to the International Carriage of Goods by Sea Act (COGSA) and the Warsaw/Montreal Conventions for Air Freight.
            </p>

            <h4 className="text-xl font-bold text-white font-editorial pt-4 border-t border-slate-800">2. Declared Value Insurance & Liability</h4>
            <p>
              Unless higher cargo protection value is explicitly declared during rate quotation, standard carrier liability is limited to $25.00 USD per kilogram for air freight and $500.00 USD per container unit for ocean transport.
            </p>

            <h4 className="text-xl font-bold text-white font-editorial pt-4 border-t border-slate-800">3. Telematics & GPS Data Transparency</h4>
            <p>
              ServeWay real-time telemetry streams (including container temperatures, door seal sensor events, and satellite coordinates) are recorded for quality assurance and compliance verification.
            </p>

            <h4 className="text-xl font-bold text-white font-editorial pt-4 border-t border-slate-800">4. Contact & Legal Inquiries</h4>
            <p>
              For legal notices or compliance documentation, contact our corporate legal desk at <a href="mailto:chicagohq88@gmail.com" className="text-[#C85A32] font-semibold hover:underline">chicagohq88@gmail.com</a> or call +1 (443) 962-2122.
            </p>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};
