import { useState } from 'react';
import { Grid, List, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import VehicleCard from './VehicleCard';
import FilterPanel from './FilterPanel';

interface Vehicle {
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
}

interface VehicleGridProps {
  vehicles?: Vehicle[];
  title?: string;
  onVehicleClick?: (id: string) => void;
}

export default function VehicleGrid({ 
  vehicles = [], 
  title = "Available Vehicles",
  onVehicleClick 
}: VehicleGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('price-low');
  const [showFilters, setShowFilters] = useState(false);
  const [filteredVehicles, setFilteredVehicles] = useState(vehicles);

  const sortOptions = [
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'name', label: 'Name: A to Z' },
    { value: 'mileage', label: 'Best Mileage' },
    { value: 'newest', label: 'Newest First' }
  ];

  const handleSort = (value: string) => {
    setSortBy(value);
    let sorted = [...filteredVehicles];
    
    switch (value) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'mileage':
        sorted.sort((a, b) => {
          const aMileage = parseFloat(a.mileage.replace(/[^\d.]/g, ''));
          const bMileage = parseFloat(b.mileage.replace(/[^\d.]/g, ''));
          return bMileage - aMileage;
        });
        break;
      case 'newest':
        sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }
    
    setFilteredVehicles(sorted);
    console.log('Vehicles sorted by:', value);
  };

  const handleFiltersChange = (filters: any) => {
    let filtered = [...vehicles];
    
    // Apply price filter
    if (filters.priceRange) {
      filtered = filtered.filter(v => 
        v.price >= filters.priceRange[0] && v.price <= filters.priceRange[1]
      );
    }
    
    // Apply brand filter
    if (filters.brands && filters.brands.length > 0) {
      filtered = filtered.filter(v => filters.brands.includes(v.brand));
    }
    
    // Apply fuel type filter
    if (filters.fuelTypes && filters.fuelTypes.length > 0) {
      filtered = filtered.filter(v => 
        filters.fuelTypes.some((type: string) => 
          type.toLowerCase() === v.fuelType.toLowerCase()
        )
      );
    }
    
    setFilteredVehicles(filtered);
    console.log('Filters applied:', filters, 'Results:', filtered.length);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-muted-foreground">
            {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? 's' : ''} available
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Sort */}
          <Select value={sortBy} onValueChange={handleSort}>
            <SelectTrigger className="w-48" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Filters Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
            data-testid="button-toggle-filters"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>

          {/* View Mode */}
          <div className="flex items-center border rounded-md">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
              data-testid="button-grid-view"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
              data-testid="button-list-view"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        {showFilters && (
          <div className="w-80 flex-shrink-0">
            <FilterPanel
              onFiltersChange={handleFiltersChange}
              onClose={() => setShowFilters(false)}
              isOpen={showFilters}
            />
          </div>
        )}

        {/* Vehicle Grid/List */}
        <div className="flex-1">
          {filteredVehicles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No vehicles found matching your criteria
              </p>
              <Button 
                variant="outline" 
                onClick={() => setFilteredVehicles(vehicles)}
                data-testid="button-clear-all-filters"
              >
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div 
              className={
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  {...vehicle}
                  onClick={onVehicleClick}
                  onFavorite={(id) => console.log('Favorited:', id)}
                  onCompare={(id) => console.log('Added to compare:', id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}