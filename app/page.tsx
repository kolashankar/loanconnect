import { HeroSection } from './home/components/hero-section';
import { CarouselSection } from './home/components/carousel-section';
import { FeaturesSection } from './home/components/features-section';

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <CarouselSection />
      <FeaturesSection />
    </div>
  );
}
