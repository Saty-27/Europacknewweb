import React from 'react';
import type { Metadata } from 'next';
import ClientsClient from './ClientsClient';

export const metadata: Metadata = {
  alternates: { canonical: 'https://europackindia.com/clients' },
  title: 'Customers & Testimonials | Europack - Trusted by 3000+ Industry Leaders',
  description: 'Europack is trusted by TATA, Siemens, L&T, Mahindra, and 3000+ manufacturers. Read customer testimonials from Heavy Engineering, Pharma, and Automotive sectors.',
};

export default function ClientsPage() {
  return <ClientsClient />;
}
