'use client';

import { useEffect } from 'react';
import { asset } from '@/lib/site';

// The taste kit's modules rewrite the DOM (the phone sheet, the fragments, the moment, the diagram).
// They load only after React has hydrated the static page, so hydration never meets their changes and
// never throws them away. Order as starter.html: system, motion, layout, diagrams.
const MODULES = ['assets/system.js', 'assets/motion/motion.js', 'assets/layout/layout.js', 'assets/diagrams/mount.js'];

export default function KitScripts() {
  useEffect(() => {
    for (const src of MODULES) {
      const url = asset(src);
      if (document.querySelector(`script[src="${url}"]`)) continue;
      const s = document.createElement('script');
      s.type = 'module';
      s.async = false; // run in insertion order
      s.src = url;
      document.body.append(s);
    }
  }, []);
  return null;
}
