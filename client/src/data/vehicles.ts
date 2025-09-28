// Combined vehicle data for VahanBazaar
import bikesData from './bikes';
import scootersData from './scooters';
import evsData from './evs';
import usedData from './used';

// Combine all vehicle data
export const allVehiclesData = [
  ...bikesData,
  ...scootersData,
  ...evsData,
  ...usedData
];

// Export individual categories
export { bikesData, scootersData, evsData, usedData };

// Helper function to get vehicles by category
export const getVehiclesByCategory = (category: string) => {
  switch (category.toLowerCase()) {
    case 'bikes':
      return bikesData;
    case 'scooters':
      return scootersData;
    case 'evs':
      return evsData;
    case 'used':
      return usedData;
    case 'all':
    default:
      return allVehiclesData;
  }
};

export default allVehiclesData;