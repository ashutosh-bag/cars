export interface Car {
  id: string;
  title: string;
  name: string;
  brand: string;
  style: string;
  price: string;
  priceRaw: number;
  slug: string;
  registrationYear: string;
  ownership: string;
  fuelType: string;
  kmDriven: string;
  exterior_color: string;
  registrationState: string;
  isBooked: boolean;
  isCertified: boolean;
  inStock: boolean;
  gallery: string[];
  thumbnail: string;
  specs?: {
    engine?: string;
    transmission?: string;
    power?: string;
    torque?: string;
    seating?: number;
  };
}

export const BRANDS = [
  "Aprilia", "Audi", "Bentley", "BMW", "Chevrolet", "Citroen", "Fiat", 
  "Land Rover", "Ford", "Honda", "Hyundai", "Jeep", "Kawasaki", "Lexus", 
  "Mercedes-Benz", "MG", "Mini", "Nissan", "Porsche", "Rolls Royce", "Suzuki", "Toyota", "Volkswagen", "Volvo"
];

export const BODY_STYLES = [
  "Bike", "Convertible", "Coupe", "Hatchback", "MUV-MPV", "Sedan", "Sports", "SUV"
];

export const HOTLINE_NUMBERS = [
  { label: "BUY", phone: "9999 9999 83", href: "tel:+919999999983" },
  { label: "SELL", phone: "9999 9999 15", href: "tel:+919999999915" },
  { label: "Car Detailing", phone: "89999 99627", href: "tel:+918999999627" },
  { label: "Servicing", phone: "89999 99264", href: "tel:+918999999264" },
  { label: "Modification & Upgrade", phone: "89999 99627", href: "tel:+918999999627" },
  { label: "CARS.CO.IN", phone: "9999 9999 08", href: "tel:+919999999908" },
];

export const CARS_DATA: Car[] = [
  {
    id: "3024",
    title: "BMW 330Li Gran M Sport",
    name: "BMW 330Li Gran M Sport",
    brand: "BMW",
    style: "Sedan",
    price: "₹ 38,50,000",
    priceRaw: 3850000,
    slug: "bmw-330li-gran-m-sport-3024",
    registrationYear: "2022",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "39000",
    exterior_color: "Mineral White",
    registrationState: "AP",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://cdn.bigboytoyz.com/products/ad2a3b04-f1e8-4d05-ac35-1fefcf0ddbb8.jpeg",
    gallery: [
      "https://cdn.bigboytoyz.com/products/ad2a3b04-f1e8-4d05-ac35-1fefcf0ddbb8.jpeg",
      "https://cdn.bigboytoyz.com/products/3013/gallery/76c4d224-2da4-491f-a8af-2c543bdf34f4.jpg",
      "https://cdn.bigboytoyz.com/products/3013/gallery/4f5335c4-076a-4646-8733-c1ddfd61da90.jpg",
    ],
    specs: {
      engine: "2.0L TwinPower Turbo 4-Cylinder",
      transmission: "8-Speed Steptronic Sport Automatic",
      power: "258 hp @ 5000 rpm",
      torque: "400 Nm @ 1550-4400 rpm",
      seating: 5,
    },
  },
  {
    id: "3021",
    title: "BMW M340i LCI xDrive",
    name: "BMW M340i LCI xDrive",
    brand: "BMW",
    style: "Sedan",
    price: "₹ 55,00,000",
    priceRaw: 5500000,
    slug: "bmw-m340i-lci-xdrive-3021",
    registrationYear: "2023",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "30000",
    exterior_color: "Dravit Grey Metallic",
    registrationState: "MP",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://cdn.bigboytoyz.com/products/44a1d031-b9a6-4cc6-9b3e-b8b2fd91597e.jpg",
    gallery: [
      "https://cdn.bigboytoyz.com/products/44a1d031-b9a6-4cc6-9b3e-b8b2fd91597e.jpg",
      "https://cdn.bigboytoyz.com/products/649290a1-13e4-402b-9dd9-842d253cbdfb.jpg",
    ],
    specs: {
      engine: "3.0L BMW M TwinPower Turbo Inline 6",
      transmission: "8-Speed M Steptronic",
      power: "387 hp @ 5800 rpm",
      torque: "500 Nm @ 1850-5000 rpm",
      seating: 5,
    },
  },
  {
    id: "3014",
    title: "MINI JCW COUNTRYMAN ALL-4",
    name: "MINI JCW COUNTRYMAN ALL-4",
    brand: "Mini",
    style: "SUV",
    price: "₹ 61,99,000",
    priceRaw: 6199000,
    slug: "mini-jcw-countryman-all-4-3014",
    registrationYear: "2026",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "3900",
    exterior_color: "British Racing Green",
    registrationState: "UP",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://cdn.bigboytoyz.com/products/9b74b9c5-7763-4a67-b739-947a6dfb74f0.jpeg",
    gallery: [
      "https://cdn.bigboytoyz.com/products/9b74b9c5-7763-4a67-b739-947a6dfb74f0.jpeg",
      "https://cdn.bigboytoyz.com/products/3011/gallery/4402f7dd-92c1-4d1f-8139-b425ab90028f.jpeg",
    ],
    specs: {
      engine: "2.0L 4-Cylinder Turbo ALL4",
      transmission: "8-Speed Sport Automatic",
      power: "306 hp",
      torque: "450 Nm",
      seating: 5,
    },
  },
  {
    id: "3013",
    title: "BMW 330Li M Sport",
    name: "BMW 330Li M Sport",
    brand: "BMW",
    style: "Sedan",
    price: "₹ 37,50,000",
    priceRaw: 3750000,
    slug: "bmw-330li-m-sport-3013",
    registrationYear: "2021",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "34900",
    exterior_color: "Portimao Blue",
    registrationState: "KA",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://cdn.bigboytoyz.com/products/3013/gallery/76c4d224-2da4-491f-a8af-2c543bdf34f4.jpg",
    gallery: [
      "https://cdn.bigboytoyz.com/products/3013/gallery/76c4d224-2da4-491f-a8af-2c543bdf34f4.jpg",
      "https://cdn.bigboytoyz.com/products/3013/gallery/4f5335c4-076a-4646-8733-c1ddfd61da90.jpg",
      "https://cdn.bigboytoyz.com/products/3013/gallery/fb0b0d78-3a22-41cc-9b7b-573f00b7211f.jpg",
      "https://cdn.bigboytoyz.com/products/3013/gallery/cde3a5a5-d0a5-4c4d-a7d0-2a33e5449183.jpg",
      "https://cdn.bigboytoyz.com/products/3013/gallery/44c682ca-aa42-4405-85a2-2175eb5f5351.jpg",
    ],
    specs: {
      engine: "2.0L Turbocharged Petrol",
      transmission: "8-Speed Automatic",
      power: "258 hp",
      torque: "400 Nm",
      seating: 5,
    },
  },
  {
    id: "3011",
    title: "Mini Cooper S Convertible Side Walk Edition",
    name: "Mini Cooper S Convertible Side Walk Edition",
    brand: "Mini",
    style: "Convertible",
    price: "₹ 36,00,000",
    priceRaw: 3600000,
    slug: "mini-cooper-s-convertible-side-walk-edition-3011",
    registrationYear: "2020",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "21000",
    exterior_color: "Deep Laguna Blue",
    registrationState: "RJ",
    isBooked: true,
    isCertified: true,
    inStock: true,
    thumbnail: "https://cdn.bigboytoyz.com/products/3011/gallery/4402f7dd-92c1-4d1f-8139-b425ab90028f.jpeg",
    gallery: [
      "https://cdn.bigboytoyz.com/products/3011/gallery/4402f7dd-92c1-4d1f-8139-b425ab90028f.jpeg",
      "https://cdn.bigboytoyz.com/products/3011/gallery/c7733db4-8516-40b0-b831-dd46e254616e.jpeg",
      "https://cdn.bigboytoyz.com/products/3011/gallery/b78b8bfa-351d-4129-a17b-022cb221c348.jpeg",
      "https://cdn.bigboytoyz.com/products/3011/gallery/cd0eacb0-c33e-4977-b37a-40491c2a53fe.jpeg",
      "https://cdn.bigboytoyz.com/products/3011/gallery/ac623166-ae96-4eaa-bca8-2cfd142dec7b.jpeg",
    ],
    specs: {
      engine: "2.0L 4-Cylinder Turbo Petrol",
      transmission: "7-Speed Steptronic Sport Double Clutch",
      power: "192 hp",
      torque: "280 Nm",
      seating: 4,
    },
  },
  {
    id: "3010",
    title: "BMW M340i LCI xDrive",
    name: "BMW M340i LCI xDrive",
    brand: "BMW",
    style: "Sedan",
    price: "₹ 63,99,000",
    priceRaw: 6399000,
    slug: "bmw-m340i-lci-xdrive-3010",
    registrationYear: "2025",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "12900",
    exterior_color: "Dravit Grey Metallic",
    registrationState: "WB",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://cdn.bigboytoyz.com/products/649290a1-13e4-402b-9dd9-842d253cbdfb.jpg",
    gallery: [
      "https://cdn.bigboytoyz.com/products/649290a1-13e4-402b-9dd9-842d253cbdfb.jpg",
      "https://cdn.bigboytoyz.com/products/44a1d031-b9a6-4cc6-9b3e-b8b2fd91597e.jpg",
    ],
    specs: {
      engine: "3.0L M TwinPower Turbo 6-Cylinder",
      transmission: "8-Speed Steptronic Sport",
      power: "387 hp",
      torque: "500 Nm",
      seating: 5,
    },
  },
  {
    id: "3008",
    title: "Mercedes-Benz C200 Progressive",
    name: "Mercedes-Benz C200 Progressive",
    brand: "Mercedes-Benz",
    style: "Sedan",
    price: "₹ 46,50,000",
    priceRaw: 4650000,
    slug: "mercedes-benz-c200-3008",
    registrationYear: "2022",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "18500",
    exterior_color: "Obsidian Black",
    registrationState: "DL",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: {
      engine: "1.5L Turbo Petrol + 48V Mild Hybrid",
      transmission: "9G-TRONIC Automatic",
      power: "204 hp",
      torque: "300 Nm",
      seating: 5,
    },
  },
  {
    id: "3005",
    title: "Porsche 718 Boxster GTS",
    name: "Porsche 718 Boxster GTS",
    brand: "Porsche",
    style: "Convertible",
    price: "₹ 98,00,000",
    priceRaw: 9800000,
    slug: "porsche-718-boxster-gts-3005",
    registrationYear: "2023",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "8200",
    exterior_color: "Guards Red",
    registrationState: "MH",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: {
      engine: "4.0L Naturally Aspirated Boxer 6",
      transmission: "7-Speed PDK Dual Clutch",
      power: "400 hp @ 7000 rpm",
      torque: "420 Nm",
      seating: 2,
    },
  },
  {
    id: "3002",
    title: "Audi Q5 Technology 45 TFSI",
    name: "Audi Q5 Technology 45 TFSI",
    brand: "Audi",
    style: "SUV",
    price: "₹ 52,00,000",
    priceRaw: 5200000,
    slug: "audi-q5-technology-45-tfsi-3002",
    registrationYear: "2022",
    ownership: "1st",
    fuelType: "Petrol",
    kmDriven: "24000",
    exterior_color: "Navarra Blue",
    registrationState: "HR",
    isBooked: false,
    isCertified: true,
    inStock: true,
    thumbnail: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=1200&auto=format&fit=crop",
    ],
    specs: {
      engine: "2.0L 45 TFSI Quattro",
      transmission: "7-Speed S Tronic",
      power: "249 hp",
      torque: "370 Nm",
      seating: 5,
    },
  }
];

export const VIDEO_TESTIMONIALS = [
  {
    id: "1",
    client: "Mr. Rajat Tandon",
    car: "BMW M340i",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    quote: "Exceptional experience purchasing my BMW M340i. Smooth delivery and utmost transparency.",
  },
  {
    id: "2",
    client: "Mrs. Kakkar",
    car: "BMW i4",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    quote: "Very impressed with the team's professionalism and attention to detail. Got my dream electric luxury vehicle!",
  },
  {
    id: "3",
    client: "Mrs. & Mr. Ahluwalia",
    car: "Nissan X-Trail",
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    quote: "The easiest car purchase we've ever made. Full service records and certified quality.",
  },
  {
    id: "4",
    client: "Mr. Pranav Mehra",
    car: "Nissan X-Trail",
    thumbnail: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop",
    quote: "Unbeatable pricing and great financing support. Cars.co.in made luxury accessible.",
  },
  {
    id: "5",
    client: "Mr. Sampann Khungar",
    car: "Mercedes Benz C200",
    thumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
    quote: "Spotless showroom condition car. The doorstep inspection and test drive were incredible.",
  },
  {
    id: "6",
    client: "Mr. Gurdev Kalsi",
    car: "BMW 330Li LCI M Sport",
    thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop",
    quote: "Seamless paperwork and instant handover. 100% recommended for exotic and luxury pre-owned cars.",
  }
];

export const WRITTEN_REVIEWS = [
  {
    id: "1",
    author: "Kunal Sharma",
    title: "Best price for my car with zero hassle",
    car: "BMW 5 Series Owner",
    text: "After struggling to get a decent offer on other platforms, Harsh from Cars.co.in stepped in. He handled the sale with relentless dedication, treating my car as if it were his own and securing a great price. Thank you, Harsh and Team Cars.co.in, for making this so seamless!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "2",
    author: "Yogita Mehta",
    title: "Seamless from start to finish",
    car: "Audi Q5 Owner",
    text: "Excellent service and a great, supportive staff! The entire process of buying and selling my car was seamless from start to finish. Everything was transparent, professional, and without any hidden surprises. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "3",
    author: "Uday Raj Sawhney",
    title: "Extremely helpful customer service",
    car: "Mercedes-Benz GLE Owner",
    text: "Extremely helpful customer service. Big thanks to the entire team at Cars.co.in for making the experience effortless from the first call to the final handover. Best valuation received in Delhi NCR!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=600&auto=format&fit=crop",
  }
];
