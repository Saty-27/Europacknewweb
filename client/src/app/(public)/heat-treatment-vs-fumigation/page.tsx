import ComplianceGuidePage, { buildGuideMetadata } from '@/components/seo/ComplianceGuidePage';

const SLUG = 'heat-treatment-vs-fumigation';

export const metadata = buildGuideMetadata(SLUG);

export default function Page() {
  return <ComplianceGuidePage slug={SLUG} />;
}
