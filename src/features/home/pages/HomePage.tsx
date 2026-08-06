import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { TrustStatsSection } from '../components/TrustStatsSection';
import { FeatureHighlights } from '../components/FeatureHighlights';
import { TestimonialsSection } from '../components/TestimonialsSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <TrustStatsSection />
      <FeatureHighlights />
      <TestimonialsSection />
    </div>
  );
};
