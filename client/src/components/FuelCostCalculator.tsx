import { useState, useEffect } from 'react';
import { Fuel, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FuelCostCalculatorProps {
  vehicleMileage?: number;
  onCalculate?: (result: FuelCostResult) => void;
}

interface FuelCostResult {
  dailyCost: number;
  monthlyCost: number;
  yearlyCost: number;
  fuelConsumption: number;
}

export default function FuelCostCalculator({ vehicleMileage = 40, onCalculate }: FuelCostCalculatorProps) {
  const [mileage, setMileage] = useState(vehicleMileage);
  const [dailyDistance, setDailyDistance] = useState(30);
  const [fuelPrice, setFuelPrice] = useState(105);
  const [fuelType, setFuelType] = useState('petrol');
  const [result, setResult] = useState<FuelCostResult | null>(null);

  const fuelPrices = {
    petrol: 105,
    diesel: 95,
    electric: 8, // per unit of electricity
    cng: 85
  };

  const calculateFuelCost = () => {
    if (mileage <= 0 || dailyDistance <= 0) return;

    let dailyFuelConsumption: number;
    let dailyCost: number;

    if (fuelType === 'electric') {
      // For electric vehicles, calculate electricity consumption
      // Assuming average efficiency of 4-5 km per kWh
      const efficiency = 4; // km per kWh
      dailyFuelConsumption = dailyDistance / efficiency; // kWh per day
      dailyCost = dailyFuelConsumption * fuelPrice;
    } else {
      // For petrol/diesel/CNG vehicles
      dailyFuelConsumption = dailyDistance / mileage; // liters per day
      dailyCost = dailyFuelConsumption * fuelPrice;
    }

    const monthlyCost = dailyCost * 30;
    const yearlyCost = dailyCost * 365;

    const calculationResult: FuelCostResult = {
      dailyCost: Math.round(dailyCost * 100) / 100,
      monthlyCost: Math.round(monthlyCost * 100) / 100,
      yearlyCost: Math.round(yearlyCost * 100) / 100,
      fuelConsumption: Math.round(dailyFuelConsumption * 100) / 100
    };

    setResult(calculationResult);
    onCalculate?.(calculationResult);
    console.log('Fuel cost calculated:', calculationResult);
  };

  useEffect(() => {
    calculateFuelCost();
  }, [mileage, dailyDistance, fuelPrice, fuelType]);

  useEffect(() => {
    // Update fuel price when fuel type changes
    setFuelPrice(fuelPrices[fuelType as keyof typeof fuelPrices]);
  }, [fuelType]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getFuelUnit = () => {
    switch (fuelType) {
      case 'electric':
        return 'per kWh';
      case 'cng':
        return 'per kg';
      default:
        return 'per litre';
    }
  };

  const getConsumptionUnit = () => {
    switch (fuelType) {
      case 'electric':
        return 'kWh/day';
      case 'cng':
        return 'kg/day';
      default:
        return 'L/day';
    }
  };

  const getEfficiencyLabel = () => {
    switch (fuelType) {
      case 'electric':
        return 'Efficiency (km/kWh)';
      case 'cng':
        return 'Mileage (km/kg)';
      default:
        return 'Mileage (km/L)';
    }
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Fuel className="h-5 w-5" />
          Fuel Cost Calculator
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Fuel Type */}
        <div className="space-y-2">
          <Label>Fuel Type</Label>
          <Select value={fuelType} onValueChange={setFuelType}>
            <SelectTrigger data-testid="select-fuel-type">
              <SelectValue placeholder="Select fuel type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="petrol">Petrol</SelectItem>
              <SelectItem value="diesel">Diesel</SelectItem>
              <SelectItem value="electric">Electric</SelectItem>
              <SelectItem value="cng">CNG</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Mileage/Efficiency */}
        <div className="space-y-2">
          <Label htmlFor="mileage">{getEfficiencyLabel()}</Label>
          <Input
            id="mileage"
            type="number"
            value={mileage}
            onChange={(e) => setMileage(Number(e.target.value))}
            data-testid="input-mileage"
          />
        </div>

        {/* Daily Distance */}
        <div className="space-y-2">
          <Label htmlFor="daily-distance">Daily Distance (km)</Label>
          <Input
            id="daily-distance"
            type="number"
            value={dailyDistance}
            onChange={(e) => setDailyDistance(Number(e.target.value))}
            data-testid="input-daily-distance"
          />
        </div>

        {/* Fuel Price */}
        <div className="space-y-2">
          <Label htmlFor="fuel-price">Fuel Price (₹ {getFuelUnit()})</Label>
          <Input
            id="fuel-price"
            type="number"
            step="0.1"
            value={fuelPrice}
            onChange={(e) => setFuelPrice(Number(e.target.value))}
            data-testid="input-fuel-price"
          />
        </div>

        {/* Calculate Button */}
        <Button 
          onClick={calculateFuelCost} 
          className="w-full"
          data-testid="button-calculate-fuel-cost"
        >
          <Calculator className="h-4 w-4 mr-2" />
          Calculate Fuel Cost
        </Button>

        {/* Results */}
        {result && (
          <div className="space-y-4 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold text-lg">Cost Breakdown</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Daily Cost</p>
                <p className="text-xl font-bold text-primary" data-testid="text-daily-cost">
                  {formatCurrency(result.dailyCost)}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Monthly Cost</p>
                <p className="text-lg font-semibold" data-testid="text-monthly-cost">
                  {formatCurrency(result.monthlyCost)}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Yearly Cost</p>
                <p className="text-lg font-semibold text-orange-600" data-testid="text-yearly-cost">
                  {formatCurrency(result.yearlyCost)}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Daily Consumption</p>
                <p className="text-lg font-semibold" data-testid="text-daily-consumption">
                  {result.fuelConsumption} {getConsumptionUnit().split('/')[0]}
                </p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-primary/10 rounded-md">
              <p className="text-sm text-primary font-medium">
                💡 Tip: Electric vehicles typically cost 70-80% less to run compared to petrol vehicles!
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}