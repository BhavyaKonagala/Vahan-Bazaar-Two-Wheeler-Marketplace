import { useState, useEffect } from 'react';
import { 
  Heart, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  GitCompare,
  Share2,
  Star,
  Filter,
  Search,
  SortAsc,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { parsePrice, formatPrice } from '@/lib/priceUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface WishlistItem {
  id: string;
  vehicleId: string;
  addedDate: string;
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
    category: string;
  };
}

interface CartItem {
  id: string;
  vehicleId: string;
  quantity: number;
  selectedVariant?: string;
  selectedColor?: string;
  addedDate: string;
  vehicle: {
    id: string;
    name: string;
    brand: string;
    price: string;
    images: string[];
    category: string;
  };
}

interface ComparisonItem {
  id: string;
  vehicleId: string;
  vehicle: {
    id: string;
    name: string;
    brand: string;
    price: string;
    images: string[];
    specifications: {
      engine: string;
      mileage: string;
      fuelType: string;
      transmission: string;
      topSpeed: string;
      weight: string;
    };
    features: string[];
    rating: string;
  };
}

export default function WishlistCart() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [comparisonItems, setComparisonItems] = useState<ComparisonItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('wishlist');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    fetchWishlistCart();
  }, []);

  const fetchWishlistCart = async () => {
    setLoading(true);
    try {
      // Mock API calls
      const mockWishlist: WishlistItem[] = [
        {
          id: 'wish-1',
          vehicleId: 'vehicle-1',
          addedDate: '2024-01-20',
          notes: 'Considering for next purchase',
          vehicle: {
            id: 'vehicle-1',
            name: 'Royal Enfield Continental GT 650',
            brand: 'Royal Enfield',
            price: '325000',
            images: ['/api/placeholder/400/300'],
            fuelType: 'petrol',
            mileage: '25',
            rating: '4.6',
            category: 'Bikes'
          }
        },
        {
          id: 'wish-2',
          vehicleId: 'vehicle-2',
          addedDate: '2024-01-18',
          vehicle: {
            id: 'vehicle-2',
            name: 'Ather 450X',
            brand: 'Ather',
            price: '140000',
            images: ['/api/placeholder/400/300'],
            fuelType: 'electric',
            mileage: '85',
            rating: '4.7',
            category: 'Electric'
          }
        }
      ];

      const mockCart: CartItem[] = [
        {
          id: 'cart-1',
          vehicleId: 'vehicle-3',
          quantity: 1,
          selectedColor: 'Red',
          addedDate: '2024-01-22',
          vehicle: {
            id: 'vehicle-3',
            name: 'Honda Activa 6G',
            brand: 'Honda',
            price: '75000',
            images: ['/api/placeholder/400/300'],
            category: 'Scooters'
          }
        }
      ];

      const mockComparison: ComparisonItem[] = [
        {
          id: 'comp-1',
          vehicleId: 'vehicle-1',
          vehicle: {
            id: 'vehicle-1',
            name: 'Royal Enfield Continental GT 650',
            brand: 'Royal Enfield',
            price: '325000',
            images: ['/api/placeholder/400/300'],
            specifications: {
              engine: '648cc, Twin Cylinder',
              mileage: '25 km/l',
              fuelType: 'Petrol',
              transmission: '6-Speed Manual',
              topSpeed: '160 km/h',
              weight: '198 kg'
            },
            features: ['Dual Channel ABS', 'LED Headlight', 'Digital Console', 'Alloy Wheels'],
            rating: '4.6'
          }
        },
        {
          id: 'comp-2',
          vehicleId: 'vehicle-4',
          vehicle: {
            id: 'vehicle-4',
            name: 'Kawasaki Ninja 300',
            brand: 'Kawasaki',
            price: '320000',
            images: ['/api/placeholder/400/300'],
            specifications: {
              engine: '296cc, Twin Cylinder',
              mileage: '32 km/l',
              fuelType: 'Petrol',
              transmission: '6-Speed Manual',
              topSpeed: '180 km/h',
              weight: '172 kg'
            },
            features: ['ABS', 'Digital Console', 'LED Headlight', 'Split Seats'],
            rating: '4.5'
          }
        }
      ];

      setWishlistItems(mockWishlist);
      setCartItems(mockCart);
      setComparisonItems(mockComparison);
    } catch (error) {
      console.error('Error fetching wishlist/cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = (itemId: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== itemId));
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const removeFromComparison = (itemId: string) => {
    setComparisonItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const moveToCart = (wishlistItem: WishlistItem) => {
    const cartItem: CartItem = {
      id: `cart-${Date.now()}`,
      vehicleId: wishlistItem.vehicleId,
      quantity: 1,
      addedDate: new Date().toISOString(),
      vehicle: wishlistItem.vehicle
    };
    setCartItems(prev => [...prev, cartItem]);
    removeFromWishlist(wishlistItem.id);
  };

  const getTotalCartValue = () => {
    return cartItems.reduce((total, item) => {
      return total + (parsePrice(item.vehicle.price) * item.quantity);
    }, 0);
  };

  const filteredWishlist = wishlistItems.filter(item => {
    const matchesSearch = item.vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterBy === 'all' || item.vehicle.category.toLowerCase() === filterBy;
    return matchesSearch && matchesFilter;
  });

  const sortedWishlist = [...filteredWishlist].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.vehicle.name.localeCompare(b.vehicle.name);
      case 'price-low':
        return parsePrice(a.vehicle.price) - parsePrice(b.vehicle.price);
      case 'price-high':
        return parsePrice(b.vehicle.price) - parsePrice(a.vehicle.price);
      case 'recent':
      default:
        return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
    }
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Vehicles</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Share2 className="h-4 w-4 mr-2" />
            Share Wishlist
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="wishlist">
            Wishlist ({wishlistItems.length})
          </TabsTrigger>
          <TabsTrigger value="cart">
            Cart ({cartItems.length})
          </TabsTrigger>
          <TabsTrigger value="comparison">
            Compare ({comparisonItems.length})
          </TabsTrigger>
        </TabsList>

        {/* Wishlist Tab */}
        <TabsContent value="wishlist" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search wishlist..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Recently Added</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="bikes">Bikes</SelectItem>
                  <SelectItem value="scooters">Scooters</SelectItem>
                  <SelectItem value="electric">Electric</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {sortedWishlist.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
                <p className="text-muted-foreground mb-4">
                  Browse vehicles and save your favorites here
                </p>
                <Button>Browse Vehicles</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedWishlist.map((item) => (
                <Card key={item.id} className="relative">
                  <CardContent className="p-4">
                    <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden relative">
                      <img
                        src={item.vehicle.images[0]}
                        alt={item.vehicle.name}
                        className="w-full h-full object-cover"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                        onClick={() => removeFromWishlist(item.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      <Badge variant="outline">{item.vehicle.category}</Badge>
                      <h4 className="font-semibold">{item.vehicle.name}</h4>
                      <p className="text-sm text-muted-foreground">{item.vehicle.brand}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-600">
                          ₹{parsePrice(item.vehicle.price).toLocaleString()}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{item.vehicle.rating}</span>
                        </div>
                      </div>

                      <div className="text-xs text-muted-foreground">
                        <p>{item.vehicle.fuelType} • {item.vehicle.mileage} km/l</p>
                        <p>Added {new Date(item.addedDate).toLocaleDateString()}</p>
                      </div>

                      {item.notes && (
                        <p className="text-sm bg-gray-50 p-2 rounded">{item.notes}</p>
                      )}

                      <div className="flex gap-2 pt-2">
                        <Button size="sm" onClick={() => moveToCart(item)}>
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Cart Tab */}
        <TabsContent value="cart" className="space-y-6">
          {cartItems.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-4">
                  Add vehicles to your cart to proceed with booking
                </p>
                <Button>Continue Shopping</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={item.vehicle.images[0]}
                            alt={item.vehicle.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{item.vehicle.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{item.vehicle.brand}</p>
                          
                          {item.selectedColor && (
                            <p className="text-sm">Color: {item.selectedColor}</p>
                          )}
                          
                          <div className="flex items-center gap-4 mt-3">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            
                            <div className="text-lg font-bold">
                              ₹{(parsePrice(item.vehicle.price) * item.quantity).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle>Cart Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>₹{getTotalCartValue().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Processing Fee:</span>
                        <span>₹5,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Insurance:</span>
                        <span>₹15,000</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total:</span>
                        <span>₹{(getTotalCartValue() + 20000).toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Button className="w-full">Proceed to Booking</Button>
                      <Button variant="outline" className="w-full">
                        Calculate EMI
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Comparison Tab */}
        <TabsContent value="comparison" className="space-y-6">
          {comparisonItems.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <GitCompare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No vehicles to compare</h3>
                <p className="text-muted-foreground mb-4">
                  Add vehicles to comparison to see detailed side-by-side specs
                </p>
                <Button>Browse Vehicles</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="overflow-x-auto">
              <div className="min-w-max">
                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Specifications</h3>
                    <div className="space-y-3">
                      <div className="font-medium">Engine</div>
                      <div className="font-medium">Mileage</div>
                      <div className="font-medium">Fuel Type</div>
                      <div className="font-medium">Transmission</div>
                      <div className="font-medium">Top Speed</div>
                      <div className="font-medium">Weight</div>
                      <div className="font-medium">Price</div>
                      <div className="font-medium">Rating</div>
                    </div>
                  </div>

                  {comparisonItems.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="relative mb-4">
                          <img
                            src={item.vehicle.images[0]}
                            alt={item.vehicle.name}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                            onClick={() => removeFromComparison(item.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <h4 className="font-semibold mb-2">{item.vehicle.name}</h4>
                        <p className="text-sm text-muted-foreground mb-4">{item.vehicle.brand}</p>
                        
                        <div className="space-y-3">
                          <div className="text-sm">{item.vehicle.specifications.engine}</div>
                          <div className="text-sm">{item.vehicle.specifications.mileage}</div>
                          <div className="text-sm">{item.vehicle.specifications.fuelType}</div>
                          <div className="text-sm">{item.vehicle.specifications.transmission}</div>
                          <div className="text-sm">{item.vehicle.specifications.topSpeed}</div>
                          <div className="text-sm">{item.vehicle.specifications.weight}</div>
                          <div className="text-sm font-bold text-blue-600">
                            ₹{parsePrice(item.vehicle.price).toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{item.vehicle.rating}</span>
                          </div>
                        </div>
                        
                        <div className="mt-4 space-y-2">
                          <Button size="sm" className="w-full">View Details</Button>
                          <Button variant="outline" size="sm" className="w-full">
                            Add to Cart
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}