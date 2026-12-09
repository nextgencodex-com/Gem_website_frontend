import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../cart-context"; // Adjust path as needed

// Named helper to resolve image paths for other components
export function getImageUrl(imagePath, baseUrl = "") {
  if (!imagePath) return null;
  if (typeof imagePath !== "string") return null;
  // Already an absolute URL or blob
  if (imagePath.startsWith("http") || imagePath.startsWith("blob:")) {
    return imagePath;
  }
  // Absolute path from public folder
  if (imagePath.startsWith("/")) {
    return imagePath;
  }
  // Otherwise return as-is (relative path)
  return imagePath;
}

const CategoryItems = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const productData = location.state?.product;
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("details");
  const [addedToCart, setAddedToCart] = useState(false);
  const [showCartMessage, setShowCartMessage] = useState(false);

  useEffect(() => {
    if (productData) {
      setProduct(productData);
      setActiveImg(productData.images?.[0] || productData.image);
      setSize(productData.sizes?.[0] || productData.size || "");
    } else {
      navigate("/category");
    }
  }, [productData, navigate]);

  // Check if product is already in cart
  const isInCart =
    product &&
    cartItems.some(
      (item) => item.id === `category-${product.id}` || item.id === product.id,
    );

  const handleAddToCart = () => {
    if (product) {
      const cartItem = {
        id: `category-${product.id}`,
        title: product.name || product.title,
        price: finalPrice,
        currency: product.currency ?? "$",
        image: product.images?.[0] || product.image,
        size: size || null,
        qty: qty,
        sizes: product.sizes || [],
        qtyOptions: [1, 2, 3, 4, 5],
      };

      addToCart(cartItem);
      setAddedToCart(true);
      setShowCartMessage(true);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowCartMessage(false);
      }, 3000);
    }
  };

  const getNumericPrice = (product) => {
    if (product?.price) return Number(product.price);
    const nums = String(product?.priceRange || "")
      .replace(/,/g, "")
      .match(/\d+(\.\d+)?/g);
    if (!nums) return 0;
    return nums.length > 1
      ? (Number(nums[0]) + Number(nums[1])) / 2
      : Number(nums[0]);
  };

  const finalPrice = getNumericPrice(product);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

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

      {/* WhatsApp Button - Responsive Luxury Style */}
      <div className="fixed left-4 bottom-4 md:left-6 md:bottom-6 z-40">
        <button
          type="button"
          aria-label="Chat on WhatsApp"
          className="group cursor-pointer bg-[#0b0b0d]/90 backdrop-blur-md border border-[#e5c789]/35 hover:border-[#e5c789] text-[#f7f3eb] px-3.5 py-2.5 md:px-4 md:py-2.5 rounded-full flex items-center gap-2 shadow-xl hover:shadow-[0_0_20px_rgba(229,199,137,0.2)] transition-all duration-300 hover:scale-105 text-sm md:text-base"
          onClick={() =>
            window.open(
              "https://wa.me/94759627589",
              "_blank",
              "noopener,noreferrer",
            )
          }
        >
          <svg
            className="w-4 h-4 md:w-5 md:h-5 text-[#25D366] shrink-0 transition-transform duration-300 group-hover:scale-110"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
          </svg>
          <span className="hidden sm:inline text-sm font-medium tracking-wide">
            WhatsApp
          </span>
        </button>
      </div>

      {/* Header - Responsive Luxury Style */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-6 relative z-10 border-b border-[#e5c789]/15">
        <div className="flex items-center justify-between gap-2">
          {/* Left - Back Button */}
          <div className="flex-1 flex items-center">
            <button
              type="button"
              onClick={() => navigate("/category")}
              className="cursor-pointer px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#0b0b0d] border border-[#e5c789]/25 hover:border-[#e5c789]/60 text-[#c9c4ba] hover:text-[#e5c789] text-xs sm:text-sm transition-all duration-300 flex items-center gap-1.5 sm:gap-2 group whitespace-nowrap"
            >
              <span className="text-base leading-none group-hover:-translate-x-1 transition-transform duration-300">
                ←
              </span>
              <span>
                Back <span className="hidden sm:inline">to Categories</span>
              </span>
            </button>
          </div>

          {/* Center - Page Title */}
          <div className="font-serif text-sm sm:text-lg md:text-xl tracking-[0.2em] md:tracking-[0.25em] font-medium text-[#e5c789]/90 uppercase text-center whitespace-nowrap">
            Category Item Details
          </div>

          {/* Right - Spacer for perfect centering */}
          <div className="flex-1" />
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-10 pb-16 relative z-10">
        {/* ========== DESKTOP VIEW CODE ========== */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-2 gap-12 items-start">
            {/* Left: Gallery - Desktop */}
            <section className="bg-[#0b0b0d] rounded-2xl p-8 border border-[#e5c789]/20 hover:border-[#e5c789]/40 shadow-2xl transition-all duration-300">
              <div className="w-full">
                {/* Main Image Container */}
                <div className="relative aspect-square w-full bg-[#141311] rounded-xl overflow-hidden border border-[#e5c789]/15 group">
                  <img
                    src={activeImg || product.images?.[0] || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 pointer-events-none" />
                </div>

                {/* Navigation arrows for desktop - only shown if multiple images */}
                {product.images && product.images.length > 1 && (
                  <div className="flex items-center justify-center gap-4 mt-6">
                    <button
                      type="button"
                      aria-label="Previous image"
                      className="cursor-pointer w-9 h-9 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#c9c4ba] hover:text-black flex items-center justify-center transition-all duration-300 text-base"
                      onClick={() => {
                        const current = activeImg || product.images[0];
                        const i = product.images.indexOf(current);
                        const prev =
                          (i - 1 + product.images.length) %
                          product.images.length;
                        setActiveImg(product.images[prev]);
                      }}
                    >
                      ‹
                    </button>
                    <span className="text-xs tracking-widest text-[#e5c789] font-medium">
                      {product.images.indexOf(activeImg || product.images[0]) +
                        1}{" "}
                      / {product.images.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next image"
                      className="cursor-pointer w-9 h-9 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#c9c4ba] hover:text-black flex items-center justify-center transition-all duration-300 text-base"
                      onClick={() => {
                        const current = activeImg || product.images[0];
                        const i = product.images.indexOf(current);
                        const next = (i + 1) % product.images.length;
                        setActiveImg(product.images[next]);
                      }}
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Right: Product Info - Desktop */}
            <section className="bg-[#0b0b0d] rounded-2xl p-8 lg:p-10 border border-[#e5c789]/20 shadow-2xl transition-all duration-300">
              <div className="flex items-start justify-between gap-6 pb-6 border-b border-[#e5c789]/15">
                <div>
                  <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-2">
                    Curated Collection
                  </p>
                  <h1 className="font-serif text-3xl lg:text-4xl text-[#f7f3eb] font-bold leading-tight">
                    {product.name || product.title}
                  </h1>
                </div>
                <div className="text-2xl lg:text-3xl text-[#e5c789] font-serif font-bold whitespace-nowrap pt-1">
                  {`$${finalPrice.toFixed(2)}`}
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#c9c4ba] max-w-xl">
                {product.material}
              </p>

              {/* Size & Quantity Row */}
              <div className="mt-8 flex flex-wrap items-center gap-6 pt-2">
                {/* Size */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs uppercase tracking-wider text-[#c9c4ba] font-medium">
                      Size:
                    </span>
                    <select
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="cursor-pointer bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789]/60 rounded-xl px-3.5 py-2 text-sm text-[#f7f3eb] outline-none focus:border-[#e5c789] transition-colors"
                      style={{ colorScheme: "dark" }}
                    >
                      {product.sizes.map((s) => (
                        <option
                          key={s}
                          value={s}
                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-[#c9c4ba] font-medium">
                    Qty:
                  </span>
                  <div className="flex items-center bg-[#141311] border border-[#e5c789]/25 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      className="cursor-pointer px-3.5 py-1.5 text-[#c9c4ba] hover:bg-[#e5c789]/15 hover:text-[#e5c789] transition-colors"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                      −
                    </button>
                    <div className="px-3 py-1.5 text-sm text-[#f7f3eb] w-10 text-center font-medium">
                      {qty}
                    </div>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      className="cursor-pointer px-3.5 py-1.5 text-[#c9c4ba] hover:bg-[#e5c789]/15 hover:text-[#e5c789] transition-colors"
                      onClick={() => setQty((q) => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isInCart}
                  className={`w-full cursor-pointer rounded-full px-6 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 ${
                    isInCart
                      ? "bg-[#e5c789]/15 text-[#e5c789] border border-[#e5c789]/40 cursor-default"
                      : "bg-[#e5c789] hover:bg-[#d8b772] text-black shadow-lg hover:shadow-[0_0_25px_rgba(229,199,137,0.3)] hover:scale-[1.01] active:scale-[0.99]"
                  }`}
                >
                  {isInCart ? (
                    <>
                      <svg
                        className="w-4 h-4 text-[#e5c789]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                {showCartMessage && (
                  <div className="text-[#e5c789] text-xs tracking-wider uppercase text-center py-2 rounded-xl bg-[#e5c789]/10 border border-[#e5c789]/25 transition-all">
                    ✓ Added to cart successfully!
                  </div>
                )}
              </div>

              {/* Product Specifications (Real DB Data) */}
              <div className="mt-8 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/20 p-5 sm:p-6">
                <h3 className="text-xs uppercase tracking-[0.25em] text-[#e5c789] font-semibold mb-4 pb-3 border-b border-[#e5c789]/15">
                  Specifications & Details
                </h3>
                <div className="divide-y divide-[#e5c789]/10">
                  {[
                    { label: "Jewelry Type", value: product?.type },
                    { label: "Collection", value: product?.category },
                    { label: "Material", value: product?.material },
                    {
                      label: "Carat Weight",
                      value: product?.caratWeight
                        ? `${product.caratWeight} ct`
                        : "",
                    },
                    { label: "Size", value: product?.size },
                    {
                      label: "Availability",
                      value: product?.inStock ? "In Stock" : "Out of Stock",
                    },
                  ]
                    .filter((row) => row.value)
                    .map((row) => (
                      <div
                        key={row.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-sm"
                      >
                        <span className="text-[#8a857d]">{row.label}</span>
                        <span className="text-[#f7f3eb] font-medium text-right">
                          {row.value}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ========== MOBILE VIEW CODE ========== */}
        <div className="block lg:hidden">
          <div className="flex flex-col gap-6">
            {/* Gallery - Mobile */}
            <section className="bg-[#0b0b0d] rounded-2xl p-4 sm:p-6 border border-[#e5c789]/20 shadow-xl">
              <div className="w-full">
                {/* Main Image Container */}
                <div className="relative aspect-square w-full bg-[#141311] rounded-xl overflow-hidden border border-[#e5c789]/15">
                  <img
                    src={activeImg || product.images?.[0] || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 pointer-events-none" />
                </div>

                {/* Navigation arrows for mobile */}
                {product.images && product.images.length > 1 && (
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <button
                      type="button"
                      aria-label="Previous image"
                      className="cursor-pointer w-8 h-8 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#c9c4ba] hover:text-black flex items-center justify-center transition-all duration-300 text-sm"
                      onClick={() => {
                        const current = activeImg || product.images[0];
                        const i = product.images.indexOf(current);
                        const prev =
                          (i - 1 + product.images.length) %
                          product.images.length;
                        setActiveImg(product.images[prev]);
                      }}
                    >
                      ‹
                    </button>
                    <span className="text-xs tracking-widest text-[#e5c789] font-medium">
                      {product.images.indexOf(activeImg || product.images[0]) +
                        1}{" "}
                      / {product.images.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next image"
                      className="cursor-pointer w-8 h-8 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 hover:border-[#e5c789] hover:bg-[#e5c789] text-[#c9c4ba] hover:text-black flex items-center justify-center transition-all duration-300 text-sm"
                      onClick={() => {
                        const current = activeImg || product.images[0];
                        const i = product.images.indexOf(current);
                        const next = (i + 1) % product.images.length;
                        setActiveImg(product.images[next]);
                      }}
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Product Info - Mobile */}
            <section className="bg-[#0b0b0d] rounded-2xl p-5 sm:p-6 border border-[#e5c789]/20 shadow-xl">
              <div className="flex flex-col gap-2 pb-5 border-b border-[#e5c789]/15">
                <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium">
                  Curated Collection
                </p>
                <h1 className="font-serif text-2xl text-[#f7f3eb] font-bold leading-tight">
                  {product.name || product.title}
                </h1>
                <div className="text-2xl text-[#e5c789] font-serif font-bold pt-1">
                  {product.currency || "$"}
                  {(product.price ?? 0).toFixed(2)}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#c9c4ba]">
                {product.description}
              </p>

              {/* Size & Quantity Row */}
              <div className="mt-6 flex flex-wrap items-center gap-5 pt-1">
                {/* Size */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs uppercase tracking-wider text-[#c9c4ba] font-medium">
                      Size:
                    </span>
                    <select
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="cursor-pointer bg-[#141311] border border-[#e5c789]/25 rounded-xl px-3 py-1.5 text-xs text-[#f7f3eb] outline-none focus:border-[#e5c789] transition-colors"
                      style={{ colorScheme: "dark" }}
                    >
                      {product.sizes.map((s) => (
                        <option
                          key={s}
                          value={s}
                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center gap-2.5">
                  <span className="text-xs uppercase tracking-wider text-[#c9c4ba] font-medium">
                    Qty:
                  </span>
                  <div className="flex items-center bg-[#141311] border border-[#e5c789]/25 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      className="cursor-pointer px-3 py-1 text-[#c9c4ba] hover:bg-[#e5c789]/15 hover:text-[#e5c789] transition-colors text-xs"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                      −
                    </button>
                    <div className="px-2.5 py-1 text-xs text-[#f7f3eb] w-7 text-center font-medium">
                      {qty}
                    </div>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      className="cursor-pointer px-3 py-1 text-[#c9c4ba] hover:bg-[#e5c789]/15 hover:text-[#e5c789] transition-colors text-xs"
                      onClick={() => setQty((q) => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isInCart}
                  className={`w-full cursor-pointer rounded-full px-5 py-3 text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.98] ${
                    isInCart
                      ? "bg-[#e5c789]/15 text-[#e5c789] border border-[#e5c789]/40 cursor-default"
                      : "bg-[#e5c789] hover:bg-[#d8b772] text-black shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)]"
                  }`}
                >
                  {isInCart ? (
                    <>
                      <svg
                        className="w-4 h-4 text-[#e5c789]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                {showCartMessage && (
                  <div className="text-[#e5c789] text-[11px] tracking-wider uppercase text-center py-2 rounded-xl bg-[#e5c789]/10 border border-[#e5c789]/25 transition-all">
                    ✓ Added to cart successfully!
                  </div>
                )}
              </div>

              {/* Product Specifications - Mobile */}
              <div className="mt-6 rounded-xl bg-[#0b0b0d] border border-[#e5c789]/20 p-4">
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#e5c789] font-semibold mb-3 pb-2.5 border-b border-[#e5c789]/15">
                  Specifications & Details
                </h3>
                <div className="divide-y divide-[#e5c789]/10">
                  {[
                    { label: "Jewelry Type", value: product?.type },
                    { label: "Collection", value: product?.category },
                    { label: "Material", value: product?.material },
                    {
                      label: "Carat Weight",
                      value: product?.caratWeight
                        ? `${product.caratWeight} ct`
                        : "",
                    },
                    { label: "Size", value: product?.size },
                    {
                      label: "Availability",
                      value: product?.inStock ? "In Stock" : "Out of Stock",
                    },
                  ]
                    .filter((row) => row.value)
                    .map((row) => (
                      <div
                        key={row.label}
                        className="py-2 flex items-center justify-between gap-3 text-xs"
                      >
                        <span className="text-[#8a857d]">{row.label}</span>
                        <span className="text-[#f7f3eb] font-medium text-right">
                          {row.value}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CategoryItems;
