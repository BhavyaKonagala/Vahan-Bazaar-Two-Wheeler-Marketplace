import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, Share2, Phone, MapPin, Calendar, CreditCard, TrendingUp } from 'lucide-react';

// Mobile-optimized Vehicle Card for smaller screens
export function MobileVehicleCard({ vehicle }: { vehicle: any }) {
  return (
    <Card className="w-full max-w-sm mx-auto shadow-md hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
        >
          <Heart className="h-4 w-4" />
        </Button>
        {vehicle.originalPrice && (
          <Badge variant="destructive" className="absolute top-2 left-2">
            {Math.round(((vehicle.originalPrice - vehicle.price) / vehicle.originalPrice) * 100)}% OFF
          </Badge>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg leading-tight">{vehicle.name}</h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-primary">₹{vehicle.price.toLocaleString()}</span>
              {vehicle.originalPrice && (
                <span className="text-sm text-muted-foreground line-through ml-2">
                  ₹{vehicle.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">4.5</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">
              {vehicle.fuelType}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {vehicle.brand}
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Button size="sm" className="w-full">
              <Phone className="h-3 w-3 mr-1" />
              Call
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              <Calendar className="h-3 w-3 mr-1" />
              Book Test
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Mobile-optimized Quick Actions Panel
export function MobileQuickActions() {
  const quickActions = [
    { icon: CreditCard, label: 'EMI Calc', href: '/financial-tools' },
    { icon: MapPin, label: 'Dealers', href: '/dealers' },
    { icon: Star, label: 'Reviews', href: '/reviews' },
    { icon: TrendingUp, label: 'Compare', href: '/comparison' },
  ];

  return (
    <div className="bg-white p-4 border-b">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick Actions</h3>
      <div className="grid grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <div key={index} className="text-center">
            <Button
              variant="ghost"
              size="sm"
              className="w-full h-auto p-3 flex-col space-y-1"
            >
              <action.icon className="h-5 w-5" />
              <span className="text-xs">{action.label}</span>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Mobile-optimized Filter Panel
export function MobileFilterPanel({ filters, onFilterChange }: any) {
  return (
    <div className="p-4 space-y-4">
      <h3 className="font-medium">Filters</h3>
      
      {/* Price Range */}
      <div>
        <label className="text-sm font-medium mb-2 block">Price Range</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            className="px-3 py-2 border rounded-md text-sm"
            value={filters.priceRange[0]}
            onChange={(e) => onFilterChange('priceRange', [Number(e.target.value), filters.priceRange[1]])}
          />
          <input
            type="number"
            placeholder="Max"
            className="px-3 py-2 border rounded-md text-sm"
            value={filters.priceRange[1]}
            onChange={(e) => onFilterChange('priceRange', [filters.priceRange[0], Number(e.target.value)])}
          />
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <label className="text-sm font-medium mb-2 block">Fuel Type</label>
        <div className="flex flex-wrap gap-2">
          {['petrol', 'electric', 'diesel'].map((fuel) => (
            <Button
              key={fuel}
              variant={filters.fuelType.includes(fuel) ? "default" : "outline"}
              size="sm"
              onClick={() => {
                const updated = filters.fuelType.includes(fuel)
                  ? filters.fuelType.filter((f: string) => f !== fuel)
                  : [...filters.fuelType, fuel];
                onFilterChange('fuelType', updated);
              }}
              className="capitalize"
            >
              {fuel}
            </Button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label className="text-sm font-medium mb-2 block">Brand</label>
        <select
          className="w-full px-3 py-2 border rounded-md text-sm"
          value={filters.brand}
          onChange={(e) => onFilterChange('brand', e.target.value)}
        >
          <option value="">All Brands</option>
          <option value="Honda">Honda</option>
          <option value="Yamaha">Yamaha</option>
          <option value="TVS">TVS</option>
          <option value="Bajaj">Bajaj</option>
          <option value="Hero">Hero</option>
        </select>
      </div>

      <Button className="w-full mt-4">Apply Filters</Button>
    </div>
  );
}

// Mobile-optimized Stats Card
export function MobileStatsCard({ title, value, icon: Icon, trend }: any) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          {trend && (
            <p className={`text-xs ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </p>
          )}
        </div>
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
    </Card>
  );
}

// Mobile-optimized Review Card
export function MobileReviewCard({ review }: { review: any }) {
  return (
    <Card className="p-4 mb-4">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-medium">{review.user.name[0]}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm font-medium truncate">{review.user.name}</p>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-2">{review.date}</p>
          <p className="text-sm leading-relaxed">{review.comment}</p>
          
          {review.pros && review.pros.length > 0 && (
            <div className="mt-2">
              <p className="text-xs font-medium text-green-600 mb-1">Pros:</p>
              <p className="text-xs text-green-600">{review.pros.join(', ')}</p>
            </div>
          )}
          
          {review.cons && review.cons.length > 0 && (
            <div className="mt-1">
              <p className="text-xs font-medium text-red-600 mb-1">Cons:</p>
              <p className="text-xs text-red-600">{review.cons.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

// Mobile-optimized Comparison Table
export function MobileComparisonTable({ vehicles }: { vehicles: any[] }) {
  if (vehicles.length === 0) return null;

  return (
    <div className="space-y-4">
      {vehicles.map((vehicle, index) => (
        <Card key={vehicle.id} className="p-4">
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <h3 className="font-medium">{vehicle.name}</h3>
              <p className="text-lg font-bold text-primary">₹{vehicle.price.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Engine</p>
              <p className="font-medium">{vehicle.engine || 'N/A'}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Mileage</p>
              <p className="font-medium">{vehicle.mileage || 'N/A'}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Fuel Type</p>
              <p className="font-medium capitalize">{vehicle.fuelType}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Rating</p>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">4.5</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-2 mt-4">
            <Button size="sm" className="flex-1">
              <Phone className="h-3 w-3 mr-1" />
              Call
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Calendar className="h-3 w-3 mr-1" />
              Test Ride
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default {
  MobileVehicleCard,
  MobileQuickActions,
  MobileFilterPanel,
  MobileStatsCard,
  MobileReviewCard,
  MobileComparisonTable,
};