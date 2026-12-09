import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import JewelryController from "../../controllers/JewelryController"; 
import SyncLoader from "../SyncLoader"; 

// Use images from the `public/images` folder via absolute paths

const Category = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const jewelryController = new JewelryController();
  const [isLoading, setIsLoading] = useState(false);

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


  const [categoryItems, setCategoryItems] = useState([
    { id: 1, title: "Rings", type: "Ring", items: [], page: 1, totalPages: 1 },
    { id: 2, title: "Necklaces", type: "Necklace", items: [], page: 1, totalPages: 1 },
    { id: 3, title: "Earrings", type: "Earring", items: [], page: 1, totalPages: 1 },
    { id: 4, title: "Bracelets", type: "Bracelet", items: [], page: 1, totalPages: 1 },
  ]);

  const fetchCategoryItems = async (categoryId, type, page = 1) => {
    try {
      setIsLoading(true);
      const { jewelry, pagination } =
        await jewelryController.fetchJewelryByType(type, page, 4);

      setCategoryItems((prev) =>
        prev.map((cat) =>
          cat.id === categoryId
            ? {
                ...cat,
                items: jewelry,
                page: pagination.page,
                totalPages: pagination.totalPages,
              }
            : cat,
        ),
      );
    } catch (error) {
      console.error(`Error loading ${type}:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    categoryItems.forEach((cat) => {
      fetchCategoryItems(cat.id, cat.type, 1);
    });
  }, []);

  const handleNavigation = (item) => {
    navigate("/categoryItems", {
      state: {
        product: {
          ...item,
          image: item.images?.[0] || item.image,
        },
      },
    });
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
                          src={item.images?.[0] || item.image}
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
                          src={item.images?.[0] || item.image}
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
              {/* Arrow Pagination Controls */}
              {category.totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      fetchCategoryItems(
                        category.id,
                        category.type,
                        category.page - 1,
                      )
                    }
                    disabled={category.page <= 1 || isLoading}
                    className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                  >
                    ←
                  </button>
                  <span className="text-xs text-[#8a857d] tracking-wider">
                    <span className="text-[#e5c789] font-semibold">
                      {category.page}
                    </span>{" "}
                    / {category.totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      fetchCategoryItems(
                        category.id,
                        category.type,
                        category.page + 1,
                      )
                    }
                    disabled={category.page >= category.totalPages || isLoading}
                    className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <SyncLoader isLoading={isLoading} />
    </section>
  );
};

export default Category;