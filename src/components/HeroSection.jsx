import React, { useState, useEffect } from "react";
import { CATEGORIES } from "../data/products";
import {
  Smartphone, Home, HeartPulse, Tv, Shirt, Apple, Laptop, Baby, Gamepad2, Layers,
  PhoneCall, Gift, ChevronLeft, ChevronRight, UserPlus
} from "lucide-react";

// Mappings of category to matching icons
const CATEGORY_ICONS = {
  "Phones & Tablets": Smartphone,
  "Appliances": Home,
  "Health & Beauty": HeartPulse,
  "Electronics": Tv,
  "Fashion": Shirt,
  "Computing": Laptop,
  "Baby Products": Baby,
  "Gaming": Gamepad2,
};

const CAROUSEL_SLIDES = [
  {
    id: 1,
    title: "DON'T JUST RESTOCK. SAVE UP TO 25%",
    subtitle: "YOUR ROUTINE JUST GOT MORE REWARDING",
    theme: "from-[#0284c7] via-[#0369a1] to-[#075985]",
    cta: "SHOP NOW",
    badge: "Up to 25% OFF",
    brand: "NIVEA ESSENTIALS",
  },
  {
    id: 2,
    title: "UP TO 50% OFF HOME APPLIANCES",
    subtitle: "Upgrade your kitchen setup with top tier electronics",
    theme: "from-amber-600 via-amber-700 to-amber-800",
    cta: "EXPLORE DEALS",
    badge: "Flash Sales",
    brand: "BINATONE & SYINIX",
  },
  {
    id: 3,
    title: "BACK TO WORK TECH PACKS",
    subtitle: "Gigabit switches, mechanical keyboards, laptops at best rates",
    theme: "from-[#3b0764] via-[#581c87] to-[#701a75]",
    cta: "ORDER GADGETS",
    badge: "Special Offer",
    brand: "TP-LINK & AETHER",
  }
];

const MEGA_MENUS = {
  "Phones & Tablets": [
    {
      title: "MOBILE PHONES",
      items: ["Smartphones", "Android Phones", "iPhones", "Basic Phones", "Refurbished Phones", "Rugged Phones", "Cordless Telephones", "Dual Sim Phones"]
    },
    {
      title: "TABLETS",
      items: ["iPads", "Android Tablets", "Educational Tablets", "Tablet Accessories", "Amazon Fire Tablets", "Microsoft Tablets"]
    },
    {
      title: "MOBILE ACCESSORIES",
      items: ["Accessory Kits", "Adapters", "Batteries", "Battery Chargers", "Bluetooth Headsets", "Cables", "Car Accessories", "Chargers", "Earphones & Headsets", "MicroSD Cards", "Screen Protectors", "Selfie Sticks & Tripods", "Smart Watches", "Power Banks"]
    },
    {
      title: "TOP SMARTPHONES",
      items: ["iPhone 17", "Samsung Galaxy S24 & S24 Ultra", "Tecno Spark 20 & 20 Pro", "Itel S23 & S23 Plus", "Infinix Smart 8", "Xiaomi Redmi 13c", "Infinix Hot 40i", "Tecno Pop 8", "Itel A70"]
    },
    {
      title: "TOP PHONE BRANDS",
      items: ["Samsung", "Apple", "Xiaomi", "Itel", "Tecno"]
    }
  ],
  "Appliances": [
    {
      title: "SMALL APPLIANCES",
      items: ["Blenders", "Deep Fryers", "Juicers", "Air Fryers", "Rice Cookers", "Toasters & Ovens", "Microwaves", "Bundles", "Vacuum Cleaners", "Kettles", "Yam Pounders", "Irons", "Electric Cookware", "Electric Drink Mixers", "Food Processors", "Coffee Makers", "Electric Pressure Cookers"]
    },
    {
      title: "LARGE APPLIANCES",
      items: ["Washing Machines", "Fridges", "Freezers", "Air Conditioners", "Heaters", "Fans", "Air Purifiers", "Water Dispensers", "Generators & Inverters"]
    },
    {
      title: "HOME APPLIANCES",
      items: ["Nexus", "Hisense", "Polystar", "TCL"]
    }
  ],
  "Health & Beauty": [
    {
      title: "MAKE UP",
      items: ["Concealers & Color Correctors", "Foundation", "Powder", "Lipstick", "Eyeliner & Kajal", "Mascara"]
    },
    {
      title: "PERSONAL CARE",
      items: ["Skin Care", "Sunscreens & Tanning Products", "Contraceptives & Lubricants", "Piercing & Tattoo Supplies", "Deodorants & Antiperspirants", "Lip Care"]
    },
    {
      title: "FRAGRANCES",
      items: ["Women's", "Men's"]
    },
    {
      title: "HAIR CARE",
      items: ["Hair Cutting Tools", "Shampoo & Conditioner", "Wigs & Accessories"]
    },
    {
      title: "ORAL CARE",
      items: ["Teeth Whitening", "Toothpaste"]
    },
    {
      title: "HEALTH CARE",
      items: ["First Aid", "Medical Supplies & Equipment", "Alternative Medicine", "Feminine Care", "Diabetes Care"]
    },
    {
      title: "VITAMINS & DIETARY SUPPLEMENTS",
      items: ["Vitamins & Minerals", "Supplements", "Multi & Prenatal Vitamins"]
    }
  ],
  "Electronics": [
    {
      title: "TELEVISIONS",
      items: ["Smart TVs", "LED TVs", "OLED TVs", "4K TVs"]
    },
    {
      title: "AUDIO",
      items: ["Soundbars", "Home Theatre Systems", "Portable Speakers", "Acoustic Recorders"]
    },
    {
      title: "TOP BRANDS",
      items: ["Sony", "LG", "Samsung", "Hisense", "TCL"]
    }
  ],
  "Fashion": [
    {
      title: "MEN'S CLOTHING",
      items: ["T-Shirts", "Shirts", "Jeans", "Trousers", "Suits"]
    },
    {
      title: "MEN'S SHOES",
      items: ["Sneakers", "Loafers", "Boots", "Oxfords"]
    },
    {
      title: "WOMEN'S CLOTHING",
      items: ["Dresses", "Tops & Tees", "Skirts", "Activewear"]
    },
    {
      title: "WOMEN'S SHOES",
      items: ["Heels", "Flats", "Sneakers", "Sandals"]
    },
    {
      title: "BAGS & ACCESSORIES",
      items: ["Backpacks", "Handbags", "Wallets", "Watches", "Sunglasses"]
    }
  ],
  "Computing": [
    {
      title: "LAPTOPS",
      items: ["MacBooks", "Windows Laptops", "Chromebooks", "Gaming Laptops"]
    },
    {
      title: "NETWORKING",
      items: ["Routers", "Switches", "Wi-Fi Extenders", "Modems"]
    },
    {
      title: "COMPUTER ACCESSORIES",
      items: ["Mice & Keyboards", "Printers & Scanners", "External Hard Drives", "USB Hubs"]
    }
  ],
  "Baby Products": [
    {
      title: "DIAPERING",
      items: ["Diapers", "Wipes", "Diaper Bags", "Changing Pads"]
    },
    {
      title: "FEEDING",
      items: ["Bottles", "High Chairs", "Baby Food", "Breast Pumps"]
    },
    {
      title: "BABY GEAR",
      items: ["Strollers", "Car Seats", "Baby Carriers", "Bouncers"]
    }
  ],
  "Gaming": [
    {
      title: "CONSOLES",
      items: ["PlayStation 5", "Xbox Series X/S", "Nintendo Switch"]
    },
    {
      title: "ACCESSORIES",
      items: ["Controllers", "Headsets", "Charging Stands", "VR Headsets"]
    },
    {
      title: "TOP GAMES",
      items: ["EA Sports FC", "Call of Duty", "GTA V", "Spider-Man"]
    }
  ],
  "Other categories": [
    {
      title: "MUSICAL INSTRUMENTS",
      items: ["Musical Instruments", "Studio & Live Equipment", "Electronic Music & DJ Equipment", "Amplifiers & Effects"]
    },
    {
      title: "TOYS & GAMES",
      items: ["Games", "Dress Up & Pretend Play", "Sports & Outdoor Play", "Top Toys & Games"]
    },
    {
      title: "AUTOMOBILE",
      items: ["Car Care", "Car Electronics & Accessories", "Lights & Lighting Accessories", "Exterior Accessories", "Oils & Fluids", "Interior Accessories", "Tyre & Rims"]
    },
    {
      title: "SPORTING GOODS",
      items: ["Cardio Training", "Strength Training Equipment", "Accessories", "Team Sports", "Outdoor & Adventure"]
    },
    {
      title: "BOOKS, MOVIES AND MUSIC",
      items: ["Best Sellers", "New Releases", "Audio Books"]
    },
    {
      title: "PET SUPPLIES",
      items: ["Dog Food & Toys", "Cat Food & Litter", "Pet Grooming"]
    },
    {
      title: "WHOLESALE",
      items: ["Bulk Purchases", "Wholesale Discounts"]
    },
    {
      title: "shop-smart GLOBAL",
      items: ["Global Products", "Imported Goods"]
    },
    {
      title: "OFFICIAL STORES",
      items: ["Adidas", "Nestle", "Xiaomi", "Nivea", "Apple", "Intel", "Reckitt Benckiser", "Binatone", "Nexus"]
    }
  ]
};

export default function HeroSection({ selectedCategory, onSelectCategory }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  return (
    <section className="max-w-[1184px] mx-auto px-4 mt-4 grid grid-cols-1 lg:grid-cols-4 gap-4">
      {/* Category List Sidebar - Left */}
      <div
        className="hidden lg:block bg-white rounded-md shadow-jumia py-2 border border-[#ededed] relative"
        onMouseLeave={() => setHoveredCategory(null)}
      >
        <div className="space-y-0.5">
          {CATEGORIES.map((cat) => {
            const IconComponent = CATEGORY_ICONS[cat] || Layers;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  onSelectCategory(cat);
                  setHoveredCategory(null);
                }}
                onMouseEnter={() => {
                  if (cat !== "All Categories" && cat !== "All") {
                    setHoveredCategory(cat);
                  } else {
                    setHoveredCategory(null);
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-2 text-xs font-semibold text-left transition-colors cursor-pointer ${isSelected || hoveredCategory === cat
                  ? "text-primary-orange bg-[#f1f1f2]"
                  : "text-[#3e3e3f] hover:text-primary-orange hover:bg-[#fcf8f2]"
                  }`}
              >
                <IconComponent className={`w-4 h-4 shrink-0 ${isSelected || hoveredCategory === cat ? "text-primary-orange" : "text-[#75757a]"}`} />
                <span className="truncate">{cat === "All Categories" ? "Official Store" : cat}</span>
              </button>
            );
          })}
        </div>

        {/* Flyout Mega Menu */}
        {hoveredCategory && MEGA_MENUS[hoveredCategory] && (
          <div className="absolute left-full top-0 h-full w-[650px] bg-white border border-[#ededed] border-l-0 shadow-lg z-50 p-6 grid grid-cols-3 gap-6 overflow-y-auto">
            {MEGA_MENUS[hoveredCategory].map((sec, idx) => (
              <div key={idx} className="space-y-1.5">
                <h4 className="text-[10px] font-black uppercase text-[#000000] tracking-widest border-b border-[#f1f1f2] pb-1">
                  {sec.title}
                </h4>
                <ul className="space-y-1">
                  {sec.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <button
                        onClick={() => {
                          onSelectCategory(hoveredCategory);
                          setHoveredCategory(null);
                        }}
                        className="text-[11px] text-[#75757a] hover:text-primary-orange hover:underline font-medium text-left block w-full truncate py-0.5 cursor-pointer"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Slide Carousel - Center */}
      <div className="col-span-1 lg:col-span-2 relative rounded-md overflow-hidden bg-white shadow-jumia border border-[#ededed] h-[340px] group">
        {CAROUSEL_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 bg-gradient-to-tr ${slide.theme} p-8 md:p-12 flex flex-col justify-between transition-all duration-700 ease-in-out ${isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12 pointer-events-none"
                }`}
            >
              <div className="space-y-2">
                <span className="inline-block bg-primary-orange text-white text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-sm">
                  {slide.badge}
                </span>
                <span className="block text-white/70 text-xs font-bold tracking-wider uppercase mt-1">
                  {slide.brand}
                </span>
                <h2 className="text-xl md:text-3xl font-black text-white leading-tight m-0 max-w-lg mt-3">
                  {slide.title}
                </h2>
                <p className="text-white/80 text-xs font-medium max-w-sm mt-2">
                  {slide.subtitle}
                </p>
              </div>

              <div>
                <button className="px-5 py-2.5 bg-[#ffffff] hover:bg-[#f1f1f2] text-slate-900 text-xs font-black uppercase tracking-wider rounded shadow-md transition-colors cursor-pointer">
                  {slide.cta}
                </button>
              </div>
            </div>
          );
        })}

        {/* Carousel indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-1.5 z-20">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${idx === currentSlide ? "bg-primary-orange scale-110" : "bg-white/40 hover:bg-white"
                }`}
            ></button>
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-slate-950/30 hover:bg-slate-950/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-slate-950/30 hover:bg-slate-950/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Promo Info Cards - Right */}
      <div className="hidden lg:flex flex-col gap-3">
        {/* Contact Hotline card */}
        <div className="bg-white rounded-md shadow-jumia p-3.5 flex items-center gap-3 border border-[#ededed] hover:shadow-jumia-hover transition-shadow">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
            <PhoneCall className="w-5 h-5 text-primary-orange" />
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase text-[#75757a] tracking-wider leading-none">Call to Order</h4>
            <span className="text-xs font-black text-black block mt-1">1234567890</span>
          </div>
        </div>

        {/* Sell Banner card */}
        <div className="bg-white rounded-md shadow-jumia p-3.5 flex items-center gap-3 border border-[#ededed] hover:shadow-jumia-hover transition-shadow">
          <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5 text-cyan-600" />
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase text-[#75757a] tracking-wider leading-none">Sell on shop-smart</h4>
            <span className="text-xs font-black text-black block mt-1">Start earning cash today</span>
          </div>
        </div>

        {/* Join shop-smart Force Card */}
        <div className="flex-1 bg-gradient-to-b from-amber-500 to-primary-orange rounded-md shadow-jumia p-5 flex flex-col justify-between text-white border border-primary-orange relative overflow-hidden group/card cursor-pointer">
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover/card:scale-110 transition-transform duration-350">
            <UserPlus className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <span className="text-[10px] font-black tracking-widest uppercase bg-white/20 px-2 py-0.5 rounded">J-Force Program</span>
            <h3 className="text-lg font-black tracking-tight mt-2.5 mb-1 leading-tight">
              shop-smart FORCE
            </h3>
            <p className="text-[10.5px] text-white/90 leading-normal font-medium max-w-[160px]">
              Become an agent, recruit sellers, and earn commission payouts weekly!
            </p>
          </div>
          <div className="relative z-10 mt-4">
            <button className="w-full py-2 bg-white text-primary-orange text-xs font-black uppercase rounded shadow-md group-hover/card:bg-slate-50 cursor-pointer">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
