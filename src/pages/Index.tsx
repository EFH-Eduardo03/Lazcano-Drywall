import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Gallery } from '@/components/Gallery';
import { WhyUs } from '@/components/WhyUs';
import { DesertExpertise } from '@/components/DesertExpertise';
import { Testimonials } from '@/components/Testimonials';
import { Process } from '@/components/Process';
import { TextureSamples } from '@/components/TextureSamples';
import { ServiceArea } from '@/components/ServiceArea';
import { FAQ } from '@/components/FAQ';
import { EmergencyCallout } from '@/components/EmergencyCallout';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { StickyPhoneButton } from '@/components/StickyPhoneButton';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <WhyUs />
        <DesertExpertise />
        <Testimonials />
        <Process />
        <TextureSamples />
        <ServiceArea />
        <FAQ />
        <EmergencyCallout />
        <Contact />
      </main>
      <Footer />
      <StickyPhoneButton />
    </div>
  );
};

export default Index;
