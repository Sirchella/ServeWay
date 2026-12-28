import React, { useState } from 'react';
import { Container, Typography, Paper, TextField, InputAdornment, Chip, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import { useTranslation } from 'react-i18next';

interface Hub {
  id: string;
  city: string;
  country: string;
  region: string;
  address: string;
  phone: string;
  email: string;
  specs: {
    terminalSize: string;
    coldStorage: string;
    evChargers: string;
    customsStatus: string;
  };
}

const GLOBAL_HUBS: Hub[] = [
  {
    id: 'hub-ord',
    city: 'Chicago (ORD Terminal)',
    country: 'United States',
    region: 'North America',
    address: '350 N. Michigan Ave & O’Hare Cargo Gate 4, Chicago, IL 60601',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    specs: { terminalSize: '450,000 sq ft', coldStorage: '80,000 cu ft (-20°C to +4°C)', evChargers: '45 DC Fast Chargers', customsStatus: '24/7 On-Site U.S. Customs (CBP)' },
  },
  {
    id: 'hub-ham',
    city: 'Hamburg (HAM Maritime Port)',
    country: 'Germany',
    region: 'Europe',
    address: 'Speicherstadt Block D, Am Sandtorkai 48, 20457 Hamburg',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    specs: { terminalSize: '620,000 sq ft', coldStorage: '120,000 cu ft Reefers', evChargers: '60 EV Fleet Stations', customsStatus: 'AEO Certified EU Customs Gateway' },
  },
  {
    id: 'hub-sin',
    city: 'Singapore (SIN Cargo Gateway)',
    country: 'Singapore',
    region: 'Asia Pacific',
    address: '9 Changi South Street 3, #04-01 Freight Terminal 2, 486361',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    specs: { terminalSize: '510,000 sq ft', coldStorage: '95,000 cu ft Clean Rooms', evChargers: '35 EV Fleet Stations', customsStatus: 'Free Trade Zone (FTZ) Terminal' },
  },
  {
    id: 'hub-cdg',
    city: 'Paris (CDG Express Facility)',
    country: 'France',
    region: 'Europe',
    address: 'Zone de Fret 4, Rue du Cercle, 95700 Roissy-en-France',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    specs: { terminalSize: '380,000 sq ft', coldStorage: '50,000 cu ft Bio-Pharma', evChargers: '50 EV Fleet Stations', customsStatus: 'French Douanes Inspection Desk' },
  },
];

const REGIONS = ['All', 'North America', 'Europe', 'Asia Pacific'];

export const LocationsPage: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');

  const filteredHubs = GLOBAL_HUBS.filter((h) => {
    const matchesRegion = region === 'All' || h.region === region;
    const q = search.toLowerCase();
    const matchesQuery =
      !q ||
      h.city.toLowerCase().includes(q) ||
      h.country.toLowerCase().includes(q) ||
      h.region.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-locations.webp')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            {t('locations.badge')}
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            {t('locations.title')}
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            {t('locations.subtitle')}
          </Typography>
        </div>

        {/* Search & Region Filter */}
        <div className="max-w-xl mx-auto mb-12 space-y-4">
          <TextField
            fullWidth
            placeholder={t('locations.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon className="text-[#C85A32]" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <div className="flex flex-wrap justify-center gap-2">
            {REGIONS.map((reg) => (
              <Chip
                key={reg}
                label={reg}
                onClick={() => setRegion(reg)}
                sx={{
                  bgcolor: region === reg ? '#C85A32' : 'rgba(255,255,255,0.06)',
                  color: '#F8FAFC',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: region === reg ? '#C85A32' : 'rgba(255,255,255,0.12)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Hubs Grid */}
        {filteredHubs.length === 0 ? (
          <Paper className="p-8 rounded-2xl border border-slate-800 text-center max-w-xl mx-auto" sx={{ backgroundColor: '#131D3B' }}>
            <p className="text-slate-300 text-sm">No matching logistics hubs found. Try clearing your search or region filter.</p>
          </Paper>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredHubs.map((hub) => (
            <Paper
              key={hub.id}
              className="p-6 md:p-8 rounded-2xl border border-slate-800 space-y-4 glass-card"
              sx={{ backgroundColor: '#131D3B' }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <Chip label={`${hub.region} • 24/7 Ops`} size="small" sx={{ bgcolor: 'rgba(200, 90, 50, 0.15)', color: '#FF8C61', fontWeight: 600, fontSize: '0.75rem', mb: 1 }} />
                  <h3 className="font-editorial text-2xl font-bold text-white">{hub.city}</h3>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 text-[#C85A32] border border-slate-800">
                  <WarehouseIcon />
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                <p className="flex items-start gap-2">
                  <LocationOnIcon fontSize="small" className="text-[#C85A32] shrink-0 mt-0.5" />
                  <span>{hub.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <WhatsAppIcon fontSize="small" className="text-emerald-400 shrink-0" />
                  <a
                    href={`https://wa.me/${hub.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 font-semibold hover:underline"
                  >
                    {hub.phone} (WhatsApp Dispatch)
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <EmailIcon fontSize="small" className="text-sky-400 shrink-0" />
                  <a href={`mailto:${hub.email}`} className="text-sky-400 font-semibold hover:underline">
                    {hub.email}
                  </a>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800/80 text-xs">
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5">{t('locations.terminalSize')}</span>
                  <span className="font-bold text-white">{hub.specs.terminalSize}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5">{t('locations.evDepots')}</span>
                  <span className="font-bold text-amber-400">{hub.specs.evChargers}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5">Cold-Chain Capacity</span>
                  <span className="font-bold text-sky-300">{hub.specs.coldStorage}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5">{t('locations.customsCompliance')}</span>
                  <span className="font-bold text-emerald-400">{hub.specs.customsStatus}</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  fullWidth
                  component="a"
                  href={`https://wa.me/${hub.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  startIcon={<WhatsAppIcon />}
                  sx={{
                    backgroundColor: '#25D366',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.8125rem',
                    '&:hover': {
                      backgroundColor: '#128C7E',
                    },
                  }}
                >
                  Chat on WhatsApp ({hub.phone})
                </Button>
              </div>
            </Paper>
          ))}
        </div>
        )}
      </Container>
    </div>
  );
};
