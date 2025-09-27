import Header from "@/components/Header";
import VehicleGrid from "@/components/VehicleGrid";
import electricImage from '@assets/generated_images/Sample_electric_vehicle_image_9aacd312.png';

export default function EVsPage() {
  // Filter for electric vehicles only - todo: remove mock functionality
  const evs = [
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
      id: 'electric-2',
      name: 'Chetak Electric',
      brand: 'Bajaj',
      price: 175000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '85 km/charge',
      isElectric: true,
    },
    {
      id: 'electric-3',
      name: 'Ather 450X',
      brand: 'Ather',
      price: 165000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '70 km/charge',
      isElectric: true,
    },
    {
      id: 'electric-4',
      name: 'Revolt RV400',
      brand: 'Revolt',
      price: 155000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '80 km/charge',
      isElectric: true,
    },
    {
      id: 'electric-5',
      name: 'Simple One',
      brand: 'Simple Energy',
      price: 145000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '90 km/charge',
      isElectric: true,
      isNew: true,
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
          <h1 className="text-4xl font-bold mb-4">Electric Vehicles</h1>
          <p className="text-muted-foreground text-lg">
            Go green with our eco-friendly electric vehicles. Zero emissions, 
            low running costs, and cutting-edge technology.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="text-2xl mb-2">🌱</div>
            <h3 className="font-semibold mb-2">Eco-Friendly</h3>
            <p className="text-sm text-muted-foreground">Zero emissions for cleaner air</p>
          </div>
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <div className="text-2xl mb-2">💰</div>
            <h3 className="font-semibold mb-2">Cost Effective</h3>
            <p className="text-sm text-muted-foreground">70% lower running costs</p>
          </div>
          <div className="text-center p-6 bg-purple-50 rounded-lg">
            <div className="text-2xl mb-2">🔋</div>
            <h3 className="font-semibold mb-2">Advanced Tech</h3>
            <p className="text-sm text-muted-foreground">Smart connectivity features</p>
          </div>
          <div className="text-center p-6 bg-orange-50 rounded-lg">
            <div className="text-2xl mb-2">🔧</div>
            <h3 className="font-semibold mb-2">Low Maintenance</h3>
            <p className="text-sm text-muted-foreground">Minimal service requirements</p>
          </div>
        </div>

        {/* Vehicle Grid */}
        <VehicleGrid
          vehicles={evs}
          title="All Electric Vehicles"
          onVehicleClick={(id) => console.log('EV clicked:', id)}
        />
      </main>
    </div>
  );
}