import { useState } from 'react';
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NotFound from "@/pages/not-found";

// Import page components
import BikesPage from "@/pages/Bikes";
import ScootersPage from "@/pages/Scooters";
import EVsPage from "@/pages/EVs";
import UsedPage from "@/pages/Used";
import ShowroomPage from "@/pages/Showroom";

// Import all components
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import VehicleGrid from "@/components/VehicleGrid";
import ComparisonTool from "@/components/ComparisonTool";
import EMICalculator from "@/components/EMICalculator";
import FuelCostCalculator from "@/components/FuelCostCalculator";
import TestRideBooking from "@/components/TestRideBooking";

// Import generated images
import heroImage from '@assets/generated_images/Hero_banner_showroom_image_a8c84d3f.png';
import sportsbikeImage from '@assets/generated_images/Sample_sports_bike_product_8a84483a.png';
import scooterImage from '@assets/generated_images/Sample_scooter_product_image_024ade78.png';
import electricImage from '@assets/generated_images/Sample_electric_vehicle_image_9aacd312.png';

// Mock data - todo: remove mock functionality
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
    specs: {
      engine: '998cc, 4-cylinder',
      power: '200 bhp @ 13,200 rpm',
      torque: '114.9 Nm @ 11,400 rpm',
      mileage: '15 km/l',
      fuelCapacity: '17 litres',
      weight: '207 kg',
      topSpeed: '299 km/h',
      transmission: '6-speed manual',
      fuelType: 'petrol' as const
    }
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
    specs: {
      engine: '124cc, Single cylinder',
      power: '8.29 bhp @ 6,500 rpm',
      torque: '10.3 Nm @ 5,000 rpm',
      mileage: '60 km/l',
      fuelCapacity: '5.3 litres',
      weight: '109 kg',
      topSpeed: '85 km/h',
      transmission: 'CVT',
      fuelType: 'petrol' as const
    }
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
    specs: {
      engine: '4.4kW Electric Motor',
      power: '4.4 kW (5.9 bhp)',
      torque: '140 Nm',
      mileage: '75 km/charge',
      fuelCapacity: '4.56 kWh Battery',
      weight: '118 kg',
      topSpeed: '78 km/h',
      transmission: 'Single Speed',
      fuelType: 'electric' as const
    }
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
    specs: {
      engine: '349cc, Single cylinder',
      power: '20.2 bhp @ 6,100 rpm',
      torque: '27 Nm @ 4,000 rpm',
      mileage: '35 km/l',
      fuelCapacity: '13 litres',
      weight: '195 kg',
      topSpeed: '120 km/h',
      transmission: '5-speed manual',
      fuelType: 'petrol' as const
    }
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
    specs: {
      engine: '124.8cc, Single cylinder',
      power: '8.15 bhp @ 6,500 rpm',
      torque: '10.5 Nm @ 5,000 rpm',
      mileage: '55 km/l',
      fuelCapacity: '6 litres',
      weight: '108 kg',
      topSpeed: '85 km/h',
      transmission: 'CVT',
      fuelType: 'petrol' as const
    }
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
    specs: {
      engine: '4kW Electric Motor',
      power: '4 kW (5.4 bhp)',
      torque: '16 Nm',
      mileage: '85 km/charge',
      fuelCapacity: '3 kWh Battery',
      weight: '118 kg',
      topSpeed: '60 km/h',
      transmission: 'Single Speed',
      fuelType: 'electric' as const
    }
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
    specs: {
      engine: '199.5cc, Single cylinder',
      power: '24.5 bhp @ 9,750 rpm',
      torque: '18.5 Nm @ 8,000 rpm',
      mileage: '35 km/l',
      fuelCapacity: '12 litres',
      weight: '154 kg',
      topSpeed: '136 km/h',
      transmission: '6-speed manual',
      fuelType: 'petrol' as const
    }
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
    specs: {
      engine: '124cc, Single cylinder',
      power: '8.7 bhp @ 6,750 rpm',
      torque: '10 Nm @ 5,500 rpm',
      mileage: '50 km/l',
      fuelCapacity: '5.2 litres',
      weight: '102 kg',
      topSpeed: '85 km/h',
      transmission: 'CVT',
      fuelType: 'petrol' as const
    }
  }
];

function HomePage() {
  const [selectedVehicleForBooking, setSelectedVehicleForBooking] = useState('');
  const [comparisonList, setComparisonList] = useState(sampleVehicles.slice(0, 2));

  const handleVehicleClick = (id: string) => {
    const vehicle = sampleVehicles.find(v => v.id === id);
    if (vehicle) {
      setSelectedVehicleForBooking(vehicle.name);
      // Scroll to test ride booking section
      document.getElementById('test-ride-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAuthClick = () => {
    console.log('Auth button clicked - todo: implement authentication');
    alert('Authentication will be implemented in the full application');
  };

  const upcomingLaunches = [
    {
      id: 'launch-1',
      name: 'Honda CB300F',
      brand: 'Honda',
      launchDate: '2025-03-15',
      expectedPrice: '₹2,50,000',
      image: sportsbikeImage
    },
    {
      id: 'launch-2',
      name: 'Ather 450X Pro',
      brand: 'Ather',
      launchDate: '2025-04-20',
      expectedPrice: '₹1,85,000',
      image: electricImage
    },
    {
      id: 'launch-3',
      name: 'Yamaha Aerox 155',
      brand: 'Yamaha',
      launchDate: '2025-05-10',
      expectedPrice: '₹1,45,000',
      image: scooterImage
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header onAuthClick={handleAuthClick} />

      {/* Hero Section */}
      <HeroSection 
        backgroundImage={heroImage}
        onSearch={(query) => console.log('Search:', query)}
        onCategorySelect={(category) => console.log('Category selected:', category)}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Featured Vehicles */}
        <section>
          <VehicleGrid
            vehicles={sampleVehicles}
            title="Featured Vehicles"
            onVehicleClick={handleVehicleClick}
          />
        </section>

        {/* Tools Section */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Vehicle Tools & Calculators</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Make informed decisions with our comprehensive tools. Calculate EMI, fuel costs, 
              and compare vehicles side-by-side.
            </p>
          </div>

          <Tabs defaultValue="emi" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="emi" data-testid="tab-emi">EMI Calculator</TabsTrigger>
              <TabsTrigger value="fuel" data-testid="tab-fuel">Fuel Cost</TabsTrigger>
              <TabsTrigger value="compare" data-testid="tab-compare">Compare</TabsTrigger>
            </TabsList>
            
            <div className="mt-8">
              <TabsContent value="emi" className="flex justify-center">
                <EMICalculator 
                  vehiclePrice={500000}
                  onCalculate={(result) => console.log('EMI calculated:', result)}
                />
              </TabsContent>
              
              <TabsContent value="fuel" className="flex justify-center">
                <FuelCostCalculator 
                  vehicleMileage={40}
                  onCalculate={(result) => console.log('Fuel cost calculated:', result)}
                />
              </TabsContent>
              
              <TabsContent value="compare">
                <ComparisonTool
                  vehicles={comparisonList}
                  onAddVehicle={() => console.log('Add vehicle to comparison')}
                  onRemoveVehicle={(id) => {
                    setComparisonList(prev => prev.filter(v => v.id !== id));
                    console.log('Vehicle removed from comparison:', id);
                  }}
                />
              </TabsContent>
            </div>
          </Tabs>
        </section>

        {/* Upcoming Launches */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Upcoming Launches</h2>
            <p className="text-muted-foreground">
              Stay ahead with the latest vehicle launches and be the first to book
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingLaunches.map((launch) => (
              <Card key={launch.id} className="hover-elevate cursor-pointer">
                <CardContent className="p-0">
                  <img
                    src={launch.image}
                    alt={launch.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{launch.brand}</h3>
                    <p className="text-muted-foreground mb-2">{launch.name}</p>
                    <p className="text-primary font-bold mb-2">{launch.expectedPrice}</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Launch Date: {new Date(launch.launchDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <Button className="w-full" variant="outline">
                      Notify Me
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Test Ride Booking */}
        <section id="test-ride-section" className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Book a Test Ride</h2>
            <p className="text-muted-foreground">
              Experience your dream vehicle before making the decision
            </p>
          </div>

          <div className="flex justify-center">
            <TestRideBooking
              vehicleName={selectedVehicleForBooking}
              dealershipName="Vahan Bazar Central - Mumbai"
              onSubmit={(data) => console.log('Test ride booking:', data)}
            />
          </div>
        </section>

        {/* Features Highlight */}
        <section className="bg-muted rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Why Choose Vahan Bazar?</h2>
            <p className="text-muted-foreground">
              The ultimate platform for buying and selling two-wheelers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Verified Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  All vehicles are thoroughly verified for authenticity and quality
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Best Prices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Competitive pricing with transparent cost breakdowns
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Easy Financing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Quick loan approvals and flexible payment options
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Expert Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Dedicated customer support throughout your journey
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">VB</span>
                </div>
                <span className="font-bold text-lg">Vahan Bazar</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Buy and Sell Bikes in Seconds. The ultimate bike inventory management 
                app for multi-shop vehicle dealerships.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Browse Vehicles</a></li>
                <li><a href="#" className="hover:text-foreground">Sell Your Vehicle</a></li>
                <li><a href="#" className="hover:text-foreground">EMI Calculator</a></li>
                <li><a href="#" className="hover:text-foreground">Compare Vehicles</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>📧 support@vahanbazar.app</p>
                <p>📞 +91 98765 43210</p>
                <p>🌐 www.vahanbazar.app</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Vahan Bazar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/bikes" component={BikesPage} />
      <Route path="/scooters" component={ScootersPage} />
      <Route path="/evs" component={EVsPage} />
      <Route path="/used" component={UsedPage} />
      <Route path="/showroom" component={ShowroomPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;