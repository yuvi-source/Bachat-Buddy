'use client';

import { usePathname } from 'next/navigation';
import AICoach from './AICoach';

export default function ConditionalAICoach() {
  const pathname = usePathname();
  
  // Don't show AI Coach on these public pages
  const publicPages = ['/', '/login', '/signup'];
  
  // Only show AI Coach when user is inside the app (authenticated pages)
  if (publicPages.includes(pathname)) {
    return null;
  }
  
  return <AICoach />;
}
