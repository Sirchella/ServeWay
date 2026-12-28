import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNavigate } from 'react-router-dom';
import type { ServiceItem, ServiceTypeKey } from '@/types';

const CATEGORY_TO_QUOTE_SERVICE: Record<ServiceItem['category'], ServiceTypeKey> = {
  freight: 'Freight',
  express: 'Express Delivery',
  warehousing: 'Warehousing',
  lastmile: 'Last-Mile Delivery',
  international: 'Customs Brokerage',
};

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose }) => {
  const navigate = useNavigate();

  if (!service) return null;

  const handleRequestQuote = () => {
    const canonicalService = CATEGORY_TO_QUOTE_SERVICE[service.category] || 'Freight';
    onClose();
    navigate(`/quote?service=${encodeURIComponent(canonicalService)}`);
  };

  return (
    <Dialog
      open={Boolean(service)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#131D3B',
            borderColor: 'rgba(255, 255, 255, 0.12)',
            color: '#F8FAFC',
            borderRadius: 3,
            p: 1,
            overflow: 'hidden',
          },
        },
      }}
    >
      {service.image && (
        <div className="relative h-44 overflow-hidden rounded-t-2xl -mx-3 -mt-3 mb-2">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-[#131D3B] via-transparent to-black/40" />
          <IconButton
            onClick={onClose}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              color: '#FFF',
              bgcolor: 'rgba(0, 0, 0, 0.5)',
              '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.8)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </div>
      )}

      <DialogTitle className="flex justify-between items-center pb-2 pt-1">
        <Typography variant="h5" className="font-editorial text-2xl font-bold text-white">
          {service.title}
        </Typography>
        {!service.image && (
          <IconButton onClick={onClose} sx={{ color: '#94A3B8' }}>
            <CloseIcon />
          </IconButton>
        )}
      </DialogTitle>

      <DialogContent dividers sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
        <Typography variant="body1" className="text-slate-300 text-sm leading-relaxed mb-6">
          {service.description}
        </Typography>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 mb-6 space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span className="text-slate-400">Estimated Transit Window:</span>
            <span className="font-bold text-[#C85A32]">{service.transitTime}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-300">
            <span className="text-slate-400">Baseline Rate Starting:</span>
            <span className="font-bold text-white">{service.basePrice}</span>
          </div>
        </div>

        <Typography variant="subtitle2" className="font-bold text-white mb-3">
          Key Service Standards & Specifications:
        </Typography>

        <div className="space-y-3">
          {service.features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
              <CheckCircleIcon fontSize="small" className="text-[#C85A32] mt-0.5" />
              <span className="leading-snug">{feat}</span>
            </div>
          ))}
        </div>
      </DialogContent>

      <DialogActions className="pt-4 px-6 pb-4">
        <Button onClick={onClose} sx={{ color: '#94A3B8' }}>
          Close
        </Button>
        <Button
          variant="contained"
          onClick={handleRequestQuote}
          endIcon={<ArrowForwardIcon />}
          sx={{
            backgroundColor: '#C85A32',
            py: 1.2,
            px: 3,
            fontWeight: 600,
            '&:hover': { backgroundColor: '#B54D27' },
          }}
        >
          Calculate Quote for {service.title}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
