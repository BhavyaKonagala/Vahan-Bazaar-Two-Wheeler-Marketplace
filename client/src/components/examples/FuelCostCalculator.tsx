import FuelCostCalculator from '../FuelCostCalculator';

export default function FuelCostCalculatorExample() {
  return (
    <FuelCostCalculator
      vehicleMileage={45}
      onCalculate={(result) => console.log('Fuel Cost Result:', result)}
    />
  );
}