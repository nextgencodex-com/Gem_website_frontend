import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Popular = () => {
  const navigate = useNavigate();

  // Popular items data (using existing dummy images from public/images)
  const popularItems = [
    {
      id: 1,
      name: "Diamond Solitaire Ring",
      title: "Diamond Solitaire Ring",
      image: "/images/ds.jpg",
      price: 2999,
      currency: "$",
      description:
        "A stunning solitaire diamond ring that captures light and hearts. Perfect for engagements or special occasions.",
      images: ["/images/ring1.jpg", "/images/r.1.jpg", "/images/r.2.jpg", "/images/r.3.jpg"],
      sizes: ["6", "7", "8", "9", "10"],
      details: "Certified 1.5 carat diamond. 18K white gold setting. Handcrafted by master jewelers.",
      maintenance: "Clean with soft brush and mild soap. Avoid harsh chemicals. Store separately.",
      warranty: "Lifetime warranty against manufacturing defects.",
      shipping: "Free insured shipping worldwide. Delivery within 5-7 business days.",
      category: "Rings",
    },
    {
      id: 2,
      name: "Pearl Pendant Necklace",
      title: "Pearl Pendant Necklace",
      image: "/images/p.webp",
      price: 1899,
      currency: "$",
      description:
        "Elegant freshwater pearl pendant on a fine chain. A timeless piece that adds sophistication to any outfit.",
      images: ["/images/neck1.jpg", "/images/gem01.jpg", "/images/gem02.jpg"],
      sizes: ["16", "18", "20"],
      details: "Genuine freshwater pearl. 14K gold chain. Classic design for everyday wear.",
      maintenance: "Wipe with soft cloth after wearing. Avoid perfume and hairspray.",
      warranty: "2 year warranty on clasp and chain.",
      shipping: "Free gift wrapping available. Express shipping option.",
      category: "Necklaces",
    },
    {
      id: 3,
      name: "Gold Hoop Earrings",
      title: "Gold Hoop Earrings",
      image: "/images/gh.webp",
      price: 1299,
      currency: "$",
      description:
        "Classic gold hoop earrings that never go out of style. Lightweight and comfortable for all-day wear.",
      images: ["/images/ear1.jpg", "/images/ear1.jpg", "/images/ear1.jpg"],
      sizes: ["Small", "Medium", "Large"],
      details: "18K yellow gold. Secure push-back closure. Polished finish.",
      maintenance: "Store in pouch. Clean with gold polishing cloth.",
      warranty: "1 year warranty.",
      shipping: "Free standard delivery.",
      category: "Earrings",
    },
    {
      id: 4,
      name: "Sapphire Bracelet",
      title: "Sapphire Bracelet",
      image: "/images/sb.webp",
      price: 2499,
      currency: "$",
      description:
        "Beautiful sapphire and diamond tennis bracelet. A stunning addition to any jewelry collection.",
      images: ["/images/b1.jpg", "/images/b2.jpg", "/images/b3.jpg"],
      sizes: ["6.5", "7", "7.5"],
      details: "Natural blue sapphires. Diamond accents. 18K white gold.",
      maintenance: "Professional cleaning recommended annually.",
      warranty: "3 year warranty.",
      shipping: "Insured shipping included.",
      category: "Bracelets",
    },
    {
      id: 5,
      name: "Emerald Engagement Ring",
      title: "Emerald Engagement Ring",
      image: "/images/eer.jpg",
      price: 3599,
      currency: "$",
      description:
        "Stunning emerald cut emerald with diamond halo. A unique and elegant choice for the special moment.",
      images: ["/images/jew 5.jpg", "/images/jew1.jpg", "/images/j1.jpg"],
      sizes: ["6", "7", "8", "9"],
      details: "Certified Colombian emerald. Diamond halo setting. Platinum band.",
      maintenance: "Avoid ultrasonic cleaners. Professional cleaning only.",
      warranty: "Lifetime warranty.",
      shipping: "Free express shipping with tracking.",
      category: "Rings",
    },
    {
      id: 6,
      name: "Ruby Pendant",
      title: "Ruby Pendant",
      image: "/images/rp.webp",
      price: 2199,
      currency: "$",
      description:
        "Vibrant ruby pendant surrounded by diamonds. A bold and beautiful statement piece.",
      images: ["/images/gm.jpg", "/images/gm1.jpg", "/images/gem1.jpg"],
      sizes: ["16", "18"],
      details: "Natural Burmese ruby. Diamond accents. 18K rose gold.",
      maintenance: "Clean gently with soft brush. Store separately.",
      warranty: "2 year warranty.",
      shipping: "Free gift box included.",
      category: "Necklaces",
    },
    {
      id: 7,
      name: "Diamond Stud Earrings",
      title: "Diamond Stud Earrings",
      image: "/images/dse.webp",
      price: 1799,
      currency: "$",
      description:
        "Classic diamond stud earrings. Perfect for everyday elegance or special occasions.",
      images: ["/images/dj.jpeg", "/images/diamond.gif", "/images/user.gif"],
      sizes: ["0.5ct", "1ct", "1.5ct"],
      details: "Certified diamonds. Screw-back setting. 18K white gold.",
      maintenance: "Clean with jewelry cleaner. Store in pouch.",
      warranty: "Lifetime warranty.",
      shipping: "Free insured shipping.",
      category: "Earrings",
    },
    {
      id: 8,
      name: "Gold Chain Bracelet",
      title: "Gold Chain Bracelet",
      image: "/images/gcb.webp",
      price: 999,
      currency: "$",
      description:
        "Simple yet elegant gold chain bracelet. A versatile piece that pairs well with any style.",
      images: ["/images/gh.jpg", "/images/s1.jpg", "/images/s2.jpg"],
      sizes: ["7", "8", "9"],
      details: "14K yellow gold. Lobster clasp. Polished finish.",
      maintenance: "Store in pouch. Clean with gold cloth.",
      warranty: "1 year warranty.",
      shipping: "Free standard shipping.",
      category: "Bracelets",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Filter by category
  const categories = ["All", ...new Set(popularItems.map((item) => item.category))];

  const filteredItems =
    selectedCategory === "All"
      ? popularItems
      : popularItems.filter((item) => item.category === selectedCategory);

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0; // default
  });

  const handleViewDetails = (item) => {
    navigate("/popularItems", { state: { product: item } });
  };

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] relative">
      {/* Subtle background pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Page Header */}
      <div className="relative z-10 pt-12 pb-8 border-b border-[#e5c789]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
            Signature Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#f7f3eb] font-bold">
            Most Popular <span className="text-[#e5c789]">Items</span>
          </h1>
          <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
          <p className="text-[#c9c4ba] text-base md:text-lg max-w-3xl mx-auto mt-6 leading-relaxed">
            Discover our most loved and bestselling jewelry pieces, handpicked by customers like you
          </p>
        </div>
      </div>

      {/* ========== DESKTOP VIEW CODE ========== */}
      <div className="hidden lg:block relative z-10">
        <section className="py-12 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-4 gap-8">
              {sortedItems.map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col"
                  onClick={() => handleViewDetails(item)}
                >
                  {/* Image Container */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Card Content */}
                  <div className="p-5 text-center flex-1 flex flex-col justify-between items-center">
                    <h3 className="font-serif text-lg text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 leading-snug">
                      {item.title}
                    </h3>

                    {/* View Details Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(item);
                      }}
                      className="cursor-pointer mt-1 px-5 py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] group-hover:bg-[#e5c789] group-hover:text-black group-hover:border-[#e5c789] font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(229,199,137,0.25)] whitespace-nowrap"
                    >
                      <span>View Details</span>
                      <svg
                        className="w-3.5 h-3.5 shrink-0 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {sortedItems.length === 0 && (
              <div className="text-center py-20 bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/15 p-8 max-w-md mx-auto">
                <p className="text-[#c9c4ba] text-base mb-4">No items found in this category.</p>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="cursor-pointer px-6 py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] hover:bg-[#e5c789] hover:text-black font-semibold text-xs uppercase tracking-wider transition-all duration-300"
                >
                  View all items
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ========== MOBILE VIEW CODE ========== */}
      <div className="block lg:hidden relative z-10">
        <section className="py-8 pb-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {sortedItems.map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer rounded-xl sm:rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 active:scale-[0.98] flex flex-col"
                  onClick={() => handleViewDetails(item)}
                >
                  {/* Image Container - Mobile */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Card Content - Mobile */}
                  <div className="p-3.5 sm:p-5 text-center flex-1 flex flex-col justify-between items-center">
                    <h3 className="font-serif text-sm sm:text-base text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 line-clamp-2 px-1 leading-snug">
                      {item.title}
                    </h3>

                    {/* View Details Button - Mobile */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(item);
                      }}
                      className="cursor-pointer px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] group-hover:bg-[#e5c789] group-hover:text-black group-hover:border-[#e5c789] font-semibold text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5 whitespace-nowrap max-w-full"
                    >
                      <span>
                        View <span className="hidden sm:inline">Details</span>
                      </span>
                      <svg
                        className="w-3 h-3 shrink-0 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State - Mobile */}
            {sortedItems.length === 0 && (
              <div className="text-center py-12 bg-[#0b0b0d] rounded-xl border border-[#e5c789]/15 p-6 max-w-sm mx-auto">
                <p className="text-[#c9c4ba] text-sm mb-4">No items found in this category.</p>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="cursor-pointer px-5 py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] hover:bg-[#e5c789] hover:text-black font-semibold text-xs uppercase tracking-wider transition-all duration-300"
                >
                  View all items
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Popular;