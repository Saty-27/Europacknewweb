import ComplianceGuidePage, { buildGuideMetadata } from '@/components/seo/ComplianceGuidePage';

const SLUG = 'what-is-a-fumigation-certificate';

export const metadata = buildGuideMetadata(SLUG);

export default function Page() {
  return <ComplianceGuidePage slug={SLUG} />;
}
