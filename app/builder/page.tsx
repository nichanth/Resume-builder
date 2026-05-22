'use client';

import { useEffect } from 'react';
import { BuilderShell } from '@/components/builder/BuilderShell';

export default function BuilderPage() {
  useEffect(() => {
    document.body.classList.add('page-builder');
    return () => document.body.classList.remove('page-builder');
  }, []);

  return <BuilderShell />;
}
