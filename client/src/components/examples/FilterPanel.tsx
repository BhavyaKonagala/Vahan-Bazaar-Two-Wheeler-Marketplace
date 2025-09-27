import FilterPanel from '../FilterPanel';

export default function FilterPanelExample() {
  return (
    <FilterPanel
      onFiltersChange={(filters) => console.log('Filters changed:', filters)}
      onClose={() => console.log('Filter panel closed')}
      isOpen={true}
    />
  );
}