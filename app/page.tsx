'use client';

import { useEffect, useState } from 'react';
import { Nav } from '@/components/landing/Nav';
import { Hero } from '@/components/landing/Hero';
import { Logos } from '@/components/landing/Logos';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { LandingTemplates } from '@/components/landing/LandingTemplates';
import { Pricing } from '@/components/landing/Pricing';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';
import { PALETTES } from '@/lib/constants';

export default function LandingPage() {
  const palette = PALETTES['cyan-violet'];

  useEffect(() => {
    document.body.classList.add('page-landing');
    const r = document.documentElement;
    r.style.setProperty('--accent', palette.accent);
    r.style.setProperty('--accent-glow', palette.accentGlow);
    r.style.setProperty('--accent-2', palette.accent2);
    r.style.setProperty('--accent-2-glow', palette.accent2Glow);
    r.style.setProperty('--grain', '0.06');
    return () => document.body.classList.remove('page-landing');
  }, [palette]);

  const headline = 'Your Resume.\nDesigned by AI.\nHired by Humans.';

  return (
    <>
      <Nav />
      <Hero headline={headline} />
      <Logos />
      <HowItWorks />
      <LandingTemplates />
      <Pricing />
      <FinalCTA />
      <Footer />
    </>
  );
}
