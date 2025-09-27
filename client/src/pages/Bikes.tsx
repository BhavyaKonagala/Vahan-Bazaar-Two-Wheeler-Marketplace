import Header from "@/components/Header";
import VehicleGrid from "@/components/VehicleGrid";
import sportsbikeImage from '@assets/generated_images/Sample_sports_bike_product_8a84483a.png';

export default function BikesPage() {
  // Filter for bikes only - todo: remove mock functionality
  const bikes = [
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
      id: 'bike-3',
      name: 'Pulsar NS200',
      brand: 'Bajaj',
      price: 140000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '35 km/l',
      engineSize: '199cc',
    },
    {
      id: 'bike-4',
      name: 'Duke 390',
      brand: 'KTM',
      price: 285000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '25 km/l',
      engineSize: '373cc',
    },
    {
      id: 'bike-5',
      name: 'MT-15',
      brand: 'Yamaha',
      price: 165000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '40 km/l',
      engineSize: '155cc',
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
          <h1 className="text-4xl font-bold mb-4">Motorcycles</h1>
          <p className="text-muted-foreground text-lg">
            Discover our extensive collection of motorcycles from top brands. 
            From sport bikes to cruisers, find your perfect ride.
          </p>
        </div>

        {/* Vehicle Grid */}
        <VehicleGrid
          vehicles={bikes}
          title="All Motorcycles"
          onVehicleClick={(id) => console.log('Bike clicked:', id)}
        />
      </main>
    </div>
  );
}