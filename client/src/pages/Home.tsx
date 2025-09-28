import React from 'react';
import HeroSection from '../components/HeroSection';
import VehicleGrid from '../components/VehicleGrid';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection 
        backgroundImage="/attached_assets/generated_images/Hero_banner_showroom_image_a8c84d3f.png"
        onSearch={(query) => console.log('Search:', query)}
        onCategorySelect={(category) => console.log('Category:', category)}
      />
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Featured Vehicles
        </h2>
        <VehicleGrid />
      </div>
    </div>
  );
};

export default HomePage;