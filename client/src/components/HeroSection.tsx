import { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

interface HeroSectionProps {
  backgroundImage: string;
  onSearch?: (query: string) => void;
  onCategorySelect?: (category: string) => void;
}

export default function HeroSection({ 
  backgroundImage, 
  onSearch, 
  onCategorySelect 
}: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
    console.log('Hero search triggered:', searchQuery);
  };

  const categories = [
    { 
      id: 'bikes', 
      name: 'Motorcycles', 
      description: 'Explore high-performance bikes',
      count: '2,500+ models'
    },
    { 
      id: 'scooters', 
      name: 'Scooters', 
      description: 'Perfect for city commuting',
      count: '800+ models'
    },
    { 
      id: 'electric', 
      name: 'Electric Vehicles', 
      description: 'Eco-friendly future rides',
      count: '300+ models'
    }
  ];

  return (
    <section className="relative">
      {/* Hero Background */}
      <div 
        className="relative h-[600px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Buy and Sell Bikes in{' '}
              <span className="text-blue-400">Seconds</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              The ultimate bike inventory management for dealerships. 
              Track sales, manage inventory, and grow your business effortlessly.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-8">
              <div className="flex bg-white/10 backdrop-blur-sm rounded-lg p-2 max-w-lg">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 h-5 w-5" />
                  <Input
                    type="search"
                    placeholder="Search by brand, model, or type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-transparent border-0 text-white placeholder:text-white/70 focus-visible:ring-1 focus-visible:ring-white/50"
                    data-testid="input-hero-search"
                  />
                </div>
                <Button 
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-testid="button-hero-search"
                >
                  Search
                </Button>
              </div>
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-browse-vehicles"
              >
                Browse Vehicles
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
                data-testid="button-sell-vehicle"
              >
                Sell Your Vehicle
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className="hover-elevate cursor-pointer transition-all duration-200 bg-card/95 backdrop-blur-sm"
              onClick={() => {
                onCategorySelect?.(category.id);
                console.log('Category selected:', category.name);
              }}
              data-testid={`card-category-${category.id}`}
            >
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                <p className="text-muted-foreground mb-3">{category.description}</p>
                <p className="text-sm font-medium text-primary">{category.count}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}