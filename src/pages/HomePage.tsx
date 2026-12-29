import { AppWalkthrough } from '../components/AppWalkthrough';
import { CityHubsSection } from '../components/CityHubsSection';
import { ComparisonFlow } from '../components/ComparisonFlow';
import { CourierBanner } from '../components/CourierBanner';
import { Hero } from '../components/Hero';
import { ParcelStats } from '../components/ParcelStats';

export function HomePage() {
  return (
    <>
      <Hero />
      <ParcelStats />
      <ComparisonFlow />
      <AppWalkthrough />
      <CityHubsSection />
      <CourierBanner />
    </>
  );
}
