import { HeroSection } from '../components/HeroSection';
import { CategoryGrid } from '../components/CategoryGrid';
import { NewArrivals } from '../components/NewArrivals';
import { FeaturedCollection } from '../components/FeaturedCollection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <CategoryGrid />
      <NewArrivals />
      <FeaturedCollection />
    </div>
  );
}
