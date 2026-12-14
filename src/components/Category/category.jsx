import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import JewelryController from "../../controllers/JewelryController";
import JewelryTypeController from "../../controllers/JewelryTypeController"
import SyncLoader from "../SyncLoader";

const Category = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const jewelryController = new JewelryController();
  const jewelryTypeController = new JewelryTypeController();
  const [isLoading, setIsLoading] = useState(false);
  const [categoryItems, setCategoryItems] = useState([]);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);

  // Load all dynamic categories and only keep categories that have in-stock items
  useEffect(() => {
    const loadDynamicCategories = async () => {
      try {
        setIsLoading(true);

        // 1. Fetch dynamic types from backend
        let types = [];
        try {
          types = await jewelryTypeController.fetchJewelryTypeNames();
        } catch (err) {
          console.error("Failed to fetch jewelry types:", err);
        }

        // Fallback to default core types if none returned
        const typeList =
          types && types.length > 0
            ? types.map((t, idx) => {
                const val = typeof t === "string" ? t : t.name || t.type;
                return {
                  id: t._id || t.id || idx + 1,
                  title: val,
                  type: val,
                  items: [],
                  page: 1,
                  totalPages: 1,
                };
              })
            : [
                { id: 1, title: "Rings", type: "Ring", items: [], page: 1, totalPages: 1 },
                { id: 2, title: "Necklaces", type: "Necklace", items: [], page: 1, totalPages: 1 },
                { id: 3, title: "Earrings", type: "Earrings", items: [], page: 1, totalPages: 1 },
                { id: 4, title: "Bracelets", type: "Bracelet", items: [], page: 1, totalPages: 1 },
              ];

        // 2. Fetch in-stock jewelry items for each type in parallel
        const results = await Promise.all(
          typeList.map(async (cat) => {
            try {
              const res = await jewelryController.fetchJewelryByType(cat.type, 1, 4);
              const jewelry = res?.jewelry || [];
              const pagination = res?.pagination || { page: 1, totalPages: 1 };
              return {
                ...cat,
                items: jewelry,
                page: pagination.page,
                totalPages: pagination.totalPages,
              };
            } catch (err) {
              console.error(`Error loading items for ${cat.type}:`, err);
              return { ...cat, items: [] };
            }
          })
        );

        // 3. ONLY display categories that actually have items (Filter out empty ones)
        const activeCategories = results.filter(
          (cat) => cat.items && cat.items.length > 0
        );

        setCategoryItems(activeCategories);
        setIsInitialLoaded(true);
      } catch (error) {
        console.error("Error loading category collections:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDynamicCategories();
  }, []);

  // Handle smooth scroll once categories are loaded
  useEffect(() => {
    if (!isInitialLoaded || categoryItems.length === 0) return;

    const scrollToId = location?.state?.scrollToId;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const targetId = scrollToId
      ? `category-${scrollToId}`
      : hash
      ? hash.replace("#", "")
      : null;

    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const header = document.querySelector("header");
          const headerHeight = header
            ? Math.ceil(header.getBoundingClientRect().height)
            : 80;
          const extraOffset = 16;
          const top =
            el.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }, 100);
    }
  }, [location, isInitialLoaded, categoryItems]);

  // Pagination for a specific category
  const fetchCategoryItems = async (categoryId, type, page = 1) => {
    try {
      setIsLoading(true);
      const { jewelry, pagination } = await jewelryController.fetchJewelryByType(
        type,
        page,
        4
      );

      setCategoryItems((prev) =>
        prev.map((cat) =>
          cat.id === categoryId
            ? {
                ...cat,
                items: jewelry,
                page: pagination.page,
                totalPages: pagination.totalPages,
              }
            : cat
        )
      );
    } catch (error) {
      console.error(`Error loading page for ${type}:`, error);
    } finally {
      setIsLoading(false);
    }
  };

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
    <section className="py-12 md:py-20 bg-black text-[#f7f3eb] border-t border-[#e5c789]/15 relative min-h-screen">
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
            Explore our signature handcrafted creations, thoughtfully curated for your timeless moments.
          </p>
        </div>

        {/* Empty State if no categories have items */}
        {isInitialLoaded && categoryItems.length === 0 && (
          <div className="text-center py-20 bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/25 p-10 max-w-xl mx-auto shadow-2xl">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/30 flex items-center justify-center text-[#e5c789] text-xl">
              ✦
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#f7f3eb] mb-2">
              Collections <span className="text-[#e5c789]">Expanding</span>
            </h3>
            <p className="text-[#c9c4ba] text-sm md:text-base mb-8 max-w-md mx-auto leading-relaxed">
              No jewelry items are currently in stock. Our artisans are crafting new masterpieces for you. Please check back soon!
            </p>
            <button
              onClick={() => navigate("/")}
              className="cursor-pointer px-8 py-3 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-105"
            >
              Return Home
            </button>
          </div>
        )}

        {/* Dynamic Categories List (Only non-empty categories render) */}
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
                      key={item.id || item._id}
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
                        <h4 className="font-serif text-lg text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 leading-snug">
                          {item.name}
                        </h4>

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
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {category.items.map((item) => (
                    <div
                      key={item.id || item._id}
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
                        <h4 className="font-serif text-sm sm:text-base text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 line-clamp-2 px-1 leading-snug">
                          {item.name}
                        </h4>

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
                      fetchCategoryItems(category.id, category.type, category.page - 1)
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
                      fetchCategoryItems(category.id, category.type, category.page + 1)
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