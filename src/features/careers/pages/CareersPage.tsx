import React, { useState } from 'react';
import axios from 'axios';
import { Container, Typography, Paper, Button, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField, InputAdornment } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { useTranslation } from 'react-i18next';
import { isSupabaseConfigured, sbInsert } from '@/lib/supabaseRest';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  desc: string;
  responsibilities: string[];
}

const POSITIONS: JobPosition[] = [
  {
    id: 'job-1',
    title: 'Senior Telematics & IoT Systems Engineer',
    department: 'Engineering',
    location: 'Chicago HQ / Remote',
    type: 'Full-Time',
    desc: 'Architect real-time satellite sensor telemetry pipelines for maritime ocean vessels and EV van fleets.',
    responsibilities: [
      'Design low-latency MQTT/WebSocket ingestion pipelines for 10,000+ active reefers.',
      'Build anomaly detection alerts for cold-chain temperature excursions.',
    ],
  },
  {
    id: 'job-2',
    title: 'Global Customs Brokerage Director',
    department: 'Customs & Compliance',
    location: 'Hamburg, Germany',
    type: 'Full-Time',
    desc: 'Lead AEO compliance operations and tariff optimization across EU port terminals.',
    responsibilities: [
      'Oversee 24/7 EU Douanes & CBP pre-arrival electronic customs filings.',
      'Maintain AEO and C-TPAT audit readiness across European hubs.',
    ],
  },
  {
    id: 'job-3',
    title: 'EV Urban Fleet Dispatch Manager',
    department: 'Operations',
    location: 'Paris, France',
    type: 'Full-Time',
    desc: 'Optimize same-day electric van dispatch routes and recipient delivery window scheduling.',
    responsibilities: [
      'Manage 50+ zero-emission urban delivery vehicles and DC fast-charging schedules.',
      'Achieve 99.4% on-time SLA across metropolitan delivery zones.',
    ],
  },
  {
    id: 'job-4',
    title: 'International Freight Account Executive',
    department: 'Enterprise Sales',
    location: 'Singapore Regional Hub',
    type: 'Full-Time',
    desc: 'Manage high-volume enterprise cargo supply chain accounts across the Asia-Pacific region.',
    responsibilities: [
      'Structure multi-modal FCL/LCL and air charter contracts for Fortune 500 shippers.',
      'Collaborate with solutions architects on ERP/WMS API integrations.',
    ],
  },
];

const DEPARTMENTS = ['All', 'Engineering', 'Customs & Compliance', 'Operations', 'Enterprise Sales'];

export const CareersPage: React.FC = () => {
  const { t } = useTranslation();
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [appliedRef, setAppliedRef] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    portfolio: '',
    coverLetter: '',
    resumeName: '',
  });

  const filteredPositions = POSITIONS.filter((job) => {
    const matchesDept = department === 'All' || job.department === department;
    const q = search.toLowerCase();
    const matchesQuery =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q) ||
      job.desc.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  const handleCloseModal = () => {
    setSelectedJob(null);
    setAppliedRef(null);
    setFormState({ fullName: '', email: '', portfolio: '', coverLetter: '', resumeName: '' });
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    let refId = `SWA-${Math.floor(100000 + Math.random() * 900000)}`;
    if (selectedJob) {
      const appObj = { refId, jobId: selectedJob.id, jobTitle: selectedJob.title, ...formState, submittedAt: new Date().toISOString() };
      if (isSupabaseConfigured()) {
        try {
          await sbInsert('applications', { ref_id: refId, data: appObj });
        } catch {
          // ignore
        }
      } else {
        try {
          const res = await axios.post<{ refId: string }>(
            '/api/applications',
            { jobId: selectedJob.id, jobTitle: selectedJob.title, ...formState },
            { timeout: 2500 }
          );
          if (res.data?.refId) refId = res.data.refId;
        } catch {
          // Fallback to localStorage when backend is offline
        }
      }
    }
    if (typeof window !== 'undefined' && selectedJob) {
      try {
        const existing = JSON.parse(localStorage.getItem('serveway_job_applications') || '[]');
        existing.unshift({ refId, jobId: selectedJob.id, jobTitle: selectedJob.title, ...formState, submittedAt: new Date().toISOString() });
        localStorage.setItem('serveway_job_applications', JSON.stringify(existing.slice(0, 20)));
      } catch {
        // ignore storage errors
      }
    }
    setAppliedRef(refId);
  };

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/pg-careers.webp')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            {t('careers.badge')}
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('careers.title')}
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            {t('careers.subtitle')}
          </Typography>
        </div>

        {/* Search & Department Filters */}
        <div className="max-w-4xl mx-auto mb-8 space-y-4">
          <TextField
            fullWidth
            placeholder="Search roles by title, city, or skill..."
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
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => (
              <Chip
                key={dept}
                label={dept}
                onClick={() => setDepartment(dept)}
                sx={{
                  bgcolor: department === dept ? '#C85A32' : 'rgba(255,255,255,0.06)',
                  color: '#F8FAFC',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: department === dept ? '#C85A32' : 'rgba(255,255,255,0.12)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Positions List */}
        <div className="max-w-4xl mx-auto space-y-4 mb-16">
          {filteredPositions.length === 0 ? (
            <Paper className="p-8 rounded-2xl border border-slate-800 text-center" sx={{ backgroundColor: '#131D3B' }}>
              <p className="text-slate-300 text-sm">No open roles match your filter. Try selecting "All" departments.</p>
            </Paper>
          ) : (
            filteredPositions.map((job) => (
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
                  {t('careers.applyNow')}
                </Button>
              </Paper>
            ))
          )}
        </div>

        {/* Application Modal */}
        <Dialog
          open={Boolean(selectedJob)}
          onClose={handleCloseModal}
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
                  <span className="text-xs text-[#C85A32] font-bold block">{selectedJob.department} • {selectedJob.location}</span>
                  <Typography variant="h5" className="font-editorial text-xl font-bold text-white">
                    {t('careers.applyTitle')} {selectedJob.title}
                  </Typography>
                </div>
                <Button onClick={handleCloseModal} aria-label="Close modal" sx={{ color: '#94A3B8', minWidth: 'auto' }}>
                  <CloseIcon />
                </Button>
              </DialogTitle>

              <DialogContent dividers sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                {appliedRef ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircleIcon className="text-emerald-400 text-5xl" />
                    <h3 className="text-lg font-bold text-white">{t('careers.receivedTitle')}</h3>
                    <p className="text-xs font-mono text-[#C85A32]">Reference ID: {appliedRef}</p>
                    <p className="text-sm text-slate-300">{t('careers.receivedSub')}</p>
                  </div>
                ) : (
                  <div className="space-y-4 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1">
                      <span className="font-bold text-white block">Key Responsibilities:</span>
                      <ul className="list-disc ps-4 space-y-1 m-0">
                        {selectedJob.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <form onSubmit={handleApply} id="career-form" className="flex flex-col gap-4">
                      <TextField
                        fullWidth
                        label={t('careers.fullName')}
                        required
                        value={formState.fullName}
                        onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      />
                      <TextField
                        fullWidth
                        label={t('careers.email')}
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                      <TextField
                        fullWidth
                        label={t('careers.linkedin')}
                        value={formState.portfolio}
                        onChange={(e) => setFormState({ ...formState, portfolio: e.target.value })}
                      />
                      <div>
                        <Button
                          component="label"
                          variant="outlined"
                          startIcon={<UploadFileIcon />}
                          sx={{ borderColor: 'rgba(255,255,255,0.2)', color: '#E2E8F0', textTransform: 'none' }}
                        >
                          {formState.resumeName ? `CV: ${formState.resumeName}` : 'Attach Resume / CV (PDF, DOC)'}
                          <input
                            type="file"
                            hidden
                            accept=".pdf,.doc,.docx"
                            onChange={(e) =>
                              setFormState({ ...formState, resumeName: e.target.files?.[0]?.name || '' })
                            }
                          />
                        </Button>
                      </div>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label={t('careers.coverLetter')}
                        required
                        value={formState.coverLetter}
                        onChange={(e) => setFormState({ ...formState, coverLetter: e.target.value })}
                      />
                    </form>
                  </div>
                )}
              </DialogContent>

              <DialogActions className="pt-4">
                {appliedRef ? (
                  <Button onClick={handleCloseModal} variant="contained" sx={{ backgroundColor: '#C85A32', fontWeight: 600 }}>
                    Done
                  </Button>
                ) : (
                  <>
                    <Button onClick={handleCloseModal} sx={{ color: '#94A3B8' }}>
                      {t('careers.cancel')}
                    </Button>
                    <Button type="submit" form="career-form" variant="contained" sx={{ backgroundColor: '#C85A32', fontWeight: 600 }}>
                      {t('careers.submitCandidate')}
                    </Button>
                  </>
                )}
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </div>
  );
};
