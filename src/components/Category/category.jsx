import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Use images from the `public/images` folder via absolute paths

const Category = () => {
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

  const categoryItems = [
    {
      id: 1,
      title: "Necklace & Pendants",
      items: [
        { 
          id: 101, 
          name: "Colar Necklace", 
          image: "/images/collar.jpg",
          price: 1899,
          currency: "$",
          description: "Elegant colar necklace that sits gracefully on the neckline. Perfect for both casual and formal occasions.",
          sizes: ["14", "16", "18"],
          details: "Crafted with precision. Features a comfortable fit and secure clasp.",
          maintenance: "Store in a dry pouch. Clean with soft cloth after each wear.",
          warranty: "1 year warranty against manufacturing defects.",
          shipping: "Free shipping on orders over $100."
        },
        { 
          id: 102, 
          name: "Heart Pendant Necklace", 
          image: "/images/bl 11.jpg",
          price: 1599,
          currency: "$",
          description: "Romantic heart pendant necklace, a symbol of love and affection.",
          sizes: ["16", "18", "20"],
          details: "Beautiful heart-shaped pendant on a delicate chain.",
          maintenance: "Avoid contact with perfumes and chemicals.",
          warranty: "2 year warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 103, 
          name: "Opera Necklace", 
          image: "/images/opera.jpg",
          price: 2499,
          currency: "$",
          description: "Long opera necklace that makes a dramatic statement for formal events.",
          sizes: ["28", "30", "32"],
          details: "Elegant long chain design. Can be worn single or doubled.",
          maintenance: "Store flat to prevent tangling.",
          warranty: "1 year warranty.",
          shipping: "Free express shipping."
        },
        { 
          id: 104, 
          name: "Cross Pendant Necklace", 
          image: "/images/bl 14.jpg",
          price: 1299,
          currency: "$",
          description: "Classic cross pendant necklace, a timeless symbol of faith.",
          sizes: ["16", "18", "20"],
          details: "Detailed cross design. Comfortable to wear daily.",
          maintenance: "Polish with soft cloth. Store separately.",
          warranty: "1 year warranty.",
          shipping: "Free standard delivery."
        },
      ],
    },
    {
      id: 2,
      title: "Rings",
      items: [
        { 
          id: 201, 
          name: "Solitare Ring", 
          image: "/images/solitare.jpg",
          price: 2999,
          currency: "$",
          description: "Classic solitaire ring featuring a single stunning gemstone.",
          sizes: ["5", "6", "7", "8", "9"],
          details: "Timeless design. Perfect for engagements or special occasions.",
          maintenance: "Clean with soft brush and mild soap.",
          warranty: "Lifetime warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 202, 
          name: "Cocktail Ring", 
          image: "/images/cocktail.webp",
          price: 2199,
          currency: "$",
          description: "Bold cocktail ring designed to make a statement at parties and events.",
          sizes: ["6", "7", "8", "9"],
          details: "Eye-catching design. Premium quality materials.",
          maintenance: "Store separately. Avoid harsh chemicals.",
          warranty: "2 year warranty.",
          shipping: "Free express shipping."
        },
        { 
          id: 203, 
          name: "Halo Ring", 
          image: "/images/halo.jpg",
          price: 3299,
          currency: "$",
          description: "Stunning halo ring with center stone surrounded by smaller gems.",
          sizes: ["5", "6", "7", "8"],
          details: "Dazzling halo design that maximizes brilliance.",
          maintenance: "Professional cleaning recommended.",
          warranty: "Lifetime warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 204, 
          name: "Promise Ring", 
          image: "/images/promise.jpg",
          price: 1299,
          currency: "$",
          description: "Meaningful promise ring to symbolize commitment and love.",
          sizes: ["5", "6", "7", "8", "9"],
          details: "Elegant and simple design. Perfect for promises.",
          maintenance: "Clean with soft cloth. Store in pouch.",
          warranty: "1 year warranty.",
          shipping: "Free standard shipping."
        },
      ],
    },
    {
      id: 3,
      title: "Earrings",
      items: [
        { 
          id: 301, 
          name: "Stud Earrings", 
          image: "/images/stud.webp",
          price: 999,
          currency: "$",
          description: "Classic stud earrings for everyday elegance.",
          sizes: ["One Size"],
          details: "Timeless design. Secure butterfly backs.",
          maintenance: "Clean with soft cloth. Store in pairs.",
          warranty: "1 year warranty.",
          shipping: "Free shipping."
        },
        { 
          id: 302, 
          name: "Dangle Earrings", 
          image: "/images/dangle.webp",
          price: 1499,
          currency: "$",
          description: "Elegant dangle earrings that move gracefully with you.",
          sizes: ["One Size"],
          details: "Beautiful movement. Secure french wire backs.",
          maintenance: "Store hanging to prevent tangling.",
          warranty: "2 year warranty.",
          shipping: "Free delivery."
        },
        { 
          id: 303, 
          name: "Hoop Earrings", 
          image: "/images/hoop.webp",
          price: 1299,
          currency: "$",
          description: "Stylish hoop earrings in various sizes.",
          sizes: ["Small", "Medium", "Large"],
          details: "Lightweight. Comfortable for all-day wear.",
          maintenance: "Store in pouch. Avoid pulling.",
          warranty: "1 year warranty.",
          shipping: "Free standard shipping."
        },
        { 
          id: 304, 
          name: "Cluster Earrings", 
          image: "/images/cluster.webp",
          price: 1799,
          currency: "$",
          description: "Stunning cluster earrings with multiple gems.",
          sizes: ["One Size"],
          details: "Sparkling cluster design. Secure closures.",
          maintenance: "Clean gently. Store separately.",
          warranty: "2 year warranty.",
          shipping: "Free insured shipping."
        },
      ],
    },
    {
      id: 4,
      title: "Bracelets",
      items: [
        { 
          id: 401, 
          name: "Chain Bracelets", 
          image: "/images/chainb.webp",
          price: 899,
          currency: "$",
          description: "Versatile chain bracelets for daily wear.",
          sizes: ["7", "8", "9"],
          details: "Various chain styles. Durable construction.",
          maintenance: "Clean with jewelry cloth.",
          warranty: "1 year warranty.",
          shipping: "Free shipping."
        },
        { 
          id: 402, 
          name: "Tennis Bracelets", 
          image: "/images/tennisb.webp",
          price: 3299,
          currency: "$",
          description: "Classic tennis bracelets with sparkling stones.",
          sizes: ["6.5", "7", "7.5"],
          details: "Continuous line of gems. Secure clasp.",
          maintenance: "Professional cleaning recommended.",
          warranty: "Lifetime warranty.",
          shipping: "Free insured shipping."
        },
        { 
          id: 403, 
          name: "Link Bracelets", 
          image: "/images/linkb.jpg",
          price: 1499,
          currency: "$",
          description: "Bold link bracelets for a statement look.",
          sizes: ["7", "8", "9"],
          details: "Interlocking links. Modern design.",
          maintenance: "Store flat. Avoid bending.",
          warranty: "2 year warranty.",
          shipping: "Free express shipping."
        },
        { 
          id: 404, 
          name: "Bangle Bracelets", 
          image: "/images/bangleb.webp",
          price: 1299,
          currency: "$",
          description: "Classic bangles that stack beautifully.",
          sizes: ["6.5", "7", "7.5"],
          details: "Smooth finish. Comfortable fit.",
          maintenance: "Store in pouch. Avoid scratches.",
          warranty: "1 year warranty.",
          shipping: "Free standard shipping."
        },
      ],
    },
    {
      id: 5,
      title: "Love and Engagements",
      items: [
        { 
          id: 501, 
          name: "Forever Shine Ring", 
          image: "/images/fsr.jpg",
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
          id: 502, 
          name: "Royal Halo Ring", 
          image: "/images/rhr.webp",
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
          id: 503, 
          name: "Queen Proposal Ring", 
          image: "/images/qpr.jpg",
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
          id: 504, 
          name: "Golden Vow Ring", 
          image: "/images/gvr.webp",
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
    navigate("/categoryItems", { state: { product: item } });
  };

  return (
    <section className="py-12 md:py-20 bg-black text-[#f7f3eb] border-t border-[#e5c789]/15 relative">
      {/* Subtle background pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
            Curated Collections
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#f7f3eb] font-bold">
            Shop by <span className="text-[#e5c789]">Category</span>
          </h2>
          <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
          <p className="text-[#c9c4ba] text-base md:text-lg max-w-3xl mx-auto mt-6 leading-relaxed">
            Browse our exclusive collections categorized by jewellery type
          </p>
        </div>

        {/* Categories List */}
        <div className="space-y-20">
          {categoryItems.map((category) => (
            <div
              key={category.id}
              id={`category-${category.id}`}
              className="space-y-8 scroll-mt-24"
            >
              {/* Category Title - Responsive with gold divider accents */}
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
                      <div className="p-3.5 sm:p-5 text-center flex-1 flex flex-col justify-between items-center">
                        {/* Item Title - Mobile */}
                        <h4 className="font-serif text-sm sm:text-base text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 line-clamp-2 px-1 leading-snug">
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

export default Category;