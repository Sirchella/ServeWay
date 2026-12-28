import React, { useState } from 'react';
import { Paper, Typography, Tabs, Tab, Box, Button } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import type { OfficeLocation } from '@/types';

const OFFICES: OfficeLocation[] = [
  {
    id: 'na-hq',
    region: 'North America',
    city: 'Chicago HQ',
    country: 'United States',
    address: '350 N. Michigan Avenue, Suite 1800, Chicago, IL 60601',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    hours: 'Mon - Sun: 24/7 (Open All Week)',
  },
  {
    id: 'eu-hub',
    region: 'Europe',
    city: 'Hamburg Maritime Hub',
    country: 'Germany',
    address: 'Speicherstadt Block D, Am Sandtorkai 48, 20457 Hamburg',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    hours: 'Mon - Sun: 24/7 (Open All Week)',
  },
  {
    id: 'ap-hub',
    region: 'Asia Pacific',
    city: 'Singapore Cargo Gateway',
    country: 'Singapore',
    address: '9 Changi South Street 3, #04-01 Freight Terminal 2, 486361',
    phone: '+1 (443) 962-2122',
    email: 'chicagohq88@gmail.com',
    hours: 'Mon - Sun: 24/7 (Open All Week)',
  },
];

export const OfficeLocations: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const selectedOffice = OFFICES[activeTab];

  return (
    <Paper
      elevation={0}
      className="p-6 md:p-8 rounded-2xl border border-slate-800"
      sx={{ backgroundColor: '#131D3B' }}
    >
      <Typography variant="h3" className="font-editorial text-2xl font-bold text-white mb-2">
        Global Hub Offices
      </Typography>
      <Typography variant="body2" className="text-slate-400 text-sm mb-6">
        Visit or contact our regional headquarters and cargo dispatch terminals. Open 24/7 all week long.
      </Typography>

      <Box className="border-b border-slate-800 mb-6">
        <Tabs
          value={activeTab}
          onChange={(_, val) => setActiveTab(val)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            maxWidth: '100%',
            '& .MuiTabs-indicator': { backgroundColor: '#C85A32', height: 3 },
            '& .MuiTab-root': {
              color: '#94A3B8',
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.85rem',
              '&.Mui-selected': { color: '#C85A32' },
            },
          }}
        >
          {OFFICES.map((office) => (
            <Tab key={office.id} label={`${office.city}`} />
          ))}
        </Tabs>
      </Box>

      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <div>
          <span className="text-xs uppercase font-bold text-[#C85A32] block mb-1">
            {selectedOffice.region} Headquarters
          </span>
          <h4 className="text-xl font-bold text-white mb-2">{selectedOffice.city}, {selectedOffice.country}</h4>
        </div>

        <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
          <div className="flex items-start gap-2.5">
            <LocationOnIcon fontSize="small" className="text-[#C85A32] mt-0.5" />
            <span>{selectedOffice.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <WhatsAppIcon fontSize="small" className="text-emerald-400" />
            <a
              href={`https://wa.me/${selectedOffice.phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-semibold hover:underline flex items-center gap-1.5"
            >
              <span>{selectedOffice.phone} (WhatsApp Dispatch)</span>
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <EmailIcon fontSize="small" className="text-sky-400" />
            <a href={`mailto:${selectedOffice.email}`} className="text-sky-400 font-semibold hover:underline">
              {selectedOffice.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <AccessTimeIcon fontSize="small" className="text-amber-400" />
            <span className="font-semibold text-amber-300">{selectedOffice.hours}</span>
          </div>
        </div>

        <div className="pt-2">
          <Button
            fullWidth
            component="a"
            href={`https://wa.me/${selectedOffice.phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            startIcon={<WhatsAppIcon />}
            sx={{
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              fontWeight: 700,
              py: 1.2,
              '&:hover': { backgroundColor: '#128C7E' },
            }}
          >
            Chat on WhatsApp ({selectedOffice.phone})
          </Button>
        </div>
      </div>
    </Paper>
  );
};
