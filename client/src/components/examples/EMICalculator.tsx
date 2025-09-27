import EMICalculator from '../EMICalculator';

export default function EMICalculatorExample() {
  return (
    <EMICalculator
      vehiclePrice={750000}
      onCalculate={(result) => console.log('EMI Result:', result)}
    />
  );
}