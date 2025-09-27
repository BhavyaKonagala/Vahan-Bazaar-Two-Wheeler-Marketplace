import { useState } from 'react';
import Header from "@/components/Header";
import VehicleGrid from "@/components/VehicleGrid";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Upload } from "lucide-react";
import sportsbikeImage from '@assets/generated_images/Sample_sports_bike_product_8a84483a.png';
import scooterImage from '@assets/generated_images/Sample_scooter_product_image_024ade78.png';
import electricImage from '@assets/generated_images/Sample_electric_vehicle_image_9aacd312.png';

export default function UsedPage() {
  const [showSellForm, setShowSellForm] = useState(false);

  // Sample used vehicles - todo: remove mock functionality
  const usedVehicles = [
    {
      id: 'used-1',
      name: 'Royal Enfield Classic 350',
      brand: 'Royal Enfield',
      price: 145000,
      originalPrice: 210000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '35 km/l',
      engineSize: '349cc',
    },
    {
      id: 'used-2',
      name: 'Honda Activa 6G',
      brand: 'Honda',
      price: 65000,
      originalPrice: 85000,
      image: scooterImage,
      fuelType: 'petrol' as const,
      mileage: '60 km/l',
      engineSize: '110cc',
    },
    {
      id: 'used-3',
      name: 'Bajaj Pulsar 150',
      brand: 'Bajaj',
      price: 75000,
      originalPrice: 110000,
      image: sportsbikeImage,
      fuelType: 'petrol' as const,
      mileage: '45 km/l',
      engineSize: '149cc',
    },
    {
      id: 'used-4',
      name: 'Ather 450',
      brand: 'Ather',
      price: 95000,
      originalPrice: 135000,
      image: electricImage,
      fuelType: 'electric' as const,
      mileage: '65 km/charge',
      isElectric: true,
    }
  ];

  const handleAuthClick = () => {
    console.log('Auth button clicked');
    alert('Authentication will be implemented in the full application');
  };

  const handleSellSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sell form submitted');
    alert('Thank you! We will contact you within 24 hours to evaluate your vehicle.');
    setShowSellForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={handleAuthClick} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Used Vehicles</h1>
              <p className="text-muted-foreground text-lg">
                Find quality pre-owned bikes and scooters at great prices. 
                All vehicles are verified and come with warranty.
              </p>
            </div>
            <Button 
              onClick={() => setShowSellForm(true)}
              className="flex items-center gap-2"
              data-testid="button-sell-vehicle"
            >
              <Plus className="h-4 w-4" />
              Sell Your Vehicle
            </Button>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 bg-card rounded-lg">
            <div className="text-2xl mb-2">✅</div>
            <h3 className="font-semibold mb-2">Verified Quality</h3>
            <p className="text-sm text-muted-foreground">All vehicles undergo thorough inspection</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg">
            <div className="text-2xl mb-2">🛡️</div>
            <h3 className="font-semibold mb-2">Warranty Included</h3>
            <p className="text-sm text-muted-foreground">6-month warranty on major components</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg">
            <div className="text-2xl mb-2">💳</div>
            <h3 className="font-semibold mb-2">Easy Financing</h3>
            <p className="text-sm text-muted-foreground">Flexible loan options available</p>
          </div>
        </div>

        {/* Vehicle Grid */}
        <VehicleGrid
          vehicles={usedVehicles}
          title="Available Used Vehicles"
          onVehicleClick={(id) => console.log('Used vehicle clicked:', id)}
        />

        {/* Sell Your Vehicle Form Modal */}
        {showSellForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Sell Your Vehicle</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowSellForm(false)}
                    data-testid="button-close-sell-form"
                  >
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSellSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sell-brand">Brand *</Label>
                      <Select required>
                        <SelectTrigger data-testid="select-sell-brand">
                          <SelectValue placeholder="Select brand" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="honda">Honda</SelectItem>
                          <SelectItem value="bajaj">Bajaj</SelectItem>
                          <SelectItem value="tvs">TVS</SelectItem>
                          <SelectItem value="yamaha">Yamaha</SelectItem>
                          <SelectItem value="royal-enfield">Royal Enfield</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sell-model">Model *</Label>
                      <Input
                        id="sell-model"
                        placeholder="e.g., Activa 125"
                        required
                        data-testid="input-sell-model"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sell-year">Year of Purchase *</Label>
                      <Select required>
                        <SelectTrigger data-testid="select-sell-year">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015].map(year => (
                            <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sell-km">Kilometers Driven *</Label>
                      <Input
                        id="sell-km"
                        type="number"
                        placeholder="e.g., 25000"
                        required
                        data-testid="input-sell-km"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sell-price">Expected Price (₹) *</Label>
                      <Input
                        id="sell-price"
                        type="number"
                        placeholder="e.g., 75000"
                        required
                        data-testid="input-sell-price"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sell-location">Location *</Label>
                      <Input
                        id="sell-location"
                        placeholder="e.g., Mumbai, Maharashtra"
                        required
                        data-testid="input-sell-location"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sell-contact">Contact Number *</Label>
                    <Input
                      id="sell-contact"
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      data-testid="input-sell-contact"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sell-description">Vehicle Description</Label>
                    <Textarea
                      id="sell-description"
                      placeholder="Describe the condition, any modifications, service history, etc."
                      rows={3}
                      data-testid="textarea-sell-description"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Upload Photos (Optional)</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop vehicle photos
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowSellForm(false)}
                      className="flex-1"
                      data-testid="button-cancel-sell"
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      className="flex-1"
                      data-testid="button-submit-sell"
                    >
                      Submit for Evaluation
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}