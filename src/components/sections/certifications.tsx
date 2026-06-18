import { getCertifications } from '@/lib/certifications';
import CertificationsClient from './certifications-client';

export default async function CertificationsSection() {
  const certifications = await getCertifications({ featuredOnly: true });
  if (certifications.length === 0) return null;
  return <CertificationsClient certifications={certifications} showViewAll />;
}
