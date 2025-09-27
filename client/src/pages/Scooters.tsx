import Header from "@/components/Header";
import VehicleGrid from "@/components/VehicleGrid";
import scooterImage from '@assets/generated_images/Sample_scooter_product_image_024ade78.png';

export default function ScootersPage() {
  // Filter for scooters only - todo: remove mock functionality
  const scooters = [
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
      id: 'scooter-3',
      name: 'Access 125',
      brand: 'Suzuki',
      price: 85000,
      image: scooterImage,
      fuelType: 'petrol' as const,
      mileage: '50 km/l',
      engineSize: '125cc',
    },
    {
      id: 'scooter-4',
      name: 'Fascino 125',
      brand: 'Yamaha',
      price: 92000,
      image: scooterImage,
      fuelType: 'petrol' as const,
      mileage: '55 km/l',
      engineSize: '125cc',
    },
    {
      id: 'scooter-5',
      name: 'Vespa VXL 150',
      brand: 'Vespa',
      price: 145000,
      image: scooterImage,
      fuelType: 'petrol' as const,
      mileage: '45 km/l',
      engineSize: '150cc',
    }
  ];

  const handleAuthClick = () => {
    console.log('Auth button clicked');
    alert('Authentication will be implemented in the full application');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={handleAuthClick} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Scooters</h1>
          <p className="text-muted-foreground text-lg">
            Perfect for city commuting and daily rides. Browse our range of 
            fuel-efficient and stylish scooters.
          </p>
        </div>

        {/* Vehicle Grid */}
        <VehicleGrid
          vehicles={scooters}
          title="All Scooters"
          onVehicleClick={(id) => console.log('Scooter clicked:', id)}
        />
      </main>
    </div>
  );
}