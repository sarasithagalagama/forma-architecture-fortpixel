import { HeroSection } from '@/components/sections/HeroSection';
import { StudioIntroSection } from '@/components/sections/StudioIntroSection';
import { SelectedWorkSection } from '@/components/sections/SelectedWorkSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { JournalPreviewSection } from '@/components/sections/JournalPreviewSection';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StudioIntroSection />
      <SelectedWorkSection />
      <PhilosophySection />
      <ServicesSection />
      <ProcessSection />
      <JournalPreviewSection />
      <ContactCtaSection />
    </>
  );
}
