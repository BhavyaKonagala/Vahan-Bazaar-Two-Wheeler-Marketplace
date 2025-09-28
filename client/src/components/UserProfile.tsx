import { useState, useEffect } from 'react';
import { 
  User, 
  Settings, 
  Heart, 
  Calendar, 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  Edit, 
  Save, 
  X,
  Star,
  Clock,
  Car,
  Calculator,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import VehicleCard from './VehicleCard';

interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  preferences: {
    budget: [number, number];
    fuelType: string[];
    transmission: string[];
    brands: string[];
    categories: string[];
  };
  address?: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  joinedDate: string;
}

interface SavedVehicle {
  id: string;
  vehicleId: string;
  savedDate: string;
  notes?: string;
  vehicle: {
    id: string;
    name: string;
    brand: string;
    price: string;
    images: string[];
    fuelType: string;
    mileage: string;
    rating: string;
  };
}

interface TestRideBooking {
  id: string;
  vehicleId: string;
  dealerId: string;
  scheduledDate: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  vehicle: {
    name: string;
    brand: string;
    images: string[];
  };
  dealer: {
    name: string;
    city: string;
    phone: string;
  };
}

interface UserProfileProps {
  userId: string;
  onClose?: () => void;
}

export default function UserProfile({ userId, onClose }: UserProfileProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [savedVehicles, setSavedVehicles] = useState<SavedVehicle[]>([]);
  const [testRideBookings, setTestRideBookings] = useState<TestRideBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  // Edit form states
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    budget: [50000, 1000000] as [number, number],
    fuelType: [] as string[],
    transmission: [] as string[],
    brands: [] as string[],
    categories: [] as string[]
  });

  useEffect(() => {
    fetchUserProfile();
    fetchSavedVehicles();
    fetchTestRideBookings();
  }, [userId]);

  const fetchUserProfile = async () => {
    try {
      // Mock API call - replace with actual API
      const mockProfile: UserProfile = {
        id: userId,
        email: 'demo@example.com',
        firstName: 'John',
        lastName: 'Doe',
        phone: '+91-98765-43210',
        preferences: {
          budget: [200000, 800000],
          fuelType: ['petrol', 'electric'],
          transmission: ['manual', 'automatic'],
          brands: ['Honda', 'Royal Enfield', 'Kawasaki'],
          categories: ['bikes', 'scooters']
        },
        address: {
          street: '123 Main Street',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        },
        joinedDate: '2024-01-15'
      };
      
      setProfile(mockProfile);
      setEditForm({
        firstName: mockProfile.firstName,
        lastName: mockProfile.lastName,
        phone: mockProfile.phone || '',
        street: mockProfile.address?.street || '',
        city: mockProfile.address?.city || '',
        state: mockProfile.address?.state || '',
        pincode: mockProfile.address?.pincode || '',
        budget: mockProfile.preferences.budget,
        fuelType: mockProfile.preferences.fuelType,
        transmission: mockProfile.preferences.transmission,
        brands: mockProfile.preferences.brands,
        categories: mockProfile.preferences.categories
      });
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedVehicles = async () => {
    try {
      // Mock API call
      const mockSavedVehicles: SavedVehicle[] = [
        {
          id: 'saved-1',
          vehicleId: 'vehicle-1',
          savedDate: '2024-01-20',
          notes: 'Interested in test ride',
          vehicle: {
            id: 'vehicle-1',
            name: 'Royal Enfield Continental GT 650',
            brand: 'Royal Enfield',
            price: '325000',
            images: ['/api/placeholder/400/300'],
            fuelType: 'petrol',
            mileage: '25',
            rating: '4.6'
          }
        }
      ];
      setSavedVehicles(mockSavedVehicles);
    } catch (error) {
      console.error('Error fetching saved vehicles:', error);
    }
  };

  const fetchTestRideBookings = async () => {
    try {
      // Mock API call
      const mockBookings: TestRideBooking[] = [
        {
          id: 'booking-1',
          vehicleId: 'vehicle-1',
          dealerId: 'dealer-1',
          scheduledDate: '2024-01-25T10:00:00',
          status: 'confirmed',
          vehicle: {
            name: 'Royal Enfield Continental GT 650',
            brand: 'Royal Enfield',
            images: ['/api/placeholder/400/300']
          },
          dealer: {
            name: 'Royal Enfield Showroom',
            city: 'Mumbai',
            phone: '+91-11-2334-5678'
          }
        }
      ];
      setTestRideBookings(mockBookings);
    } catch (error) {
      console.error('Error fetching test ride bookings:', error);
    }
  };

  const handleSaveProfile = async () => {
    try {
      // Mock API call to save profile
      if (profile) {
        const updatedProfile = {
          ...profile,
          firstName: editForm.firstName,
          lastName: editForm.lastName,
          phone: editForm.phone,
          address: {
            street: editForm.street,
            city: editForm.city,
            state: editForm.state,
            pincode: editForm.pincode
          },
          preferences: {
            budget: editForm.budget,
            fuelType: editForm.fuelType,
            transmission: editForm.transmission,
            brands: editForm.brands,
            categories: editForm.categories
          }
        };
        setProfile(updatedProfile);
        setEditing(false);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const handleRemoveSavedVehicle = (savedId: string) => {
    setSavedVehicles(prev => prev.filter(v => v.id !== savedId));
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'confirmed': return 'default';
      case 'pending': return 'secondary';
      case 'completed': return 'outline';
      case 'cancelled': return 'destructive';
      default: return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center p-8">
        <p className="text-muted-foreground">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={profile.avatar} />
            <AvatarFallback className="text-lg">
              {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-muted-foreground">{profile.email}</p>
            <p className="text-sm text-muted-foreground">
              Member since {new Date(profile.joinedDate).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {editing ? (
            <>
              <Button onClick={handleSaveProfile} size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setEditing(false)} size="sm">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)} size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" onClick={onClose} size="icon">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="saved">Saved Vehicles ({savedVehicles.length})</TabsTrigger>
          <TabsTrigger value="bookings">Test Rides ({testRideBookings.length})</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {editing ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input 
                          id="firstName"
                          value={editForm.firstName}
                          onChange={(e) => setEditForm(prev => ({ ...prev, firstName: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input 
                          id="lastName"
                          value={editForm.lastName}
                          onChange={(e) => setEditForm(prev => ({ ...prev, lastName: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input 
                        id="phone"
                        value={editForm.phone}
                        onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{profile.firstName} {profile.lastName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{profile.email}</span>
                    </div>
                    {profile.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{profile.phone}</span>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {editing ? (
                  <>
                    <div>
                      <Label htmlFor="street">Street</Label>
                      <Input 
                        id="street"
                        value={editForm.street}
                        onChange={(e) => setEditForm(prev => ({ ...prev, street: e.target.value }))}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input 
                          id="city"
                          value={editForm.city}
                          onChange={(e) => setEditForm(prev => ({ ...prev, city: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State</Label>
                        <Input 
                          id="state"
                          value={editForm.state}
                          onChange={(e) => setEditForm(prev => ({ ...prev, state: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="pincode">PIN Code</Label>
                      <Input 
                        id="pincode"
                        value={editForm.pincode}
                        onChange={(e) => setEditForm(prev => ({ ...prev, pincode: e.target.value }))}
                      />
                    </div>
                  </>
                ) : (
                  profile.address ? (
                    <div className="space-y-2">
                      <p>{profile.address.street}</p>
                      <p>{profile.address.city}, {profile.address.state}</p>
                      <p>{profile.address.pincode}</p>
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No address provided</p>
                  )
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Saved Vehicles Tab */}
        <TabsContent value="saved" className="space-y-6">
          {savedVehicles.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Saved Vehicles</h3>
                <p className="text-muted-foreground">
                  Start exploring and save your favorite vehicles to see them here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedVehicles.map((saved) => (
                <Card key={saved.id}>
                  <CardContent className="p-4">
                    <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                      <img
                        src={saved.vehicle.images[0]}
                        alt={saved.vehicle.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-semibold mb-2">{saved.vehicle.name}</h4>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-bold text-blue-600">
                        ₹{parseFloat(saved.vehicle.price).toLocaleString()}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{saved.vehicle.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Saved on {new Date(saved.savedDate).toLocaleDateString()}
                    </p>
                    {saved.notes && (
                      <p className="text-sm bg-gray-50 p-2 rounded mb-3">{saved.notes}</p>
                    )}
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">View Details</Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleRemoveSavedVehicle(saved.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Test Ride Bookings Tab */}
        <TabsContent value="bookings" className="space-y-6">
          {testRideBookings.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Test Ride Bookings</h3>
                <p className="text-muted-foreground">
                  Book a test ride to experience your favorite vehicles firsthand.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {testRideBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={booking.vehicle.images[0]}
                            alt={booking.vehicle.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold">{booking.vehicle.name}</h4>
                          <p className="text-sm text-muted-foreground">{booking.vehicle.brand}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {new Date(booking.scheduledDate).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {booking.dealer.name}, {booking.dealer.city}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={getStatusBadgeVariant(booking.status)}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Badge>
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        <span>{booking.dealer.phone}</span>
                      </div>
                      <div className="flex gap-2">
                        {booking.status === 'pending' && (
                          <Button variant="outline" size="sm">Cancel</Button>
                        )}
                        {booking.status === 'confirmed' && (
                          <Button variant="outline" size="sm">Reschedule</Button>
                        )}
                        <Button size="sm">Contact Dealer</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Vehicle Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-medium">Budget Range</Label>
                <p className="text-sm text-muted-foreground mb-3">
                  Current: ₹{profile.preferences.budget[0].toLocaleString()} - ₹{profile.preferences.budget[1].toLocaleString()}
                </p>
              </div>

              <div>
                <Label className="text-base font-medium">Preferred Fuel Types</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.preferences.fuelType.map((fuel) => (
                    <Badge key={fuel} variant="secondary">
                      {fuel.charAt(0).toUpperCase() + fuel.slice(1)}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Preferred Brands</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.preferences.brands.map((brand) => (
                    <Badge key={brand} variant="secondary">{brand}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Vehicle Categories</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.preferences.categories.map((category) => (
                    <Badge key={category} variant="secondary">
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Heart className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="text-sm font-medium">Saved Royal Enfield Continental GT 650</p>
                    <p className="text-xs text-muted-foreground">2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Booked test ride for Continental GT 650</p>
                    <p className="text-xs text-muted-foreground">3 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calculator className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Calculated EMI for Honda Activa 6G</p>
                    <p className="text-xs text-muted-foreground">1 week ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}