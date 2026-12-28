import React from 'react';
import { Container, Typography, Paper, Button, Chip } from '@mui/material';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import PublicIcon from '@mui/icons-material/Public';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate, Link } from 'react-router-dom';

export const CustomsServicePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Chip label="International Regulatory Compliance" size="small" sx={{ bgcolor: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', fontWeight: 700, mb: 2 }} />
          <Typography variant="h1" className="font-editorial text-3xl sm:text-5xl font-bold text-white mb-4">
            Customs Clearance & Brokerage
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-base">
            Authorized Economic Operator (AEO) certified customs brokerage, duty draw-backs, and automated tariff classification across 220+ countries.
          </Typography>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <Paper className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl glass-panel">
            <div className="h-72 sm:h-96 w-full relative">
              <img src="/srv-customs.webp" alt="Customs Trade Inspection" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B132B] via-[#0B132B]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">24/7 On-Site CBP & EU Customs Desks</h3>
                  <p className="text-slate-300 text-sm">Automated Electronic Data Interchange (EDI) filing for instant release clearance.</p>
                </div>
                <Button
                  variant="contained"
                  onClick={() => navigate('/contact')}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ backgroundColor: '#C85A32', fontWeight: 700, py: 1.2, px: 3, '&:hover': { backgroundColor: '#B54D27' } }}
                >
                  Consult Customs Officers
                </Button>
              </div>
            </div>
          </Paper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <Paper className="p-8 rounded-2xl border border-slate-800 glass-card space-y-4" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <VerifiedUserIcon fontSize="large" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-white">AEO & C-TPAT Certified Protocols</h3>
            <p className="text-sm text-slate-300">
              Expedited priority clearance queues at U.S. Customs (CBP), EU Douanes, and Singapore Customs FTZ checkpoints with zero port detention penalties.
            </p>
          </Paper>

          <Paper className="p-8 rounded-2xl border border-slate-800 glass-card space-y-4" sx={{ backgroundColor: '#131D3B' }}>
            <div className="w-12 h-12 rounded-xl bg-[#C85A32]/20 text-[#C85A32] flex items-center justify-center">
              <PublicIcon fontSize="large" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-white">HS Code Tariff & Duty Optimization</h3>
            <p className="text-sm text-slate-300">
              Licensed customs brokers audit cargo HS classifications to minimize import duty taxes, claim trade agreement exemptions, and handle duty draw-backs.
            </p>
          </Paper>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button
            component={Link}
            to="/quote?service=Customs%20Brokerage"
            variant="contained"
            sx={{ backgroundColor: '#C85A32', color: '#FFF', fontWeight: 700, py: 1.5, px: 4, fontSize: '0.95rem', '&:hover': { backgroundColor: '#B54D27' } }}
          >
            Calculate Customs Quote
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
            Chat with Customs Broker Desk (+1 443 962-2122)
          </Button>
        </div>
      </Container>
    </div>
  );
};
