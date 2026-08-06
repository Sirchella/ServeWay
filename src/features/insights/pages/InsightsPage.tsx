import React, { useState } from 'react';
import { Container, Typography, Paper, Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloseIcon from '@mui/icons-material/Close';

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
}

const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: '2026 Global Port Telematics Index: Transatlantic Freight Volumes',
    category: 'Maritime Telemetry',
    date: 'Aug 04, 2026',
    readTime: '4 min read',
    summary: 'An analysis of automated container disembarkation velocity across Hamburg, Rotterdam, and New York harbors.',
    content:
      'Recent telematics data indicates a 14% improvement in container turnaround velocity at major transatlantic ports. Automated AI cranes and real-time reefers have reduced container dwell time to under 18 hours on average.',
  },
  {
    id: 'art-2',
    title: 'Urban EV Fleet Mandates: Transitioning Metros to Zero Emissions',
    category: 'EV Fleets',
    date: 'Jul 28, 2026',
    readTime: '6 min read',
    summary: 'How electric delivery vans are reducing urban nitrogen emissions by 85% while meeting strict delivery time windows.',
    content:
      'Metropolitan cities across London, Paris, and Madrid are implementing zero-emission cargo zones. Electric delivery fleets equipped with dynamic routing software are leading the charge for sustainable last-mile logistics.',
  },
  {
    id: 'art-3',
    title: 'IMO 2026 Carbon Taxation Rules: Compliance for Ocean Freight',
    category: 'Trade Regulations',
    date: 'Jul 15, 2026',
    readTime: '5 min read',
    summary: 'Key trade tariff updates and carbon offset calculations for international maritime carriers.',
    content:
      'The International Maritime Organization has enforced updated carbon intensity indicators (CII) for container ships. Ocean carriers are utilizing biofuel blends and satellite telemetry to maintain A-grade efficiency ratings.',
  },
];

export const InsightsPage: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <div className="py-16 bg-linear-to-b from-[#0B132B] via-[#0F1938] to-[#0B132B] min-h-[85vh] relative overflow-hidden">
      {/* Background Page Visual */}
      <div className="absolute top-0 right-0 w-full h-96 bg-cover bg-center opacity-15 pointer-events-none" style={{ backgroundImage: `url('/hero-shipping-bg.png')` }} />

      <Container maxWidth="xl" className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C85A32] font-bold block mb-2">
            Market Intelligence & Trade Reports
          </span>
          <Typography variant="h1" className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            ServeWay Logistics Insights
          </Typography>
          <Typography variant="body1" className="text-slate-300 text-sm sm:text-base">
            Stay informed on international trade regulations, maritime port indexes, and sustainable freight technology.
          </Typography>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {ARTICLES.map((art) => (
            <Paper
              key={art.id}
              className="p-6 rounded-2xl border border-slate-800 flex flex-col justify-between transition-all hover:border-[#C85A32]/60"
              sx={{ backgroundColor: '#131D3B' }}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <Chip label={art.category} size="small" sx={{ bgcolor: 'rgba(200, 90, 50, 0.15)', color: '#FF8C61', fontWeight: 600, fontSize: '0.75rem' }} />
                  <span className="text-xs text-slate-400">{art.readTime}</span>
                </div>

                <Typography variant="h5" className="font-editorial text-xl font-bold text-white mb-2 leading-snug">
                  {art.title}
                </Typography>

                <p className="text-xs text-slate-400 font-mono mb-3">{art.date}</p>

                <p className="text-sm text-slate-300 leading-relaxed mb-4">{art.summary}</p>
              </div>

              <Button
                variant="text"
                onClick={() => setSelectedArticle(art)}
                endIcon={<ArrowForwardIcon fontSize="small" />}
                sx={{ color: '#C85A32', p: 0, justifyContent: 'flex-start', fontWeight: 600 }}
              >
                Read Full Report
              </Button>
            </Paper>
          ))}
        </div>

        {/* Reader Dialog */}
        <Dialog
          open={Boolean(selectedArticle)}
          onClose={() => setSelectedArticle(null)}
          maxWidth="md"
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
          {selectedArticle && (
            <>
              <DialogTitle className="flex justify-between items-center">
                <div>
                  <span className="text-xs text-[#C85A32] font-bold block">{selectedArticle.category} • {selectedArticle.date}</span>
                  <Typography variant="h4" className="font-editorial text-2xl font-bold text-white">
                    {selectedArticle.title}
                  </Typography>
                </div>
                <Button onClick={() => setSelectedArticle(null)} sx={{ color: '#94A3B8', minWidth: 'auto' }}>
                  <CloseIcon />
                </Button>
              </DialogTitle>

              <DialogContent dividers sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                <p className="text-base text-slate-200 leading-relaxed font-sans">{selectedArticle.content}</p>
              </DialogContent>

              <DialogActions>
                <Button onClick={() => setSelectedArticle(null)} variant="contained" sx={{ backgroundColor: '#C85A32' }}>
                  Close Report
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </div>
  );
};
