import { useState } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  onFilterToggle?: () => void;
  onCategoryChange?: (category: string) => void;
  onSortChange?: (sort: string) => void;
  showFilters?: boolean;
  currentCategory?: string;
  currentSort?: string;
  placeholder?: string;
}

export default function SearchBar({ 
  onSearch, 
  onFilterToggle, 
  onCategoryChange,
  onSortChange,
  showFilters = false,
  currentCategory = 'all',
  currentSort = 'featured',
  placeholder = "Search vehicles..."
}: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch?.(value);
  };

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'bikes', label: 'Bikes' },
    { value: 'scooters', label: 'Scooters' },
    { value: 'evs', label: 'Electric Vehicles' },
    { value: 'used', label: 'Used Vehicles' }
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'mileage', label: 'Best Mileage' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'newest', label: 'Newest First' }
  ];

  return (
    <div className="w-full space-y-4">
      {/* Main Search Bar */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10 h-12 text-base"
            data-testid="search-input"
          />
        </div>
        <Button
          variant={showFilters ? "default" : "outline"}
          size="lg"
          onClick={onFilterToggle}
          className="h-12 px-4"
          data-testid="filter-toggle"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Category and Sort Row */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-48">
          <Select value={currentCategory} onValueChange={onCategoryChange}>
            <SelectTrigger className="h-10" data-testid="category-select">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex-1 min-w-48">
          <Select value={currentSort} onValueChange={onSortChange}>
            <SelectTrigger className="h-10" data-testid="sort-select">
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
        </div>
      </div>
    </div>
  );
}