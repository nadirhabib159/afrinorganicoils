'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { AfrinLogoLoader } from '@/components/common/AfrinLogoLoader';

function NavigationEvents() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [prevPath, setPrevPath] = useState<string>(pathname || '');

  // Hide loader when route transition finishes
  useEffect(() => {
    if (pathname !== prevPath) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        setPrevPath(pathname || '');
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [pathname, searchParams, prevPath]);

  // Intercept internal link clicks to trigger instant logo loading animation
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (target && target.href && !target.target && !target.hasAttribute('download')) {
        try {
          const url = new URL(target.href);
          const currentUrl = new URL(window.location.href);
          
          if (url.origin === currentUrl.origin && (url.pathname !== currentUrl.pathname || url.search !== currentUrl.search)) {
            setIsLoading(true);
          }
        } catch (err) {
          // Ignore external URLs
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  if (!isLoading) return null;

  return <AfrinLogoLoader label="Loading Page..." fullScreen={true} />;
}

export function PageNavigationLoader() {
  return (
    <Suspense fallback={null}>
      <NavigationEvents />
    </Suspense>
  );
}
