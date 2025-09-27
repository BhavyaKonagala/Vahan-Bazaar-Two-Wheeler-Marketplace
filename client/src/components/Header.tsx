import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Heart, User, Menu, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  onAuthClick?: () => void;
  onMenuClick?: () => void;
}

export default function Header({ onAuthClick, onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [location] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search triggered:', searchQuery);
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              className="md:hidden"
              onClick={onMenuClick}
              data-testid="button-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">VB</span>
              </div>
              <span className="font-bold text-lg text-foreground">Vahan Bazar</span>
            </div>
          </div>

          {/* Navigation & Search */}
          <div className="hidden lg:flex flex-1 items-center space-x-8 mx-8">
            {/* Navigation Links */}
            <nav className="flex items-center space-x-6">
              <Link 
                href="/" 
                className={`text-sm font-medium hover:text-primary transition-colors ${location === '/' ? 'text-primary' : ''}`}
                data-testid="nav-home"
              >
                Home
              </Link>
              <Link 
                href="/bikes" 
                className={`text-sm font-medium hover:text-primary transition-colors ${location === '/bikes' ? 'text-primary' : ''}`}
                data-testid="nav-bikes"
              >
                Bikes
              </Link>
              <Link 
                href="/scooters" 
                className={`text-sm font-medium hover:text-primary transition-colors ${location === '/scooters' ? 'text-primary' : ''}`}
                data-testid="nav-scooters"
              >
                Scooters
              </Link>
              <Link 
                href="/evs" 
                className={`text-sm font-medium hover:text-primary transition-colors ${location === '/evs' ? 'text-primary' : ''}`}
                data-testid="nav-evs"
              >
                EVs
              </Link>
              <Link 
                href="/used" 
                className={`text-sm font-medium hover:text-primary transition-colors ${location === '/used' ? 'text-primary' : ''}`}
                data-testid="nav-used"
              >
                Used
              </Link>
              <Link 
                href="/showroom" 
                className={`text-sm font-medium hover:text-primary transition-colors ${location === '/showroom' ? 'text-primary' : ''}`}
                data-testid="nav-showroom"
              >
                Showroom
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    type="search"
                    placeholder="Search bikes, scooters, brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full"
                    data-testid="input-search"
                  />
                </div>
              </form>
            </div>
          </div>

          {/* Mobile Navigation & Search */}
          <div className="lg:hidden flex-1 mx-4">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full"
                  data-testid="input-search-mobile"
                />
              </div>
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              data-testid="button-favorites"
            >
              <Heart className="h-5 w-5" />
              <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                3
              </Badge>
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              data-testid="button-compare"
            >
              <ShoppingCart className="h-5 w-5" />
              <Badge variant="secondary" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                2
              </Badge>
            </Button>

            <Button
              variant="outline"
              onClick={onAuthClick}
              className="flex items-center space-x-2"
              data-testid="button-login"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Login</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden pb-4 border-t border-border mt-4 pt-4">
          <nav className="grid grid-cols-3 gap-4">
            <Link 
              href="/" 
              className={`text-center py-2 text-sm font-medium hover:text-primary transition-colors ${location === '/' ? 'text-primary' : ''}`}
              data-testid="nav-mobile-home"
            >
              Home
            </Link>
            <Link 
              href="/bikes" 
              className={`text-center py-2 text-sm font-medium hover:text-primary transition-colors ${location === '/bikes' ? 'text-primary' : ''}`}
              data-testid="nav-mobile-bikes"
            >
              Bikes
            </Link>
            <Link 
              href="/scooters" 
              className={`text-center py-2 text-sm font-medium hover:text-primary transition-colors ${location === '/scooters' ? 'text-primary' : ''}`}
              data-testid="nav-mobile-scooters"
            >
              Scooters
            </Link>
            <Link 
              href="/evs" 
              className={`text-center py-2 text-sm font-medium hover:text-primary transition-colors ${location === '/evs' ? 'text-primary' : ''}`}
              data-testid="nav-mobile-evs"
            >
              EVs
            </Link>
            <Link 
              href="/used" 
              className={`text-center py-2 text-sm font-medium hover:text-primary transition-colors ${location === '/used' ? 'text-primary' : ''}`}
              data-testid="nav-mobile-used"
            >
              Used
            </Link>
            <Link 
              href="/showroom" 
              className={`text-center py-2 text-sm font-medium hover:text-primary transition-colors ${location === '/showroom' ? 'text-primary' : ''}`}
              data-testid="nav-mobile-showroom"
            >
              Showroom
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}