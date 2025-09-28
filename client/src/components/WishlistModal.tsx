import { X, Heart, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWishlistCart } from '@/contexts/WishlistCartContext';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishlistModal({ isOpen, onClose }: WishlistModalProps) {
  const { 
    wishlist, 
    removeFromWishlist,
    addToCart,
    isInCart
  } = useWishlistCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[80vh] overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500 fill-red-500" />
            My Wishlist ({wishlist.length})
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="overflow-y-auto max-h-[60vh]">
          {wishlist.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
              <p className="text-muted-foreground">Start adding vehicles you love!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.vehicle.images?.[0] || '/api/placeholder/400/300'}
                      alt={item.vehicle.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-sm">{item.vehicle.name}</h4>
                        <p className="text-sm text-muted-foreground">{item.vehicle.brand}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {item.vehicle.fuelType}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {item.vehicle.mileage}
                          </span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-bold text-sm">{item.vehicle.price}</p>
                        {item.vehicle.originalPrice && (
                          <p className="text-xs text-muted-foreground line-through">
                            {item.vehicle.originalPrice}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-3">
                      <Button
                        size="sm"
                        onClick={() => {
                          addToCart(item.vehicle);
                          // Show success message or toast
                        }}
                        disabled={isInCart(item.vehicle.id)}
                        className="text-xs"
                      >
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        {isInCart(item.vehicle.id) ? 'In Cart' : 'Add to Cart'}
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFromWishlist(item.vehicleId)}
                        className="text-xs"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
        
        {wishlist.length > 0 && (
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="flex-1"
              >
                Continue Shopping
              </Button>
              <Button 
                onClick={() => {
                  // Navigate to full wishlist page
                  onClose();
                  window.location.href = '/wishlist';
                }}
                className="flex-1"
              >
                View Full Wishlist
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}