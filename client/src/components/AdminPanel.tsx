import { useState, useEffect } from 'react';
import { 
  Settings, 
  Users, 
  Car, 
  MapPin, 
  BarChart3, 
  MessageSquare, 
  Shield, 
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AnalyticsDashboard from './AnalyticsDashboard';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: 'user' | 'dealer' | 'admin';
  status: 'active' | 'inactive' | 'banned';
  joinedDate: string;
  lastActive: string;
  totalPurchases: number;
  avatar?: string;
}

interface Vehicle {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  price: string;
  status: 'active' | 'draft' | 'sold' | 'inactive';
  dealerId: string;
  images: string[];
  views: number;
  saves: number;
  createdDate: string;
  lastUpdated: string;
}

interface Dealer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  status: 'active' | 'pending' | 'suspended';
  totalVehicles: number;
  totalSales: number;
  rating: number;
  joinedDate: string;
}

interface Review {
  id: string;
  vehicleId: string;
  userId: string;
  rating: number;
  title: string;
  content: string;
  status: 'approved' | 'pending' | 'rejected';
  createdDate: string;
  vehicleName: string;
  userName: string;
  helpful: number;
}

export default function AdminPanel() {
  const [users, setUsers] = useState<User[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Search and filter states
  const [userSearch, setUserSearch] = useState('');
  const [vehicleSearch, setVehicleSearch] = useState('');
  const [dealerSearch, setDealerSearch] = useState('');
  const [reviewSearch, setReviewSearch] = useState('');
  
  // Filter states
  const [userFilter, setUserFilter] = useState('all');
  const [vehicleFilter, setVehicleFilter] = useState('all');
  const [dealerFilter, setDealerFilter] = useState('all');
  const [reviewFilter, setReviewFilter] = useState('all');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Mock API calls - replace with actual API endpoints
      const mockUsers: User[] = [
        {
          id: '1',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: '+91-98765-43210',
          role: 'user',
          status: 'active',
          joinedDate: '2024-01-15',
          lastActive: '2024-01-26',
          totalPurchases: 2
        },
        {
          id: '2',
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane.smith@example.com',
          role: 'dealer',
          status: 'active',
          joinedDate: '2023-12-01',
          lastActive: '2024-01-25',
          totalPurchases: 0
        }
      ];

      const mockVehicles: Vehicle[] = [
        {
          id: '1',
          name: 'Royal Enfield Continental GT 650',
          brand: 'Royal Enfield',
          model: 'Continental GT 650',
          category: 'Bikes',
          price: '325000',
          status: 'active',
          dealerId: 'dealer-1',
          images: ['/api/placeholder/400/300'],
          views: 2345,
          saves: 234,
          createdDate: '2024-01-10',
          lastUpdated: '2024-01-20'
        }
      ];

      const mockDealers: Dealer[] = [
        {
          id: 'dealer-1',
          name: 'Royal Enfield Showroom',
          email: 'contact@reshowroom.com',
          phone: '+91-11-2334-5678',
          address: '123 Main Street, Connaught Place',
          city: 'New Delhi',
          state: 'Delhi',
          status: 'active',
          totalVehicles: 25,
          totalSales: 156,
          rating: 4.6,
          joinedDate: '2023-08-15'
        }
      ];

      const mockReviews: Review[] = [
        {
          id: '1',
          vehicleId: '1',
          userId: '1',
          rating: 5,
          title: 'Excellent bike!',
          content: 'Amazing performance and build quality. Highly recommended!',
          status: 'approved',
          createdDate: '2024-01-22',
          vehicleName: 'Royal Enfield Continental GT 650',
          userName: 'John Doe',
          helpful: 12
        }
      ];

      setUsers(mockUsers);
      setVehicles(mockVehicles);
      setDealers(mockDealers);
      setReviews(mockReviews);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserStatusChange = (userId: string, newStatus: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: newStatus as User['status'] } : user
    ));
  };

  const handleVehicleStatusChange = (vehicleId: string, newStatus: string) => {
    setVehicles(prev => prev.map(vehicle => 
      vehicle.id === vehicleId ? { ...vehicle, status: newStatus as Vehicle['status'] } : vehicle
    ));
  };

  const handleDealerStatusChange = (dealerId: string, newStatus: string) => {
    setDealers(prev => prev.map(dealer => 
      dealer.id === dealerId ? { ...dealer, status: newStatus as Dealer['status'] } : dealer
    ));
  };

  const handleReviewStatusChange = (reviewId: string, newStatus: string) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId ? { ...review, status: newStatus as Review['status'] } : review
    ));
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active':
      case 'approved': return 'default';
      case 'pending': return 'secondary';
      case 'inactive':
      case 'draft': return 'outline';
      case 'banned':
      case 'suspended':
      case 'rejected': return 'destructive';
      case 'sold': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'inactive':
      case 'draft': return <EyeOff className="h-4 w-4" />;
      case 'banned':
      case 'suspended':
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  // Filter functions
  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.firstName} ${user.lastName} ${user.email}`.toLowerCase().includes(userSearch.toLowerCase());
    const matchesFilter = userFilter === 'all' || user.status === userFilter || user.role === userFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = `${vehicle.name} ${vehicle.brand}`.toLowerCase().includes(vehicleSearch.toLowerCase());
    const matchesFilter = vehicleFilter === 'all' || vehicle.status === vehicleFilter || vehicle.category.toLowerCase() === vehicleFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredDealers = dealers.filter(dealer => {
    const matchesSearch = `${dealer.name} ${dealer.city}`.toLowerCase().includes(dealerSearch.toLowerCase());
    const matchesFilter = dealerFilter === 'all' || dealer.status === dealerFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = `${review.title} ${review.vehicleName} ${review.userName}`.toLowerCase().includes(reviewSearch.toLowerCase());
    const matchesFilter = reviewFilter === 'all' || review.status === reviewFilter;
    return matchesSearch && matchesFilter;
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground">Manage users, vehicles, dealers, and more</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add New
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          <TabsTrigger value="dealers">Dealers</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard">
          <AnalyticsDashboard />
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={userFilter} onValueChange={setUserFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="banned">Banned</SelectItem>
                  <SelectItem value="user">Regular Users</SelectItem>
                  <SelectItem value="dealer">Dealers</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4">User</th>
                      <th className="text-left p-4">Role</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-left p-4">Joined</th>
                      <th className="text-left p-4">Last Active</th>
                      <th className="text-left p-4">Purchases</th>
                      <th className="text-left p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback>
                                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{user.firstName} {user.lastName}</p>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline">
                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant={getStatusBadgeVariant(user.status)}>
                            {getStatusIcon(user.status)}
                            <span className="ml-1">
                              {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                            </span>
                          </Badge>
                        </td>
                        <td className="p-4 text-sm">
                          {new Date(user.joinedDate).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-sm">
                          {new Date(user.lastActive).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-sm">{user.totalPurchases}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Select
                              value={user.status}
                              onValueChange={(value) => handleUserStatusChange(user.id, value)}
                            >
                              <SelectTrigger className="w-20 h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                                <SelectItem value="banned">Banned</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vehicles Tab */}
        <TabsContent value="vehicles" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search vehicles..."
                  value={vehicleSearch}
                  onChange={(e) => setVehicleSearch(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={vehicleFilter} onValueChange={setVehicleFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Vehicles</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="bikes">Bikes</SelectItem>
                  <SelectItem value="scooters">Scooters</SelectItem>
                  <SelectItem value="electric">Electric</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Vehicle
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4">Vehicle</th>
                      <th className="text-left p-4">Category</th>
                      <th className="text-left p-4">Price</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-left p-4">Views</th>
                      <th className="text-left p-4">Saves</th>
                      <th className="text-left p-4">Last Updated</th>
                      <th className="text-left p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVehicles.map((vehicle) => (
                      <tr key={vehicle.id} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                              <img
                                src={vehicle.images[0]}
                                alt={vehicle.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-medium">{vehicle.name}</p>
                              <p className="text-sm text-muted-foreground">{vehicle.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline">{vehicle.category}</Badge>
                        </td>
                        <td className="p-4 font-medium">
                          ₹{parseFloat(vehicle.price).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <Badge variant={getStatusBadgeVariant(vehicle.status)}>
                            {getStatusIcon(vehicle.status)}
                            <span className="ml-1">
                              {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                            </span>
                          </Badge>
                        </td>
                        <td className="p-4">{vehicle.views.toLocaleString()}</td>
                        <td className="p-4">{vehicle.saves}</td>
                        <td className="p-4 text-sm">
                          {new Date(vehicle.lastUpdated).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Select
                              value={vehicle.status}
                              onValueChange={(value) => handleVehicleStatusChange(vehicle.id, value)}
                            >
                              <SelectTrigger className="w-20 h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="draft">Draft</SelectItem>
                                <SelectItem value="sold">Sold</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Dealers Tab */}
        <TabsContent value="dealers" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search dealers..."
                  value={dealerSearch}
                  onChange={(e) => setDealerSearch(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={dealerFilter} onValueChange={setDealerFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dealers</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Dealer
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDealers.map((dealer) => (
              <Card key={dealer.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{dealer.name}</CardTitle>
                    <Badge variant={getStatusBadgeVariant(dealer.status)}>
                      {dealer.status.charAt(0).toUpperCase() + dealer.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{dealer.city}, {dealer.state}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Car className="h-4 w-4 text-muted-foreground" />
                      <span>{dealer.totalVehicles} vehicles</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <BarChart3 className="h-4 w-4 text-muted-foreground" />
                      <span>{dealer.totalSales} sales</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-medium">Rating: </span>
                      <span>{dealer.rating}/5.0</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Select
                    value={dealer.status}
                    onValueChange={(value) => handleDealerStatusChange(dealer.id, value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search reviews..."
                  value={reviewSearch}
                  onChange={(e) => setReviewSearch(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={reviewFilter} onValueChange={setReviewFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reviews</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <Badge variant={getStatusBadgeVariant(review.status)}>
                          {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                        </Badge>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                            >
                              ★
                            </div>
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {review.helpful} found helpful
                        </span>
                      </div>
                      <h4 className="font-semibold mb-2">{review.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{review.content}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>By {review.userName}</span>
                        <span>For {review.vehicleName}</span>
                        <span>{new Date(review.createdDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Select
                        value={review.status}
                        onValueChange={(value) => handleReviewStatusChange(review.id, value)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="approved">Approve</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="rejected">Reject</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Site Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable to put the site in maintenance mode
                    </p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">User Registration</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow new users to register
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email notifications to users
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for admin accounts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Password Reset</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow users to reset passwords
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Session Timeout (minutes)</Label>
                  <Input type="number" defaultValue="30" className="w-32" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>  
  );
}