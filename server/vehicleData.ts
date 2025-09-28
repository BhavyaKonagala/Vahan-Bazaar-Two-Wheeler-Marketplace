import { Vehicle, Dealer, Review } from '../shared/schema';

export const dealers: Omit<Dealer, 'id' | 'createdAt'>[] = [
  {
    name: "Royal Enfield Showroom",
    address: "MG Road, Connaught Place",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110001",
    phone: "+91-11-2334-5678",
    email: "delhi@royalenfield.com",
    rating: "4.5",
    reviewCount: 245,
    isVerified: true,
  },
  {
    name: "Honda BigWing",
    address: "Banjara Hills Road No. 12",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500034",
    phone: "+91-40-2345-6789",
    email: "hyderabad@hondabigwing.com",
    rating: "4.3",
    reviewCount: 189,
    isVerified: true,
  },
  {
    name: "Bajaj Pro Biking",
    address: "FC Road, Pune",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411004",
    phone: "+91-20-2567-8901",
    email: "pune@bajajprobike.com",
    rating: "4.2",
    reviewCount: 156,
    isVerified: true,
  },
  {
    name: "TVS Supreme Motors",
    address: "Anna Salai, T. Nagar",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600017",
    phone: "+91-44-2345-6789",
    email: "chennai@tvsmotors.com",
    rating: "4.4",
    reviewCount: 203,
    isVerified: true,
  },
];

export const vehicles: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>[] = [
  // Sports Bikes
  {
    name: "Royal Enfield Continental GT 650",
    brand: "Royal Enfield",
    model: "Continental GT 650",
    year: 2024,
    price: "325000.00",
    originalPrice: "340000.00",
    category: "bikes",
    type: "sports",
    fuelType: "petrol",
    engine: "648cc",
    mileage: "25.00",
    topSpeed: 160,
    power: "47 bhp @ 7,250 rpm",
    torque: "52 Nm @ 5,250 rpm",
    transmission: "manual",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "Twin-cylinder engine",
      "USD front forks",
      "Twin rear shocks",
      "Dual-channel ABS",
      "LED headlamp",
      "Digital instrument cluster",
      "Pirelli tyres"
    ],
    colors: ["Ventura Blue", "Rocker Red", "Black Magic"],
    specifications: {
      "Engine Type": "648cc, Twin-cylinder, 4-stroke, SOHC",
      "Max Power": "47 bhp @ 7,250 rpm",
      "Max Torque": "52 Nm @ 5,250 rpm",
      "Gearbox": "6-speed manual",
      "Fuel Tank": "12.5 litres",
      "Kerb Weight": "202 kg",
      "Seat Height": "800 mm",
      "Ground Clearance": "174 mm",
      "Wheelbase": "1400 mm"
    },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    dealerId: "dealer-1",
    rating: "4.6",
    reviewCount: 89
  },
  {
    name: "Kawasaki Ninja 300",
    brand: "Kawasaki",
    model: "Ninja 300",
    year: 2024,
    price: "340000.00",
    originalPrice: "355000.00",
    category: "bikes",
    type: "sports",
    fuelType: "petrol",
    engine: "296cc",
    mileage: "32.00",
    topSpeed: 180,
    power: "39 bhp @ 11,000 rpm",
    torque: "27 Nm @ 10,000 rpm",
    transmission: "manual",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "Parallel-twin engine",
      "Slipper clutch",
      "ABS",
      "Full fairing",
      "Digital instrument panel",
      "LED lights",
      "Ninja styling"
    ],
    colors: ["Lime Green", "Pearl Storm Gray"],
    specifications: {
      "Engine Type": "296cc, Parallel-twin, 4-stroke, DOHC",
      "Max Power": "39 bhp @ 11,000 rpm",
      "Max Torque": "27 Nm @ 10,000 rpm",
      "Gearbox": "6-speed manual",
      "Fuel Tank": "17 litres",
      "Kerb Weight": "172 kg",
      "Seat Height": "785 mm",
      "Ground Clearance": "130 mm"
    },
    isAvailable: true,
    isPopular: true,
    isFeatured: false,
    dealerId: "dealer-2",
    rating: "4.5",
    reviewCount: 156
  },

  // Commuter Bikes
  {
    name: "Honda CB Shine",
    brand: "Honda",
    model: "CB Shine",
    year: 2024,
    price: "78000.00",
    originalPrice: "82000.00",
    category: "bikes",
    type: "commuter",
    fuelType: "petrol",
    engine: "124cc",
    mileage: "65.00",
    topSpeed: 100,
    power: "10.7 bhp @ 7,500 rpm",
    torque: "11 Nm @ 6,000 rpm",
    transmission: "manual",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "HET engine",
      "CBS",
      "LED headlamp",
      "Digital-analog meter",
      "Tubeless tyres",
      "Electric start",
      "Maintenance-free battery"
    ],
    colors: ["Black", "Red", "Blue", "Silver"],
    specifications: {
      "Engine Type": "124cc, Single-cylinder, 4-stroke, OHC",
      "Max Power": "10.7 bhp @ 7,500 rpm",
      "Max Torque": "11 Nm @ 6,000 rpm",
      "Gearbox": "5-speed manual",
      "Fuel Tank": "10.5 litres",
      "Kerb Weight": "123 kg",
      "Seat Height": "798 mm",
      "Ground Clearance": "165 mm"
    },
    isAvailable: true,
    isPopular: true,
    isFeatured: false,
    dealerId: "dealer-2",
    rating: "4.3",
    reviewCount: 234
  },

  // Scooters
  {
    name: "Honda Activa 6G",
    brand: "Honda",
    model: "Activa 6G",
    year: 2024,
    price: "75000.00",
    originalPrice: "78000.00",
    category: "scooters",
    type: "scooter",
    fuelType: "petrol",
    engine: "109.51cc",
    mileage: "60.00",
    topSpeed: 83,
    power: "7.68 bhp @ 8,000 rpm",
    torque: "8.84 Nm @ 5,750 rpm",
    transmission: "cvt",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "HET engine",
      "CBS",
      "LED headlamp",
      "Eco indicator",
      "External fuel filler",
      "Mobile charging socket",
      "Silent start system"
    ],
    colors: ["Pearl Amazing White", "Matte Axis Gray Metallic", "Black", "Red"],
    specifications: {
      "Engine Type": "109.51cc, Single-cylinder, 4-stroke, OHC",
      "Max Power": "7.68 bhp @ 8,000 rpm",
      "Max Torque": "8.84 Nm @ 5,750 rpm",
      "Transmission": "CVT",
      "Fuel Tank": "5.3 litres",
      "Kerb Weight": "109 kg",
      "Seat Height": "765 mm",
      "Ground Clearance": "171 mm"
    },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    dealerId: "dealer-2",
    rating: "4.4",
    reviewCount: 445
  },

  {
    name: "TVS Jupiter",
    brand: "TVS",
    model: "Jupiter",
    year: 2024,
    price: "73000.00",
    originalPrice: "76000.00",
    category: "scooters",
    type: "scooter",
    fuelType: "petrol",
    engine: "109.7cc",
    mileage: "62.00",
    topSpeed: 85,
    power: "7.88 bhp @ 7,000 rpm",
    torque: "8.8 Nm @ 5,500 rpm",
    transmission: "cvt",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "ET-Fi engine",
      "Synchronized braking",
      "LED DRL",
      "Eco mode",
      "USB charger",
      "Largest-in-class seat",
      "Multi-utility hook"
    ],
    colors: ["Starlight Blue", "Titanium Grey", "Mystic Gold", "Royal Wine"],
    specifications: {
      "Engine Type": "109.7cc, Single-cylinder, 4-stroke, OHV",
      "Max Power": "7.88 bhp @ 7,000 rpm",
      "Max Torque": "8.8 Nm @ 5,500 rpm",
      "Transmission": "CVT",
      "Fuel Tank": "6 litres",
      "Kerb Weight": "108 kg",
      "Seat Height": "765 mm",
      "Ground Clearance": "165 mm"
    },
    isAvailable: true,
    isPopular: false,
    isFeatured: false,
    dealerId: "dealer-4",
    rating: "4.2",
    reviewCount: 189
  },

  // Electric Vehicles
  {
    name: "Ather 450X",
    brand: "Ather",
    model: "450X",
    year: 2024,
    price: "145000.00",
    originalPrice: "155000.00",
    category: "evs",
    type: "electric",
    fuelType: "electric",
    engine: "Electric Motor",
    mileage: "116.00", // km per charge
    topSpeed: 90,
    power: "6.2 kW",
    torque: "26 Nm",
    transmission: "automatic",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "Lithium-ion battery",
      "7-inch touchscreen",
      "Google Maps navigation",
      "OTA updates",
      "Reverse mode",
      "Side-stand alarm",
      "Anti-theft alarm"
    ],
    colors: ["Space Grey", "Still White", "Cosmic Black"],
    specifications: {
      "Motor Type": "PMSM (Permanent Magnet Synchronous Motor)",
      "Peak Power": "6.2 kW",
      "Max Torque": "26 Nm",
      "Battery": "3.24 kWh Lithium-ion",
      "Range": "116 km (Eco mode)",
      "Charging Time": "5.5 hours (0-100%)",
      "Kerb Weight": "108 kg",
      "Seat Height": "800 mm",
      "Ground Clearance": "155 mm"
    },
    isAvailable: true,
    isPopular: true,
    isFeatured: true,
    dealerId: "dealer-1",
    rating: "4.5",
    reviewCount: 127
  },

  {
    name: "Bajaj Chetak Electric",
    brand: "Bajaj",
    model: "Chetak Electric",
    year: 2024,
    price: "135000.00",
    originalPrice: "145000.00",
    category: "evs",
    type: "electric",
    fuelType: "electric",
    engine: "Electric Motor",
    mileage: "108.00",
    topSpeed: 73,
    power: "4.08 kW",
    torque: "16.2 Nm",
    transmission: "automatic",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "Lithium-ion battery",
      "LED lighting",
      "Regenerative braking",
      "All-weather protection",
      "Digital instrument cluster",
      "Mobile connectivity",
      "Remote diagnostics"
    ],
    colors: ["Hazelnut", "Indigo Metallic", "Citrus Rush"],
    specifications: {
      "Motor Type": "BLDC Hub Motor",
      "Peak Power": "4.08 kW",
      "Max Torque": "16.2 Nm",
      "Battery": "3 kWh Lithium-ion",
      "Range": "108 km (Eco mode)",
      "Charging Time": "5 hours (0-100%)",
      "Kerb Weight": "118 kg",
      "Seat Height": "770 mm",
      "Ground Clearance": "150 mm"
    },
    isAvailable: true,
    isPopular: false,
    isFeatured: false,
    dealerId: "dealer-3",
    rating: "4.1",
    reviewCount: 89
  },

  // Used Vehicles
  {
    name: "Yamaha FZ-S V3 (2022)",
    brand: "Yamaha",
    model: "FZ-S V3",
    year: 2022,
    price: "85000.00",
    originalPrice: "120000.00",
    category: "used",
    type: "commuter",
    fuelType: "petrol",
    engine: "149cc",
    mileage: "50.00",
    topSpeed: 114,
    power: "12.4 bhp @ 7,250 rpm",
    torque: "13.3 Nm @ 5,500 rpm",
    transmission: "manual",
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    features: [
      "Blue Core engine",
      "Single-channel ABS",
      "LED headlamp",
      "Digital instrument cluster",
      "Side-stand engine cut-off",
      "Fuel injection",
      "Well maintained"
    ],
    colors: ["Racing Blue"],
    specifications: {
      "Engine Type": "149cc, Single-cylinder, 4-stroke, SOHC",
      "Max Power": "12.4 bhp @ 7,250 rpm",
      "Max Torque": "13.3 Nm @ 5,500 rpm",
      "Gearbox": "5-speed manual",
      "Fuel Tank": "13 litres",
      "Kerb Weight": "135 kg",
      "Seat Height": "810 mm",
      "Odometer": "18,500 km"
    },
    isAvailable: true,
    isPopular: false,
    isFeatured: false,
    dealerId: "dealer-1",
    rating: "4.0",
    reviewCount: 12
  }
];

export const sampleReviews: Omit<Review, 'id' | 'createdAt'>[] = [
  {
    userId: "user-1",
    vehicleId: "vehicle-1",
    rating: 5,
    title: "Excellent Performance and Style",
    content: "The Continental GT 650 is an absolute beauty! The twin-cylinder engine provides smooth power delivery and the styling is top-notch. Perfect for weekend rides.",
    pros: ["Great engine sound", "Comfortable riding position", "Excellent build quality", "Classic styling"],
    cons: ["Could be more fuel efficient", "Rear suspension could be softer"],
    helpfulCount: 23
  },
  {
    userId: "user-2",
    vehicleId: "vehicle-1",
    rating: 4,
    title: "Good bike but has some issues",
    content: "Overall a good motorcycle with decent performance. The engine is refined but I expected better fuel economy. Service network is good.",
    pros: ["Smooth engine", "Good service network", "Comfortable for long rides"],
    cons: ["Average fuel economy", "Expensive maintenance"],
    helpfulCount: 12
  }
];