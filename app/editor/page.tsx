'use client';

import { useEffect } from 'react';
import { EditorShell } from '@/components/editor/EditorShell';

export default function EditorPage() {
  useEffect(() => {
    document.body.classList.add('page-editor');
    return () => document.body.classList.remove('page-editor');
  }, []);

  return <EditorShell />;
}
