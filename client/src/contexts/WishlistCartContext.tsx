import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { parsePrice } from '@/lib/priceUtils';

// Types
export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  price: string;
  originalPrice?: string;
  images: string[];
  fuelType: string;
  mileage: string;
  rating: string;
  category: string;
  type: string;
  engine?: string;
  topSpeed?: number;
}

export interface WishlistItem {
  id: string;
  vehicleId: string;
  addedDate: string;
  notes?: string;
  vehicle: Vehicle;
}

export interface CartItem {
  id: string;
  vehicleId: string;
  quantity: number;
  selectedVariant?: string;
  selectedColor?: string;
  addedDate: string;
  vehicle: Vehicle;
}

interface WishlistCartState {
  wishlist: WishlistItem[];
  cart: CartItem[];
  isWishlistOpen: boolean;
  isCartOpen: boolean;
}

// Actions
type WishlistCartAction =
  | { type: 'ADD_TO_WISHLIST'; payload: Vehicle }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'ADD_TO_CART'; payload: { vehicle: Vehicle; variant?: string; color?: string } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_WISHLIST' }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_WISHLIST'; payload: boolean }
  | { type: 'TOGGLE_CART'; payload: boolean }
  | { type: 'LOAD_FROM_STORAGE'; payload: { wishlist: WishlistItem[]; cart: CartItem[] } };

// Initial state
const initialState: WishlistCartState = {
  wishlist: [],
  cart: [],
  isWishlistOpen: false,
  isCartOpen: false,
};

// Reducer
function wishlistCartReducer(state: WishlistCartState, action: WishlistCartAction): WishlistCartState {
  switch (action.type) {
    case 'ADD_TO_WISHLIST': {
      const existingItem = state.wishlist.find(item => item.vehicleId === action.payload.id);
      if (existingItem) return state;
      
      const newItem: WishlistItem = {
        id: `wishlist-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        vehicleId: action.payload.id,
        addedDate: new Date().toISOString(),
        vehicle: action.payload,
      };
      
      return {
        ...state,
        wishlist: [...state.wishlist, newItem],
      };
    }
    
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.vehicleId !== action.payload),
      };
    
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => 
        item.vehicleId === action.payload.vehicle.id &&
        item.selectedVariant === action.payload.variant &&
        item.selectedColor === action.payload.color
      );
      
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === existingItem.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        vehicleId: action.payload.vehicle.id,
        quantity: 1,
        selectedVariant: action.payload.variant,
        selectedColor: action.payload.color,
        addedDate: new Date().toISOString(),
        vehicle: action.payload.vehicle,
      };
      
      return {
        ...state,
        cart: [...state.cart, newItem],
      };
    }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0),
      };
    
    case 'CLEAR_WISHLIST':
      return {
        ...state,
        wishlist: [],
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      };
    
    case 'TOGGLE_WISHLIST':
      return {
        ...state,
        isWishlistOpen: action.payload,
      };
    
    case 'TOGGLE_CART':
      return {
        ...state,
        isCartOpen: action.payload,
      };
    
    case 'LOAD_FROM_STORAGE':
      return {
        ...state,
        wishlist: action.payload.wishlist,
        cart: action.payload.cart,
      };
    
    default:
      return state;
  }
}

// Context
interface WishlistCartContextValue extends WishlistCartState {
  addToWishlist: (vehicle: Vehicle) => void;
  removeFromWishlist: (vehicleId: string) => void;
  addToCart: (vehicle: Vehicle, variant?: string, color?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearWishlist: () => void;
  clearCart: () => void;
  toggleWishlist: (open: boolean) => void;
  toggleCart: (open: boolean) => void;
  isInWishlist: (vehicleId: string) => boolean;
  isInCart: (vehicleId: string) => boolean;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  getWishlistCount: () => number;
}

const WishlistCartContext = createContext<WishlistCartContextValue | undefined>(undefined);

// Provider
interface WishlistCartProviderProps {
  children: ReactNode;
}

export function WishlistCartProvider({ children }: WishlistCartProviderProps) {
  const [state, dispatch] = useReducer(wishlistCartReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('vahanbazaar-wishlist');
      const savedCart = localStorage.getItem('vahanbazaar-cart');
      
      if (savedWishlist || savedCart) {
        dispatch({
          type: 'LOAD_FROM_STORAGE',
          payload: {
            wishlist: savedWishlist ? JSON.parse(savedWishlist) : [],
            cart: savedCart ? JSON.parse(savedCart) : [],
          }
        });
      }
    } catch (error) {
      console.error('Error loading wishlist/cart from localStorage:', error);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('vahanbazaar-wishlist', JSON.stringify(state.wishlist));
      localStorage.setItem('vahanbazaar-cart', JSON.stringify(state.cart));
    } catch (error) {
      console.error('Error saving wishlist/cart to localStorage:', error);
    }
  }, [state.wishlist, state.cart]);

  // Actions
  const addToWishlist = (vehicle: Vehicle) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: vehicle });
  };

  const removeFromWishlist = (vehicleId: string) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: vehicleId });
  };

  const addToCart = (vehicle: Vehicle, variant?: string, color?: string) => {
    dispatch({ type: 'ADD_TO_CART', payload: { vehicle, variant, color } });
  };

  const removeFromCart = (itemId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id: itemId, quantity } });
  };

  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const toggleWishlist = (open: boolean) => {
    dispatch({ type: 'TOGGLE_WISHLIST', payload: open });
  };

  const toggleCart = (open: boolean) => {
    dispatch({ type: 'TOGGLE_CART', payload: open });
  };

  // Helper functions
  const isInWishlist = (vehicleId: string) => {
    return state.wishlist.some(item => item.vehicleId === vehicleId);
  };

  const isInCart = (vehicleId: string) => {
    return state.cart.some(item => item.vehicleId === vehicleId);
  };

  const getCartTotal = () => {
    return state.cart.reduce((total, item) => {
      const price = parsePrice(item.vehicle.price);
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartItemCount = () => {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
  };

  const getWishlistCount = () => {
    return state.wishlist.length;
  };

  const contextValue: WishlistCartContextValue = {
    ...state,
    addToWishlist,
    removeFromWishlist,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearWishlist,
    clearCart,
    toggleWishlist,
    toggleCart,
    isInWishlist,
    isInCart,
    getCartTotal,
    getCartItemCount,
    getWishlistCount,
  };

  return (
    <WishlistCartContext.Provider value={contextValue}>
      {children}
    </WishlistCartContext.Provider>
  );
}

// Hook
export function useWishlistCart() {
  const context = useContext(WishlistCartContext);
  if (context === undefined) {
    throw new Error('useWishlistCart must be used within a WishlistCartProvider');
  }
  return context;
}