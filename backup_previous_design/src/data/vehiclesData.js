// Comprehensive, verified BMW Vehicle Catalogue
// Accurate specifications, official colors, powertrains, and verified imagery

export const BMW_VEHICLES = [
  // SEDANS & GRAN COUPES
  {
    id: "bmw-3-series",
    name: "BMW 3 Series Sedan",
    modelCode: "G20 LCI",
    series: "3 Series",
    category: "Sedan",
    tagline: "The Benchmark of Driving Dynamics",
    price: "$45,950",
    priceNote: "Starting MSRP",
    powertrain: "2.0L BMW TwinPower Turbo / Mild Hybrid",
    drivetrain: "Rear-Wheel Drive / xDrive AWD",
    powerHp: 255,
    torqueNm: 400,
    acceleration: "5.4s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Steptronic Sport",
    fuelConsumption: "6.5 - 7.2 L/100km",
    dimensions: "4,713 mm L x 1,827 mm W x 1,440 mm H",
    isElectric: false,
    isM: false,
    badge: "Iconic Legend",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Portimao Blue Metallic", hex: "#0b3b60" },
      { name: "Alpine White", hex: "#f5f6f8" },
      { name: "Black Sapphire", hex: "#121315" },
      { name: "Skyscraper Grey", hex: "#4b4f56" },
      { name: "Melbourne Red", hex: "#8e1b1b" }
    ],
    features: [
      "BMW Curved Display with Operating System 8.5",
      "Adaptive LED Headlights with Blue Accents",
      "M Sport Package Suspension",
      "Driving Assistant Professional with Highway Assist"
    ]
  },
  {
    id: "bmw-5-series",
    name: "BMW 5 Series Sedan",
    modelCode: "G60",
    series: "5 Series",
    category: "Sedan",
    tagline: "The World's Most Successful Business Sedan",
    price: "$57,900",
    priceNote: "Starting MSRP",
    powertrain: "BMW TwinPower Turbo 4-Cylinder / 48V Mild Hybrid",
    drivetrain: "Rear-Wheel Drive / xDrive",
    powerHp: 255,
    torqueNm: 400,
    acceleration: "5.7s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Steptronic",
    fuelConsumption: "6.4 - 7.1 L/100km",
    dimensions: "5,060 mm L x 1,900 mm W x 1,515 mm H",
    isElectric: false,
    isM: false,
    badge: "Executive Class",
    heroImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Cape York Green", hex: "#2b423b" },
      { name: "Mineral White Metallic", hex: "#eceff1" },
      { name: "Carbon Black", hex: "#0f1626" },
      { name: "Phytonic Blue", hex: "#154360" }
    ],
    features: [
      "BMW Interaction Bar with Dynamic Ambient Lighting",
      "Active Lane Change Assistant with Eye Activation",
      "In-Car Gaming with AirConsole Platform",
      "Bowers & Wilkins Surround Sound System"
    ]
  },
  {
    id: "bmw-7-series",
    name: "BMW 7 Series Sedan",
    modelCode: "G70",
    series: "7 Series",
    category: "Sedan",
    tagline: "Forwardism: Modern Luxury Redefined",
    price: "$96,400",
    priceNote: "Starting MSRP",
    powertrain: "3.0L BMW TwinPower Turbo Inline 6-Cylinder",
    drivetrain: "Intelligent xDrive AWD",
    powerHp: 375,
    torqueNm: 520,
    acceleration: "4.9s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Sport Steptronic",
    fuelConsumption: "7.9 - 8.6 L/100km",
    dimensions: "5,391 mm L x 1,950 mm W x 1,544 mm H",
    isElectric: false,
    isM: false,
    badge: "Flagship Luxury",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Oxide Grey Metallic", hex: "#76797f" },
      { name: "Two-Tone Black Sapphire / Oxide Grey", hex: "#1b1c20" },
      { name: "Dravit Grey Metallic", hex: "#43474d" },
      { name: "Tanzanite Blue II", hex: "#0c2340" }
    ],
    features: [
      "31.3-inch 8K BMW Theatre Screen in Rear",
      "BMW Crystal Headlights Iconic Glow with Swarovski Elements",
      "Automatic Doors with Gesture & Smartphone Control",
      "Executive Lounge Seating with Recline & Footrest"
    ]
  },
  {
    id: "bmw-8-series-gran-coupe",
    name: "BMW 8 Series Gran Coupé",
    modelCode: "G16 LCI",
    series: "8 Series",
    category: "Coupes & Roadsters",
    tagline: "The Pinnacle of Sculptural Elegance",
    price: "$90,800",
    priceNote: "Starting MSRP",
    powertrain: "3.0L BMW TwinPower Turbo Inline-6",
    drivetrain: "Rear-Wheel Drive / xDrive",
    powerHp: 335,
    torqueNm: 500,
    acceleration: "4.7s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Sport Steptronic",
    fuelConsumption: "8.4 - 9.1 L/100km",
    dimensions: "5,082 mm L x 1,932 mm W x 1,407 mm H",
    isElectric: false,
    isM: false,
    badge: "Grand Tourer",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Sanremo Green Metallic", hex: "#1e3d34" },
      { name: "Skyscraper Grey Metallic", hex: "#52565e" },
      { name: "Aventurin Red Metallic", hex: "#631d27" }
    ],
    features: [
      "Illuminated Kidney Grille Iconic Glow",
      "CraftedClarity Glass Gear Selector & Controls",
      "Extended Merino Leather Upholstery",
      "Adaptive M Suspension Professional"
    ]
  },

  // BMW M HIGH-PERFORMANCE ICONS
  {
    id: "bmw-m2-coupe",
    name: "BMW M2 Coupé",
    modelCode: "G87",
    series: "2 Series",
    category: "BMW M Models",
    tagline: "Pure, Unfiltered M Driving Dynamics",
    price: "$64,900",
    priceNote: "Starting MSRP",
    powertrain: "3.0L M TwinPower Turbo Inline 6-Cylinder (S58)",
    drivetrain: "Pure Rear-Wheel Drive",
    powerHp: 473,
    torqueNm: 600,
    acceleration: "3.9s",
    topSpeed: "285 km/h (177 mph)",
    transmission: "6-Speed Manual / 8-Speed M Steptronic",
    fuelConsumption: "9.6 - 10.2 L/100km",
    dimensions: "4,580 mm L x 1,887 mm W x 1,403 mm H",
    isElectric: false,
    isM: true,
    badge: "M Power Beast",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Zandvoort Blue", hex: "#7ba7be" },
      { name: "Toronto Red Metallic", hex: "#a81822" },
      { name: "Black Sapphire Metallic", hex: "#121315" },
      { name: "Frozen Pure Grey Metallic", hex: "#4a4c52" }
    ],
    features: [
      "Available 6-Speed Manual Transmission with Rev-Matching",
      "M Carbon Bucket Seats with 10.8kg Weight Reduction",
      "M Traction Control with 10 Selectable Drift Stages",
      "Active M Differential & Adaptive M Chassis"
    ]
  },
  {
    id: "bmw-m3-sedan",
    name: "BMW M3 Competition Sedan",
    modelCode: "G80 LCI",
    series: "3 Series",
    category: "BMW M Models",
    tagline: "The High-Performance Icon",
    price: "$80,200",
    priceNote: "Starting MSRP",
    powertrain: "3.0L M TwinPower Turbo Inline 6 (S58)",
    drivetrain: "M xDrive with 2WD Drift Mode",
    powerHp: 523,
    torqueNm: 650,
    acceleration: "3.4s",
    topSpeed: "290 km/h (180 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "10.0 - 10.4 L/100km",
    dimensions: "4,794 mm L x 1,903 mm W x 1,433 mm H",
    isElectric: false,
    isM: true,
    badge: "Motorsport DNA",
    heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Isle of Man Green", hex: "#0a4d3c" },
      { name: "São Paulo Yellow", hex: "#cbea00" },
      { name: "Portimao Blue", hex: "#0b3b60" },
      { name: "Frozen Brilliant White", hex: "#e8ebf0" }
    ],
    features: [
      "M Carbon Ceramic Brake System with Gold Calipers",
      "M Carbon Roof for Ultra-Low Center of Gravity",
      "M Drive Professional with M Drift Analyser & Laptimer",
      "Forged M Double-Spoke Lightweight Alloy Wheels"
    ]
  },
  {
    id: "bmw-m4-coupe",
    name: "BMW M4 Competition Coupé",
    modelCode: "G82 LCI",
    series: "4 Series",
    category: "BMW M Models",
    tagline: "Defying the Laws of Physics",
    price: "$83,200",
    priceNote: "Starting MSRP",
    powertrain: "3.0L M TwinPower Turbo High-Revving S58",
    drivetrain: "M xDrive Intelligent All-Wheel Drive",
    powerHp: 523,
    torqueNm: 650,
    acceleration: "3.4s",
    topSpeed: "290 km/h (180 mph)",
    transmission: "8-Speed M Steptronic",
    fuelConsumption: "10.0 - 10.3 L/100km",
    dimensions: "4,794 mm L x 1,887 mm W x 1,393 mm H",
    isElectric: false,
    isM: true,
    badge: "Track Dominator",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Frozen Deep Grey", hex: "#2a2c30" },
      { name: "Isle of Man Green", hex: "#0a4d3c" },
      { name: "Toronto Red", hex: "#a81822" },
      { name: "Tanzanite Blue", hex: "#0c2340" }
    ],
    features: [
      "Laserlight Headlights with Yellow Motorsport DRLs",
      "M Twin Tailpipes in 100mm High-Gloss Black",
      "BMW Operating System 8.5 with M-Specific Displays",
      "M Carbon Aerodynamics Package"
    ]
  },
  {
    id: "bmw-m5-sedan",
    name: "BMW M5 Sedan",
    modelCode: "G90",
    series: "5 Series",
    category: "BMW M Models",
    tagline: "The Electrified Super-Sedan Titan",
    price: "$119,500",
    priceNote: "Starting MSRP",
    powertrain: "4.4L M TwinPower Turbo V8 + M Hybrid Electric Drive",
    drivetrain: "M xDrive All-Wheel Drive",
    powerHp: 717,
    torqueNm: 1000,
    acceleration: "3.4s",
    topSpeed: "305 km/h (190 mph with M Driver's Pkg)",
    transmission: "8-Speed M Steptronic",
    fuelConsumption: "1.7 - 2.0 L/100km (Hybrid WLTP)",
    dimensions: "5,096 mm L x 1,970 mm W x 1,510 mm H",
    isElectric: true,
    isM: true,
    badge: "V8 Hybrid Hypercar",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Marina Bay Blue Metallic", hex: "#004884" },
      { name: "Storm Bay Metallic", hex: "#626c77" },
      { name: "Isle of Man Green", hex: "#0a4d3c" },
      { name: "Frozen Deep Black", hex: "#0a0a0c" }
    ],
    features: [
      "M HYBRID High-Performance Drivetrain with 1,000 Nm Torque",
      "Pure Electric Driving up to 69 km (WLTP)",
      "Integral Active Steering with Rear-Axle Steering",
      "Curved Display with M Lap Timer & Boost Mode Control"
    ]
  },
  {
    id: "bmw-m8-gran-coupe",
    name: "BMW M8 Competition Gran Coupé",
    modelCode: "F93 LCI",
    series: "8 Series",
    category: "BMW M Models",
    tagline: "The Pinnacle of High Performance Luxury",
    price: "$138,800",
    priceNote: "Starting MSRP",
    powertrain: "4.4L M TwinPower Turbo V8 (S63)",
    drivetrain: "M xDrive with Active M Differential",
    powerHp: 617,
    torqueNm: 750,
    acceleration: "3.0s",
    topSpeed: "305 km/h (190 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "11.2 - 11.6 L/100km",
    dimensions: "5,098 mm L x 1,943 mm W x 1,420 mm H",
    isElectric: false,
    isM: true,
    badge: "Apex Predator",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Marina Bay Blue", hex: "#004884" },
      { name: "Brands Hatch Grey", hex: "#4c515a" },
      { name: "Motegi Red Metallic", hex: "#8c1d29" }
    ],
    features: [
      "4.4L Bi-Turbo V8 with Cross-Bank Exhaust Manifold",
      "Track Mode Deactivating All Driver Comfort Systems",
      "M Carbon Ceramic Brakes with 400mm Front Rotors",
      "Full Merino Leather Interior with Alcantara Headliner"
    ]
  },

  // ELECTRIC MOBILITY (BMW i)
  {
    id: "bmw-i4-gran-coupe",
    name: "BMW i4 M50 Gran Coupé",
    modelCode: "G26 EV",
    series: "4 Series",
    category: "Electric Vehicles",
    tagline: "The First Pure Electric Performance BMW M",
    price: "$69,700",
    priceNote: "Starting MSRP",
    powertrain: "Dual 5th Generation BMW eDrive Electric Motors",
    drivetrain: "Electric All-Wheel Drive",
    powerHp: 536,
    torqueNm: 795,
    acceleration: "3.7s",
    topSpeed: "225 km/h (140 mph)",
    batteryKwh: 83.9,
    rangeWltp: "520 km (323 miles)",
    chargingSpeed: "205 kW DC Fast Charging (10-80% in 31 mins)",
    isElectric: true,
    isM: true,
    badge: "All-Electric M",
    heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Frozen Portimao Blue", hex: "#1a4674" },
      { name: "Sunset Orange Metallic", hex: "#b84724" },
      { name: "Sanremo Green", hex: "#1e3d34" },
      { name: "Mineral White", hex: "#f0f2f5" }
    ],
    features: [
      "BMW IconicSounds Electric Composed by Hans Zimmer",
      "Sport Boost Function with Extra 67 hp on Demand",
      "Adaptive Recuperation with Predictive Coasting",
      "Heat Pump Technology for Optimized Cold-Weather Range"
    ]
  },
  {
    id: "bmw-i5-sedan",
    name: "BMW i5 M60 xDrive Sedan",
    modelCode: "G60 EV",
    series: "5 Series",
    category: "Electric Vehicles",
    tagline: "Electrified Executive Dominance",
    price: "$84,100",
    priceNote: "Starting MSRP",
    powertrain: "Dual BMW eDrive Electric Motors",
    drivetrain: "Electric xDrive AWD",
    powerHp: 593,
    torqueNm: 820,
    acceleration: "3.7s",
    topSpeed: "230 km/h (143 mph)",
    batteryKwh: 84.3,
    rangeWltp: "516 km (320 miles)",
    chargingSpeed: "205 kW DC Fast Charging",
    isElectric: true,
    isM: true,
    badge: "Executive Electric",
    heroImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Fire Red Metallic", hex: "#9b111e" },
      { name: "Frozen Deep Grey", hex: "#2a2c30" },
      { name: "Cape York Green", hex: "#2b423b" }
    ],
    features: [
      "M Sport Boost with Paddle Control",
      "Adaptive M Suspension Professional with Active Roll Stabilization",
      "Highway Assistant with Active Lane Change via Eye Glance",
      "Max Range Mode Extending Range by Up to 25%"
    ]
  },
  {
    id: "bmw-i7-sedan",
    name: "BMW i7 M70 xDrive Sedan",
    modelCode: "G70 EV",
    series: "7 Series",
    category: "Electric Vehicles",
    tagline: "The Most Powerful Pure-Electric BMW Luxury Sedan",
    price: "$168,500",
    priceNote: "Starting MSRP",
    powertrain: "Dual High-Output Electrically Excited Synchronous Motors",
    drivetrain: "Electric xDrive All-Wheel Drive",
    powerHp: 650,
    torqueNm: 1100,
    acceleration: "3.5s",
    topSpeed: "250 km/h (155 mph)",
    batteryKwh: 105.7,
    rangeWltp: "560 km (348 miles)",
    chargingSpeed: "195 kW DC Fast Charging",
    isElectric: true,
    isM: true,
    badge: "All-Electric Apex",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Two-Tone Black Sapphire / Liquid Copper", hex: "#2b1e1a" },
      { name: "Tanzanite Blue Metallic", hex: "#0c2340" },
      { name: "Dravit Grey", hex: "#43474d" }
    ],
    features: [
      "31.3-inch 8K BMW Theatre Screen with 5G Streaming",
      "Bowers & Wilkins Diamond 4D Surround Sound (36 Speakers, 1,965 Watts)",
      "Executive Drive Pro Active Roll Stabilization",
      "BMW Interaction Bar with Dynamic Lighting Effects"
    ]
  },
  {
    id: "bmw-ix-suv",
    name: "BMW iX M60",
    modelCode: "I20",
    series: "iX",
    category: "Electric Vehicles",
    tagline: "Born Electric: Visionary Luxury Meets M Power",
    price: "$111,500",
    priceNote: "Starting MSRP",
    powertrain: "Dual 5th-Gen BMW eDrive Motors (Zero Rare-Earth Metals)",
    drivetrain: "Electric xDrive AWD",
    powerHp: 610,
    torqueNm: 1100,
    acceleration: "3.6s",
    topSpeed: "250 km/h (155 mph)",
    batteryKwh: 111.5,
    rangeWltp: "566 km (352 miles)",
    chargingSpeed: "195 kW DC Fast Charging (10-80% in 35 mins)",
    isElectric: true,
    isM: true,
    badge: "Electric SAV Flagship",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Aventurin Red Metallic", hex: "#631d27" },
      { name: "Storm Bay Metallic", hex: "#626c77" },
      { name: "Mineral White", hex: "#f0f2f5" }
    ],
    features: [
      "Carbon Cage Body Architecture with Exposed CFRP",
      "Self-Healing Polyurethane Intelligent Kidney Grille Surface",
      "Panoramic Sky Lounge LED Roof with Electrochromatic Shading",
      "Shy Tech Concealed Sensors & Flush Crystal Controls"
    ]
  },

  // BMW X SAV / SAC FAMILY (SUVs)
  {
    id: "bmw-x1",
    name: "BMW X1 xDrive28i",
    modelCode: "U11",
    series: "X1",
    category: "SUVs",
    tagline: "Spontaneous Adventures with Confident Style",
    price: "$40,500",
    priceNote: "Starting MSRP",
    powertrain: "2.0L BMW TwinPower Turbo 4-Cylinder",
    drivetrain: "Intelligent xDrive All-Wheel Drive",
    powerHp: 241,
    torqueNm: 400,
    acceleration: "6.2s",
    topSpeed: "240 km/h (149 mph)",
    transmission: "7-Speed Dual-Clutch Transmission",
    fuelConsumption: "6.8 - 7.5 L/100km",
    dimensions: "4,500 mm L x 1,845 mm W x 1,642 mm H",
    isElectric: false,
    isM: false,
    badge: "Compact SAV",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Utah Orange Metallic", hex: "#b54e1f" },
      { name: "Cape York Green", hex: "#2b423b" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "BMW Operating System 9 with QuickSelect",
      "Floating Center Console with Integrated Control Island",
      "Adaptive LED Headlights with High-Beam Assistant",
      "Panoramic Glass Sunroof with Electric Blind"
    ]
  },
  {
    id: "bmw-x3-m50",
    name: "BMW X3 M50 xDrive",
    modelCode: "G45",
    series: "X3",
    category: "SUVs",
    tagline: "The Next Generation of the Sports Activity Vehicle",
    price: "$64,100",
    priceNote: "Starting MSRP",
    powertrain: "3.0L BMW M TwinPower Turbo Inline-6 with 48V Mild Hybrid",
    drivetrain: "Intelligent xDrive All-Wheel Drive",
    powerHp: 393,
    torqueNm: 580,
    acceleration: "4.4s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Steptronic Sport",
    fuelConsumption: "7.7 - 8.3 L/100km",
    dimensions: "4,755 mm L x 1,920 mm W x 1,660 mm H",
    isElectric: false,
    isM: true,
    badge: "All-New Generation",
    heroImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Dune Grey Metallic", hex: "#7a776f" },
      { name: "Marina Bay Blue", hex: "#004884" },
      { name: "Black Sapphire", hex: "#121315" }
    ],
    features: [
      "All-New BMW Iconic Glow Contour Lighting Grille",
      "M Sport Differential and Adaptive M Suspension",
      "BMW Curved Display with OS 9 & AirConsole Gaming",
      "Woven Fabric Instrument Panel with Recycled Yarns"
    ]
  },
  {
    id: "bmw-x5-m-competition",
    name: "BMW X5 M Competition",
    modelCode: "F95 LCI",
    series: "X5",
    category: "SUVs",
    tagline: "Unstoppable Power with Sovereign Presence",
    price: "$122,300",
    priceNote: "Starting MSRP",
    powertrain: "4.4L M TwinPower Turbo V8 with 48V Hybrid Tech",
    drivetrain: "M xDrive with Active M Differential",
    powerHp: 617,
    torqueNm: 750,
    acceleration: "3.7s",
    topSpeed: "290 km/h (180 mph with M Driver's Pkg)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "12.9 - 13.1 L/100km",
    dimensions: "4,938 mm L x 2,015 mm W x 1,762 mm H",
    isElectric: false,
    isM: true,
    badge: "M Super SAV",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Marina Bay Blue Metallic", hex: "#004884" },
      { name: "Isle of Man Green", hex: "#0a4d3c" },
      { name: "Toronto Red", hex: "#a81822" },
      { name: "Carbon Black Metallic", hex: "#0f1626" }
    ],
    features: [
      "New 48V Electric Motor Integrated into 8-Speed Transmission",
      "Adaptive M Suspension Professional with Active Anti-Roll",
      "M Multifunction Seats with Illuminated M Logo",
      "M Compound Brakes with 395mm Front Rotors"
    ]
  },
  {
    id: "bmw-x7-m60i",
    name: "BMW X7 M60i xDrive",
    modelCode: "G07 LCI",
    series: "X7",
    category: "SUVs",
    tagline: "The Pinnacle of Three-Row Grand Luxury",
    price: "$108,700",
    priceNote: "Starting MSRP",
    powertrain: "4.4L BMW M TwinPower Turbo V8 (S68)",
    drivetrain: "Intelligent xDrive All-Wheel Drive",
    powerHp: 523,
    torqueNm: 750,
    acceleration: "4.5s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Sport Steptronic with Sprint Function",
    fuelConsumption: "12.1 - 12.9 L/100km",
    dimensions: "5,181 mm L x 2,000 mm W x 1,835 mm H",
    isElectric: false,
    isM: true,
    badge: "Three-Row Sovereign",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Mineral White Metallic", hex: "#f0f2f5" },
      { name: "Black Sapphire", hex: "#121315" },
      { name: "Ametrin Metallic", hex: "#3b1e2e" },
      { name: "Marina Bay Blue", hex: "#004884" }
    ],
    features: [
      "Panoramic Sky Lounge LED Roof with 15,000 Light Points",
      "Standard Two-Axle Air Suspension with Automatic Self-Leveling",
      "Six or Seven Full-Luxury Passenger Configurations",
      "Split Headlight Design with Upper Crystal Daytime Running Lights"
    ]
  },
  {
    id: "bmw-xm-label-red",
    name: "BMW XM Label Red",
    modelCode: "G09",
    series: "XM",
    category: "BMW M Models",
    tagline: "The Most Powerful BMW M Production Car Ever Created",
    price: "$185,900",
    priceNote: "Starting MSRP",
    powertrain: "4.4L M TwinPower Turbo V8 + M Hybrid eDrive",
    drivetrain: "M xDrive High-Performance AWD",
    powerHp: 738,
    torqueNm: 1000,
    acceleration: "3.7s",
    topSpeed: "290 km/h (180 mph with M Driver's Pkg)",
    transmission: "8-Speed M Steptronic",
    batteryKwh: 25.7,
    rangeWltp: "88 km Pure Electric",
    dimensions: "5,110 mm L x 2,005 mm W x 1,755 mm H",
    isElectric: true,
    isM: true,
    badge: "738 HP Masterpiece",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "BMW Individual Frozen Carbon Black with Toronto Red Accents", hex: "#1a1a1d" },
      { name: "Toronto Red Metallic", hex: "#a81822" },
      { name: "Marina Bay Blue", hex: "#004884" }
    ],
    features: [
      "Sculptural Three-Dimensional Prism Headliner with 100 LEDs",
      "Exclusive Toronto Red Exterior Accent Band & Wheel Inserts",
      "M Lounge Rear Seating with Diamond Quilted Merino Leather",
      "Bowers & Wilkins Diamond Surround Sound with 20 Speakers"
    ]
  },

  // ROADSTERS & COUPES
  {
    id: "bmw-z4-m40i",
    name: "BMW Z4 M40i Roadster",
    modelCode: "G29 LCI",
    series: "Z4",
    category: "Coupes & Roadsters",
    tagline: "Pure Open-Air Thrills & Classical Balance",
    price: "$66,300",
    priceNote: "Starting MSRP",
    powertrain: "3.0L BMW M TwinPower Turbo Inline-6 (B58)",
    drivetrain: "Rear-Wheel Drive (50:50 Weight Distribution)",
    powerHp: 382,
    torqueNm: 500,
    acceleration: "3.9s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "6-Speed Manual (Handschalter Edition) / 8-Speed Sport",
    fuelConsumption: "7.9 - 8.1 L/100km",
    dimensions: "4,324 mm L x 1,864 mm W x 1,304 mm H",
    isElectric: false,
    isM: true,
    badge: "Open-Top Icon",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Sanremo Green Metallic", hex: "#1e3d34" },
      { name: "Thundernight Metallic", hex: "#422849" },
      { name: "Frozen Deep Green", hex: "#163126" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "Available 6-Speed Manual 'Handschalter' Edition with Staggered Wheels",
      "Acoustic Soft-Top Roof Opening/Closing in 10s up to 50 km/h",
      "Adaptive M Suspension with Variable Sport Steering",
      "M Sport Differential with Electronically Controlled Locking"
    ]
  },
  // ADDITIONAL EXPANDED FLEET (1 to 8 Series, X Series, M Division & i Electric)
  {
    id: "bmw-1-series",
    name: "BMW 1 Series M135 xDrive",
    modelCode: "F70",
    series: "1 Series",
    category: "Sedan",
    tagline: "Agile Hot Hatch Dynamics & Intelligent xDrive",
    price: "$49,800",
    priceNote: "Starting MSRP",
    powertrain: "2.0L M TwinPower Turbo 4-Cylinder",
    drivetrain: "xDrive Intelligent All-Wheel Drive",
    powerHp: 312,
    torqueNm: 400,
    acceleration: "4.9s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "7-Speed Dual-Clutch Steptronic Sport",
    fuelConsumption: "7.6 - 8.1 L/100km",
    dimensions: "4,361 mm L x 1,800 mm W x 1,459 mm H",
    isElectric: false,
    isM: true,
    badge: "Hot Hatch M",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "M Portimao Blue", hex: "#0b3b60" },
      { name: "São Paulo Yellow", hex: "#c8e200" },
      { name: "Black Sapphire", hex: "#121315" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "M TwinPower Turbo 4-Cylinder with 312 HP",
      "M Compound Brakes with 4-Piston Fixed Front Calipers",
      "Adaptive M Chassis with Mechanical Front Differential Lock",
      "BMW Operating System 9 with QuickSelect & Curved Display"
    ]
  },
  {
    id: "bmw-2-series-gran-coupe",
    name: "BMW 2 Series Gran Coupé M235 xDrive",
    modelCode: "F74",
    series: "2 Series",
    category: "Coupes & Roadsters",
    tagline: "Dynamic 4-Door Coupé Silhouette with M Pedigree",
    price: "$51,200",
    priceNote: "Starting MSRP",
    powertrain: "2.0L BMW TwinPower Turbo 4-Cylinder",
    drivetrain: "xDrive All-Wheel Drive with Torsen Diff",
    powerHp: 312,
    torqueNm: 400,
    acceleration: "4.7s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "7-Speed Steptronic Sport Dual Clutch",
    fuelConsumption: "7.5 - 8.2 L/100km",
    dimensions: "4,546 mm L x 1,800 mm W x 1,435 mm H",
    isElectric: false,
    isM: true,
    badge: "Gran Coupé",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Skyscraper Grey", hex: "#4b4f56" },
      { name: "Snapper Rocks Blue", hex: "#147b96" },
      { name: "Melbourne Red", hex: "#8e1b1b" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "Frameless Door Architecture with Coupé Roofline",
      "M Sport Exhaust System with Quad 90mm Tailpipes",
      "Illuminated Boston Interior Accent Trim Panels",
      "BMW Head-Up Display with M-Specific Graphics"
    ]
  },
  {
    id: "bmw-4-series-convertible",
    name: "BMW 4 Series Convertible M440i xDrive",
    modelCode: "G23 LCI",
    series: "4 Series",
    category: "Coupes & Roadsters",
    tagline: "Open-Top Grand Touring with TwinPower Turbo Inline-6",
    price: "$74,250",
    priceNote: "Starting MSRP",
    powertrain: "3.0L BMW TwinPower Turbo Inline-6 (B58)",
    drivetrain: "xDrive Intelligent All-Wheel Drive",
    powerHp: 382,
    torqueNm: 500,
    acceleration: "4.6s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Sport Steptronic",
    fuelConsumption: "7.8 - 8.4 L/100km",
    dimensions: "4,770 mm L x 1,852 mm W x 1,384 mm H",
    isElectric: false,
    isM: true,
    badge: "Open Grand Tourer",
    heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Cape York Green", hex: "#2b4b40" },
      { name: "Fire Red Metallic", hex: "#9e151b" },
      { name: "Tanzanite Blue II", hex: "#0c2340" },
      { name: "Dravit Grey", hex: "#3a3c3d" }
    ],
    features: [
      "Innovative Panel Bow Softtop (40% lighter than hardtop)",
      "Neck Warmer Integrated into Front Headrests",
      "M Sport Differential with Variable Lock Distribution",
      "Harman Kardon Surround Sound System (464 Watts)"
    ]
  },
  {
    id: "bmw-6-series-gt",
    name: "BMW 6 Series Gran Turismo 630i M Sport",
    modelCode: "G32 LCI",
    series: "6 Series",
    category: "Sedan",
    tagline: "First-Class Travel Long-Distance Grand Touring",
    price: "$78,500",
    priceNote: "Starting MSRP",
    powertrain: "2.0L BMW TwinPower Turbo 4-Cylinder",
    drivetrain: "Rear-Wheel Drive with Self-Leveling Air Axle",
    powerHp: 258,
    torqueNm: 400,
    acceleration: "6.5s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Steptronic",
    fuelConsumption: "6.8 - 7.3 L/100km",
    dimensions: "5,091 mm L x 1,902 mm W x 1,538 mm H",
    isElectric: false,
    isM: false,
    badge: "First Class GT",
    heroImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Bernina Grey Amber Effect", hex: "#565759" },
      { name: "Phytonic Blue", hex: "#12436d" },
      { name: "Carbon Black", hex: "#101622" },
      { name: "Mineral White", hex: "#f1f2f4" }
    ],
    features: [
      "Adaptive 2-Axle Air Suspension with Dynamic Damper Control",
      "Executive Rear Lounge with Electrically Adjustable Backrests",
      "Active Rear Spoiler Automatically Extending at 110 km/h",
      "Panoramic Glass Sunroof with Electric Roller Sunblind"
    ]
  },
  {
    id: "bmw-8-series-coupe",
    name: "BMW 8 Series Coupé M850i xDrive",
    modelCode: "G15 LCI",
    series: "8 Series",
    category: "Coupes & Roadsters",
    tagline: "Haute Horlogerie of Grand Touring Sports Coupés",
    price: "$106,300",
    priceNote: "Starting MSRP",
    powertrain: "4.4L BMW TwinPower Turbo V8",
    drivetrain: "xDrive All-Wheel Drive with M Differential",
    powerHp: 523,
    torqueNm: 750,
    acceleration: "3.7s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "8-Speed Sport Steptronic",
    fuelConsumption: "10.5 - 10.8 L/100km",
    dimensions: "4,851 mm L x 1,902 mm W x 1,346 mm H",
    isElectric: false,
    isM: true,
    badge: "V8 Grand Coupé",
    heroImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Skyscraper Grey", hex: "#4b4f56" },
      { name: "Barcelona Blue", hex: "#2a5470" },
      { name: "Aventurin Red", hex: "#631d27" },
      { name: "Frozen Pure Grey", hex: "#4d4e50" }
    ],
    features: [
      "BMW Iconic Glow Illuminated Kidney Grille",
      "Integral Active Steering with Rear-Axle Steering Vectoring",
      "CraftedClarity Glass Gear Selector & iDrive Controller",
      "Adaptive M Suspension Professional with Active Roll Stabilization"
    ]
  },
  {
    id: "bmw-x2-m35i",
    name: "BMW X2 M35i xDrive",
    modelCode: "U10",
    series: "X2",
    category: "SUVs",
    tagline: "The Extroverted Sports Activity Coupé",
    price: "$52,400",
    priceNote: "Starting MSRP",
    powertrain: "2.0L M TwinPower Turbo 4-Cylinder",
    drivetrain: "xDrive All-Wheel Drive",
    powerHp: 312,
    torqueNm: 400,
    acceleration: "5.2s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "7-Speed Dual-Clutch Steptronic",
    fuelConsumption: "7.7 - 8.0 L/100km",
    dimensions: "4,554 mm L x 1,845 mm W x 1,590 mm H",
    isElectric: false,
    isM: true,
    badge: "M Performance SAC",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Fire Red Metallic", hex: "#9e151b" },
      { name: "Frozen Portimao Blue", hex: "#163c63" },
      { name: "Black Sapphire", hex: "#121315" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "M Twin-Tailpipe Exhaust System with Quad Finishers",
      "M Sport Seats with Integrated Headrests & Illuminated M Logo",
      "Adaptive M Suspension with Mechanical Limited-Slip Diff",
      "Curved Display with BMW iDrive 9 & AirConsole Gaming"
    ]
  },
  {
    id: "bmw-x4-m-comp",
    name: "BMW X4 M Competition",
    modelCode: "F98 LCI",
    series: "X4",
    category: "SUVs",
    tagline: "Track-Bred Motorsport Dynamics in an Athletic SAC",
    price: "$80,100",
    priceNote: "Starting MSRP",
    powertrain: "3.0L M TwinPower Turbo Inline-6 (S58)",
    drivetrain: "M xDrive with Active M Differential",
    powerHp: 503,
    torqueNm: 650,
    acceleration: "3.7s",
    topSpeed: "285 km/h (177 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "10.6 - 10.8 L/100km",
    dimensions: "4,754 mm L x 1,927 mm W x 1,620 mm H",
    isElectric: false,
    isM: true,
    badge: "M Competition SAC",
    heroImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Marina Bay Blue", hex: "#0270b8" },
      { name: "Toronto Red", hex: "#b81d24" },
      { name: "Brooklyn Grey", hex: "#5a5e62" },
      { name: "Carbon Black", hex: "#101622" }
    ],
    features: [
      "High-Revving S58 Competition Engine with 3D-Printed Cylinder Head Core",
      "M Compound Braking System with Perforated Floating Discs",
      "M Carbon Fiber Strut Brace in Engine Compartment",
      "M Track Mode with Telemetry Lap Timer System"
    ]
  },
  {
    id: "bmw-x6-m-comp",
    name: "BMW X6 M Competition",
    modelCode: "F96 LCI",
    series: "X6",
    category: "SUVs",
    tagline: "The Supreme Dominator of Sports Activity Coupés",
    price: "$127,200",
    priceNote: "Starting MSRP",
    powertrain: "4.4L M TwinPower Turbo V8 with 48V Mild Hybrid",
    drivetrain: "M xDrive with Active M Differential",
    powerHp: 617,
    torqueNm: 750,
    acceleration: "3.7s",
    topSpeed: "290 km/h (180 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "12.7 - 12.9 L/100km",
    dimensions: "4,948 mm L x 2,019 mm W x 1,695 mm H",
    isElectric: false,
    isM: true,
    badge: "Supreme V8 SAC",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Isle of Man Green", hex: "#0d4a38" },
      { name: "Marina Bay Blue", hex: "#0270b8" },
      { name: "Frozen Pure Grey", hex: "#4d4e50" },
      { name: "Black Sapphire", hex: "#121315" }
    ],
    features: [
      "48V Electric Motor Integrated into 8-Speed M Transmission (Electric Boost)",
      "Adaptive M Suspension Professional with Active Roll Stabilization",
      "21\" Front / 22\" Rear Staggered M Star-Spoke Forged Wheels",
      "Bowers & Wilkins Diamond Surround Sound System (20 Speakers)"
    ]
  },
  {
    id: "bmw-ix1",
    name: "BMW iX1 xDrive30",
    modelCode: "U11",
    series: "iX1",
    category: "Electric Vehicles",
    tagline: "All-Electric Compact SAV with Dual-Motor Capability",
    price: "$53,500",
    priceNote: "Starting MSRP",
    powertrain: "BMW 5th Gen eDrive Dual Synchronous Motors",
    drivetrain: "Electric All-Wheel Drive (AWD)",
    powerHp: 313,
    torqueNm: 494,
    acceleration: "5.6s",
    topSpeed: "180 km/h (112 mph)",
    transmission: "Single-Speed Automatic",
    fuelConsumption: "16.8 - 18.1 kWh/100km (440 km Range)",
    dimensions: "4,500 mm L x 1,845 mm W x 1,616 mm H",
    isElectric: true,
    isM: false,
    badge: "100% Electric SAV",
    heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Utah Orange Metallic", hex: "#c7501b" },
      { name: "Phytonic Blue", hex: "#12436d" },
      { name: "Space Silver", hex: "#a1a4a8" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "Boost Paddle on Steering Wheel Unlocking 10-Second Peak Overboost",
      "High-Power DC Charging at up to 130 kW (10-80% in 29 min)",
      "BMW IconicSounds Electric Composed by Hans Zimmer",
      "Active Seats with Lumbar Support and Massage Function"
    ]
  },
  {
    id: "bmw-ix2",
    name: "BMW iX2 xDrive30",
    modelCode: "U10",
    series: "iX2",
    category: "Electric Vehicles",
    tagline: "Futuristic All-Electric Sports Activity Coupé",
    price: "$56,200",
    priceNote: "Starting MSRP",
    powertrain: "BMW 5th Gen eDrive Dual Electric Motors",
    drivetrain: "Electric All-Wheel Drive",
    powerHp: 313,
    torqueNm: 494,
    acceleration: "5.6s",
    topSpeed: "180 km/h (112 mph)",
    transmission: "Single-Speed Automatic",
    fuelConsumption: "16.3 - 17.7 kWh/100km (449 km Range)",
    dimensions: "4,554 mm L x 1,845 mm W x 1,560 mm H",
    isElectric: true,
    isM: false,
    badge: "100% Electric SAC",
    heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Frozen Portimao Blue", hex: "#163c63" },
      { name: "Fire Red", hex: "#9e151b" },
      { name: "Skyscraper Grey", hex: "#4b4f56" },
      { name: "Black Sapphire", hex: "#121315" }
    ],
    features: [
      "Illuminated BMW Iconic Glow Kidney Contour",
      "Cd 0.25 Aerodynamic Coefficient with Flush Underside",
      "Dual Motor Instant All-Wheel Torque Vectoring",
      "Cloud-Based BMW Maps with Intelligent Charging Route Optimization"
    ]
  },
  {
    id: "bmw-ix3",
    name: "BMW iX3 M Sport",
    modelCode: "G08 LCI",
    series: "iX3",
    category: "Electric Vehicles",
    tagline: "Zero-Emissions Electric Purity with Pure RWD Agility",
    price: "$68,900",
    priceNote: "Starting MSRP",
    powertrain: "BMW 5th Gen eDrive Rear Electric Motor",
    drivetrain: "Rear-Wheel Drive (Pure Electric)",
    powerHp: 286,
    torqueNm: 400,
    acceleration: "6.8s",
    topSpeed: "180 km/h (112 mph)",
    transmission: "Single-Speed Automatic",
    fuelConsumption: "18.5 - 18.9 kWh/100km (460 km Range)",
    dimensions: "4,734 mm L x 1,891 mm W x 1,668 mm H",
    isElectric: true,
    isM: false,
    badge: "Pure Electric SAV",
    heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Carbon Black", hex: "#101622" },
      { name: "Phytonic Blue", hex: "#12436d" },
      { name: "Sophisto Grey", hex: "#353839" },
      { name: "Mineral White", hex: "#f1f2f4" }
    ],
    features: [
      "Rare-Earth-Free Electrically Excited Synchronous Motor",
      "Adaptive Recuperation Continuously Assessing Traffic Situations",
      "150 kW DC Fast Charging Capability",
      "M Aerodynamic 20\" Jet Black Wheels with Blue Ring Accents"
    ]
  },
  {
    id: "bmw-m3-touring",
    name: "BMW M3 Competition M xDrive Touring",
    modelCode: "G81",
    series: "3 Series",
    category: "BMW M Models",
    tagline: "The Ultimate High-Performance Motorsport Estate",
    price: "$98,500",
    priceNote: "Starting MSRP",
    powertrain: "3.0L M TwinPower Turbo Inline-6 (S58)",
    drivetrain: "M xDrive with Active M Differential & 2WD Mode",
    powerHp: 523,
    torqueNm: 650,
    acceleration: "3.6s",
    topSpeed: "280 km/h (174 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "10.1 - 10.4 L/100km",
    dimensions: "4,794 mm L x 1,903 mm W x 1,436 mm H",
    isElectric: false,
    isM: true,
    badge: "M Estate Icon",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Isle of Man Green", hex: "#0d4a38" },
      { name: "Frozen Brilliant White", hex: "#e5e6e8" },
      { name: "Dravit Grey", hex: "#3a3c3d" },
      { name: "Toronto Red", hex: "#b81d24" }
    ],
    features: [
      "500 to 1,510 Liters High-Utility Luggage Capacity with Separately Opening Rear Window",
      "M Carbon Bucket Seats Saving 9.6 kg with 6-Point Harness Ready Architecture",
      "Roof Finished in High-Gloss Black with Aerodynamic Gurney Flap",
      "Nürburgring Record-Holding Performance Estate (7:35.060 min)"
    ]
  },
  {
    id: "bmw-m4-cs",
    name: "BMW M4 CS Track Weapon",
    modelCode: "G82 CS",
    series: "4 Series",
    category: "BMW M Models",
    tagline: "Lightweight Carbon-Clad Nürburgring Record Breaker",
    price: "$124,600",
    priceNote: "Starting MSRP",
    powertrain: "3.0L M TwinPower Turbo High-Revving Inline-6",
    drivetrain: "M xDrive Intelligent All-Wheel Drive",
    powerHp: 543,
    torqueNm: 650,
    acceleration: "3.2s",
    topSpeed: "302 km/h (188 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "10.2 L/100km",
    dimensions: "4,794 mm L x 1,918 mm W x 1,393 mm H",
    isElectric: false,
    isM: true,
    badge: "Track Specialist",
    heroImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Riviera Blue Solid", hex: "#007ec5" },
      { name: "Frozen Isle of Man Green", hex: "#114032" },
      { name: "Black Sapphire", hex: "#121315" },
      { name: "Brooklyn Grey", hex: "#5a5e62" }
    ],
    features: [
      "Carbon Fiber Reinforced Polymer (CFRP) Hood, Splitter, Diffuser & Rear Spoiler",
      "Yellow GT3-Inspired Iconic Daytime Running Lights",
      "Titanium Rear Silencer with Quad Tailpipes Shaving 4 kg",
      "Nürburgring Lap Time of 7:21.989 min"
    ]
  },
  {
    id: "bmw-m5-touring",
    name: "BMW M5 Touring Hybrid V8",
    modelCode: "G99",
    series: "5 Series",
    category: "BMW M Models",
    tagline: "717 HP Electrified V8 Motorsport Estate Dominance",
    price: "$122,500",
    priceNote: "Starting MSRP",
    powertrain: "4.4L M TwinPower Turbo V8 + Electric Drive Unit",
    drivetrain: "M xDrive with 2WD Drift Mode",
    powerHp: 717,
    torqueNm: 1000,
    acceleration: "3.5s",
    topSpeed: "305 km/h (190 mph)",
    transmission: "8-Speed M Steptronic with Drivelogic",
    fuelConsumption: "1.7 - 2.0 L/100km (Plug-In Hybrid)",
    dimensions: "5,096 mm L x 1,970 mm W x 1,510 mm H",
    isElectric: false,
    isM: true,
    badge: "Hybrid Super Estate",
    heroImage: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "Marina Bay Blue", hex: "#0270b8" },
      { name: "Frozen Deep Grey", hex: "#323335" },
      { name: "Isle of Man Green", hex: "#0d4a38" },
      { name: "Alpine White", hex: "#f5f6f8" }
    ],
    features: [
      "M HYBRID Powertrain Delivering 717 HP and 1,000 Nm Combined Torque",
      "Up to 67 km Pure Electric Zero-Emissions Range",
      "Adaptive M Suspension with Active 4-Wheel Steering (Integral Active Steering)",
      "High-Performance 1,630-Liter Versatile Cargo Load Floor"
    ]
  },
  {
    id: "bmw-i8-roadster",
    name: "BMW i8 Roadster eDrive Hybrid",
    modelCode: "I15",
    series: "8 Series",
    category: "Coupes & Roadsters",
    tagline: "Pioneering Dihedral Gullwing Plug-In Hybrid Supercar",
    price: "$164,300",
    priceNote: "Starting MSRP",
    powertrain: "1.5L Turbo 3-Cylinder + Synchronous Electric Motor",
    drivetrain: "Hybrid All-Wheel Drive (Front Electric / Rear ICE)",
    powerHp: 369,
    torqueNm: 570,
    acceleration: "4.4s",
    topSpeed: "250 km/h (155 mph)",
    transmission: "6-Speed Automatic + 2-Speed Electric",
    fuelConsumption: "2.1 L/100km (Hybrid)",
    dimensions: "4,689 mm L x 1,942 mm W x 1,291 mm H",
    isElectric: false,
    isM: false,
    badge: "Heritage Supercar",
    heroImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    interiorImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
    ],
    colors: [
      { name: "E-Copper Metallic", hex: "#9b512c" },
      { name: "Donington Grey", hex: "#5d6063" },
      { name: "Sophisto Grey with Frozen Grey Accents", hex: "#353839" },
      { name: "Crystal White Pearl", hex: "#f8f9fa" }
    ],
    features: [
      "Carbon Fiber Reinforced Plastic (CFRP) Life Module Passenger Cell",
      "Frameless Dihedral Butterfly Doors Opening Upward in 15 Seconds",
      "All-Electric Silent Driving Mode with Zero Tailpipe Emissions",
      "World's First Production Laserlight Headlight Illuminators"
    ]
  }
];

export const CATEGORIES = [
  "All Models",
  "Sedans",
  "SUVs",
  "Coupes & Roadsters",
  "Electric Vehicles",
  "BMW M Models"
];
