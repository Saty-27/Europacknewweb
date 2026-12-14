import ComplianceGuidePage, { buildGuideMetadata } from '@/components/seo/ComplianceGuidePage';

const SLUG = 'ispm-15-certification';

export const metadata = buildGuideMetadata(SLUG);

export default function Page() {
  return <ComplianceGuidePage slug={SLUG} />;
}
