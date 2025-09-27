import { useState } from 'react';
import { X, Plus, BarChart3, Fuel, Zap, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Vehicle {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  specs: {
    engine: string;
    power: string;
    torque: string;
    mileage: string;
    fuelCapacity: string;
    weight: string;
    topSpeed: string;
    transmission: string;
    fuelType: 'petrol' | 'electric' | 'diesel';
  };
}

interface ComparisonToolProps {
  vehicles?: Vehicle[];
  onAddVehicle?: () => void;
  onRemoveVehicle?: (id: string) => void;
}

export default function ComparisonTool({ 
  vehicles = [], 
  onAddVehicle, 
  onRemoveVehicle 
}: ComparisonToolProps) {
  const [compareList, setCompareList] = useState<Vehicle[]>(vehicles);

  const handleRemoveVehicle = (id: string) => {
    setCompareList(prev => prev.filter(v => v.id !== id));
    onRemoveVehicle?.(id);
    console.log('Vehicle removed from comparison:', id);
  };

  const handleAddVehicle = () => {
    onAddVehicle?.();
    console.log('Add vehicle clicked');
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getFuelIcon = (fuelType: string) => {
    return fuelType === 'electric' ? <Zap className="h-4 w-4" /> : <Fuel className="h-4 w-4" />;
  };

  const specRows = [
    { key: 'engine', label: 'Engine' },
    { key: 'power', label: 'Power' },
    { key: 'torque', label: 'Torque' },
    { key: 'mileage', label: 'Mileage' },
    { key: 'fuelCapacity', label: 'Fuel Capacity' },
    { key: 'weight', label: 'Weight' },
    { key: 'topSpeed', label: 'Top Speed' },
    { key: 'transmission', label: 'Transmission' }
  ];

  if (compareList.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="py-12 text-center">
          <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No vehicles to compare</h3>
          <p className="text-muted-foreground mb-4">
            Add vehicles to your comparison list to see detailed side-by-side specifications
          </p>
          <Button onClick={handleAddVehicle} data-testid="button-add-first-vehicle">
            <Plus className="h-4 w-4 mr-2" />
            Add Vehicle to Compare
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Vehicle Comparison ({compareList.length})
            </span>
            {compareList.length < 4 && (
              <Button 
                variant="outline" 
                onClick={handleAddVehicle}
                data-testid="button-add-vehicle"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Vehicle
              </Button>
            )}
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* Vehicle Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
            {compareList.map((vehicle) => (
              <Card key={vehicle.id} className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6 rounded-full bg-background/80 hover:bg-background"
                  onClick={() => handleRemoveVehicle(vehicle.id)}
                  data-testid={`button-remove-${vehicle.id}`}
                >
                  <X className="h-3 w-3" />
                </Button>

                <CardContent className="p-4">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-32 object-cover rounded-md mb-3"
                    data-testid={`img-compare-${vehicle.id}`}
                  />
                  <h4 className="font-semibold text-sm mb-1">{vehicle.brand}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{vehicle.name}</p>
                  <p className="font-bold text-primary" data-testid={`text-compare-price-${vehicle.id}`}>
                    {formatPrice(vehicle.price)}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    {getFuelIcon(vehicle.specs.fuelType)}
                    <span className="text-xs text-muted-foreground">
                      {vehicle.specs.mileage}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Specifications Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-40">
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Specifications
                    </div>
                  </TableHead>
                  {compareList.map((vehicle) => (
                    <TableHead key={vehicle.id} className="text-center min-w-48">
                      <div className="text-center">
                        <p className="font-semibold">{vehicle.brand}</p>
                        <p className="text-xs text-muted-foreground font-normal">{vehicle.name}</p>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {specRows.map((spec) => (
                  <TableRow key={spec.key}>
                    <TableCell className="font-medium">{spec.label}</TableCell>
                    {compareList.map((vehicle) => (
                      <TableCell key={vehicle.id} className="text-center">
                        {vehicle.specs[spec.key as keyof typeof vehicle.specs]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 mt-6 pt-6 border-t">
            <Button 
              variant="outline"
              data-testid="button-print-comparison"
            >
              Print Comparison
            </Button>
            <Button 
              variant="outline"
              data-testid="button-share-comparison"
            >
              Share Comparison
            </Button>
            <Button 
              data-testid="button-book-test-rides"
            >
              Book Test Rides
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}