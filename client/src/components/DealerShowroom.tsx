import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Star, 
  Navigation, 
  Car, 
  Users, 
  Calendar,
  Filter,
  Search,
  ChevronRight,
  Award,
  Shield,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface Dealer {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  website?: string;
  images: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  established: string;
  brands: string[];
  services: string[];
  workingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  totalVehicles: number;
  totalSales: number;
  responseTime: string;
}

interface DealerReview {
  id: string;
  dealerId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  helpful: number;
  serviceType: string;
}

interface DealerInventory {
  id: string;
  dealerId: string;
  vehicleId: string;
  vehicle: {
    name: string;
    brand: string;
    price: string;
    images: string[];
    category: string;
  };
  stockCount: number;
  isAvailable: boolean;
  lastUpdated: string;
}

export default function DealerShowroom() {
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [reviews, setReviews] = useState<DealerReview[]>([]);
  const [inventory, setInventory] = useState<DealerInventory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [brandFilter, setBrandFilter] = useState('all');
  const [selectedDealer, setSelectedDealer] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDealers();
    fetchReviews();
    fetchInventory();
  }, []);

  const fetchDealers = async () => {
    try {
      const mockDealers: Dealer[] = [
        {
          id: 'dealer-1',
          name: 'Royal Enfield Showroom Delhi',
          description: 'Authorized Royal Enfield dealer with complete range of bikes and accessories. Expert service and genuine parts.',
          address: '123 Main Street, Connaught Place',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110001',
          phone: '+91-11-2334-5678',
          email: 'contact@reshowroom.com',
          website: 'www.reshowroom.com',
          images: ['/api/placeholder/600/400', '/api/placeholder/600/400'],
          rating: 4.6,
          reviewCount: 234,
          verified: true,
          established: '2018',
          brands: ['Royal Enfield'],
          services: ['Sales', 'Service', 'Spare Parts', 'Insurance', 'Test Rides'],
          workingHours: {
            weekdays: '9:00 AM - 8:00 PM',
            saturday: '9:00 AM - 8:00 PM',
            sunday: '10:00 AM - 6:00 PM'
          },
          coordinates: { lat: 28.6139, lng: 77.2090 },
          totalVehicles: 45,
          totalSales: 567,
          responseTime: '< 2 hours'
        },
        {
          id: 'dealer-2',
          name: 'Honda Two Wheeler Hub',
          description: 'Premier Honda dealership offering complete range of motorcycles and scooters with excellent after-sales service.',
          address: '456 Ring Road, Lajpat Nagar',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110024',
          phone: '+91-11-4567-8901',
          email: 'info@hondahub.com',
          images: ['/api/placeholder/600/400'],
          rating: 4.4,
          reviewCount: 189,
          verified: true,
          established: '2015',
          brands: ['Honda'],
          services: ['Sales', 'Service', 'Accessories', 'Finance', 'Insurance'],
          workingHours: {
            weekdays: '9:30 AM - 7:30 PM',
            saturday: '9:30 AM - 7:30 PM',
            sunday: 'Closed'
          },
          coordinates: { lat: 28.5672, lng: 77.2423 },
          totalVehicles: 38,
          totalSales: 423,
          responseTime: '< 3 hours'
        }
      ];
      setDealers(mockDealers);
    } catch (error) {
      console.error('Error fetching dealers:', error);
    }
  };

  const fetchReviews = async () => {
    try {
      const mockReviews: DealerReview[] = [
        {
          id: 'review-1',
          dealerId: 'dealer-1',
          userId: 'user-1',
          userName: 'Rajesh Kumar',
          rating: 5,
          title: 'Excellent service and staff',
          content: 'Bought my Continental GT 650 from here. The staff was very knowledgeable and helpful throughout the process.',
          date: '2024-01-20',
          helpful: 12,
          serviceType: 'Purchase'
        },
        {
          id: 'review-2',
          dealerId: 'dealer-1',
          userId: 'user-2',
          userName: 'Priya Sharma',
          rating: 4,
          title: 'Good experience overall',
          content: 'Professional service team. Got my bike serviced here and they explained everything properly.',
          date: '2024-01-18',
          helpful: 8,
          serviceType: 'Service'
        }
      ];
      setReviews(mockReviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const fetchInventory = async () => {
    try {
      const mockInventory: DealerInventory[] = [
        {
          id: 'inv-1',
          dealerId: 'dealer-1',
          vehicleId: 'vehicle-1',
          vehicle: {
            name: 'Royal Enfield Continental GT 650',
            brand: 'Royal Enfield',
            price: '325000',
            images: ['/api/placeholder/400/300'],
            category: 'Bikes'
          },
          stockCount: 5,
          isAvailable: true,
          lastUpdated: '2024-01-25'
        }
      ];
      setInventory(mockInventory);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDealers = dealers.filter(dealer => {
    const matchesSearch = dealer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dealer.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dealer.brands.some(brand => brand.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = locationFilter === 'all' || dealer.city.toLowerCase() === locationFilter;
    const matchesBrand = brandFilter === 'all' || dealer.brands.some(brand => brand.toLowerCase() === brandFilter);
    return matchesSearch && matchesLocation && matchesBrand;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Dealers & Showrooms</h1>
        <p className="text-muted-foreground">Find authorized dealers and showrooms near you</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search dealers, locations, brands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            <SelectItem value="new delhi">New Delhi</SelectItem>
            <SelectItem value="mumbai">Mumbai</SelectItem>
            <SelectItem value="bangalore">Bangalore</SelectItem>
          </SelectContent>
        </Select>
        <Select value={brandFilter} onValueChange={setBrandFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Brand" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Brands</SelectItem>
            <SelectItem value="royal enfield">Royal Enfield</SelectItem>
            <SelectItem value="honda">Honda</SelectItem>
            <SelectItem value="kawasaki">Kawasaki</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dealer List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredDealers.map((dealer) => (
            <Card 
              key={dealer.id} 
              className={`cursor-pointer transition-all ${selectedDealer === dealer.id ? 'ring-2 ring-blue-500' : ''}`}
              onClick={() => setSelectedDealer(dealer.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={dealer.images[0]}
                      alt={dealer.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-lg">{dealer.name}</h3>
                      {dealer.verified && (
                        <Badge variant="default" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < Math.floor(dealer.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">{dealer.rating}</span>
                      <span className="text-sm text-muted-foreground">({dealer.reviewCount} reviews)</span>
                    </div>
                    
                    <div className="space-y-1 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{dealer.address}, {dealer.city}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Car className="h-4 w-4" />
                        <span>{dealer.brands.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>Response time: {dealer.responseTime}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {dealer.services.slice(0, 3).map((service) => (
                        <Badge key={service} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                      {dealer.services.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{dealer.services.length - 3} more
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <span>{dealer.totalVehicles} vehicles</span>
                        <span>{dealer.totalSales} sales</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button size="sm">
                          View Details
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dealer Details Sidebar */}
        <div className="lg:col-span-1">
          {selectedDealer ? (
            <div className="space-y-4 sticky top-6">
              {(() => {
                const dealer = dealers.find(d => d.id === selectedDealer);
                if (!dealer) return null;
                
                return (
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          {dealer.name}
                          {dealer.verified && (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          )}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={dealer.images[0]}
                            alt={dealer.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <p className="text-sm text-muted-foreground">{dealer.description}</p>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>{dealer.address}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{dealer.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{dealer.email}</span>
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div>
                          <h4 className="font-semibold mb-2">Working Hours</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Mon - Fri:</span>
                              <span>{dealer.workingHours.weekdays}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Saturday:</span>
                              <span>{dealer.workingHours.saturday}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Sunday:</span>
                              <span>{dealer.workingHours.sunday}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Button className="w-full">
                            <Navigation className="h-4 w-4 mr-2" />
                            Get Directions
                          </Button>
                          <Button variant="outline" className="w-full">
                            <Calendar className="h-4 w-4 mr-2" />
                            Book Test Ride
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Available Inventory</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {inventory
                            .filter(item => item.dealerId === selectedDealer)
                            .slice(0, 3)
                            .map((item) => (
                              <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                                <div className="w-12 h-12 bg-gray-200 rounded overflow-hidden">
                                  <img
                                    src={item.vehicle.images[0]}
                                    alt={item.vehicle.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{item.vehicle.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {item.stockCount} in stock
                                  </p>
                                </div>
                              </div>
                            ))}
                          <Button variant="outline" size="sm" className="w-full">
                            View All Inventory
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                );
              })()}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-semibold mb-2">Select a Dealer</h3>
                <p className="text-sm text-muted-foreground">
                  Click on a dealer from the list to view details
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}