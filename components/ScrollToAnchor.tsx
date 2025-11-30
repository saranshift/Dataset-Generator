'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToAnchor() {
  const pathname = usePathname();

  useEffect(() => {
    // Only run on home page
    if (pathname !== '/') return;

    // Check if there's a hash in the URL
    const hash = window.location.hash;
    if (hash) {
      // Remove the # and find the element
      const id = hash.substring(1);
      const element = document.getElementById(id);
      
      if (element) {
        // Small delay to ensure page is rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [pathname]);

  return null;
}

