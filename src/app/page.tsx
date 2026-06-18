export const revalidate = 0;

import Header from '@/components/header';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ProjectsSection from '@/components/sections/projects';
import SkillsSection from '@/components/sections/skills';
import CertificationsSection from '@/components/sections/certifications';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/footer';
import { PageWrapper } from '@/components/page-wrapper';

export default function Home() {
  return (
    <PageWrapper>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <CertificationsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PageWrapper>
  );
}
