import VehicleGrid from '../VehicleGrid';
import sportsbikeImage from '@assets/generated_images/Sample_sports_bike_product_8a84483a.png';
import scooterImage from '@assets/generated_images/Sample_scooter_product_image_024ade78.png';
import electricImage from '@assets/generated_images/Sample_electric_vehicle_image_9aacd312.png';

export default function VehicleGridExample() {
  // Mock data for demonstration - todo: remove mock functionality
  const sampleVehicles = [
    {
      id: 'bike-1',
      name: 'Ninja ZX-10R',
      brand: 'Kawasaki',
      price: 1599000,
      originalPrice: 1699000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '15 km/l',
      engineSize: '998cc',
      isNew: true,
    },
    {
      id: 'scooter-1',
      name: 'Activa 125',
      brand: 'Honda',
      price: 95000,
      image: scooterImage,
      fuelType: 'petrol' as const,
      mileage: '60 km/l',
      engineSize: '125cc',
    },
    {
      id: 'electric-1',
      name: 'iQube Electric',
      brand: 'TVS',
      price: 185000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '75 km/charge',
      isElectric: true,
      isNew: true,
    },
    {
      id: 'bike-2',
      name: 'Royal Enfield Classic 350',
      brand: 'Royal Enfield',
      price: 215000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '35 km/l',
      engineSize: '349cc',
    },
    {
      id: 'scooter-2',
      name: 'Jupiter 125',
      brand: 'TVS',
      price: 88000,
      originalPrice: 95000,
      image: scooterImage,
      fuelType: 'petrol' as const,
      mileage: '55 km/l',
      engineSize: '125cc',
    },
    {
      id: 'electric-2',
      name: 'Chetak Electric',
      brand: 'Bajaj',
      price: 175000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '85 km/charge',
      isElectric: true,
    },
  ];

  return (
    <VehicleGrid
      vehicles={sampleVehicles}
      title="Featured Vehicles"
      onVehicleClick={(id) => console.log('Vehicle clicked:', id)}
    />
  );
}