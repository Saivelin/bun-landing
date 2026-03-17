import { Navbar } from '@/widgets/navbar';
import { Hero } from '@/widgets/hero';
import { Features } from '@/widgets/features';
import { ForWho } from '@/widgets/for-who';
import { WhyUs } from '@/widgets/why-us';
import { Screenshots } from '@/widgets/screenshots';
import { Pricing } from '@/widgets/pricing';
import { CTA } from '@/widgets/cta';
import { Footer } from '@/widgets/footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <ForWho />
      <WhyUs />
      <Screenshots />
      <Pricing />
      <CTA />
      <Footer />
    </>
  );
}
