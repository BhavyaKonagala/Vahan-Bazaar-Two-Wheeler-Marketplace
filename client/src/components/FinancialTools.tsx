import { useState } from 'react';
import { Calculator, IndianRupee, Calendar, Percent, TrendingUp, Building, Shield, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface LoanProvider {
  id: string;
  name: string;
  logo: string;
  interestRate: number;
  processingFee: number;
  maxTenure: number;
  minDownPayment: number;
  rating: number;
  approved: boolean;
}

interface InsuranceOption {
  id: string;
  provider: string;
  type: string;
  coverage: string;
  premium: number;
  features: string[];
}

export default function FinancialTools() {
  const [vehiclePrice, setVehiclePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [loanTenure, setLoanTenure] = useState(36);
  const [interestRate, setInterestRate] = useState(10.5);
  const [monthlyIncome, setMonthlyIncome] = useState(50000);
  const [activeTab, setActiveTab] = useState('calculator');

  const loanProviders: LoanProvider[] = [
    {
      id: 'hdfc',
      name: 'HDFC Bank',
      logo: '/api/placeholder/100/50',
      interestRate: 9.5,
      processingFee: 2500,
      maxTenure: 84,
      minDownPayment: 15,
      rating: 4.5,
      approved: true
    },
    {
      id: 'sbi',
      name: 'State Bank of India',
      logo: '/api/placeholder/100/50',
      interestRate: 10.2,
      processingFee: 2000,
      maxTenure: 72,
      minDownPayment: 20,
      rating: 4.3,
      approved: true
    },
    {
      id: 'bajaj',
      name: 'Bajaj Finserv',
      logo: '/api/placeholder/100/50',
      interestRate: 11.0,
      processingFee: 3000,
      maxTenure: 60,
      minDownPayment: 10,
      rating: 4.2,
      approved: false
    }
  ];

  const insuranceOptions: InsuranceOption[] = [
    {
      id: 'comprehensive',
      provider: 'ICICI Lombard',
      type: 'Comprehensive',
      coverage: 'Theft, Accident, Natural Calamity',
      premium: 12500,
      features: ['Zero Depreciation', 'Roadside Assistance', 'Engine Protection']
    },
    {
      id: 'third-party',
      provider: 'Bajaj Allianz',
      type: 'Third Party',
      coverage: 'Third Party Liability Only',
      premium: 4500,
      features: ['Legal Liability Coverage', 'Mandatory Coverage']
    }
  ];

  const calculateEMI = (principal?: number, rate?: number, tenure?: number) => {
    const p = principal || (vehiclePrice - downPayment);
    const r = (rate || interestRate) / (12 * 100);
    const n = tenure || loanTenure;
    if (r === 0) return p / n;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  const calculateInsuranceEMI = (insurancePremium: number) => {
    return Math.round(insurancePremium / 12);
  };

  const totalAmount = calculateEMI() * loanTenure;
  const totalInterest = totalAmount - (vehiclePrice - downPayment);
  const downPaymentPercentage = (downPayment / vehiclePrice) * 100;
  const emiToIncomeRatio = (calculateEMI() / monthlyIncome) * 100;
  const onRoadPrice = Math.round(vehiclePrice * 1.2 + insuranceOptions[0].premium + 15000);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-2">Financial Tools</h1>
        <p className="text-muted-foreground">Calculate EMI, compare loans, insurance, and plan your vehicle purchase</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="calculator">EMI Calculator</TabsTrigger>
          <TabsTrigger value="loans">Loan Comparison</TabsTrigger>
          <TabsTrigger value="insurance">Insurance</TabsTrigger>
          <TabsTrigger value="planner">Purchase Planner</TabsTrigger>
        </TabsList>

        {/* EMI Calculator Tab */}
        <TabsContent value="calculator">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                EMI Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="vehiclePrice" className="flex items-center gap-2">
                      <IndianRupee className="h-4 w-4" />
                      Vehicle Price
                    </Label>
                    <Input
                      id="vehiclePrice"
                      type="number"
                      value={vehiclePrice}
                      onChange={(e) => setVehiclePrice(Number(e.target.value))}
                      className="mt-1"
                    />
                    <Slider
                      value={[vehiclePrice]}
                      onValueChange={(value) => setVehiclePrice(value[0])}
                      min={50000}
                      max={2000000}
                      step={10000}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="downPayment" className="flex items-center gap-2">
                      <IndianRupee className="h-4 w-4" />
                      Down Payment ({downPaymentPercentage.toFixed(1)}%)
                    </Label>
                    <Input
                      id="downPayment"
                      type="number"
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="mt-1"
                    />
                    <Slider
                      value={[downPayment]}
                      onValueChange={(value) => setDownPayment(value[0])}
                      min={0}
                      max={vehiclePrice * 0.9}
                      step={5000}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="loanTenure" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Loan Tenure (months)
                    </Label>
                    <Input
                      id="loanTenure"
                      type="number"
                      value={loanTenure}
                      onChange={(e) => setLoanTenure(Number(e.target.value))}
                      className="mt-1"
                    />
                    <Slider
                      value={[loanTenure]}
                      onValueChange={(value) => setLoanTenure(value[0])}
                      min={6}
                      max={84}
                      step={6}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="interestRate" className="flex items-center gap-2">
                      <Percent className="h-4 w-4" />
                      Interest Rate (% per annum)
                    </Label>
                    <Input
                      id="interestRate"
                      type="number"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="mt-1"
                    />
                    <Slider
                      value={[interestRate]}
                      onValueChange={(value) => setInterestRate(value[0])}
                      min={0}
                      max={20}
                      step={0.1}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">
                        ₹{calculateEMI().toLocaleString()}
                      </div>
                      <div className="text-blue-100">Monthly EMI</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg text-center">
                      <div className="font-semibold text-lg">₹{totalAmount.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Total Amount</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg text-center">
                      <div className="font-semibold text-lg">₹{totalInterest.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Total Interest</div>
                    </div>
                  </div>

                  {/* Payment Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Payment Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Principal Amount:</span>
                        <span className="font-medium">₹{(vehiclePrice - downPayment).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Down Payment:</span>
                        <span className="font-medium">₹{downPayment.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Loan Tenure:</span>
                        <span className="font-medium">{loanTenure} months ({Math.round(loanTenure/12)} years)</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Interest Rate:</span>
                        <span className="font-medium">{interestRate}% per annum</span>
                      </div>
                    </div>
                  </div>

                  {/* Visual representation */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Principal vs Interest</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${totalAmount > 0 ? ((vehiclePrice - downPayment) / totalAmount) * 100 : 0}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Principal: ₹{(vehiclePrice - downPayment).toLocaleString()}</span>
                      <span>Interest: ₹{totalInterest.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button className="w-full">Apply for Loan</Button>
                    <Button variant="outline" className="w-full" onClick={() => setActiveTab('loans')}>Compare Loans</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Loan Comparison Tab */}
        <TabsContent value="loans">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Loan Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loanProviders.map((provider) => {
                  const emi = calculateEMI(vehiclePrice - downPayment, provider.interestRate, loanTenure);
                  const total = emi * loanTenure + provider.processingFee;
                  
                  return (
                    <div key={provider.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-8 bg-gray-100 rounded flex items-center justify-center">
                            <span className="text-xs font-medium">{provider.name.split(' ')[0]}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">{provider.name}</h4>
                            <div className="flex gap-2">
                              <Badge variant={provider.approved ? "default" : "secondary"}>
                                {provider.approved ? "Pre-approved" : "Apply"}
                              </Badge>
                              <div className="flex items-center gap-1">
                                <span className="text-xs">★</span>
                                <span className="text-xs">{provider.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">₹{emi.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Monthly EMI</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Interest Rate:</span>
                          <div className="font-semibold">{provider.interestRate}%</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Processing Fee:</span>
                          <div className="font-semibold">₹{provider.processingFee.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Max Tenure:</span>
                          <div className="font-semibold">{provider.maxTenure} months</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Min Down Payment:</span>
                          <div className="font-semibold">{provider.minDownPayment}%</div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <span className="text-sm">
                          Total Amount: <span className="font-semibold">₹{total.toLocaleString()}</span>
                        </span>
                        <Button size="sm" variant={provider.approved ? "default" : "outline"}>
                          {provider.approved ? "Continue" : "Apply Now"}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Insurance Tab */}
        <TabsContent value="insurance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Insurance Calculator
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {insuranceOptions.map((option) => (
                    <Card key={option.id} className="border">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-lg">{option.type}</h4>
                            <p className="text-sm text-gray-600">{option.provider}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">₹{option.premium.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">Annual Premium</div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-sm font-medium mb-2">Coverage:</p>
                          <p className="text-sm text-gray-600">{option.coverage}</p>
                        </div>

                        <div className="mb-4">
                          <p className="text-sm font-medium mb-2">Features:</p>
                          <div className="space-y-1">
                            {option.features.map((feature, index) => (
                              <div key={index} className="flex items-center gap-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm">Monthly Premium:</span>
                            <span className="font-semibold">₹{calculateInsuranceEMI(option.premium).toLocaleString()}</span>
                          </div>
                          <Button className="w-full">
                            Get Quote
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Purchase Planner Tab */}
        <TabsContent value="planner">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Complete Purchase Planner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Cost Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-4">Cost Breakdown</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Vehicle Price:</span>
                        <span className="font-medium">₹{vehiclePrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Insurance (Annual):</span>
                        <span className="font-medium">₹{insuranceOptions[0].premium.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Registration:</span>
                        <span className="font-medium">₹{Math.round(vehiclePrice * 0.12).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Road Tax:</span>
                        <span className="font-medium">₹{Math.round(vehiclePrice * 0.08).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Extended Warranty:</span>
                        <span className="font-medium">₹15,000</span>
                      </div>
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-bold">
                          <span>On-Road Price:</span>
                          <span>₹{onRoadPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4">Monthly Expenses</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>EMI:</span>
                        <span className="font-medium">₹{calculateEMI().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Insurance:</span>
                        <span className="font-medium">₹{calculateInsuranceEMI(insuranceOptions[0].premium).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fuel (Estimated):</span>
                        <span className="font-medium">₹3,500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Maintenance:</span>
                        <span className="font-medium">₹1,200</span>
                      </div>
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-bold">
                          <span>Total Monthly Cost:</span>
                          <span>₹{(calculateEMI() + calculateInsuranceEMI(insuranceOptions[0].premium) + 3500 + 1200).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Affordability Check */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Affordability Check</h4>
                  <div className="space-y-3">
                    <div>
                      <Label>Monthly Income</Label>
                      <Input 
                        type="number" 
                        value={monthlyIncome}
                        onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                        placeholder="Enter your monthly income" 
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>EMI to Income Ratio:</span>
                        <span className={`font-medium ${emiToIncomeRatio > 20 ? 'text-red-600' : 'text-green-600'}`}>
                          {emiToIncomeRatio.toFixed(1)}%
                        </span>
                      </div>
                      <Progress 
                        value={Math.min(emiToIncomeRatio, 100)} 
                        className={`h-2 ${emiToIncomeRatio > 20 ? 'bg-red-100' : 'bg-green-100'}`}
                      />
                      <p className="text-sm text-gray-600">
                        Recommended: EMI should not exceed 20% of monthly income
                        {emiToIncomeRatio > 20 && (
                          <span className="text-red-600 block">⚠️ Consider increasing down payment or reducing loan amount</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="flex-1">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Apply for Loan
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Save Calculation
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Share Plan
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}