import { useState } from 'react';
import Header from "@/components/Header";
import TestRideBooking from "@/components/TestRideBooking";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock, Star, Navigation } from "lucide-react";

export default function ShowroomPage() {
  const [selectedShowroom, setSelectedShowroom] = useState('');

  // Sample showrooms data - todo: remove mock functionality
  const showrooms = [
    {
      id: 'showroom-1',
      name: 'Vahan Bazar Central Mumbai',
      address: '123 MG Road, Fort, Mumbai - 400001',
      phone: '+91 98765 43210',
      rating: 4.8,
      reviews: 156,
      timing: 'Mon-Sun: 9:00 AM - 8:00 PM',
      services: ['Test Ride', 'Service Center', 'Insurance', 'Financing'],
      brands: ['Honda', 'Bajaj', 'TVS', 'Royal Enfield', 'Kawasaki'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop'
    },
    {
      id: 'showroom-2',
      name: 'Vahan Bazar North Delhi',
      address: '456 CP Rajouri Garden, New Delhi - 110027',
      phone: '+91 98765 43211',
      rating: 4.6,
      reviews: 98,
      timing: 'Mon-Sun: 10:00 AM - 7:00 PM',
      services: ['Test Ride', 'Spare Parts', 'Insurance', 'Accessories'],
      brands: ['Yamaha', 'Suzuki', 'Hero', 'Ather', 'Simple'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop'
    },
    {
      id: 'showroom-3',
      name: 'Vahan Bazar South Bangalore',
      address: '789 Koramangala 4th Block, Bangalore - 560034',
      phone: '+91 98765 43212',
      rating: 4.9,
      reviews: 234,
      timing: 'Mon-Sun: 9:30 AM - 8:30 PM',
      services: ['Test Ride', 'Service Center', 'EV Charging', 'Trade-in'],
      brands: ['Honda', 'TVS', 'Bajaj', 'Ather', 'Revolt'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop'
    },
    {
      id: 'showroom-4',
      name: 'Vahan Bazar West Pune',
      address: '321 Baner Road, Pune - 411045',
      phone: '+91 98765 43213',
      rating: 4.7,
      reviews: 187,
      timing: 'Mon-Sun: 10:00 AM - 8:00 PM',
      services: ['Test Ride', 'Insurance', 'Financing', 'Accessories'],
      brands: ['Royal Enfield', 'KTM', 'Bajaj', 'Honda', 'Yamaha'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop'
    }
  ];

  const handleAuthClick = () => {
    console.log('Auth button clicked');
    alert('Authentication will be implemented in the full application');
  };

  const handleBookTestRide = (showroomName: string) => {
    setSelectedShowroom(showroomName);
    // Scroll to test ride booking section
    document.getElementById('test-ride-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGetDirections = (address: string) => {
    // Open Google Maps with directions
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={handleAuthClick} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Our Showrooms</h1>
          <p className="text-muted-foreground text-lg">
            Visit our showrooms across India for personalized service, test rides, 
            and expert guidance from our team.
          </p>
        </div>

        {/* Showrooms Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {showrooms.map((showroom) => (
            <Card key={showroom.id} className="overflow-hidden">
              <div className="relative">
                <img
                  src={showroom.image}
                  alt={showroom.name}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-primary">
                  <Star className="h-3 w-3 mr-1 fill-current" />
                  {showroom.rating} ({showroom.reviews})
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{showroom.name}</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">{showroom.address}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{showroom.phone}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{showroom.timing}</p>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Services Available</h4>
                  <div className="flex flex-wrap gap-2">
                    {showroom.services.map((service) => (
                      <Badge key={service} variant="secondary" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Brands */}
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Available Brands</h4>
                  <div className="flex flex-wrap gap-2">
                    {showroom.brands.map((brand) => (
                      <Badge key={brand} variant="outline" className="text-xs">
                        {brand}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button 
                    className="flex-1"
                    onClick={() => handleBookTestRide(showroom.name)}
                    data-testid={`button-book-test-ride-${showroom.id}`}
                  >
                    Book Test Ride
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => handleGetDirections(showroom.address)}
                    data-testid={`button-directions-${showroom.id}`}
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Expert Consultation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get personalized recommendations from our experienced sales team 
                based on your needs and budget.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Instant Financing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                On-spot loan approvals with competitive interest rates and 
                flexible payment options.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Complete Documentation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                We handle all paperwork including registration, insurance, 
                and RTO documentation.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Test Ride Booking Section */}
        <section id="test-ride-section" className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Book Your Test Ride</h2>
            <p className="text-muted-foreground">
              Experience your dream vehicle at any of our showrooms
            </p>
          </div>

          <div className="flex justify-center">
            <TestRideBooking
              dealershipName={selectedShowroom}
              onSubmit={(data) => console.log('Test ride booking:', data)}
            />
          </div>
        </section>
      </main>
    </div>
  );
}