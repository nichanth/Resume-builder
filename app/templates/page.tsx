'use client';

import { useEffect } from 'react';
import { GalleryShell } from '@/components/gallery/GalleryShell';

export default function TemplatesPage() {
  useEffect(() => {
    document.body.classList.add('page-gallery');
    return () => document.body.classList.remove('page-gallery');
  }, []);

  return <GalleryShell />;
}
