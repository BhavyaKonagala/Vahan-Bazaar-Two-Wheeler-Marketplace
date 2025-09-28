import { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  Car, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  Filter,
  Download,
  RefreshCw,
  Eye,
  Heart,
  MessageSquare,
  ShoppingCart,
  DollarSign,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

interface DashboardMetrics {
  totalUsers: number;
  totalVehicles: number;
  totalViews: number;
  totalTestRides: number;
  totalSales: number;
  revenue: number;
  conversionRate: number;
  averageRating: number;
}

interface VehicleAnalytics {
  id: string;
  name: string;
  brand: string;
  category: string;
  views: number;
  saves: number;
  testRides: number;
  inquiries: number;
  conversionRate: number;
  rating: number;
  reviews: number;
}

interface UserAnalytics {
  newUsers: number;
  activeUsers: number;
  returningUsers: number;
  usersByLocation: { city: string; count: number }[];
  usersByAge: { range: string; count: number }[];
}

interface SalesAnalytics {
  dailySales: { date: string; sales: number; revenue: number }[];
  topVehicles: { name: string; sales: number; revenue: number }[];
  salesByCategory: { category: string; sales: number; percentage: number }[];
  salesByLocation: { city: string; sales: number }[];
}

export default function AnalyticsDashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [vehicleAnalytics, setVehicleAnalytics] = useState<VehicleAnalytics[]>([]);
  const [userAnalytics, setUserAnalytics] = useState<UserAnalytics | null>(null);
  const [salesAnalytics, setSalesAnalytics] = useState<SalesAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      // Mock API calls - replace with actual API endpoints
      const mockMetrics: DashboardMetrics = {
        totalUsers: 12543,
        totalVehicles: 89,
        totalViews: 45672,
        totalTestRides: 1234,
        totalSales: 156,
        revenue: 4567890,
        conversionRate: 3.4,
        averageRating: 4.6
      };

      const mockVehicleAnalytics: VehicleAnalytics[] = [
        {
          id: '1',
          name: 'Royal Enfield Continental GT 650',
          brand: 'Royal Enfield',
          category: 'Bikes',
          views: 2345,
          saves: 234,
          testRides: 45,
          inquiries: 78,
          conversionRate: 6.8,
          rating: 4.6,
          reviews: 89
        },
        {
          id: '2',
          name: 'Honda Activa 6G',
          brand: 'Honda',
          category: 'Scooters',
          views: 3456,
          saves: 345,
          testRides: 67,
          inquiries: 123,
          conversionRate: 8.2,
          rating: 4.4,
          reviews: 156
        },
        {
          id: '3',
          name: 'Ather 450X',
          brand: 'Ather',
          category: 'Electric',
          views: 1876,
          saves: 287,
          testRides: 34,
          inquiries: 56,
          conversionRate: 4.5,
          rating: 4.7,
          reviews: 67
        }
      ];

      const mockUserAnalytics: UserAnalytics = {
        newUsers: 456,
        activeUsers: 2345,
        returningUsers: 1876,
        usersByLocation: [
          { city: 'Mumbai', count: 3456 },
          { city: 'Delhi', count: 2876 },
          { city: 'Bangalore', count: 2345 },
          { city: 'Chennai', count: 1876 },
          { city: 'Pune', count: 1456 }
        ],
        usersByAge: [
          { range: '18-25', count: 3456 },
          { range: '26-35', count: 4567 },
          { range: '36-45', count: 2876 },
          { range: '46-55', count: 1345 },
          { range: '55+', count: 876 }
        ]
      };

      const mockSalesAnalytics: SalesAnalytics = {
        dailySales: [
          { date: '2024-01-20', sales: 12, revenue: 345000 },
          { date: '2024-01-21', sales: 15, revenue: 456000 },
          { date: '2024-01-22', sales: 8, revenue: 234000 },
          { date: '2024-01-23', sales: 18, revenue: 567000 },
          { date: '2024-01-24', sales: 22, revenue: 678000 },
          { date: '2024-01-25', sales: 16, revenue: 456000 },
          { date: '2024-01-26', sales: 20, revenue: 589000 }
        ],
        topVehicles: [
          { name: 'Honda Activa 6G', sales: 45, revenue: 3456000 },
          { name: 'Royal Enfield Continental GT 650', sales: 23, revenue: 7475000 },
          { name: 'TVS Jupiter', sales: 34, revenue: 2856000 },
          { name: 'Bajaj Pulsar NS200', sales: 18, revenue: 2345000 }
        ],
        salesByCategory: [
          { category: 'Scooters', sales: 67, percentage: 42.9 },
          { category: 'Bikes', sales: 45, percentage: 28.8 },
          { category: 'Electric', sales: 32, percentage: 20.5 },
          { category: 'Used', sales: 12, percentage: 7.7 }
        ],
        salesByLocation: [
          { city: 'Mumbai', sales: 34 },
          { city: 'Delhi', sales: 28 },
          { city: 'Bangalore', sales: 25 },
          { city: 'Chennai', sales: 19 },
          { city: 'Pune', sales: 16 }
        ]
      };

      setMetrics(mockMetrics);
      setVehicleAnalytics(mockVehicleAnalytics);
      setUserAnalytics(mockUserAnalytics);
      setSalesAnalytics(mockSalesAnalytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = () => {
    // Mock export functionality
    console.log('Exporting analytics data...');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Track performance and insights for VahanBazaar
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={fetchAnalytics}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={handleExportData}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.3%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalVehicles}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+5.2%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalViews.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+18.7%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{(metrics.revenue / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+23.5%</span> from last month
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vehicles">Vehicle Analytics</TabsTrigger>
          <TabsTrigger value="users">User Analytics</TabsTrigger>
          <TabsTrigger value="sales">Sales Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Conversion Rate</span>
                  <span className="text-sm">{metrics?.conversionRate}%</span>
                </div>
                <Progress value={metrics?.conversionRate} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Average Rating</span>
                  <span className="text-sm">{metrics?.averageRating}/5.0</span>
                </div>
                <Progress value={(metrics?.averageRating || 0) * 20} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Test Ride Conversion</span>
                  <span className="text-sm">12.6%</span>
                </div>
                <Progress value={12.6} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Activity className="h-4 w-4 text-green-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">New user registration</p>
                      <p className="text-xs text-muted-foreground">2 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Heart className="h-4 w-4 text-red-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Vehicle saved by user</p>
                      <p className="text-xs text-muted-foreground">5 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Test ride booked</p>
                      <p className="text-xs text-muted-foreground">8 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-purple-500" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">New review posted</p>
                      <p className="text-xs text-muted-foreground">12 minutes ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Vehicle Analytics Tab */}
        <TabsContent value="vehicles" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vehicle Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Vehicle</th>
                      <th className="text-left py-2">Views</th>
                      <th className="text-left py-2">Saves</th>
                      <th className="text-left py-2">Test Rides</th>
                      <th className="text-left py-2">Conversion</th>
                      <th className="text-left py-2">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicleAnalytics.map((vehicle) => (
                      <tr key={vehicle.id} className="border-b">
                        <td className="py-3">
                          <div>
                            <p className="font-medium">{vehicle.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {vehicle.brand} • {vehicle.category}
                            </p>
                          </div>
                        </td>
                        <td className="py-3">{vehicle.views.toLocaleString()}</td>
                        <td className="py-3">{vehicle.saves}</td>
                        <td className="py-3">{vehicle.testRides}</td>
                        <td className="py-3">
                          <Badge variant={vehicle.conversionRate > 5 ? 'default' : 'secondary'}>
                            {vehicle.conversionRate}%
                          </Badge>
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-1">
                            <span>{vehicle.rating}</span>
                            <span className="text-sm text-muted-foreground">
                              ({vehicle.reviews})
                            </span>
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

        {/* User Analytics Tab */}
        <TabsContent value="users" className="space-y-6">
          {userAnalytics && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        {userAnalytics.newUsers}
                      </p>
                      <p className="text-sm text-muted-foreground">New Users</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">
                        {userAnalytics.activeUsers}
                      </p>
                      <p className="text-sm text-muted-foreground">Active Users</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-purple-600">
                        {userAnalytics.returningUsers}
                      </p>
                      <p className="text-sm text-muted-foreground">Returning Users</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Users by Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {userAnalytics.usersByLocation.map((location) => (
                      <div key={location.city} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{location.city}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                width: `${(location.count / Math.max(...userAnalytics.usersByLocation.map(l => l.count))) * 100}%`
                              }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground w-12 text-right">
                            {location.count}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        {/* Sales Analytics Tab */}
        <TabsContent value="sales" className="space-y-6">
          {salesAnalytics && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Selling Vehicles</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salesAnalytics.topVehicles.map((vehicle, index) => (
                      <div key={vehicle.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600">
                              {index + 1}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{vehicle.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {vehicle.sales} sales
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">₹{(vehicle.revenue / 100000).toFixed(1)}L</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sales by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salesAnalytics.salesByCategory.map((category) => (
                      <div key={category.category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{category.category}</span>
                          <span className="text-sm text-muted-foreground">
                            {category.sales} sales ({category.percentage}%)
                          </span>
                        </div>
                        <Progress value={category.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}