import { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Slider } from '@/components/ui/slider';

interface FilterPanelProps {
  onFiltersChange?: (filters: any) => void;
  onClose?: () => void;
  isOpen?: boolean;
}

export default function FilterPanel({ onFiltersChange, onClose, isOpen = true }: FilterPanelProps) {
  const [priceRange, setPriceRange] = useState([50000, 2000000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [mileageRange, setMileageRange] = useState([10, 50]);

  const brands = [
    'Honda', 'Yamaha', 'TVS', 'Bajaj', 'Royal Enfield', 
    'Kawasaki', 'Suzuki', 'Hero MotoCorp', 'KTM', 'Ducati'
  ];

  const fuelTypes = ['Petrol', 'Electric', 'Diesel', 'CNG'];
  const categories = ['Motorcycle', 'Scooter', 'Sports Bike', 'Cruiser', 'Commuter'];

  const handleBrandChange = (brand: string, checked: boolean) => {
    const updated = checked 
      ? [...selectedBrands, brand]
      : selectedBrands.filter(b => b !== brand);
    setSelectedBrands(updated);
    updateFilters({ brands: updated });
  };

  const handleFuelTypeChange = (type: string, checked: boolean) => {
    const updated = checked 
      ? [...selectedFuelTypes, type]
      : selectedFuelTypes.filter(t => t !== type);
    setSelectedFuelTypes(updated);
    updateFilters({ fuelTypes: updated });
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    const updated = checked 
      ? [...selectedCategories, category]
      : selectedCategories.filter(c => c !== category);
    setSelectedCategories(updated);
    updateFilters({ categories: updated });
  };

  const updateFilters = (changes: any) => {
    const filters = {
      priceRange,
      brands: selectedBrands,
      fuelTypes: selectedFuelTypes,
      categories: selectedCategories,
      mileageRange,
      ...changes
    };
    onFiltersChange?.(filters);
    console.log('Filters updated:', filters);
  };

  const clearAllFilters = () => {
    setPriceRange([50000, 2000000]);
    setSelectedBrands([]);
    setSelectedFuelTypes([]);
    setSelectedCategories([]);
    setMileageRange([10, 50]);
    updateFilters({
      priceRange: [50000, 2000000],
      brands: [],
      fuelTypes: [],
      categories: [],
      mileageRange: [10, 50]
    });
  };

  if (!isOpen) return null;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Filters
        </CardTitle>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={clearAllFilters}
            data-testid="button-clear-filters"
          >
            Clear All
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onClose}
            data-testid="button-close-filters"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Price Range */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0">
              <Label className="font-medium">Price Range</Label>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 pt-4">
            <Slider
              value={priceRange}
              onValueChange={(value) => {
                setPriceRange(value);
                updateFilters({ priceRange: value });
              }}
              max={2000000}
              min={50000}
              step={10000}
              className="w-full"
              data-testid="slider-price-range"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>₹{priceRange[0].toLocaleString()}</span>
              <span>₹{priceRange[1].toLocaleString()}</span>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Brands */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0">
              <Label className="font-medium">Brands</Label>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-4">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                  data-testid={`checkbox-brand-${brand.toLowerCase()}`}
                />
                <Label 
                  htmlFor={`brand-${brand}`} 
                  className="text-sm font-normal cursor-pointer"
                >
                  {brand}
                </Label>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Fuel Type */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0">
              <Label className="font-medium">Fuel Type</Label>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-4">
            {fuelTypes.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`fuel-${type}`}
                  checked={selectedFuelTypes.includes(type)}
                  onCheckedChange={(checked) => handleFuelTypeChange(type, checked as boolean)}
                  data-testid={`checkbox-fuel-${type.toLowerCase()}`}
                />
                <Label 
                  htmlFor={`fuel-${type}`} 
                  className="text-sm font-normal cursor-pointer"
                >
                  {type}
                </Label>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Category */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0">
              <Label className="font-medium">Category</Label>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-4">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                  data-testid={`checkbox-category-${category.toLowerCase().replace(' ', '-')}`}
                />
                <Label 
                  htmlFor={`category-${category}`} 
                  className="text-sm font-normal cursor-pointer"
                >
                  {category}
                </Label>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Mileage */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0">
              <Label className="font-medium">Mileage (km/l)</Label>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 pt-4">
            <Slider
              value={mileageRange}
              onValueChange={(value) => {
                setMileageRange(value);
                updateFilters({ mileageRange: value });
              }}
              max={50}
              min={10}
              step={1}
              className="w-full"
              data-testid="slider-mileage-range"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{mileageRange[0]} km/l</span>
              <span>{mileageRange[1]} km/l</span>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}