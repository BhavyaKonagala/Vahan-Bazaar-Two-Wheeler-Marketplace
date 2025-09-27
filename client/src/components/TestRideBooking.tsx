import { useState } from 'react';
import { Calendar, Clock, MapPin, User, Phone, Mail, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TestRideBookingProps {
  vehicleName?: string;
  dealershipName?: string;
  onSubmit?: (bookingData: BookingData) => void;
}

interface BookingData {
  customerName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  dealership: string;
  vehicle: string;
  message: string;
}

export default function TestRideBooking({ 
  vehicleName = '', 
  dealershipName = '',
  onSubmit 
}: TestRideBookingProps) {
  const [formData, setFormData] = useState<BookingData>({
    customerName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    dealership: dealershipName,
    vehicle: vehicleName,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const dealerships = [
    'Vahan Bazar Central - Mumbai',
    'Vahan Bazar North - Delhi',
    'Vahan Bazar South - Bangalore',
    'Vahan Bazar West - Pune',
    'Vahan Bazar East - Kolkata'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onSubmit?.(formData);
    console.log('Test ride booking submitted:', formData);
    
    setIsSubmitting(false);
    
    // Show success message
    alert('Test ride booked successfully! We will contact you shortly to confirm the details.');
    
    // Reset form
    setFormData({
      customerName: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      dealership: dealershipName,
      vehicle: vehicleName,
      message: ''
    });
  };

  const handleInputChange = (field: keyof BookingData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Car className="h-5 w-5" />
          Book Test Ride
        </CardTitle>
        {vehicleName && (
          <p className="text-sm text-muted-foreground">
            Experience the <span className="font-semibold">{vehicleName}</span> before you buy
          </p>
        )}
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="h-4 w-4" />
              Personal Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customer-name">Full Name *</Label>
                <Input
                  id="customer-name"
                  value={formData.customerName}
                  onChange={(e) => handleInputChange('customerName', e.target.value)}
                  placeholder="Enter your full name"
                  required
                  data-testid="input-customer-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="pl-10"
                    required
                    data-testid="input-phone"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className="pl-10"
                  required
                  data-testid="input-email"
                />
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Booking Details
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="preferred-date">Preferred Date *</Label>
                <Input
                  id="preferred-date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                  min={today}
                  required
                  data-testid="input-preferred-date"
                />
              </div>

              <div className="space-y-2">
                <Label>Preferred Time *</Label>
                <Select 
                  value={formData.preferredTime} 
                  onValueChange={(value) => handleInputChange('preferredTime', value)}
                >
                  <SelectTrigger data-testid="select-preferred-time">
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {time}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Dealership Location *</Label>
                <Select 
                  value={formData.dealership} 
                  onValueChange={(value) => handleInputChange('dealership', value)}
                >
                  <SelectTrigger data-testid="select-dealership">
                    <SelectValue placeholder="Select dealership" />
                  </SelectTrigger>
                  <SelectContent>
                    {dealerships.map((dealer) => (
                      <SelectItem key={dealer} value={dealer}>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {dealer}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle</Label>
                <Input
                  id="vehicle"
                  value={formData.vehicle}
                  onChange={(e) => handleInputChange('vehicle', e.target.value)}
                  placeholder="Vehicle model"
                  data-testid="input-vehicle"
                />
              </div>
            </div>
          </div>

          {/* Additional Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Additional Requirements (Optional)</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              placeholder="Any specific requirements or questions about the test ride..."
              rows={3}
              data-testid="textarea-message"
            />
          </div>

          {/* Terms and Submit */}
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p>
                By booking a test ride, you agree to our{' '}
                <span className="text-primary cursor-pointer hover:underline">
                  Terms & Conditions
                </span>{' '}
                and{' '}
                <span className="text-primary cursor-pointer hover:underline">
                  Privacy Policy
                </span>
              </p>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting}
              data-testid="button-book-test-ride"
            >
              {isSubmitting ? 'Booking...' : 'Book Test Ride'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}