import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'wouter';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Star, 
  MapPin, 
  Phone, 
  Calendar, 
  Fuel, 
  Gauge, 
  Settings, 
  Award,
  Shield,
  Clock,
  Camera,
  ChevronLeft,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  BookOpen,
  Calculator
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import TestRideBooking from './TestRideBooking';
import EMICalculator from './EMICalculator';
import ComparisonTool from './ComparisonTool';

interface Vehicle {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: string;
  originalPrice?: string;
  category: string;
  type: string;
  fuelType: string;
  engine: string;
  mileage: string;
  topSpeed: number;
  power: string;
  torque: string;
  transmission: string;
  images: string[];
  features: string[];
  colors: string[];
  specifications: Record<string, string>;
  isAvailable: boolean;
  isPopular: boolean;
  isFeatured: boolean;
  dealerId: string;
  rating: string;
  reviewCount: number;
}

interface Dealer {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  email?: string;
  rating: string;
  reviewCount: number;
  isVerified: boolean;
}

interface Review {
  id: string;
  userId: string;
  vehicleId: string;
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  helpfulCount: number;
  createdAt: string;
}

export default function VehicleDetailPage() {
  const { id } = useParams();
  const [location, navigate] = useLocation();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [dealer, setDealer] = useState<Dealer | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [similarVehicles, setSimilarVehicles] = useState<Vehicle[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showTestRideModal, setShowTestRideModal] = useState(false);
  const [showEMIModal, setShowEMIModal] = useState(false);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchVehicleDetails(id);
    }
  }, [id]);

  const fetchVehicleDetails = async (vehicleId: string) => {
    try {
      setLoading(true);
      
      // Fetch vehicle details
      const vehicleResponse = await fetch(`/api/vehicles/${vehicleId}`);
      const vehicleData = await vehicleResponse.json();
      setVehicle(vehicleData);
      setSelectedColor(vehicleData.colors?.[0] || '');

      // Fetch dealer details
      if (vehicleData.dealerId) {
        const dealerResponse = await fetch(`/api/dealers/${vehicleData.dealerId}`);
        const dealerData = await dealerResponse.json();
        setDealer(dealerData);
      }

      // Fetch reviews
      const reviewsResponse = await fetch(`/api/vehicles/${vehicleId}/reviews`);
      const reviewsData = await reviewsResponse.json();
      setReviews(reviewsData);

      // Fetch similar vehicles
      const similarResponse = await fetch(`/api/vehicles?category=${vehicleData.category}&limit=4`);
      const similarData = await similarResponse.json();
      setSimilarVehicles(similarData.vehicles.filter((v: Vehicle) => v.id !== vehicleId));

    } catch (error) {
      console.error('Error fetching vehicle details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share && vehicle) {
      try {
        await navigator.share({
          title: vehicle.name,
          text: `Check out this ${vehicle.name} for ₹${parseFloat(vehicle.price).toLocaleString()}`,
          url: window.location.href,
        });
      } catch (error) {
        // Fallback to copying to clipboard
        navigator.clipboard.writeText(window.location.href);
      }
    }
  };

  const nextImage = () => {
    if (vehicle && vehicle.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === vehicle.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (vehicle && vehicle.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? vehicle.images.length - 1 : prev - 1
      );
    }
  };

  const calculateDiscount = () => {
    if (vehicle?.originalPrice && vehicle?.price) {
      const original = parseFloat(vehicle.originalPrice);
      const current = parseFloat(vehicle.price);
      const discount = ((original - current) / original) * 100;
      return Math.round(discount);
    }
    return 0;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Vehicle not found</h2>
          <Button onClick={() => navigate('/')}>Go Back Home</Button>
        </div>
      </div>
    );
  }

  const discount = calculateDiscount();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
              className={isFavorite ? 'text-red-500 border-red-200' : ''}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
            <Button variant="outline" size="icon" onClick={handleShare}>
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-video bg-white rounded-lg overflow-hidden border">
              {vehicle.images.length > 0 ? (
                <>
                  <img
                    src={vehicle.images[currentImageIndex]}
                    alt={vehicle.name}
                    className="w-full h-full object-contain"
                  />
                  {vehicle.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white rounded-full p-2 hover:bg-black/70"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white rounded-full p-2 hover:bg-black/70"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {vehicle.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <Camera className="h-12 w-12 mb-2" />
                  <p>No images available</p>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {vehicle.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {vehicle.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-16 rounded border-2 overflow-hidden ${
                      index === currentImageIndex ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${vehicle.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Vehicle Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {vehicle.isFeatured && <Badge variant="secondary">Featured</Badge>}
                {vehicle.isPopular && <Badge variant="outline">Popular</Badge>}
                {!vehicle.isAvailable && <Badge variant="destructive">Sold Out</Badge>}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{vehicle.name}</h1>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <span>{vehicle.brand}</span>
                <Separator orientation="vertical" className="h-4" />
                <span>{vehicle.year}</span>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-1">
                  {getRatingStars(Math.round(parseFloat(vehicle.rating)))}
                  <span className="text-sm">({vehicle.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-blue-600">
                    ₹{parseFloat(vehicle.price).toLocaleString()}
                  </div>
                  {vehicle.originalPrice && discount > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-lg text-gray-500 line-through">
                        ₹{parseFloat(vehicle.originalPrice).toLocaleString()}
                      </span>
                      <Badge variant="destructive">{discount}% OFF</Badge>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">EMI starts from</div>
                  <div className="text-lg font-semibold">
                    ₹{Math.round(parseFloat(vehicle.price) / 36).toLocaleString()}/month
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button 
                  className="w-full" 
                  onClick={() => setShowTestRideModal(true)}
                  disabled={!vehicle.isAvailable}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Test Ride
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setShowEMIModal(true)}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  EMI Calculator
                </Button>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                <Fuel className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm text-gray-600">Fuel Type</div>
                  <div className="font-semibold capitalize">{vehicle.fuelType}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                <Gauge className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-sm text-gray-600">Mileage</div>
                  <div className="font-semibold">{vehicle.mileage} km/l</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                <Settings className="h-5 w-5 text-purple-500" />
                <div>
                  <div className="text-sm text-gray-600">Engine</div>
                  <div className="font-semibold">{vehicle.engine}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                <Award className="h-5 w-5 text-orange-500" />
                <div>
                  <div className="text-sm text-gray-600">Power</div>
                  <div className="font-semibold">{vehicle.power}</div>
                </div>
              </div>
            </div>

            {/* Colors */}
            {vehicle.colors.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Available Colors</h3>
                <div className="flex gap-2 flex-wrap">
                  {vehicle.colors.map((color) => (
                    <Button
                      key={color}
                      variant={selectedColor === color ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <Card>
          <Tabs defaultValue="specifications" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({vehicle.reviewCount})</TabsTrigger>
              <TabsTrigger value="dealer">Dealer Info</TabsTrigger>
              <TabsTrigger value="similar">Similar Vehicles</TabsTrigger>
            </TabsList>

            <TabsContent value="specifications" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(vehicle.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium text-gray-700">{key}</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="features" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {vehicle.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-6">
                {/* Review Summary */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl font-bold">{vehicle.rating}</div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        {getRatingStars(Math.round(parseFloat(vehicle.rating)))}
                      </div>
                      <div className="text-sm text-gray-600">
                        Based on {vehicle.reviewCount} reviews
                      </div>
                    </div>
                  </div>
                  
                  {/* Rating Breakdown */}
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = Math.floor(Math.random() * 20) + 1; // Mock data
                      const percentage = (count / vehicle.reviewCount) * 100;
                      return (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-sm w-8">{stars}★</span>
                          <Progress value={percentage} className="flex-1" />
                          <span className="text-sm text-gray-600 w-8">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>
                                {review.userId.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-semibold">Anonymous User</div>
                              <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
                                  {getRatingStars(review.rating)}
                                </div>
                                <span className="text-sm text-gray-600">
                                  {new Date().toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {review.title && (
                          <h4 className="font-semibold mb-2">{review.title}</h4>
                        )}
                        
                        <p className="text-gray-700 mb-4">{review.content}</p>
                        
                        {(review.pros.length > 0 || review.cons.length > 0) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            {review.pros.length > 0 && (
                              <div>
                                <h5 className="font-medium text-green-600 mb-2 flex items-center gap-1">
                                  <ThumbsUp className="h-4 w-4" />
                                  Pros
                                </h5>
                                <ul className="space-y-1">
                                  {review.pros.map((pro, index) => (
                                    <li key={index} className="text-sm text-gray-600">
                                      • {pro}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {review.cons.length > 0 && (
                              <div>
                                <h5 className="font-medium text-red-600 mb-2 flex items-center gap-1">
                                  <ThumbsDown className="h-4 w-4" />
                                  Cons
                                </h5>
                                <ul className="space-y-1">
                                  {review.cons.map((con, index) => (
                                    <li key={index} className="text-sm text-gray-600">
                                      • {con}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            Helpful ({review.helpfulCount})
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Reply
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dealer" className="mt-6">
              {dealer ? (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{dealer.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center gap-1">
                            {getRatingStars(Math.round(parseFloat(dealer.rating)))}
                          </div>
                          <span className="text-sm text-gray-600">
                            ({dealer.reviewCount} reviews)
                          </span>
                          {dealer.isVerified && (
                            <Badge variant="secondary">Verified</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span>{dealer.address}, {dealer.city}, {dealer.state}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <span>{dealer.phone}</span>
                      </div>
                      {dealer.email && (
                        <div className="flex items-center gap-3">
                          <MessageSquare className="h-4 w-4 text-gray-500" />
                          <span>{dealer.email}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-6 flex gap-3">
                      <Button>
                        <Phone className="h-4 w-4 mr-2" />
                        Call Dealer
                      </Button>
                      <Button variant="outline">
                        <MapPin className="h-4 w-4 mr-2" />
                        Get Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <p className="text-gray-600">Dealer information not available.</p>
              )}
            </TabsContent>

            <TabsContent value="similar" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {similarVehicles.map((similarVehicle) => (
                  <Card key={similarVehicle.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                        {similarVehicle.images[0] ? (
                          <img
                            src={similarVehicle.images[0]}
                            alt={similarVehicle.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-gray-400">
                            <Camera className="h-8 w-8" />
                          </div>
                        )}
                      </div>
                      <h4 className="font-semibold mb-2">{similarVehicle.name}</h4>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-blue-600">
                          ₹{parseFloat(similarVehicle.price).toLocaleString()}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{similarVehicle.rating}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => navigate(`/vehicle/${similarVehicle.id}`)}
                      >
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 flex flex-col gap-3">
          <Button
            size="lg"
            onClick={() => setShowComparisonModal(true)}
            className="rounded-full shadow-lg"
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Compare
          </Button>
        </div>

        {/* Modals */}
        {showTestRideModal && (
          <TestRideBooking
            vehicleName={vehicle.name}
            dealershipName={dealer?.name || 'VahanBazaar Showroom'}
            onSubmit={(bookingData) => {
              console.log('Booking submitted:', bookingData);
              setShowTestRideModal(false);
              // Show success message or navigate
            }}
          />
        )}

        {showEMIModal && (
          <EMICalculator
            vehiclePrice={parseInt(vehicle.price.replace(/[^0-9]/g, ''))}
            onCalculate={(result) => console.log('EMI calculated:', result)}
          />
        )}

        {showComparisonModal && (
          <ComparisonTool
            vehicles={[{
              id: vehicle.id,
              name: vehicle.name,
              brand: vehicle.brand,
              price: parseInt(vehicle.price.replace(/[^0-9]/g, '')) || 0,
              image: vehicle.images?.[0] || '/api/placeholder/400/300',
              specs: {
                engine: vehicle.engine || 'N/A',
                power: 'N/A',
                torque: 'N/A',
                mileage: vehicle.mileage || 'N/A',
                fuelCapacity: 'N/A',
                weight: 'N/A',
                topSpeed: vehicle.topSpeed?.toString() + ' km/h' || 'N/A',
                transmission: 'N/A',
                fuelType: vehicle.fuelType as 'petrol' | 'electric' | 'diesel'
              }
            }]}
            onAddVehicle={() => console.log('Add vehicle for comparison')}
            onRemoveVehicle={(id) => console.log('Remove vehicle:', id)}
          />
        )}
      </div>
    </div>
  );
}