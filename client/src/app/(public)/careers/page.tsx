import React from 'react';
import type { Metadata } from 'next';
import CareersClient from './CareersClient';
import { fetchAPI } from '@/lib/api';

// Revalidated rather than static, so a role posted in the admin appears here
// without a rebuild, and a deactivated one disappears.
export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: 'https://europackindia.com/careers' },
  title: 'Careers | Europack - Join India\'s Leading Industrial Packaging Team',
  description: 'Build a career at Europack. Powering global logistics through precision packaging. Explore open roles in Engineering, Operations, and Sales across Mumbai and Pune.',
};

export default async function CareersPage() {
  // Fetched on the server so the open roles, and the links to their own pages,
  // are in the HTML a crawler receives.
  let initialJobs = [];
  try {
    const res = await fetchAPI('/jobs?active=true');
    if (res?.success) initialJobs = res.jobs ?? [];
  } catch {
    // The client-side effect in CareersClient still fills the list.
  }
  return <CareersClient initialJobs={initialJobs} />;
}
