import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import JewelryController from "../../controllers/JewelryController";
import SyncLoader from "../SyncLoader";

const Gifts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const jewelryController = new JewelryController();
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);

  const [giftItems, setGiftItems] = useState([
    { id: 1, title: "Gifts for Her", items: [], page: 1, totalPages: 1 },
    { id: 2, title: "Gold Jewellery", items: [], page: 1, totalPages: 1 },
    {
      id: 3,
      title: "Heart Shaped Jewellery",
      items: [],
      page: 1,
      totalPages: 1,
    },
    { id: 4, title: "Gifts for Him", items: [], page: 1, totalPages: 1 },
  ]);

  useEffect(() => {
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
          const extraOffset = 12;
          const top =
            el.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            extraOffset;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }, 80);
    }
  }, [location]);

  const fetchCategoryItems = async (categoryId, title, page = 1) => {
    try {
      setIsLoading(true);
      const { jewelry, pagination } =
        await jewelryController.fetchJewelryByCategory(title, page, 4);

      setGiftItems((prev) =>
        prev.map((cat) =>
          cat.id === categoryId
            ? {
                ...cat,
                items: jewelry || [],
                page: pagination?.page || 1,
                totalPages: pagination?.totalPages || 1,
              }
            : cat,
        ),
      );
    } catch (error) {
      console.error(`Error loading ${title}:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadAllGifts = async () => {
      await Promise.all(
        giftItems.map((cat) => fetchCategoryItems(cat.id, cat.title, 1)),
      );
      setIsInitialLoaded(true);
    };
    loadAllGifts();
  }, []);

  const handleNavigation = (item) => {
    navigate("/GiftDetails", {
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
      {/* Subtle background pattern - Champagne Gold dots */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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

        {/* Global Empty State Banner (If all categories have no items) */}
        {isInitialLoaded &&
          giftItems.every((cat) => !cat.items || cat.items.length === 0) && (
            <div className="max-w-xl mx-auto px-4 py-16 relative z-10">
              <div className="text-center py-16 bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/25 p-10 shadow-2xl">
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/30 flex items-center justify-center text-[#e5c789] text-xl">
                  ✦
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#f7f3eb] mb-2">
                  Gift <span className="text-[#e5c789]">Collections</span>
                </h3>
                <p className="text-[#c9c4ba] text-sm md:text-base mb-8 max-w-md mx-auto leading-relaxed">
                  No gift collection items are currently in stock. Please check
                  back soon!
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="cursor-pointer px-8 py-3 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-105"
                >
                  Return Home
                </button>
              </div>
            </div>
          )}

        {/* 4 Sections - One below the other */}
        {!giftItems.every((cat) => !cat.items || cat.items.length === 0) && (
          <div className="space-y-16">
            {giftItems.map((category) => {
              if (!category.items || category.items.length === 0) return null;

              return (
                <div
                  key={category.id}
                  id={`category-${category.id}`}
                  className="space-y-8 scroll-mt-24"
                >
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
                                View{" "}
                                <span className="hidden sm:inline">
                                  Details
                                </span>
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
                            category.title,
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
                            category.title,
                            category.page + 1,
                          )
                        }
                        disabled={
                          category.page >= category.totalPages || isLoading
                        }
                        className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                      >
                        →
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <SyncLoader isLoading={isLoading} />
    </section>
  );
};

export default Gifts;
