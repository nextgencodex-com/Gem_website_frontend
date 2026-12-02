import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Use images from the `public/images` folder via absolute paths

const Gifts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Scroll to a specific category section when navigation provides `scrollToId` in state
    const scrollToId = location?.state?.scrollToId;
    // Also support hash navigation like #category-1
    const hash = typeof window !== 'undefined' ? window.location.hash : "";
    const targetId = scrollToId ? `category-${scrollToId}` : (hash ? hash.replace('#', '') : null);
    if (targetId) {
      // Delay slightly to allow layout to settle
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          // If there's a sticky header, offset by its height so the section isn't hidden
          const header = document.querySelector('header');
          const headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 80;
          const extraOffset = 12; // small gap under header
          const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      }, 80);
    }
  }, [location]);

  const giftItems = [
    {
      id: 1,
      title: "Gifts for Her",
      items: [
        { 
          id: 101, 
          name: "Seraphina", 
          image: "/images/s.webp",
          price: 1899,
          currency: "$",
          description: "A beautiful pendant set that adds elegance to any outfit. Perfect for her special moments.",
          sizes: ["16", "18", "20"],
          details: "Crafted with precision. Features a comfortable fit and secure clasp.",
          maintenance: "Store in a dry pouch. Clean with soft cloth after each wear.",
          warranty: "1 year warranty against manufacturing defects.",
          shipping: "Free shipping on orders over $100."
        },
        { 
          id: 102, 
          name: "Lunaria", 
          image: "/images/l.webp",
          price: 1299,
          currency: "$",
          description: "Classic pearl stud earrings that she'll treasure forever.",
          sizes: ["One Size"],
          details: "Genuine freshwater pearls. Secure butterfly backs.",
          maintenance: "Avoid contact with perfumes and chemicals.",
          warranty: "2 year warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 103, 
          name: "Amorette", 
          image: "/images/a.avif",
          price: 3299,
          currency: "$",
          description: "A stunning diamond bracelet that sparkles with every movement.",
          sizes: ["6.5", "7", "7.5"],
          details: "Certified diamonds. Secure clasp. Elegant design.",
          maintenance: "Professional cleaning recommended.",
          warranty: "Lifetime warranty.",
          shipping: "Free express shipping."
        },
        { 
          id: 104, 
          name: "Veloura", 
          image: "/images/v.webp",
          price: 1599,
          currency: "$",
          description: "Romantic rose gold ring that symbolizes your love.",
          sizes: ["5", "6", "7", "8", "9"],
          details: "Beautiful rose gold finish. Comfortable fit.",
          maintenance: "Polish with soft cloth. Store separately.",
          warranty: "1 year warranty.",
          shipping: "Free standard delivery."
        },
      ],
    },
    {
      id: 2,
      title: "Gold Jewellery",
      items: [
        { 
          id: 201, 
          name: "Aurelia", 
          image: "/images/ar.webp",
          price: 2499,
          currency: "$",
          description: "Classic gold chain necklace that never goes out of style.",
          sizes: ["16", "18", "20", "22"],
          details: "Pure gold. Premium craftsmanship.",
          maintenance: "Clean with gold polishing cloth.",
          warranty: "Lifetime warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 202, 
          name: "Aurora", 
          image: "/images/au.avif",
          price: 1799,
          currency: "$",
          description: "Timeless gold hoop earrings for everyday elegance.",
          sizes: ["Small", "Medium", "Large"],
          details: "Lightweight. Comfortable for all-day wear.",
          maintenance: "Store in pouch. Avoid pulling.",
          warranty: "2 year warranty.",
          shipping: "Free express shipping."
        },
        { 
          id: 203, 
          name: "Zarina", 
          image: "/images/sa.webp",
          price: 2999,
          currency: "$",
          description: "A set of three gold bangles that stack beautifully.",
          sizes: ["6.5", "7", "7.5"],
          details: "Smooth finish. Comfortable fit. Set of 3.",
          maintenance: "Store in pouch. Avoid scratches.",
          warranty: "Lifetime warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 204, 
          name: "Serenique", 
          image: "/images/se.webp",
          price: 1399,
          currency: "$",
          description: "Classic gold signet ring for a sophisticated look.",
          sizes: ["6", "7", "8", "9", "10"],
          details: "Traditional design. Premium gold finish.",
          maintenance: "Clean with soft cloth. Store separately.",
          warranty: "1 year warranty.",
          shipping: "Free standard shipping."
        },
      ],
    },
    {
      id: 3,
      title: "Heart Shaped Jewellery",
      items: [
        { 
          id: 301, 
          name: "Amora", 
          image: "/images/am.webp",
          price: 1599,
          currency: "$",
          description: "Romantic heart pendant necklace, a symbol of love.",
          sizes: ["16", "18", "20"],
          details: "Beautiful heart-shaped pendant on a delicate chain.",
          maintenance: "Avoid contact with perfumes and chemicals.",
          warranty: "2 year warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 302, 
          name: "Cordelia", 
          image: "/images/co.webp",
          price: 1199,
          currency: "$",
          description: "Sweet heart-shaped stud earrings for daily wear.",
          sizes: ["One Size"],
          details: "Cute heart design. Secure butterfly backs.",
          maintenance: "Clean with soft cloth. Store in pairs.",
          warranty: "1 year warranty.",
          shipping: "Free shipping."
        },
        { 
          id: 303, 
          name: "Valoria", 
          image: "/images/va.webp",
          price: 999,
          currency: "$",
          description: "Elegant heart-shaped ring for that special someone.",
          sizes: ["5", "6", "7", "8"],
          details: "Romantic heart design. Comfortable fit.",
          maintenance: "Store in pouch. Clean with soft cloth.",
          warranty: "1 year warranty.",
          shipping: "Free standard shipping."
        },
        { 
          id: 304, 
          name: "Lovelle", 
          image: "/images/lp.webp",
          price: 1399,
          currency: "$",
          description: "Charming heart bracelet with delicate links.",
          sizes: ["7", "8", "9"],
          details: "Heart charms on a fine chain. Adjustable fit.",
          maintenance: "Store flat. Avoid tangling.",
          warranty: "2 year warranty.",
          shipping: "Free delivery."
        },
      ],
    },
    {
      id: 4,
      title: "Gifts for Him",
      items: [
        { 
          id: 401, 
          name: "Valor", 
          image: "/images/vo.webp",
          price: 3999,
          currency: "$",
          description: "A stunning ring that symbolizes forever love with brilliant shine.",
          sizes: ["5", "6", "7", "8"],
          details: "Premium quality diamonds. Exceptional brilliance.",
          maintenance: "Professional cleaning recommended.",
          warranty: "Lifetime warranty.",
          shipping: "Free express insured shipping."
        },
        { 
          id: 402, 
          name: "Titan", 
          image: "/images/ti.webp",
          price: 4499,
          currency: "$",
          description: "Regal halo ring fit for royalty, featuring a magnificent center stone.",
          sizes: ["5", "6", "7", "8"],
          details: "Intricate halo design. Certified center stone.",
          maintenance: "Clean with soft brush. Avoid harsh chemicals.",
          warranty: "Lifetime warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 403, 
          name: "Vanguard", 
          image: "/images/vaa.webp",
          price: 5299,
          currency: "$",
          description: "Make her feel like a queen with this magnificent proposal ring.",
          sizes: ["5", "6", "7", "8"],
          details: "Exquisite craftsmanship. Premium materials.",
          maintenance: "Store in original box. Professional cleaning.",
          warranty: "Lifetime warranty.",
          shipping: "Free express insured shipping."
        },
        { 
          id: 404, 
          name: "Onyx", 
          image: "/images/o.jpg",
          price: 3599,
          currency: "$",
          description: "Beautiful ring to celebrate your golden vows and commitment.",
          sizes: ["5", "6", "7", "8"],
          details: "Elegant gold design. Timeless appeal.",
          maintenance: "Polish with gold cloth. Store separately.",
          warranty: "2 year warranty.",
          shipping: "Free insured shipping."
        },
      ],
    },
  ];

  const handleNavigation = (item) => {
    navigate("/GiftDetails", { state: { product: item } });
  };

  return (
    <section className="py-12 md:py-20 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Responsive */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
            Curated Gifting
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#f7f3eb] font-bold">
            Gift <span className="text-[#e5c789]">Collections</span>
          </h2>
          <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
          <p className="text-[#c9c4ba] text-base md:text-lg max-w-3xl mx-auto mt-6">
            Find the perfect gift for every occasion and every loved one
          </p>
        </div>

        {/* 4 Sections - One below the other */}
        <div className="space-y-16">
          {giftItems.map((category) => (
            <div key={category.id} id={`category-${category.id}`} className="space-y-8 scroll-mt-24">

              {/* Category Title - Responsive */}
              <div className="flex items-center justify-center gap-3 md:gap-5">
                <span className="h-px w-8 md:w-16 bg-gradient-to-r from-transparent to-[#e5c789]/60 shrink-0" />
                <h3 className="font-serif text-2xl md:text-3xl text-[#f7f3eb] font-bold text-center tracking-wide">
                  {category.title}
                </h3>
                <span className="h-px w-8 md:w-16 bg-gradient-to-l from-transparent to-[#e5c789]/60 shrink-0" />
              </div>

              {/* ========== DESKTOP VIEW CODE ========== */}
              <div className="hidden lg:block">
                {/* 4 Images Grid - Desktop */}
                <div className="grid grid-cols-4 gap-6">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="group cursor-pointer rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col"
                      onClick={() => handleNavigation(item)}
                    >
                      {/* Image Container */}
                      <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                      </div>

                      {/* Card Content */}
                      <div className="p-5 text-center flex-1 flex flex-col justify-between items-center">
                        {/* Item Title */}
                        <h4 className="font-serif text-lg text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 leading-snug">
                          {item.name}
                        </h4>

                        {/* View Details Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNavigation(item);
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
              </div>

              {/* ========== MOBILE VIEW CODE ========== */}
              <div className="block lg:hidden">
                {/* Mobile - Show 2 items per row */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="group cursor-pointer rounded-xl sm:rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 active:scale-[0.98] flex flex-col"
                      onClick={() => handleNavigation(item)}
                    >
                      {/* Image Container - Mobile */}
                      <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                      </div>

                      {/* Card Content - Mobile */}
                      <div className="p-3 sm:p-5 text-center flex-1 flex flex-col justify-between items-center">
                        {/* Item Title - Mobile */}
                        <h4 className="font-serif text-sm sm:text-base text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 line-clamp-1 px-1">
                          {item.name}
                        </h4>

                        {/* View Details Button - Mobile */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNavigation(item);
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gifts;