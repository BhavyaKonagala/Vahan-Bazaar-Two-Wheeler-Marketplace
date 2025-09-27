import ComparisonTool from '../ComparisonTool';
import sportsbikeImage from '@assets/generated_images/Sample_sports_bike_product_8a84483a.png';
import scooterImage from '@assets/generated_images/Sample_scooter_product_image_024ade78.png';

export default function ComparisonToolExample() {
  const sampleVehicles = [
    {
      id: 'bike-1',
      name: 'Ninja ZX-10R',
      brand: 'Kawasaki',
      price: 1599000,
      image: sportsbikeImage,
      specs: {
        engine: '998cc, 4-cylinder',
        power: '200 bhp @ 13,200 rpm',
        torque: '114.9 Nm @ 11,400 rpm',
        mileage: '15 km/l',
        fuelCapacity: '17 litres',
        weight: '207 kg',
        topSpeed: '299 km/h',
        transmission: '6-speed manual',
        fuelType: 'petrol' as const
      }
    },
    {
      id: 'scooter-1',
      name: 'Activa 125',
      brand: 'Honda',
      price: 95000,
      image: scooterImage,
      specs: {
        engine: '124cc, Single cylinder',
        power: '8.29 bhp @ 6,500 rpm',
        torque: '10.3 Nm @ 5,000 rpm',
        mileage: '60 km/l',
        fuelCapacity: '5.3 litres',
        weight: '109 kg',
        topSpeed: '85 km/h',
        transmission: 'CVT',
        fuelType: 'petrol' as const
      }
    }
  ];

  return (
    <ComparisonTool
      vehicles={sampleVehicles}
      onAddVehicle={() => console.log('Add vehicle clicked')}
      onRemoveVehicle={(id) => console.log('Remove vehicle:', id)}
    />
  );
}