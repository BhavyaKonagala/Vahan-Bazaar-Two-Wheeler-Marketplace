import VehicleCard from '../VehicleCard';
import sportsbikeImage from '@assets/generated_images/Sample_sports_bike_product_8a84483a.png';

export default function VehicleCardExample() {
  return (
    <div className="max-w-sm">
      <VehicleCard
        id="bike-1"
        name="Ninja ZX-10R"
        brand="Kawasaki"
        price={1599000}
        originalPrice={1699000}
        image={sportsbikeImage}
        fuelType="petrol"
        mileage="15 km/l"
        engineSize="998cc"
        isNew={true}
        onFavorite={(id) => console.log('Favorited:', id)}
        onCompare={(id) => console.log('Added to compare:', id)}
        onClick={(id) => console.log('Clicked vehicle:', id)}
      />
    </div>
  );
}