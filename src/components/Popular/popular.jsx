import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JewelryController from "../../controllers/JewelryController";
import SyncLoader from "../SyncLoader";

const Popular = () => {
  const navigate = useNavigate();

  const jewelryController = new JewelryController();

  const [popularItems, setPopularItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);

  const fetchPopularItems = async (targetPage = 1) => {
    try {
      setIsLoading(true);
      const { jewelry, pagination } =
        await jewelryController.fetchPopularJewelry(targetPage, 8);

      setPopularItems(jewelry || []);
      setPage(pagination?.page || 1);
      setTotalPages(pagination?.totalPages || 1);
      setIsInitialLoaded(true);
    } catch (error) {
      console.error("Error loading popular items:", error);
      setIsInitialLoaded(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPopularItems(1);
  }, []);

  const handleViewDetails = (item) => {
    navigate("/popularItems", {
      state: {
        product: {
          ...item,
          image: item.images?.[0] || item.image,
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] relative">
      {/* Subtle background pattern - Champagne Gold dots */}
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
            Discover our most loved and bestselling jewelry pieces, handpicked
            by customers like you
          </p>
        </div>
      </div>

      {/* Empty State Banner (If no popular items in stock) */}
      {isInitialLoaded && popularItems.length === 0 && (
        <div className="max-w-xl mx-auto px-4 py-20 relative z-10">
          <div className="text-center py-16 bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/25 p-10 shadow-2xl">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/30 flex items-center justify-center text-[#e5c789] text-xl">
              ✦
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#f7f3eb] mb-2">
              Signature <span className="text-[#e5c789]">Selection</span>
            </h3>
            <p className="text-[#c9c4ba] text-sm md:text-base mb-8 max-w-md mx-auto leading-relaxed">
              No popular items are currently available right now. Please explore our curated category collections!
            </p>
            <button
              onClick={() => navigate("/category")}
              className="cursor-pointer px-8 py-3 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-105"
            >
              Browse Collections
            </button>
          </div>
        </div>
      )}

      {/* ========== DESKTOP VIEW CODE ========== */}
      {popularItems.length > 0 && (
        <div className="hidden lg:block relative z-10">
          <section className="py-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-4 gap-8">
                {popularItems.map((item) => (
                  <div
                    key={item.id || item._id}
                    className="group cursor-pointer rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col"
                    onClick={() => handleViewDetails(item)}
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                      <img
                        src={item.images?.[0] || item.image}
                        alt={item.name || item.title}
                        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>

                    {/* Card Content */}
                    <div className="p-5 text-center flex-1 flex flex-col justify-between items-center">
                      <h3 className="font-serif text-lg text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 leading-snug">
                        {item.name || item.title}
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

              {/* Arrow Pagination Controls - Desktop */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-12">
                  <button
                    type="button"
                    onClick={() => fetchPopularItems(page - 1)}
                    disabled={page <= 1 || isLoading}
                    className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                  >
                    ←
                  </button>
                  <span className="text-xs text-[#8a857d] tracking-wider">
                    <span className="text-[#e5c789] font-semibold">{page}</span> /{" "}
                    {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => fetchPopularItems(page + 1)}
                    disabled={page >= totalPages || isLoading}
                    className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ========== MOBILE VIEW CODE ========== */}
      {popularItems.length > 0 && (
        <div className="block lg:hidden relative z-10">
          <section className="py-8 pb-20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {popularItems.map((item) => (
                  <div
                    key={item.id || item._id}
                    className="group cursor-pointer rounded-xl sm:rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 active:scale-[0.98] flex flex-col"
                    onClick={() => handleViewDetails(item)}
                  >
                    {/* Image Container - Mobile */}
                    <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                      <img
                        src={item.images?.[0] || item.image}
                        alt={item.name || item.title}
                        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>

                    {/* Card Content - Mobile */}
                    <div className="p-3.5 sm:p-5 text-center flex-1 flex flex-col justify-between items-center">
                      <h3 className="font-serif text-sm sm:text-base text-[#f7f3eb] font-semibold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 line-clamp-2 px-1 leading-snug">
                        {item.name || item.title}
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

              {/* Arrow Pagination Controls - Mobile */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-8">
                  <button
                    type="button"
                    onClick={() => fetchPopularItems(page - 1)}
                    disabled={page <= 1 || isLoading}
                    className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                  >
                    ←
                  </button>
                  <span className="text-xs text-[#8a857d] tracking-wider">
                    <span className="text-[#e5c789] font-semibold">{page}</span> /{" "}
                    {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => fetchPopularItems(page + 1)}
                    disabled={page >= totalPages || isLoading}
                    className="cursor-pointer w-10 h-10 rounded-full bg-[#0b0b0d] border border-[#e5c789]/35 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#e5c789] hover:text-black disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      <SyncLoader isLoading={isLoading} />
    </div>
  );
};

export default Popular;