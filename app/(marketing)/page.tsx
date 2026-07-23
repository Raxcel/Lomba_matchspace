import React from 'react';
import { HeroSection } from '../../components/marketing/HeroSection';
import { StatsStrip } from '../../components/marketing/StatsStrip';
import { HowItWorks } from '../../components/marketing/HowItWorks';
import { FeaturesSection } from '../../components/marketing/FeaturesSection';
import { CTASection } from '../../components/marketing/CTASection';

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <HowItWorks />
      <FeaturesSection />
      <CTASection />
    </>
  );
}
