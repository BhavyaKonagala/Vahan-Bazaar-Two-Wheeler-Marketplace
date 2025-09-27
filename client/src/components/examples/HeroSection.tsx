import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/Hero_banner_showroom_image_a8c84d3f.png';

export default function HeroSectionExample() {
  return (
    <HeroSection
      backgroundImage={heroImage}
      onSearch={(query) => console.log('Search:', query)}
      onCategorySelect={(category) => console.log('Category:', category)}
    />
  );
}