import { useState } from 'react';
import { Heart, BarChart3, Fuel, Zap, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface VehicleCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  fuelType: 'petrol' | 'electric' | 'diesel';
  mileage: string;
  engineSize?: string;
  isNew?: boolean;
  isElectric?: boolean;
  onFavorite?: (id: string) => void;
  onCompare?: (id: string) => void;
  onClick?: (id: string) => void;
}

export default function VehicleCard({
  id,
  name,
  brand,
  price,
  originalPrice,
  image,
  fuelType,
  mileage,
  engineSize,
  isNew = false,
  isElectric = false,
  onFavorite,
  onCompare,
  onClick
}: VehicleCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isComparing, setIsComparing] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
    onFavorite?.(id);
    console.log('Favorite toggled for:', name);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsComparing(!isComparing);
    onCompare?.(id);
    console.log('Compare toggled for:', name);
  };

  const handleClick = () => {
    onClick?.(id);
    console.log('Vehicle clicked:', name);
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getFuelIcon = () => {
    switch (fuelType) {
      case 'electric':
        return <Zap className="h-3 w-3" />;
      case 'diesel':
        return <Fuel className="h-3 w-3" />;
      default:
        return <Car className="h-3 w-3" />;
    }
  };

  const savings = originalPrice ? originalPrice - price : 0;

  return (
    <Card 
      className="hover-elevate cursor-pointer transition-all duration-200"
      onClick={handleClick}
      data-testid={`card-vehicle-${id}`}
    >
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative">
          <img
            src={image}
            alt={name}
            className="w-full h-48 object-cover rounded-t-lg"
            data-testid={`img-vehicle-${id}`}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isNew && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                NEW
              </Badge>
            )}
            {isElectric && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                EV
              </Badge>
            )}
            {savings > 0 && (
              <Badge variant="destructive" className="bg-orange-100 text-orange-800">
                Save {formatPrice(savings)}
              </Badge>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              variant="secondary"
              size="icon"
              className={`h-8 w-8 rounded-full ${isFavorited ? 'text-red-500' : ''}`}
              onClick={handleFavorite}
              data-testid={`button-favorite-${id}`}
            >
              <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className={`h-8 w-8 rounded-full ${isComparing ? 'bg-primary text-primary-foreground' : ''}`}
              onClick={handleCompare}
              data-testid={`button-compare-${id}`}
            >
              <BarChart3 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2">
            <p className="text-sm text-muted-foreground">{brand}</p>
            <h3 className="font-semibold text-lg leading-tight" data-testid={`text-name-${id}`}>
              {name}
            </h3>
          </div>

          {/* Specs */}
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              {getFuelIcon()}
              <span>{mileage}</span>
            </div>
            {engineSize && (
              <div className="text-sm text-muted-foreground">
                {engineSize}
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground" data-testid={`text-price-${id}`}>
              {formatPrice(price)}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0">
        <Button className="w-full" data-testid={`button-view-details-${id}`}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}