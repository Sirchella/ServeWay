import React, { useState } from 'react';
import { Container, Typography, Paper, Button, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  desc: string;
}

const POSITIONS: JobPosition[] = [
  {
    id: 'job-1',
    title: 'Senior Telematics & IoT Systems Engineer',
    department: 'Engineering',
    location: 'Chicago HQ / Remote',
    type: 'Full-Time',
    desc: 'Architect real-time satellite sensor telemetry pipelines for maritime ocean vessels and EV van fleets.',
  },
  {
    id: 'job-2',
    title: 'Global Customs Brokerage Director',
    department: 'Customs & Compliance',
    location: 'Hamburg, Germany',
    type: 'Full-Time',
    desc: 'Lead AEO compliance operations and tariff optimization across EU port terminals.',
  },
  {
    id: 'job-3',
    title: 'EV Urban Fleet Dispatch Manager',
    department: 'Operations',
    location: 'Paris, France',
    type: 'Full-Time',
    desc: 'Optimize same-day electric van dispatch routes and recipient delivery window scheduling.',
  },
  {
    id: 'job-4',
    title: 'International Freight Account Executive',
    department: 'Enterprise Sales',
    location: 'Singapore Regional Hub',
    type: 'Full-Time',
    desc: 'Manage high-volume enterprise cargo supply chain accounts across the Asia-Pacific region.',
  },
];

export const CareersPage: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [applied, setApplied] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setSelectedJob(null);
    }, 4000);
  };

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-careers.png')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            Build the Next Generation of Supply Chains
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Careers at ServeWay Logistics
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            We are hiring engineers, maritime specialists, customs directors, and fleet managers to build zero-emission intelligent freight systems worldwide.
          </Typography>
        </div>

        {/* Positions List */}
        <div className="max-w-4xl mx-auto space-y-4 mb-16">
          {POSITIONS.map((job) => (
            <Paper
              key={job.id}
              className="p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-[#C85A32]/60"
              sx={{ backgroundColor: '#131D3B' }}
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Chip label={job.department} size="small" sx={{ bgcolor: 'rgba(200, 90, 50, 0.15)', color: '#FF8C61', fontWeight: 600, fontSize: '0.75rem' }} />
                  <Chip label={job.type} size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#CBD5E1', fontSize: '0.75rem' }} />
                </div>
                <Typography variant="h5" className="font-editorial text-xl font-bold text-white mb-1">
                  {job.title}
                </Typography>
                <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
                  <LocationOnIcon fontSize="inherit" className="text-sky-400" />
                  {job.location}
                </p>
                <p className="text-sm text-slate-300">{job.desc}</p>
              </div>

              <Button
                variant="contained"
                onClick={() => setSelectedJob(job)}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#C85A32',
                  py: 1.2,
                  px: 3,
                  whiteSpace: 'nowrap',
                  fontWeight: 600,
                  '&:hover': { backgroundColor: '#B54D27' },
                }}
              >
                Apply Now
              </Button>
            </Paper>
          ))}
        </div>

        {/* Application Modal */}
        <Dialog
          open={Boolean(selectedJob)}
          onClose={() => setSelectedJob(null)}
          maxWidth="sm"
          fullWidth
          slotProps={{
            paper: {
              sx: {
                backgroundColor: '#131D3B',
                borderColor: 'rgba(255, 255, 255, 0.12)',
                color: '#F8FAFC',
                borderRadius: 3,
                p: 2,
              },
            },
          }}
        >
          {selectedJob && (
            <>
              <DialogTitle className="flex justify-between items-center pb-2">
                <div>
                  <span className="text-xs text-[#C85A32] font-bold block">{selectedJob.department}</span>
                  <Typography variant="h5" className="font-editorial text-xl font-bold text-white">
                    Apply for {selectedJob.title}
                  </Typography>
                </div>
                <Button onClick={() => setSelectedJob(null)} sx={{ color: '#94A3B8', minWidth: 'auto' }}>
                  <CloseIcon />
                </Button>
              </DialogTitle>

              <DialogContent dividers sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                {applied ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircleIcon className="text-emerald-400 text-5xl" />
                    <h3 className="text-lg font-bold text-white">Application Received!</h3>
                    <p className="text-sm text-slate-300">Our talent acquisition team will review your profile within 48 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleApply} id="career-form" className="space-y-4 pt-2">
                    <TextField fullWidth label="Full Legal Name *" required />
                    <TextField fullWidth label="Email Address *" type="email" required />
                    <TextField fullWidth label="LinkedIn / Portfolio URL" />
                    <TextField fullWidth multiline rows={3} label="Cover Letter Summary *" required />
                  </form>
                )}
              </DialogContent>

              {!applied && (
                <DialogActions className="pt-4">
                  <Button onClick={() => setSelectedJob(null)} sx={{ color: '#94A3B8' }}>
                    Cancel
                  </Button>
                  <Button type="submit" form="career-form" variant="contained" sx={{ backgroundColor: '#C85A32', fontWeight: 600 }}>
                    Submit Candidate Profile
                  </Button>
                </DialogActions>
              )}
            </>
          )}
        </Dialog>
      </Container>
    </div>
  );
};
