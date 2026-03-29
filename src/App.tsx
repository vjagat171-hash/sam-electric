import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Shield, 
  MapPin, 
  Battery, 
  Gauge, 
  Clock, 
  ChevronRight, 
  Menu, 
  X, 
  Leaf, 
  Smartphone, 
  ArrowRight,
  TrendingDown,
  Fuel,
  CreditCard,
  CheckCircle2,
  Plus,
  Quote
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---
interface ProductSpecs {
  controller: string;
  motor: string;
  tyreSize: string;
  brakes: string;
  wheelType: string;
  seatingCapacity: string;
  weightCapacity: string;
  batteryType: string;
  chargingTime: string;
  mileage: string;
  category: string;
}

interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  range: string;
  topSpeed: string;
  chargeTime: string;
  image: string;
  color: string;
  features: string[];
  specs: ProductSpecs;
  gallery: string[];
  colors: { name: string; hex: string; image: string }[];
}

// --- Data ---
const SLIDES = [
  {
    id: 1,
    title: "LET'S DRIVE THE FUTURE.",
    subtitle: "Go Green. Ride The future. Experience the next generation of eco-friendly electric scooters with Sam Electric.",
    accent: "THE FUTURE.",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1920",
    cta: "Explore Range"
  },
  {
    id: 2,
    title: "LIVE MORE. GO ELECTRIC.",
    subtitle: "Silent speed, green ride. Our scooters are designed for the modern commuter who values sustainability and style.",
    accent: "GO ELECTRIC.",
    image: "https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&q=80&w=1920",
    cta: "View Models"
  },
  {
    id: 3,
    title: "ZERO NOISE. INFINITE STYLE.",
    subtitle: "Charge up, ride on! Discover the perfect blend of performance and design in our latest electric vehicle lineup.",
    accent: "INFINITE STYLE.",
    image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=1920",
    cta: "Our Mission"
  },
  {
    id: 4,
    title: "ECO-FRIENDLY BLISS.",
    subtitle: "The smart way to ride. Join hands with us to save the planet and achieve a pollution-free environment.",
    accent: "BLISS.",
    image: "https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&q=80&w=1920",
    cta: "Locate Us"
  }
];

const PRODUCTS: Product[] = [
  {
    id: 'x3-shine',
    name: 'X3 - Shine',
    tagline: 'The Smart Way To Ride',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x3shine/800/600',
    color: 'bg-white',
    features: ['Smart Wireless Controller', 'Bushless DC Hub Motor', 'Digital Display'],
    specs: {
      controller: '48/60V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/100-10 (Tubeless)',
      brakes: 'Front Disc / Rear Drum',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x3shine1/800/600',
      'https://picsum.photos/seed/x3shine2/800/600',
      'https://picsum.photos/seed/x3shine3/800/600'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x3shine-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x3shine-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x3shine-red/800/600' },
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x3shine-black/800/600' }
    ]
  },
  {
    id: 'x2-eagle',
    name: 'X2 - Eagle',
    tagline: 'Ride the Future Go Electric!',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x2eagle/800/600',
    color: 'bg-black',
    features: ['Keyless Start', 'Anti Theft Alarm', 'Cruize Control'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front: 90/90-12, Rear: 90/100-10 (Tubeless)',
      brakes: 'Front Disc / Rear Drum',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x2eagle1/800/600',
      'https://picsum.photos/seed/x2eagle2/800/600',
      'https://picsum.photos/seed/x2eagle3/800/600'
    ],
    colors: [
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x2eagle-black/800/600' },
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x2eagle-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x2eagle-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x2eagle-red/800/600' }
    ]
  },
  {
    id: 'x1-zoom',
    name: 'X1 - Zoom',
    tagline: 'Eco-Friendly Bliss',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x1zoom/800/600',
    color: 'bg-gray-400',
    features: ['Front & Rear Disc Brakes', 'USB Port', 'Waterproof Motor'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/90-12 (Tubeless)',
      brakes: 'Front and Rear Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x1zoom1/800/600',
      'https://picsum.photos/seed/x1zoom2/800/600',
      'https://picsum.photos/seed/x1zoom3/800/600'
    ],
    colors: [
      { name: 'Grey', hex: '#9CA3AF', image: 'https://picsum.photos/seed/x1zoom-grey/800/600' },
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x1zoom-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x1zoom-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x1zoom-red/800/600' }
    ]
  },
  {
    id: 'x5-bolt',
    name: 'X5 - Bolt',
    tagline: 'Silent Speed, Green Ride',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x5bolt/800/600',
    color: 'bg-black',
    features: ['Parking Mode', 'Digital Display', 'Anti Theft Alarm'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/90-12 (Tubeless)',
      brakes: 'Front and Rear Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x5bolt1/800/600',
      'https://picsum.photos/seed/x5bolt2/800/600',
      'https://picsum.photos/seed/x5bolt3/800/600'
    ],
    colors: [
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x5bolt-black/800/600' },
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x5bolt-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x5bolt-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x5bolt-red/800/600' }
    ]
  },
  {
    id: 'x6-destiny',
    name: 'X6 - Destiny',
    tagline: 'Charge Up, Ride On!',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x6destiny/800/600',
    color: 'bg-white',
    features: ['Stylish Design', 'Comfortable Ride', 'Energy Efficient'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/90-12 (Tubeless)',
      brakes: 'Front and Rear Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x6destiny1/800/600',
      'https://picsum.photos/seed/x6destiny2/800/600',
      'https://picsum.photos/seed/x6destiny3/800/600'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x6destiny-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x6destiny-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x6destiny-red/800/600' },
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x6destiny-black/800/600' }
    ]
  },
  {
    id: 'x7-destiny-plus',
    name: 'X7 - Destiny +',
    tagline: 'Zero Noise, Infinite Style',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x7destinyplus/800/600',
    color: 'bg-black',
    features: ['Premium Finish', 'Smart Connectivity', 'Durable Build'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/90-12 (Tubeless)',
      brakes: 'Front and Rear Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x7destinyplus1/800/600',
      'https://picsum.photos/seed/x7destinyplus2/800/600',
      'https://picsum.photos/seed/x7destinyplus3/800/600'
    ],
    colors: [
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x7destinyplus-black/800/600' },
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x7destinyplus-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x7destinyplus-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x7destinyplus-red/800/600' }
    ]
  },
  {
    id: 'loader',
    name: 'Loader',
    tagline: 'Electrify with Pride',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/loader/800/600',
    color: 'bg-black',
    features: ['Mid-Drive Motor', 'Heavy Duty Capacity', 'Differential Gear'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Mid-Drive Motor with Differential',
      tyreSize: 'Front & Rear: 90/100-10 (Tubeless)',
      brakes: 'All Wheels Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '1 Person',
      weightCapacity: 'Upto 500 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/loader1/800/600',
      'https://picsum.photos/seed/loader2/800/600',
      'https://picsum.photos/seed/loader3/800/600'
    ],
    colors: [
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/loader-black/800/600' }
    ]
  },
  {
    id: 'x8-zoom-plus',
    name: 'X8 - Zoom+',
    tagline: 'Your Eco-Friendly Commute',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x8zoomplus/800/600',
    color: 'bg-white',
    features: ['Modern Styling', 'Efficient Battery', 'Smooth Handling'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/90-12 (Tubeless)',
      brakes: 'Front and Rear Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x8zoomplus1/800/600',
      'https://picsum.photos/seed/x8zoomplus2/800/600',
      'https://picsum.photos/seed/x8zoomplus3/800/600'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x8zoomplus-white/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x8zoomplus-blue/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x8zoomplus-red/800/600' },
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x8zoomplus-black/800/600' }
    ]
  },
  {
    id: 'x9-cruze',
    name: 'X9 - Cruze',
    tagline: 'The Future of Style',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x9cruze/800/600',
    color: 'bg-red-700',
    features: ['Retro Design', 'Digital Dashboard', 'Spacious Seating'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front & Rear: 90/90-12 (Tubeless)',
      brakes: 'Front and Rear Disc Brakes',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x9cruze1/800/600',
      'https://picsum.photos/seed/x9cruze2/800/600',
      'https://picsum.photos/seed/x9cruze3/800/600'
    ],
    colors: [
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x9cruze-red/800/600' },
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x9cruze-black/800/600' },
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x9cruze-white/800/600' },
      { name: 'Grey', hex: '#9CA3AF', image: 'https://picsum.photos/seed/x9cruze-grey/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x9cruze-blue/800/600' }
    ]
  },
  {
    id: 'x4-eagle-plus',
    name: 'X4 - Eagle+',
    tagline: 'Enhanced Performance',
    price: 'Contact for Price',
    range: '60 - 120 km',
    topSpeed: 'Low Speed',
    chargeTime: '4 / 8 hrs',
    image: 'https://picsum.photos/seed/x4eagleplus/800/600',
    color: 'bg-teal-700',
    features: ['Advanced Controller', 'High Torque Motor', 'Reliable Build'],
    specs: {
      controller: '60/72V Smart Wireless Controller',
      motor: 'Bushless DC Hub Motor',
      tyreSize: 'Front: 90/90-12, Rear: 90/100-10 (Tubeless)',
      brakes: 'Front Disc / Rear Drum',
      wheelType: 'Alloy Wheel',
      seatingCapacity: '2 Persons',
      weightCapacity: 'Upto 200 Kgs',
      batteryType: 'Lead Acid / Lithium-Ion',
      chargingTime: '4 Hours / 8 Hours',
      mileage: '60 Kms to 120 Kms',
      category: 'Low Speed Vehicle'
    },
    gallery: [
      'https://picsum.photos/seed/x4eagleplus1/800/600',
      'https://picsum.photos/seed/x4eagleplus2/800/600',
      'https://picsum.photos/seed/x4eagleplus3/800/600'
    ],
    colors: [
      { name: 'Green', hex: '#059669', image: 'https://picsum.photos/seed/x4eagleplus-green/800/600' },
      { name: 'Black', hex: '#000000', image: 'https://picsum.photos/seed/x4eagleplus-black/800/600' },
      { name: 'White', hex: '#FFFFFF', image: 'https://picsum.photos/seed/x4eagleplus-white/800/600' },
      { name: 'Grey', hex: '#9CA3AF', image: 'https://picsum.photos/seed/x4eagleplus-grey/800/600' },
      { name: 'Red', hex: '#EF4444', image: 'https://picsum.photos/seed/x4eagleplus-red/800/600' },
      { name: 'Blue', hex: '#3B82F6', image: 'https://picsum.photos/seed/x4eagleplus-blue/800/600' }
    ]
  }
];

const MISSION_VISION = {
  mission: {
    title: "OUR MISSION",
    content: "Sam Enterprises is committed to provide innovative, cost-effective and reliable power and renewable energy solutions. We passionately enhance values for stakeholders following ethical business practice. To be No.1 Electric Two-wheeler company as a trusted brand by delivering smart, innovative, stylish, comfortable, durable and energy efficient vehicles.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
    stats: [
      { label: "Eco-Friendly Tech", value: "Benchmark" },
      { label: "India Presence", value: "Growing" }
    ]
  },
  vision: {
    title: "OUR VISION",
    content: "To be a trusted EV brand with global presence and to enlighten lives globally. We aim to support and enable India to achieve a pollution-free environment with zero vehicle emission and affordable rides.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    stats: [
      { label: "Zero Emission", value: "Goal" },
      { label: "Affordable Ride", value: "Focus" }
    ]
  }
};

const VISIONS = [
  {
    title: 'Pollution Free',
    description: 'Supporting India to achieve a pollution-free environment with zero vehicle emission.',
    icon: Leaf,
    color: 'text-emerald-500'
  },
  {
    title: 'Smart Innovation',
    description: 'Delivering smart, stylish, and energy-efficient vehicles for the generation to come.',
    icon: Zap,
    color: 'text-blue-500'
  },
  {
    title: 'Global Presence',
    description: 'Building a trusted EV brand with a vision to enlighten lives globally.',
    icon: Shield,
    color: 'text-orange-500'
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to home first, then scroll (handled by a separate effect or just let it load)
      navigate('/#' + id);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled || pathname !== '/' ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Zap className="w-8 h-8 text-emerald-500 fill-emerald-500 group-hover:scale-110 transition-transform" />
          <span className="text-2xl font-bold tracking-tighter text-zinc-900">SAM ELECTRIC</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'About', id: 'about', isPage: true },
            { name: 'Products', id: 'products' },
            { name: 'Vision', id: 'vision' },
            { name: 'Savings', id: 'savings' },
            { name: 'FAQ', id: 'faq' }
          ].map((item) => (
            <Link 
              key={item.name} 
              to={item.isPage ? '/about' : (pathname === '/' ? `#${item.id}` : `/#${item.id}`)}
              onClick={(e) => !item.isPage && handleNavClick(e as any, item.id)}
              className="text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-emerald-600 transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <button 
            onClick={() => {
              if (pathname === '/') {
                document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                navigate('/#cta');
              }
            }}
            className="bg-zinc-900 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-zinc-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-zinc-100 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {[
              { name: 'About', id: 'about', isPage: true },
              { name: 'Products', id: 'products' },
              { name: 'Vision', id: 'vision' },
              { name: 'Savings', id: 'savings' },
              { name: 'FAQ', id: 'faq' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.isPage ? '/about' : (pathname === '/' ? `#${item.id}` : `/#${item.id}`)}
                className="text-lg font-bold uppercase tracking-widest text-zinc-900"
                onClick={(e) => {
                  if (item.isPage) {
                    setIsMobileMenuOpen(false);
                  } else {
                    handleNavClick(e as any, item.id);
                  }
                }}
              >
                {item.name}
              </Link>
            ))}
            <button 
              onClick={() => {
                if (pathname === '/') {
                  document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/#cta');
                }
                setIsMobileMenuOpen(false);
              }}
              className="bg-emerald-500 text-white w-full py-3 rounded-xl font-bold mt-2 uppercase tracking-widest"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-zinc-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent z-10" />
          <img 
            src={SLIDES[current].image} 
            alt={SLIDES[current].title}
            className="w-full h-full object-cover object-center scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-6 w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 bg-emerald-500 text-zinc-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  <Zap className="w-3 h-3 fill-zinc-900" />
                  Premium Electric Mobility
                </div>
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white mb-8">
                  {SLIDES[current].title.split(SLIDES[current].accent)[0]}
                  <span className="text-emerald-500">{SLIDES[current].accent}</span>
                </h1>
                <p className="text-xl text-zinc-300 mb-10 leading-relaxed">
                  {SLIDES[current].subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-emerald-500 text-zinc-900 px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all group"
                  >
                    {SLIDES[current].cta} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
                    className="border-2 border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-zinc-900 transition-all"
                  >
                    Book Test Ride
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "h-1.5 transition-all duration-500 rounded-full",
              current === i ? "w-12 bg-emerald-500" : "w-4 bg-white/30 hover:bg-white/50"
            )}
          />
        ))}
      </div>

      {/* Side Controls */}
      <div className="absolute right-12 bottom-12 z-30 hidden md:flex gap-4">
        <button 
          onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          className="p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-zinc-900 transition-all"
        >
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
        <button 
          onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
          className="p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-zinc-900 transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative h-64 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-zinc-900">
            {product.price}
          </div>
        </div>
      </Link>
      <div className="p-8">
        <h3 className="text-2xl font-bold text-zinc-900 mb-1">{product.name}</h3>
        <p className="text-zinc-500 text-sm mb-6">{product.tagline}</p>
        
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center">
            <Battery className="w-5 h-5 text-emerald-500 mx-auto mb-2" />
            <p className="text-[10px] font-bold text-zinc-400 uppercase">Range</p>
            <p className="text-sm font-bold text-zinc-900">{product.range}</p>
          </div>
          <div className="text-center">
            <Gauge className="w-5 h-5 text-blue-500 mx-auto mb-2" />
            <p className="text-[10px] font-bold text-zinc-400 uppercase">Speed</p>
            <p className="text-sm font-bold text-zinc-900">{product.topSpeed}</p>
          </div>
          <div className="text-center">
            <Clock className="w-5 h-5 text-orange-500 mx-auto mb-2" />
            <p className="text-[10px] font-bold text-zinc-400 uppercase">Charge</p>
            <p className="text-sm font-bold text-zinc-900">{product.chargeTime}</p>
          </div>
        </div>

        <div className="space-y-2 mb-8">
          {product.features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-zinc-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              {feature}
            </div>
          ))}
        </div>

        <Link 
          to={`/product/${product.id}`}
          className="block w-full text-center bg-zinc-50 text-zinc-900 py-3 rounded-xl font-bold hover:bg-emerald-500 hover:text-white transition-all"
        >
          View Details & Colors
        </Link>
      </div>
    </motion.div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(product?.image || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || '');

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.id !== id).slice(0, 3);
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedImage(product.image);
      setSelectedColor(product.colors[0]?.name || '');
    }
  }, [pathname, product]);

  if (!product) return <div className="py-40 text-center">Product not found</div>;

  return (
    <div className="pt-24 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-12 transition-colors font-bold group"
        >
          <ChevronRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
          Back to Range
        </button>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              layoutId={`img-${product.id}`}
              className="aspect-square rounded-[3rem] overflow-hidden bg-zinc-100 border border-zinc-100 shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={selectedImage} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[product.image, ...product.gallery].map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  className={cn(
                    "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                    selectedImage === img ? "border-emerald-500 scale-95 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              {product.specs.category}
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 mb-4">{product.name}</h1>
            <p className="text-2xl font-serif italic text-zinc-400 mb-8">{product.tagline}</p>
            
            <div className="bg-zinc-900 text-white p-8 rounded-[2.5rem] mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Starting from</p>
                <p className="text-4xl font-black">{product.price}</p>
              </div>
              <button 
                onClick={() => {
                  const cta = document.getElementById('cta');
                  if (cta) cta.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full md:w-auto bg-emerald-500 text-zinc-900 px-10 py-5 rounded-full font-bold hover:bg-white transition-all shadow-lg"
              >
                Book Test Ride
              </button>
            </div>

            {/* Color Variations */}
            <div className="mb-12">
              <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6">Available Colors: <span className="text-zinc-900">{selectedColor}</span></p>
              <div className="flex gap-4">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                      setSelectedColor(c.name);
                      setSelectedImage(c.image);
                    }}
                    className={cn(
                      "w-14 h-14 rounded-full border-4 transition-all flex items-center justify-center",
                      selectedColor === c.name ? "border-emerald-500 scale-110 shadow-xl" : "border-zinc-100 hover:border-zinc-300"
                    )}
                    title={c.name}
                  >
                    <div className="w-full h-full rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: c.hex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Key Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <Battery className="w-8 h-8 text-emerald-500 mb-4" />
                <p className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Range</p>
                <p className="text-xl font-black text-zinc-900">{product.range}</p>
              </div>
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <Gauge className="w-8 h-8 text-blue-500 mb-4" />
                <p className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Top Speed</p>
                <p className="text-xl font-black text-zinc-900">{product.topSpeed}</p>
              </div>
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <Clock className="w-8 h-8 text-orange-500 mb-4" />
                <p className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Charge Time</p>
                <p className="text-xl font-black text-zinc-900">{product.chargeTime}</p>
              </div>
            </div>

            {/* Detailed Specs */}
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-zinc-900 mb-8">Technical Specifications</h3>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-4 border-b border-zinc-100">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-sm font-bold text-zinc-900 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-24 border-t border-zinc-100">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-zinc-900 mb-4">Advanced Features</h2>
            <p className="text-zinc-500">Cutting-edge technology packed into every Sam Electric scooter.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Smartphone, title: 'Smart Connectivity', desc: 'Connect your phone for navigation and diagnostics.' },
              { icon: Shield, title: 'Anti-Theft System', desc: 'Advanced alarm and GPS tracking for peace of mind.' },
              { icon: Zap, title: 'Fast Charging', desc: 'Get back on the road quicker with our rapid charge tech.' },
              { icon: Leaf, title: 'Zero Emissions', desc: 'Pure electric power for a cleaner, greener planet.' }
            ].map((feature, i) => (
              <div key={i} className="p-8 bg-zinc-50 rounded-[2rem] border border-zinc-100 hover:bg-white hover:shadow-xl transition-all group">
                <feature.icon className="w-10 h-10 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold text-zinc-900 mb-3">{feature.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div className="py-24 border-t border-zinc-100">
          <h2 className="text-4xl font-black text-zinc-900 mb-12">Explore More Models</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SavingsCalculator = () => {
  const [kmPerDay, setKmPerDay] = useState(40);
  const fuelPrice = 105;
  const fuelMileage = 45;
  const evElectricityCost = 7; // per unit
  const evEfficiency = 0.05; // units per km (roughly)

  const savingsData = useMemo(() => {
    const dailyFuelCost = (kmPerDay / fuelMileage) * fuelPrice;
    const dailyEvCost = kmPerDay * evEfficiency * evElectricityCost;
    
    const monthlySavings = (dailyFuelCost - dailyEvCost) * 30;
    const yearlySavings = monthlySavings * 12;
    const fiveYearSavings = yearlySavings * 5;

    return [
      { name: 'Monthly', Petrol: Math.round(dailyFuelCost * 30), Electric: Math.round(dailyEvCost * 30) },
      { name: 'Yearly', Petrol: Math.round(dailyFuelCost * 365), Electric: Math.round(dailyEvCost * 365) },
    ];
  }, [kmPerDay]);

  const totalYearlySavings = savingsData[1].Petrol - savingsData[1].Electric;

  return (
    <section id="savings" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight text-zinc-900 mb-4">Calculate Your Savings</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">Switching to electric isn't just good for the planet—it's great for your wallet. See how much you can save compared to a petrol scooter.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-zinc-50 p-8 md:p-12 rounded-[2.5rem] border border-zinc-100">
            <div className="mb-10">
              <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6">
                Daily Commute: <span className="text-emerald-600 text-2xl ml-2">{kmPerDay} KM</span>
              </label>
              <input 
                type="range" 
                min="5" 
                max="150" 
                value={kmPerDay} 
                onChange={(e) => setKmPerDay(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between mt-4 text-xs font-bold text-zinc-400">
                <span>5 KM</span>
                <span>150 KM</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
                <div className="flex items-center gap-2 text-zinc-400 mb-2">
                  <Fuel className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Petrol Cost</span>
                </div>
                <p className="text-2xl font-black text-zinc-900">₹{Math.round((kmPerDay / fuelMileage) * fuelPrice * 365).toLocaleString()}</p>
                <p className="text-[10px] text-zinc-400 font-medium">Per Year</p>
              </div>
              <div className="bg-emerald-50 p-6 rounded-2xl shadow-sm border border-emerald-100">
                <div className="flex items-center gap-2 text-emerald-600 mb-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">VoltRide Cost</span>
                </div>
                <p className="text-2xl font-black text-emerald-600">₹{Math.round(kmPerDay * evEfficiency * evElectricityCost * 365).toLocaleString()}</p>
                <p className="text-[10px] text-emerald-600/60 font-medium">Per Year</p>
              </div>
            </div>

            <div className="mt-8 bg-zinc-900 text-white p-8 rounded-3xl relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-2">Total Yearly Savings</p>
                <p className="text-5xl font-black">₹{totalYearlySavings.toLocaleString()}</p>
                <p className="text-zinc-400 text-xs mt-4">That's enough to pay for your next vacation or a brand new smartphone!</p>
              </div>
              <TrendingDown className="absolute -bottom-4 -right-4 w-32 h-32 text-white/5 rotate-12" />
            </div>
          </div>

          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={savingsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a1a1aa', fontSize: 12, fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a1a1aa', fontSize: 12, fontWeight: 600 }} />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5' }} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="Petrol" fill="#e4e4e7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Electric" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

const MissionVision = () => {
  return (
    <section id="mission-vision" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: -0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              The Purpose
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-zinc-900 mb-8">
              DRIVING THE <span className="text-emerald-500">MISSION</span> FORWARD.
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed mb-10">
              {MISSION_VISION.mission.content}
            </p>
            <div className="grid grid-cols-2 gap-8">
              {MISSION_VISION.mission.stats.map((stat, i) => (
                <div key={i} className="border-l-4 border-emerald-500 pl-6">
                  <p className="text-3xl font-black text-zinc-900">{stat.value}</p>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src={MISSION_VISION.mission.image} 
                alt="Our Mission" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-zinc-900 text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <Leaf className="w-10 h-10 text-emerald-500 mb-4" />
              <p className="text-lg font-bold">100% Eco-Friendly<br />Manufacturing</p>
            </div>
          </motion.div>
        </div>

        {/* Vision */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src={MISSION_VISION.vision.image} 
                alt="Our Vision" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -left-6 bg-emerald-500 text-zinc-900 p-8 rounded-3xl shadow-xl hidden md:block">
              <Zap className="w-10 h-10 mb-4" />
              <p className="text-lg font-bold">Next-Gen AI<br />Connectivity</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              The Future
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-zinc-900 mb-8">
              A <span className="text-blue-500">VISION</span> BEYOND THE HORIZON.
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed mb-10">
              {MISSION_VISION.vision.content}
            </p>
            <div className="grid grid-cols-2 gap-8">
              {MISSION_VISION.vision.stats.map((stat, i) => (
                <div key={i} className="border-l-4 border-blue-500 pl-6">
                  <p className="text-3xl font-black text-zinc-900">{stat.value}</p>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Vision = () => {
  return (
    <section id="vision" className="py-24 bg-zinc-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
              OUR VISION FOR A <span className="text-emerald-500">GREENER</span> INDIA.
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed mb-12">
              We aren't just building scooters; we are building a movement. A movement towards cleaner air, quieter streets, and a future where technology serves humanity and the planet equally.
            </p>
            
            <div className="space-y-8">
              {VISIONS.map((v, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="flex gap-6"
                >
                  <div className={cn("mt-1", v.color)}>
                    <v.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{v.title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">{v.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10">
              <img 
                src="https://picsum.photos/seed/vision/1000/1000" 
                alt="Green Future" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-emerald-500 p-12 rounded-full hidden lg:block">
              <Smartphone className="w-12 h-12 text-zinc-900" />
              <p className="text-zinc-900 font-black text-xl mt-4">Smart App<br />Integrated</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-50 pt-24 pb-12 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-8 h-8 text-emerald-500 fill-emerald-500" />
              <span className="text-2xl font-bold tracking-tighter text-zinc-900">SAM ELECTRIC</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Go Green. Ride The future. Sam Electric is pioneering the electric revolution in India with smart, stylish, and energy-efficient vehicles.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-zinc-600 hover:bg-emerald-500 hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current rounded-sm opacity-20" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>33/100 Namner road near Jan Kalyan Blood bank, Sai ki Takiya chouraha, Agra, UP 282001</span>
              </li>
              <li className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>+91 98039 92222</span>
              </li>
              <li className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>help.samenterprises@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Our Vision</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Our Mission</a></li>
              <li><a href="https://samelectric.org.in/" className="hover:text-emerald-600 transition-colors">Official Website</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><Link to="/about" className="hover:text-emerald-600 transition-colors">About Us</Link></li>
              <li><a href="#products" className="hover:text-emerald-600 transition-colors">Our Range</a></li>
              <li><a href="#mission-vision" className="hover:text-emerald-600 transition-colors">Mission & Vision</a></li>
              <li><a href="#savings" className="hover:text-emerald-600 transition-colors">Savings Calculator</a></li>
              <li><a href="#faq" className="hover:text-emerald-600 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Book Test Ride</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium text-zinc-400">
          <p>© 2026 Sam Electric (Sam Enterprises). All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="hover:text-zinc-900 transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-zinc-900 transition-colors">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-zinc-900 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const LegalPage = ({ title, content }: { title: string; content: string }) => {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-12 transition-colors font-bold group"
        >
          <ChevronRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 mb-12 uppercase">{title}</h1>
        
        <div className="prose prose-zinc max-w-none">
          <div className="space-y-8 text-zinc-600 leading-relaxed">
            {content.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PRIVACY_POLICY = `
At Sam Electric (Sam Enterprises), we value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website or use our services.

We collect information that you provide directly to us, such as when you book a test ride, contact us for support, or sign up for our newsletter. This may include your name, email address, phone number, and location.

We use this information to provide and improve our services, communicate with you about your bookings, and send you updates about our products and promotions. We do not sell or share your personal information with third parties for their marketing purposes without your explicit consent.

We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.

Our website may use cookies to enhance your experience. You can choose to disable cookies through your browser settings, but this may affect the functionality of certain parts of our site.

We reserve the right to update this Privacy Policy at any time. Any changes will be posted on this page with an updated effective date.
`;

const TERMS_OF_SERVICE = `
By accessing or using the Sam Electric website, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.

All content on this website, including text, images, logos, and designs, is the property of Sam Electric (Sam Enterprises) and is protected by intellectual property laws. You may not use, reproduce, or distribute any content without our prior written permission.

Our website is provided on an "as is" and "as available" basis. We make no warranties, expressed or implied, regarding the accuracy, reliability, or availability of our website or services.

In no event shall Sam Electric be liable for any direct, indirect, incidental, or consequential damages arising out of your use of our website or services.

You agree to indemnify and hold Sam Electric harmless from any claims, losses, or damages resulting from your violation of these Terms of Service or your use of our website.

These terms are governed by the laws of India. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts in Agra, Uttar Pradesh.
`;

const REFUND_POLICY = `
At Sam Electric, we strive to ensure our customers are completely satisfied with their purchases. This Refund Policy outlines the conditions under which refunds may be issued for our products and services.

Booking Fees: Any booking fees paid for test rides or vehicle reservations are generally non-refundable, as they cover administrative and logistical costs. However, exceptions may be made at our discretion in certain circumstances.

Vehicle Purchases: Refunds for vehicle purchases are subject to the terms of the specific sales agreement signed at the time of purchase. Generally, once a vehicle has been registered and delivered, it is not eligible for a refund.

Service and Parts: Refunds for service work or spare parts are only issued if the part is found to be defective or the service was not performed as per the agreed standards.

To request a refund, please contact our customer support team at help.samenterprises@gmail.com with your order details and the reason for your request. We will review your request and notify you of the outcome within a reasonable timeframe.
`;

const FAQ_DATA = [
  {
    question: "Do I need a driving license for Sam Electric scooters?",
    answer: "Most of our current models are categorized as 'Low Speed Vehicles' (LSV). In India, electric scooters with a top speed of up to 25 km/h and a motor power of less than 250W do not require a driving license or registration. However, we always recommend checking local regulations as they may vary."
  },
  {
    question: "How long does it take to fully charge the battery?",
    answer: "Charging time depends on the battery type. A Lead Acid battery typically takes 7-8 hours for a full charge, while our Lithium-Ion batteries feature fast-charging technology and can be fully charged in approximately 4-5 hours."
  },
  {
    question: "What is the average range on a single charge?",
    answer: "Our scooters offer a range between 60 km to 120 km on a single charge, depending on the specific model, battery capacity, rider weight, and terrain conditions."
  },
  {
    question: "Are Sam Electric scooters waterproof?",
    answer: "Yes, our scooters are designed to be weather-resistant. The motors and controllers are waterproofed to handle typical rainy conditions. However, we advise against driving through deep water or submerging the vehicle."
  },
  {
    question: "What kind of maintenance do electric scooters require?",
    answer: "Electric scooters require significantly less maintenance than petrol scooters because they have fewer moving parts. Regular checks on tire pressure, brake pads, and battery health are recommended. We have a growing network of service centers to assist you with periodic maintenance."
  },
  {
    question: "Is there a warranty on the battery and motor?",
    answer: "Yes, we provide a comprehensive warranty on both the motor and the battery. The specific duration varies by model and battery type (Lead Acid vs. Lithium-Ion). Please refer to the product manual or contact your nearest dealer for detailed warranty terms."
  },
  {
    question: "How long does the battery last before needing replacement?",
    answer: "Our Lithium-Ion batteries are designed to last for 800-1000 charge cycles, which typically translates to 3-5 years of regular use. Lead Acid batteries generally last for 1-2 years depending on usage and maintenance."
  },
  {
    question: "Can I charge my Sam Electric scooter at home?",
    answer: "Absolutely! All our scooters come with a portable charger that can be plugged into any standard 5A/15A home socket. No special charging station is required for home charging."
  },
  {
    question: "How much can I save by switching to an electric scooter?",
    answer: "On average, the cost of running an electric scooter is about 15-20 paise per kilometer, compared to ₹2.50-₹3.00 per kilometer for a petrol scooter. Over a year, an average commuter can save up to ₹30,000 - ₹40,000 on fuel and maintenance."
  },
  {
    question: "Where can I take a test ride?",
    answer: "You can book a test ride directly through our website by clicking the 'Book Now' button. Our team will contact you to schedule a visit to your nearest Sam Electric showroom or authorized dealer."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-zinc-900 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20">
          {/* Left Side: Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase tracking-widest mb-6">
                Support Center
              </span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-8 uppercase leading-[0.9]">
                Common <br />
                <span className="text-emerald-500">Questions</span>
              </h2>
              <p className="text-zinc-400 text-lg max-w-md mb-12">
                We're here to help you transition to the electric future. Can't find what you're looking for? 
                <a href="mailto:help.samenterprises@gmail.com" className="text-emerald-500 hover:underline ml-2">Contact our team.</a>
              </p>
              
              <div className="hidden lg:block p-8 rounded-3xl bg-zinc-800/50 border border-zinc-700/50 backdrop-blur-sm">
                <p className="text-white font-bold mb-2">Need immediate help?</p>
                <p className="text-zinc-400 text-sm mb-6">Our support team is available Mon-Sat, 10 AM - 7 PM.</p>
                <button className="w-full py-4 rounded-2xl bg-emerald-500 text-zinc-900 font-bold hover:scale-[1.02] transition-transform">
                  Chat with Us
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Accordion */}
          <div className="lg:col-span-7 space-y-6">
            {FAQ_DATA.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "group rounded-[2rem] border transition-all duration-500 overflow-hidden",
                  openIndex === i 
                    ? "bg-zinc-800 border-emerald-500/30 shadow-2xl shadow-emerald-500/5" 
                    : "bg-zinc-800/30 border-zinc-800 hover:border-zinc-700"
                )}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-8 flex items-start justify-between text-left"
                >
                  <div className="flex gap-6">
                    <span className={cn(
                      "text-sm font-mono mt-1 transition-colors duration-500",
                      openIndex === i ? "text-emerald-500" : "text-zinc-600"
                    )}>
                      0{i + 1}
                    </span>
                    <span className={cn(
                      "text-xl font-bold transition-colors duration-500",
                      openIndex === i ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                    )}>
                      {item.question}
                    </span>
                  </div>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 shrink-0 ml-4",
                    openIndex === i ? "bg-emerald-500 text-zinc-900 rotate-45" : "bg-zinc-800 text-zinc-500"
                  )}>
                    <Plus className="w-6 h-6" />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <div className="px-8 pb-8 ml-14 text-zinc-400 leading-relaxed text-lg">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section: Editorial Style */}
      <section className="pt-40 pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <span className="text-emerald-500 font-mono font-bold tracking-widest uppercase mb-4 block">Est. 2024</span>
            <h1 className="text-[15vw] md:text-[12vw] font-black leading-[0.8] tracking-tighter text-zinc-900 uppercase mb-12">
              WE ARE <br />
              <span className="text-emerald-500">SAM ELECTRIC</span>
            </h1>
            
            <div className="grid md:grid-cols-2 gap-12 items-end">
              <p className="text-2xl md:text-3xl text-zinc-600 font-medium leading-tight">
                Pioneering the next generation of urban mobility with a focus on sustainability, 
                innovation, and the joy of riding.
              </p>
              <div className="flex justify-end">
                <div className="w-32 h-32 rounded-full border border-zinc-200 flex items-center justify-center animate-spin-slow">
                  <Zap className="w-12 h-12 text-emerald-500" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Split Layout: Our Story */}
      <section className="py-32 bg-zinc-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80" 
                  alt="Our Workshop" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-12 -right-12 bg-emerald-500 p-12 rounded-[2rem] hidden md:block">
                <p className="text-zinc-900 font-black text-6xl leading-none">10+</p>
                <p className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-2">Models Launched</p>
              </div>
            </motion.div>

            <div className="space-y-12">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                THE SPARK <br />
                <span className="text-emerald-500">THAT STARTED IT ALL</span>
              </h2>
              <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                <p>
                  Sam Electric (Sam Enterprises) was born from a simple observation: our cities are getting louder, 
                  more polluted, and harder to navigate. We saw an opportunity to not just build scooters, 
                  but to redefine how we move.
                </p>
                <p>
                  Founded in Agra, the city of the Taj Mahal, we felt a deep responsibility to protect our heritage 
                  and environment. Our journey began with a small team of engineers and a big dream: 
                  to make high-quality electric mobility accessible to every Indian household.
                </p>
                <p>
                  Today, we stand as a beacon of innovation, blending cutting-edge technology with 
                  the timeless values of trust and reliability.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-800">
                <div>
                  <p className="text-emerald-500 font-black text-4xl mb-2">50,000+</p>
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Happy Customers</p>
                </div>
                <div>
                  <p className="text-emerald-500 font-black text-4xl mb-2">100+</p>
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Service Points</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brutalist Section: Our Values */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-24">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-zinc-900 uppercase leading-none">
              OUR <br />
              <span className="text-emerald-500">CORE VALUES</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
            {[
              {
                title: "Sustainability",
                desc: "Every Sam Electric scooter on the road is a step towards a greener planet. We are committed to zero-emission mobility.",
                icon: Leaf
              },
              {
                title: "Innovation",
                desc: "We don't just follow trends; we set them. From fast-charging batteries to smart connectivity, we lead with tech.",
                icon: Zap
              },
              {
                title: "Reliability",
                desc: "Our vehicles are built to last. We use premium components and rigorous testing to ensure your safety and comfort.",
                icon: Shield
              }
            ].map((value, i) => (
              <div key={i} className="bg-white p-12 hover:bg-emerald-500 transition-colors group">
                <value.icon className="w-12 h-12 text-emerald-500 mb-8 group-hover:text-zinc-900 transition-colors" />
                <h3 className="text-3xl font-black text-zinc-900 mb-4 uppercase group-hover:text-zinc-900 transition-colors">{value.title}</h3>
                <p className="text-zinc-500 group-hover:text-zinc-900/80 transition-colors leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Section: The Visionary */}
      <section className="py-32 bg-zinc-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[4rem] p-12 md:p-24 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 -skew-x-12 translate-x-1/4" />
            
            <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
              <div>
                <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center mb-8 rotate-3">
                  <Quote className="w-10 h-10 text-zinc-900" />
                </div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 mb-8 uppercase leading-tight">
                  "WE ARE NOT JUST SELLING SCOOTERS, WE ARE <span className="text-emerald-500">ENLIGHTENING LIVES.</span>"
                </h2>
                <div className="space-y-4">
                  <p className="text-zinc-900 font-black text-xl uppercase tracking-widest">Sam Enterprises</p>
                  <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm">Founder & Visionary</p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-full overflow-hidden border-[12px] border-zinc-50 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" 
                    alt="Founder" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-zinc-900 text-white p-8 rounded-3xl shadow-xl">
                  <p className="font-mono text-emerald-500 mb-1">Our Promise</p>
                  <p className="font-bold text-lg">Quality without compromise.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center px-6">
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-zinc-900 uppercase mb-12">
          JOIN THE <br />
          <span className="text-emerald-500">REVOLUTION</span>
        </h2>
        <Link 
          to="/#products" 
          className="inline-block bg-zinc-900 text-white px-12 py-6 rounded-full font-black text-xl uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl"
        >
          Explore Our Range
        </Link>
      </section>
    </div>
  );
};

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <>
      <HeroSlider />

      {/* Product Section */}
      <section id="products" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-4">Choose Your Ride</h2>
              <p className="text-zinc-600">From daily commutes to weekend thrills, we have the perfect electric companion for your journey.</p>
            </div>
            <div className="flex gap-4">
              <button className="p-3 rounded-full border border-zinc-200 hover:bg-zinc-100 transition-all">
                <ChevronRight className="w-6 h-6 rotate-180" />
              </button>
              <button className="p-3 rounded-full border border-zinc-200 hover:bg-zinc-100 transition-all">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <MissionVision />
      
      <Vision />
      
      <SavingsCalculator />

      <FAQ />

      {/* CTA Section */}
      <section id="cta" className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-emerald-500 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tighter mb-8 max-w-3xl mx-auto">
              READY TO JOIN THE ELECTRIC REVOLUTION?
            </h2>
            <p className="text-zinc-900/70 text-xl font-medium mb-12 max-w-xl mx-auto">
              Book a test ride today and experience the future of urban mobility firsthand.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-zinc-900 text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">
                Book Test Ride Now
              </button>
              <button className="bg-white text-zinc-900 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">
                Find a Dealer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-24 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-4xl font-black text-zinc-900 mb-2">50k+</p>
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Happy Riders</p>
          </div>
          <div>
            <p className="text-4xl font-black text-zinc-900 mb-2">400+</p>
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Showrooms</p>
          </div>
          <div>
            <p className="text-4xl font-black text-zinc-900 mb-2">1.2M</p>
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">KM Driven</p>
          </div>
          <div>
            <p className="text-4xl font-black text-zinc-900 mb-2">98%</p>
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Service Rating</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans selection:bg-emerald-200 selection:text-emerald-900">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/privacy-policy" element={<LegalPage title="Privacy Policy" content={PRIVACY_POLICY} />} />
            <Route path="/terms-of-service" element={<LegalPage title="Terms of Service" content={TERMS_OF_SERVICE} />} />
            <Route path="/refund-policy" element={<LegalPage title="Refund Policy" content={REFUND_POLICY} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
