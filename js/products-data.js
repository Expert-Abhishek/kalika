/**
 * Kalika Industries - Master Product Catalog Data
 * Faridabad, Haryana | Precision Engineered Appliances
 * HSN Compliance: 8516, 8418, 8450, 8509, 8527
 */

const PRODUCTS_DATA = [
  // --- Category 1: Water Heating Solutions (HSN 8516) ---
  {
    id: "kalika-wh-25l",
    name: "Kalika UltraFlow 25L Digital Storage Geyser",
    category: "water-heating",
    categoryName: "Water Heating Solutions",
    hsnCode: "HSN 8516.10",
    gstRate: "18%",
    tagline: "Titanium Glassline Tank with High-Rise 8-Bar Pressure Rating",
    image: "assets/images/storage-geyser.jpg",
    rating: 4.9,
    reviewsCount: 142,
    badge: "5-Star Bestseller",
    energyRating: 5,
    mrp: 12990,
    bulkPrice: 6850,
    moq: 10,
    warranty: "7 Years on Inner Tank | 3 Years on Heating Element",
    dimensions: "380 x 380 x 620 mm",
    weight: "12.8 kg",
    specs: {
      "Capacity": "25 Litres",
      "Power Rating": "2000 Watts",
      "Tank Material": "Ultra-Thick Steel with Titanium Glassline Enamel",
      "Heating Element": "Incoloy 840 Nickel-Alloy Element",
      "Working Pressure": "8 Bar (Suitable for High-Rise up to 35 floors)",
      "Anode Protection": "High-Grade Magnesium Anode Rod",
      "Insulation": "High Density CFC-Free PUF Insulation (35mm)",
      "Safety Features": "Multifunction Valve, Dual Thermostat & Thermal Cutout"
    },
    keyFeatures: [
      "Digital LED Real-time Temperature Display & Touch Controls",
      "Titanium Glasslined Tank prevents corrosion in hard water conditions",
      "WhirlFlow Technology for 20% faster hot water delivery",
      "IPX4 Splash-Proof ABS Outer Body with rust-proof coating",
      "OEM / White-Label branding & custom packaging available"
    ],
    description: "Engineered at our Faridabad plant, the Kalika UltraFlow 25L is built for heavy daily use and extreme hard water resilience. Features 8-Bar pressure containment for multi-story towers and advanced Incoloy 840 element for instant thermal transfer."
  },
  {
    id: "kalika-wh-15l",
    name: "Kalika UltraFlow 15L Compact Storage Geyser",
    category: "water-heating",
    categoryName: "Water Heating Solutions",
    hsnCode: "HSN 8516.10",
    gstRate: "18%",
    tagline: "Space-Saving Modern Geyser for Compact Bathrooms",
    image: "assets/images/storage-geyser.jpg",
    rating: 4.8,
    reviewsCount: 98,
    badge: "Fast Delivery",
    energyRating: 5,
    mrp: 9990,
    bulkPrice: 5200,
    moq: 10,
    warranty: "7 Years Tank | 2 Years Comprehensive",
    dimensions: "340 x 340 x 510 mm",
    weight: "9.6 kg",
    specs: {
      "Capacity": "15 Litres",
      "Power Rating": "2000 Watts",
      "Tank Material": "Glasslined Vitreous Enamel",
      "Pressure Rating": "8.0 Bar High-Pressure Ready",
      "Energy Efficiency": "5-Star BEE Certified (Lowest Standing Loss)",
      "Heating Time": "12-15 Minutes to 65°C"
    },
    keyFeatures: [
      "Ultra-compact footprint for compact urban bathrooms & modular spaces",
      "Extra thick PUF insulation ensures water stays hot up to 18 hours",
      "Heavy magnesium anode neutralizes electrochemical corrosion",
      "Precision stem thermostat with auto-cutoff at 75°C"
    ],
    description: "Compact 15L storage water heater engineered for high efficiency in urban apartments. Tested at 12-bar hydrostatic burst pressure for absolute safety."
  },
  {
    id: "kalika-wh-03l",
    name: "Kalika InstaHeat 3L Instant Water Heater",
    category: "water-heating",
    categoryName: "Water Heating Solutions",
    hsnCode: "HSN 8516.10",
    gstRate: "18%",
    tagline: "3000W Rapid Heating for Kitchens & Quick Restrooms",
    image: "assets/images/instant-geyser.jpg",
    rating: 4.9,
    reviewsCount: 210,
    badge: "Instant Hot Water",
    energyRating: 5,
    mrp: 4890,
    bulkPrice: 2450,
    moq: 20,
    warranty: "5 Years Tank | 2 Years Element",
    dimensions: "210 x 195 x 370 mm",
    weight: "3.2 kg",
    specs: {
      "Capacity": "3 Litres",
      "Power Rating": "3000 Watts Copper Element",
      "Tank Material": "304L Food Grade Stainless Steel Tank",
      "Pressure Rating": "6.5 Bar",
      "Outer Body": "High-Impact Flame-Retardant ABS Polymer",
      "Indicators": "Dual LED for Power & Heating Status"
    },
    keyFeatures: [
      "Continuous hot water flow within 10 seconds of turn-on",
      "Heavy-gauge 304L stainless steel inner chamber",
      "Anti-siphon system prevents dry heating of element",
      "Sleek modern aesthetics suitable for modern kitchens & clinic wash stations"
    ],
    description: "Instant water heater with 3000W copper heating element delivering uninterrupted hot water. Perfect for high-frequency kitchen sinks, clinic setups, and office washrooms."
  },
  {
    id: "kalika-wh-rod",
    name: "Kalika Pro-Immersion Rod 1500W / 2000W",
    category: "water-heating",
    categoryName: "Water Heating Solutions",
    hsnCode: "HSN 8516.10",
    gstRate: "18%",
    tagline: "Heavy-Duty Nickel Plated Pure Copper Immersion Heater",
    image: "assets/images/instant-geyser.jpg",
    rating: 4.7,
    reviewsCount: 315,
    badge: "Economy Wholesale",
    energyRating: 4,
    mrp: 1190,
    bulkPrice: 380,
    moq: 50,
    warranty: "2 Years Replacement Warranty",
    dimensions: "360 x 60 x 60 mm",
    weight: "0.55 kg",
    specs: {
      "Power Rating": "1500W / 2000W Dual Variant",
      "Element Material": "100% Pure Copper with Heavy Nickel Plating",
      "Handle": "Shockproof Bakelite Waterproof Grip",
      "Safety Clip": "Bucket Hanging Stainless Steel Hook Included",
      "Cable": "3-Core 1.5 sq mm ISI Heavy Duty Power Cord with 16A Molded Plug"
    },
    keyFeatures: [
      "Fast thermal conduction with heavy copper spiral core",
      "Anti-corrosive nickel coating prevents mineral deposition",
      "Water level indication notch for safe operation",
      "Direct bulk packaging available in master cartons of 50/100 units"
    ],
    description: "High-yield immersion heating rod manufactured with 100% certified electrolytic copper. Designed for rapid water heating in domestic and industrial site environments."
  },

  // --- Category 2: Cooling & Freezing (HSN 8418) ---
  {
    id: "kalika-fr-480",
    name: "Kalika CoolForce 480L Commercial Deep Freezer",
    category: "cooling-freezing",
    categoryName: "Cooling & Freezing Solutions",
    hsnCode: "HSN 8418.30",
    gstRate: "18%",
    tagline: "Heavy-Duty Hard Top Deep Freezer (-24°C Fast Freeze)",
    image: "assets/images/deep-freezer.jpg",
    rating: 4.9,
    reviewsCount: 88,
    badge: "Commercial Grade",
    energyRating: 5,
    mrp: 42000,
    bulkPrice: 23800,
    moq: 3,
    warranty: "4 Years on Compressor | 1 Year Comprehensive",
    dimensions: "1420 x 740 x 860 mm",
    weight: "62.0 kg",
    specs: {
      "Gross Capacity": "480 Litres (Net 445L)",
      "Temperature Range": "-24°C to +8°C (Convertible Freezer/Chiller)",
      "Compressor": "High-Torque Tropicalized Inverter Compressor (Up to 52°C Ambient)",
      "Refrigerant": "R290 Eco-Friendly Hydrocarbon (Zero ODP / Low GWP)",
      "Insulation": "65mm High-Density Cyclopentane PUF (Extra Holdover 14 Hrs)",
      "Inner Liner": "Embossed Stucco Aluminum / Food Grade White Pre-Coated GI",
      "Lid & Lock": "Heavy Stainless-Steel Handle with Integrated Cylinder Key Lock",
      "Mobility": "4 Heavy-Duty 360° Castor Wheels with Brake Lock"
    },
    keyFeatures: [
      "Dual convertible mode: operates as sub-zero deep freezer or fresh beverage chiller",
      "Tropicalized D-tube condenser ensures top freezing performance even in 50°C summer heat",
      "Heavy load bearing baskets included with anti-microbial interior coating",
      "Spring-loaded counterbalanced lid stays open at 45° to 90° for easy loading",
      "Ideal for Ice Cream Distributors, Dairy Outlets, Frozen Foods & Commercial Kitchens"
    ],
    description: "Direct from our Faridabad heavy appliance assembly unit, the CoolForce 480L is built for grueling Indian commercial conditions. Features ultra-low power consumption and long thermal holdover during power cuts."
  },
  {
    id: "kalika-fr-320",
    name: "Kalika CoolForce 320L Dual Compartment Freezer",
    category: "cooling-freezing",
    categoryName: "Cooling & Freezing Solutions",
    hsnCode: "HSN 8418.30",
    gstRate: "18%",
    tagline: "Twin Door Double Compartment (Separate Chiller & Freezer)",
    image: "assets/images/deep-freezer.jpg",
    rating: 4.8,
    reviewsCount: 64,
    badge: "Dual Temp Zone",
    energyRating: 5,
    mrp: 32500,
    bulkPrice: 18400,
    moq: 5,
    warranty: "4 Years Compressor | 1 Year Comprehensive",
    dimensions: "1180 x 680 x 850 mm",
    weight: "48.5 kg",
    specs: {
      "Gross Capacity": "320 Litres (Twin Lids)",
      "Chiller Zone": "100 Litres (0°C to +8°C)",
      "Freezer Zone": "220 Litres (-18°C to -24°C)",
      "Compressor": "Tropical Heavy-Duty Hermetic",
      "Refrigerant": "R600a / R290 Ultra-Quiet",
      "Drainage": "Front Defrost Water Drain Port"
    },
    keyFeatures: [
      "Two independently accessible doors minimize cold air loss during retrieval",
      "Simultaneous storage for frozen meat/dairy on one side and fresh beverages on the other",
      "Corrosion-resistant PCM outer cabinet with UV-stable powder coat",
      "Low starting voltage capability (160V-260V stabilizer free)"
    ],
    description: "Versatile twin-lid commercial cooling unit offering dual temperature zones in a single footprint. Designed for retail kirana stores, cafes, and restaurants."
  },
  {
    id: "kalika-fr-ref",
    name: "Kalika FrostGuard 215L Direct-Cool Refrigerator",
    category: "cooling-freezing",
    categoryName: "Cooling & Freezing Solutions",
    hsnCode: "HSN 8418.10",
    gstRate: "18%",
    tagline: "5-Star Inverter Refrigerator with Base Drawer",
    image: "assets/images/deep-freezer.jpg",
    rating: 4.8,
    reviewsCount: 110,
    badge: "5-Star Inverter",
    energyRating: 5,
    mrp: 21990,
    bulkPrice: 13200,
    moq: 5,
    warranty: "10 Years on Smart Inverter Compressor | 1 Year Unit",
    dimensions: "540 x 630 x 1380 mm",
    weight: "41.0 kg",
    specs: {
      "Capacity": "215 Litres",
      "Defrosting": "Direct Cool with One-Touch Defrost",
      "Shelves": "Toughened Glass (Holds up to 175 kg per shelf)",
      "Vegetable Box": "24L Moisture Control Crisper with Honeycomb Lattice",
      "Door Finish": "Metallic Blue Floral / Brush Steel VCM Finish"
    },
    keyFeatures: [
      "Smart Inverter Compressor auto-adjusts cooling speeds for 40% energy savings",
      "Home Inverter connectable during power outages",
      "Anti-bacterial gasket easily removable for sanitization",
      "Extra wide bottle rack accommodates four 2.25L beverage bottles"
    ],
    description: "Reliable domestic refrigeration built with robust metal backing, high-grade insulation, and inverter motor. Ideal for residential retail markets and institutional housing supply."
  },

  // --- Category 3: Home & Laundry (HSN 8450) ---
  {
    id: "kalika-wm-85",
    name: "Kalika HydroClean 8.5kg Semi-Automatic Washer",
    category: "home-laundry",
    categoryName: "Home & Laundry Solutions",
    hsnCode: "HSN 8450.12",
    gstRate: "18%",
    tagline: "Twin Tub Washing Machine with Toughened Glass Soft-Close Lids",
    image: "assets/images/washing-machine.jpg",
    rating: 4.9,
    reviewsCount: 175,
    badge: "High Capacity 8.5kg",
    energyRating: 5,
    mrp: 16490,
    bulkPrice: 9400,
    moq: 5,
    warranty: "5 Years on Wash & Spin Motor | 2 Years Comprehensive",
    dimensions: "830 x 480 x 970 mm",
    weight: "24.5 kg",
    specs: {
      "Capacity": "8.5 kg Wash / 6.0 kg Spin",
      "Motor Specs": "100% Copper Winding High-Torque Motor (480W Wash / 220W Spin)",
      "Spin Speed": "1400 RPM Ultra-Fast Dry",
      "Body Material": "Double-Wall Rust-Proof Fiber Polypropylene Body",
      "Pulsator Type": "Hexa-Fin Roller Jet Pulsator with Scrubbing Pads",
      "Wash Programs": "3 Modes (Gentle, Normal, Heavy Strong Wash)",
      "Lids": "Scratch-Proof Toughened Glass with Chrome Accents",
      "Castor Wheels": "4 Multi-directional wheels with Rat Protection Base"
    },
    keyFeatures: [
      "Super Soak Technology: 20-minute active soak removes stubborn dirt from heavy collars",
      "Air Dry System draws in high velocity air for 90% drier clothes during monsoon",
      "100% Pure Copper motors with thermal overload protector prevent burnouts",
      "Castor wheels and ergonomic side handles make repositioning effortless",
      "Anti-Rust & Non-Corrosive plastic cabinet guaranteed for 10+ years lifespan"
    ],
    description: "Crafted for durability and maximum stain removal. The Kalika HydroClean 8.5kg features a heavy-duty copper motor, high-velocity 1400 RPM spin chamber, and premium tempered glass aesthetic."
  },
  {
    id: "kalika-wm-70",
    name: "Kalika HydroClean 7.0kg Semi-Automatic Washer",
    category: "home-laundry",
    categoryName: "Home & Laundry Solutions",
    hsnCode: "HSN 8450.12",
    gstRate: "18%",
    tagline: "Economical & Tough Twin Tub for Medium Families",
    image: "assets/images/washing-machine.jpg",
    rating: 4.8,
    reviewsCount: 130,
    badge: "5-Star BEE",
    energyRating: 5,
    mrp: 13490,
    bulkPrice: 7650,
    moq: 5,
    warranty: "5 Years Motor | 2 Years Comprehensive",
    dimensions: "780 x 450 x 920 mm",
    weight: "21.0 kg",
    specs: {
      "Capacity": "7.0 kg Wash / 5.0 kg Spin",
      "Motor": "100% Copper Motor (380W Wash / 180W Spin)",
      "Spin RPM": "1350 RPM",
      "Body": "Shock-Proof ABS & Polypropylene",
      "Buzzer": "End-of-Cycle Audio Buzzer Alert"
    },
    keyFeatures: [
      "Optimal balance of water conservation and intense scrubbing power",
      "Lint collector filter captures fiber shreds to keep clothes fresh",
      "Rat-mesh bottom plate prevents pest intrusion into motor bay",
      "Lightweight yet extremely rigid double-layer mold design"
    ],
    description: "Compact 7.0kg semi-automatic washing machine with high-torque copper motor. Engineered for energy conservation and rapid spin drying."
  },
  {
    id: "kalika-wm-auto",
    name: "Kalika DuraWash 8.0kg Fully Automatic Top Load",
    category: "home-laundry",
    categoryName: "Home & Laundry Solutions",
    hsnCode: "HSN 8450.11",
    gstRate: "18%",
    tagline: "Smart Fuzzy Logic with Stainless Steel Diamond Drum",
    image: "assets/images/washing-machine.jpg",
    rating: 4.9,
    reviewsCount: 92,
    badge: "Fully Automatic",
    energyRating: 5,
    mrp: 23990,
    bulkPrice: 14500,
    moq: 4,
    warranty: "10 Years on Motor | 3 Years Comprehensive",
    dimensions: "540 x 560 x 930 mm",
    weight: "32.0 kg",
    specs: {
      "Capacity": "8.0 kg",
      "Control Panel": "Smart Digital Touch LED with Child Lock",
      "Drum": "Stainless Steel Diamond Groove Drum with Waterfall Flow",
      "Programs": "8 Programs (Quick 15, Heavy, Wool, Eco, Tub Clean, Blanket)",
      "Water Pressure": "Works on Ultra-Low Water Pressure (0.02 MPa)"
    },
    keyFeatures: [
      "Fuzzy Logic Auto-Weight Sensor calculates exact water and detergent requirement",
      "Delay Start function (up to 24 hours) for off-peak washing",
      "Soft-closing damper lid prevents accidental slamming and finger pinches",
      "Auto-Restart memory resumes cycle seamlessly after power failure"
    ],
    description: "State-of-the-art fully automatic top loader with intelligent micro-controller, low pressure water intake valve, and diamond textured drum for ultra-gentle fabric care."
  },

  // --- Category 4: Small Appliances & Audio (HSN 8509 & 8527) ---
  {
    id: "kalika-mx-1000",
    name: "Kalika Pro-Mix 1000W Heavy-Duty Mixer Grinder",
    category: "small-appliances",
    categoryName: "Small Appliances & Audio",
    hsnCode: "HSN 8509.40",
    gstRate: "18%",
    tagline: "Commercial Grade 1000W Pure Copper Motor with 3 Stainless Steel Jars",
    image: "assets/images/mixer-grinder.jpg",
    rating: 4.9,
    reviewsCount: 260,
    badge: "1000W Powerhouse",
    energyRating: 5,
    mrp: 6490,
    bulkPrice: 2850,
    moq: 12,
    warranty: "5 Years on Motor | 2 Years on Product",
    dimensions: "260 x 220 x 410 mm",
    weight: "5.8 kg",
    specs: {
      "Motor Wattage": "1000 Watts High-Torque Class F Insulated Pure Copper Motor",
      "RPM": "21,000 RPM (No Load)",
      "Jars Included": "3 Heavy SS 304 Jars (1.5L Wet, 1.0L Dry, 0.4L Chutney Grinder)",
      "Blade Material": "Hardened Grade 304 Surgical Stainless Steel Blades",
      "Jar Lids": "Break-Resistant Polycarbonate Dome Lids with Heavy Locking Clips",
      "Speed Controls": "3-Speed Rotary Switch with Incher/Pulse Function",
      "Safety Protection": "Resettable Overload Circuit Breaker + Air Ventilation Cooling Duct"
    },
    keyFeatures: [
      "Grinds tough turmeric roots, soaked pulses, and dry spices in under 90 seconds",
      "Heavy gauge 304 food-grade stainless steel jars with flow breakers for fine consistency",
      "Coupler teeth made of self-lubricating industrial nylon for zero stripping",
      "Vibration-absorbing vacuum rubber feet keep the machine planted firmly on wet counters",
      "OEM private labeling with custom color bodies & custom laser etched logos"
    ],
    description: "Industrial strength 1000W mixer grinder designed for continuous grinding tasks. Built with 100% heavy copper coil, dual ball bearings, and dynamic airflow ventilation."
  },
  {
    id: "kalika-mx-750",
    name: "Kalika Pro-Mix 750W 4-Jar Kitchen Mixer Grinder",
    category: "small-appliances",
    categoryName: "Small Appliances & Audio",
    hsnCode: "HSN 8509.40",
    gstRate: "18%",
    tagline: "All-Rounder Kitchen Workhorse with Unbreakable Juicer Extractor",
    image: "assets/images/mixer-grinder.jpg",
    rating: 4.8,
    reviewsCount: 190,
    badge: "4-Jar Bundle",
    energyRating: 5,
    mrp: 4990,
    bulkPrice: 2150,
    moq: 12,
    warranty: "3 Years Motor | 2 Years Product",
    dimensions: "240 x 210 x 380 mm",
    weight: "4.9 kg",
    specs: {
      "Motor Wattage": "750 Watts 100% Copper Winding",
      "Jars Included": "4 Jars (1.5L Juicer with Mesh, 1.25L Liquidizer, 0.8L Dry, 0.35L Chutney)",
      "Coupler": "Heavy-Duty Neoprene Rubber Coupler",
      "Overload Switch": "Auto Red Safety Trip Switch at Base"
    },
    keyFeatures: [
      "Extracts fresh pulp-free juices with dedicated stainless micro-mesh filter",
      "Double clamp safety locking lids for spill-proof liquid blending",
      "Shockproof ABS body with glossy high-temperature cyan finish",
      "High volume wholesale packaging optimized for master container shipping"
    ],
    description: "Popular 750W multi-utility mixer grinder bundle with 4 jars. Reliable workhorse for domestic households and small catering kitchens."
  },
  {
    id: "kalika-hd-2200",
    name: "Kalika Velox Pro 2200W Salon Ionic Hair Dryer",
    category: "small-appliances",
    categoryName: "Small Appliances & Audio",
    hsnCode: "HSN 8516.31",
    gstRate: "18%",
    tagline: "Professional AC Motor Hair Dryer with Tourmaline Ionic Care",
    image: "assets/images/hair-dryer.jpg",
    rating: 4.9,
    reviewsCount: 148,
    badge: "Salon Pro 2200W",
    energyRating: 5,
    mrp: 3490,
    bulkPrice: 1350,
    moq: 20,
    warranty: "2 Years Commercial / Salon Warranty",
    dimensions: "260 x 95 x 240 mm",
    weight: "0.78 kg",
    specs: {
      "Power Rating": "2200 Watts Long-Life Salon Grade AC Motor",
      "Air Velocity": "Up to 110 km/h Air Speed for 50% Faster Drying",
      "Heat & Speed Settings": "3 Heat Settings + 2 Speed Settings + Cool Shot Lock",
      "Technology": "Negative Ion Generator (Reduces Frizz & Locks Moisture)",
      "Cord Length": "3.0 Metre Salon Length Braided Swivel Cable with Hanging Loop",
      "Attachments": "2 Magnetic Concentrator Nozzles + 1 Diffuser Included"
    },
    keyFeatures: [
      "Heavy-duty Italian design AC motor built for 1500+ hours continuous salon runtime",
      "Instant Cool-Shot push button sets hairstyles in place with cold blast",
      "Removable stainless rear air intake filter for easy lint cleaning",
      "Ergonomic balanced grip minimizes wrist strain for salon stylists"
    ],
    description: "Professional ionic hair styling appliance manufactured for commercial salons and premium personal care. High velocity airflow dries thick hair in minutes without heat damage."
  },
  {
    id: "kalika-av-sound",
    name: "Kalika SoundWave Digital AV/Radio Receiver & Amp",
    category: "small-appliances",
    categoryName: "Small Appliances & Audio",
    hsnCode: "HSN 8527.21",
    gstRate: "18%",
    tagline: "Digital FM/DAB+ Receiver with Bluetooth 5.3 & 120W RMS Output",
    image: "assets/images/hair-dryer.jpg",
    rating: 4.7,
    reviewsCount: 82,
    badge: "Dual Mic Karaoke",
    energyRating: 4,
    mrp: 5990,
    bulkPrice: 2600,
    moq: 15,
    warranty: "1 Year Comprehensive",
    dimensions: "280 x 200 x 75 mm",
    weight: "2.1 kg",
    specs: {
      "Audio Output": "120W RMS (60W + 60W Stereo Dual Channel)",
      "Wireless Connectivity": "Bluetooth 5.3 (Up to 15m Range)",
      "Tuner": "High-Sensitivity Digital FM / DAB+ with Telescopic Antenna & 50 Presets",
      "Inputs": "USB MP3 Flash Port, SD Card, Optical In, RCA Aux In, Dual 6.35mm Mic Inputs",
      "Equalizer": "Bass, Treble, Echo & Master Volume Rotary Dials with VU Meter"
    },
    keyFeatures: [
      "Multi-purpose commercial receiver for retail stores, banquet halls, schools & homes",
      "Built-in digital echo processor for professional karaoke & vocal announcements",
      "Operates on 220V AC mains or 12V DC battery backup for outdoor public address",
      "Includes full-function wireless infrared remote control"
    ],
    description: "Versatile audio receiver and stereo amplifier engineered with high-efficiency Class-D digital circuitry, crystal clear FM radio reception, and dual microphone inputs."
  }
];

// Master HSN Directory for Compliance Section
const HSN_DIRECTORY = [
  {
    code: "HSN 8516",
    title: "Electric Water Heaters & Electro-Thermic Appliances",
    subCodes: "8516.10 (Geysers & Immersion Rods), 8516.31 (Hair Dryers), 8516.60 (Induction Cookers)",
    gstRate: "18%",
    description: "Electric instantaneous or storage water heaters and immersion heaters; electric hair dressing apparatus, electric smoothing irons.",
    factoryCapacity: "30,000 Units / Month",
    compliance: "BIS / IS 2082 Certified, BEE Star Labeled"
  },
  {
    code: "HSN 8418",
    title: "Refrigerators, Freezers & Commercial Cooling Machinery",
    subCodes: "8418.30 (Deep Freezers <= 800L), 8418.10 (Combined Refrigerator-Freezers)",
    gstRate: "18%",
    description: "Refrigerators, freezers and other refrigerating or freezing equipment, electric or other; heat pumps.",
    factoryCapacity: "12,000 Units / Month",
    compliance: "Ozone Depleting Substances Rules Compliant (R290/R600a), ISO 9001:2015"
  },
  {
    code: "HSN 8450",
    title: "Household or Laundry-Type Washing Machines",
    subCodes: "8450.11 (Fully-Automatic <= 10kg), 8450.12 (Semi-Automatic Twin Tub <= 10kg)",
    gstRate: "18%",
    description: "Household or laundry-type washing machines, including machines which both wash and dry.",
    factoryCapacity: "15,000 Units / Month",
    compliance: "IS 302-2-7 Safety Tested, 5-Star BEE Star Rated"
  },
  {
    code: "HSN 8509",
    title: "Electro-Mechanical Domestic Appliances (Kitchen Machines)",
    subCodes: "8509.40 (Food Grinders, Mixers & Fruit Juice Extractors)",
    gstRate: "18%",
    description: "Electro-mechanical domestic appliances, with self-contained electric motor, other than vacuum cleaners of heading 8508.",
    factoryCapacity: "40,000 Units / Month",
    compliance: "IS 4250 Certified Heavy-Duty Motors, RoHS Compliant"
  },
  {
    code: "HSN 8527",
    title: "Reception Apparatus for Radio-Broadcasting & Audio Amplifiers",
    subCodes: "8527.21 (Radio Broadcast Receivers with Sound Recording / Reproducing)",
    gstRate: "18%",
    description: "Reception apparatus for radio-broadcasting, whether or not combined, in the same housing, with sound recording or reproducing apparatus or a clock.",
    factoryCapacity: "10,000 Units / Month",
    compliance: "WPC ETA Approved, BIS Compulsory Registration Scheme (CRS)"
  }
];

// Factory Stats & Milestones
const FACTORY_STATS = [
  { label: "Manufacturing Facility", value: "45,000+", unit: "Sq. Ft Plant (Faridabad)" },
  { label: "Monthly Output", value: "50,000+", unit: "Units Tested & Dispatched" },
  { label: "Active Dealer Network", value: "450+", unit: "Distributors across India" },
  { label: "Manufacturing Heritage", value: "8+", unit: "Years of Engineering" }
];
