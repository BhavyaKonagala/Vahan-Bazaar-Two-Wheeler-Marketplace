import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Import models
import Vehicle from './server/models/Vehicle.ts';
import User from './server/models/User.ts';

const sampleVehicles = [
  {
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    model: "Classic 350",
    category: "bike",
    price: 198000,
    year: 2024,
    fuelType: "petrol",
    transmission: "manual",
    mileage: 40,
    engineCC: 349,
    images: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&h=600&fit=crop"
    ],
    specifications: {
      engine: "349cc Single Cylinder",
      power: "20.2 bhp",
      torque: "27 Nm",
      topSpeed: "120 km/h",
      fuelCapacity: "13.5 L",
      weight: "195 kg",
      brakes: "Disc (Front), Drum (Rear)",
      suspension: "Telescopic Forks (Front), Twin Shock Absorbers (Rear)"
    },
    features: ["Electric Start", "USB Charging Port", "LED Headlight", "Tripper Navigation"],
    description: "The Royal Enfield Classic 350 combines vintage styling with modern reliability.",
    isActive: true,
    inStock: true,
    stockQuantity: 15
  },
  {
    name: "Honda Activa 6G",
    brand: "Honda",
    model: "Activa 6G",
    category: "scooter",
    price: 74000,
    year: 2024,
    fuelType: "petrol",
    transmission: "automatic",
    mileage: 60,
    engineCC: 109,
    images: [
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?w=800&h=600&fit=crop"
    ],
    specifications: {
      engine: "109.51cc Single Cylinder",
      power: "7.68 bhp",
      torque: "8.84 Nm",
      topSpeed: "85 km/h",
      fuelCapacity: "5.3 L",
      weight: "107 kg",
      brakes: "Drum (Both)",
      suspension: "Telescopic (Front), Monoshock (Rear)"
    },
    features: ["LED Headlight", "External Fuel Filler", "Mobile Charging Socket", "Side Stand Indicator"],
    description: "India's most trusted scooter with enhanced features and superior fuel efficiency.",
    isActive: true,
    inStock: true,
    stockQuantity: 25
  },
  {
    name: "Tata Nexon EV",
    brand: "Tata",
    model: "Nexon EV",
    category: "ev",
    price: 1499000,
    year: 2024,
    fuelType: "electric",
    transmission: "automatic",
    mileage: 312, // Range in km
    batteryCapacity: "40.5 kWh",
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
    ],
    specifications: {
      motor: "Permanent Magnet Synchronous",
      power: "129 PS",
      torque: "245 Nm",
      topSpeed: "120 km/h",
      batteryCapacity: "40.5 kWh",
      weight: "1400 kg",
      chargingTime: "8.5 hours (AC), 56 minutes (DC)",
      range: "312 km"
    },
    features: ["Fast Charging", "Regenerative Braking", "iRA Connected Features", "Multiple Drive Modes"],
    description: "India's premium electric SUV with impressive range and advanced technology.",
    isActive: true,
    inStock: true,
    stockQuantity: 8
  },
  {
    name: "KTM Duke 390",
    brand: "KTM",
    model: "Duke 390",
    category: "bike",
    price: 289000,
    year: 2024,
    fuelType: "petrol",
    transmission: "manual",
    mileage: 25,
    engineCC: 373,
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop"
    ],
    specifications: {
      engine: "373.3cc Single Cylinder",
      power: "42.9 bhp",
      torque: "37 Nm",
      topSpeed: "167 km/h",
      fuelCapacity: "13.4 L",
      weight: "167 kg",
      brakes: "Disc (Both)",
      suspension: "USD Forks (Front), Monoshock (Rear)"
    },
    features: ["TFT Display", "Ride by Wire", "Quickshifter+", "Cornering ABS"],
    description: "The naked street fighter with cutting-edge technology and thrilling performance.",
    isActive: true,
    inStock: true,
    stockQuantity: 12
  },
  {
    name: "TVS Jupiter 125",
    brand: "TVS",
    model: "Jupiter 125",
    category: "scooter",
    price: 85000,
    year: 2024,
    fuelType: "petrol",
    transmission: "automatic",
    mileage: 55,
    engineCC: 124,
    images: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop"
    ],
    specifications: {
      engine: "124.8cc Single Cylinder",
      power: "8.15 bhp",
      torque: "10.5 Nm",
      topSpeed: "85 km/h",
      fuelCapacity: "6 L",
      weight: "115 kg",
      brakes: "Disc (Front), Drum (Rear)",
      suspension: "Telescopic (Front), Gas Charged (Rear)"
    },
    features: ["LED DRL", "Bluetooth Connectivity", "Navigation Assist", "Voice Assist"],
    description: "Premium family scooter with smart connectivity and superior comfort.",
    isActive: true,
    inStock: true,
    stockQuantity: 20
  },
  {
    name: "Ola S1 Pro",
    brand: "Ola Electric",
    model: "S1 Pro",
    category: "ev",
    price: 129000,
    year: 2024,
    fuelType: "electric",
    transmission: "automatic",
    mileage: 181, // Range in km
    batteryCapacity: "4 kWh",
    images: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop"
    ],
    specifications: {
      motor: "PMSM",
      power: "8.5 kW",
      torque: "58 Nm",
      topSpeed: "116 km/h",
      batteryCapacity: "4 kWh",
      weight: "125 kg",
      chargingTime: "6.5 hours",
      range: "181 km"
    },
    features: ["Touchscreen Display", "Bluetooth Connectivity", "Hill Assist", "Cruise Control"],
    description: "India's smartest electric scooter with advanced features and impressive range.",
    isActive: true,
    inStock: true,
    stockQuantity: 18
  }
];

async function populateDatabase() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing vehicles
    await Vehicle.deleteMany({});
    console.log('🗑️ Cleared existing vehicles');

    // Insert sample vehicles
    const insertedVehicles = await Vehicle.insertMany(sampleVehicles);
    console.log(`✅ Inserted ${insertedVehicles.length} sample vehicles`);

    // Log the inserted vehicles
    insertedVehicles.forEach((vehicle, index) => {
      console.log(`${index + 1}. ${vehicle.name} - ₹${vehicle.price.toLocaleString()}`);
    });

    await mongoose.disconnect();
    console.log('✅ Database population completed successfully!');
    console.log('🌐 Your VahanBazaar now has sample vehicles available!');
    
  } catch (error) {
    console.error('❌ Error populating database:', error);
  }
}

populateDatabase();