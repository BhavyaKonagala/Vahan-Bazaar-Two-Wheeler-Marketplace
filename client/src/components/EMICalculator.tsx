import { useState, useEffect } from 'react';
import { Calculator, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

interface EMICalculatorProps {
  vehiclePrice?: number;
  onCalculate?: (result: EMIResult) => void;
}

interface EMIResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
  principalAmount: number;
}

export default function EMICalculator({ vehiclePrice = 500000, onCalculate }: EMICalculatorProps) {
  const [price, setPrice] = useState(vehiclePrice);
  const [downPayment, setDownPayment] = useState(100000);
  const [loanTenure, setLoanTenure] = useState([36]); // in months
  const [interestRate, setInterestRate] = useState([12]); // annual percentage
  const [result, setResult] = useState<EMIResult | null>(null);

  const calculateEMI = () => {
    const principal = price - downPayment;
    const monthlyRate = interestRate[0] / 12 / 100;
    const months = loanTenure[0];

    if (principal <= 0 || monthlyRate <= 0 || months <= 0) {
      return;
    }

    // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalPayment = emi * months + downPayment;
    const totalInterest = totalPayment - price;

    const calculationResult: EMIResult = {
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
      principalAmount: principal
    };

    setResult(calculationResult);
    onCalculate?.(calculationResult);
    console.log('EMI calculated:', calculationResult);
  };

  useEffect(() => {
    calculateEMI();
  }, [price, downPayment, loanTenure, interestRate]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const downPaymentPercentage = ((downPayment / price) * 100).toFixed(1);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          EMI Calculator
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Vehicle Price */}
        <div className="space-y-2">
          <Label htmlFor="vehicle-price">Vehicle Price</Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="vehicle-price"
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="pl-10"
              data-testid="input-vehicle-price"
            />
          </div>
        </div>

        {/* Down Payment */}
        <div className="space-y-2">
          <Label htmlFor="down-payment">
            Down Payment ({downPaymentPercentage}%)
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="down-payment"
              type="number"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="pl-10"
              data-testid="input-down-payment"
            />
          </div>
        </div>

        {/* Loan Tenure */}
        <div className="space-y-3">
          <Label>Loan Tenure: {loanTenure[0]} months</Label>
          <Slider
            value={loanTenure}
            onValueChange={setLoanTenure}
            max={84}
            min={12}
            step={6}
            className="w-full"
            data-testid="slider-loan-tenure"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>12 months</span>
            <span>84 months</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="space-y-3">
          <Label>Interest Rate: {interestRate[0]}% per annum</Label>
          <Slider
            value={interestRate}
            onValueChange={setInterestRate}
            max={20}
            min={8}
            step={0.5}
            className="w-full"
            data-testid="slider-interest-rate"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>8%</span>
            <span>20%</span>
          </div>
        </div>

        {/* Calculate Button */}
        <Button 
          onClick={calculateEMI} 
          className="w-full"
          data-testid="button-calculate-emi"
        >
          Calculate EMI
        </Button>

        {/* Results */}
        {result && (
          <div className="space-y-4 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold text-lg">EMI Breakdown</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Monthly EMI</p>
                <p className="text-xl font-bold text-primary" data-testid="text-monthly-emi">
                  {formatCurrency(result.emi)}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total Payment</p>
                <p className="text-lg font-semibold" data-testid="text-total-payment">
                  {formatCurrency(result.totalPayment)}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Loan Amount</p>
                <p className="text-lg font-semibold" data-testid="text-loan-amount">
                  {formatCurrency(result.principalAmount)}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total Interest</p>
                <p className="text-lg font-semibold text-orange-600" data-testid="text-total-interest">
                  {formatCurrency(result.totalInterest)}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}