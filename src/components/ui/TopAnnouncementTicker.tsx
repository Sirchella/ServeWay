import React from 'react';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';

export const TopAnnouncementTicker: React.FC = () => {
  const { t } = useTranslation();
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  const tickerItems = [
    {
      id: 1,
      icon: <CheckCircleIcon className="text-emerald-400 text-xs" />,
      text: t('hero.badge') || 'Worldwide Shipping Network Operational Across 220+ Countries',
    },
    {
      id: 2,
      icon: <WhatsAppIcon className="text-emerald-400 text-xs" />,
      text: '24/7 Global Dispatch Desk • WhatsApp: +1 (443) 962-2122',
      link: 'https://wa.me/14439622122',
    },
    {
      id: 3,
      icon: <LocalShippingIcon className="text-[#C85A32] text-xs" />,
      text: 'Active Fleet: SW Poseidon-IX (Atlantic Corridor) • Est. Arrival Aug 10, 14:00 CET',
    },
    {
      id: 4,
      icon: <EmailIcon className="text-sky-400 text-xs" />,
      text: 'Direct Operations Contact: chicagohq88@gmail.com',
      link: 'mailto:chicagohq88@gmail.com',
    },
  ];

  return (
    <div
      className={`w-full overflow-hidden border-b py-1.5 transition-colors backdrop-blur-md relative z-40 ${
        isDark
          ? 'bg-[#060A18]/80 border-slate-800/80 text-slate-300'
          : 'bg-slate-900/90 border-slate-800 text-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs">
        {/* Left Ticker Label Pill with Live Animated Moving Car Icon (No Green Dot) */}
        <div className="hidden sm:flex items-center gap-2 shrink-0 pr-4 border-r border-slate-800 font-bold uppercase tracking-wider text-[11px] text-[#C85A32]">
          <LocalShippingIcon className="text-[#C85A32] text-base animate-drive-mini inline-block" />
          <span>Live Dispatch Stream</span>
        </div>

        {/* Continuous Sliding Marquee Container */}
        <div className="flex-1 overflow-hidden relative">
          <div className="whitespace-nowrap inline-flex items-center gap-10 animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused] cursor-pointer">
            {tickerItems.concat(tickerItems).map((item, index) => (
              <span key={`${item.id}-${index}`} className="inline-flex items-center gap-2 font-medium">
                {item.icon}
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-slate-200 hover:text-white transition-colors"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
                <span className="text-slate-700 ml-4">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
