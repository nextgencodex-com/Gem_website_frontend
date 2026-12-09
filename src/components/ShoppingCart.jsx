import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./cart-context"; // Adjust path as needed

const ShoppingCart = () => {
  const navigate = useNavigate();
  const { cartItems, updateCartQty, removeFromCart, toggleFav, favorites } =
    useCart();

  const [whatsappMessage, setWhatsappMessage] = useState("");

  // Calculate totals
  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, it) => sum + (it.price || 0) * (it.qty || 0), 0),
    [cartItems],
  );

  const delivery = 0; // Free delivery
  const total = subtotal + delivery;

  // Generate WhatsApp message when cart changes
  useEffect(() => {
    if (cartItems.length > 0) {
      let message = "*New Order Request*\n\n";
      message += "*Items:*\n";

      cartItems.forEach((item, index) => {
        message += `${index + 1}. ${item.title}`;
        if (item.size) message += ` (Size: ${item.size})`;
        message += ` - Qty: ${item.qty}\n`;
      });

      message += `\n*Order Summary:*\n`;
      message += `Subtotal: $${subtotal.toFixed(2)}\n`;
      message += `Delivery: Free\n`;
      message += `*Total: $${total.toFixed(2)}*\n\n`;
      message += `Please provide payment and shipping details.`;

      setWhatsappMessage(encodeURIComponent(message));
    }
  }, [cartItems, subtotal, total]);

  const handleWhatsAppCheckout = () => {
    if (cartItems.length > 0) {
      window.open(
        `https://wa.me/94759627589?text=${whatsappMessage}`,
        "_blank",
      );
    }
  };

  const handleContinueShopping = () => {
    navigate("/gifts");
  };

  const handleWishlistClick = () => {
    navigate("/wishlist");
  };

  const handleAccountClick = () => {
    navigate("/account");
  };

  const handleCartClick = () => {
    // Already on cart page, could scroll to top or just refresh
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currencySymbol =
    cartItems.length > 0 ? cartItems[0].currency || "$" : "$";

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

      {/* WhatsApp Floating Button - Extra Large */}
      <div className="fixed left-4 bottom-4 md:left-6 md:bottom-6 z-40">
        <button
          type="button"
          aria-label="Chat on WhatsApp"
          className="cursor-pointer w-14 h-14 md:w-16 md:h-16 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_35px_rgba(37,211,102,0.65)] transition-all duration-300 hover:scale-110 active:scale-95"
          onClick={() =>
            window.open(
              "https://wa.me/94759627589",
              "_blank",
              "noopener,noreferrer",
            )
          }
        >
          <svg
            className="w-8 h-8 md:w-9 md:h-9"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
          </svg>
        </button>
      </div>

      {/* Page container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">
        <div className="bg-[#0b0b0d] rounded-2xl shadow-2xl overflow-hidden border border-[#e5c789]/20">
          {/* Header - Responsive Luxury Style */}
          <header className="px-4 sm:px-6 md:px-10 py-5 sm:py-6 border-b border-[#e5c789]/15">
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 flex items-center">
                <button
                  type="button"
                  onClick={handleContinueShopping}
                  className="cursor-pointer px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789]/60 text-[#c9c4ba] hover:text-[#e5c789] text-xs sm:text-sm transition-all duration-300 flex items-center gap-1.5 sm:gap-2 group whitespace-nowrap"
                >
                  <span className="text-base leading-none group-hover:-translate-x-1 transition-transform duration-300">
                    ←
                  </span>
                  <span>
                    Continue <span className="hidden sm:inline">Shopping</span>
                  </span>
                </button>
              </div>

              <div className="font-serif text-sm sm:text-lg md:text-xl tracking-[0.2em] font-medium text-[#e5c789]/90 uppercase text-center whitespace-nowrap">
                Shopping Cart
              </div>

              <div className="flex-1 flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleCartClick}
                  className="cursor-pointer px-3 py-1 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/25 text-[#e5c789] text-xs sm:text-sm font-medium transition-all duration-300 hover:bg-[#e5c789]/20 whitespace-nowrap"
                >
                  Cart ({cartItems.length})
                </button>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="px-5 sm:px-6 md:px-10 py-8">
            <div className="mb-8">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-2">
                Checkout Bag
              </p>
              <h1 className="font-serif text-3xl md:text-4xl text-[#f7f3eb] font-bold mb-2">
                Your Shopping <span className="text-[#e5c789]">Cart</span>
              </h1>
              <p className="text-[#c9c4ba] text-sm">
                {cartItems.length === 0
                  ? "Your cart is currently empty"
                  : `You have ${cartItems.length} item${cartItems.length > 1 ? "s" : ""} selected`}
              </p>
            </div>

            {/* ========== DESKTOP VIEW CODE ========== */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-3 gap-10 items-start">
                {/* LEFT: Items - Desktop */}
                <section className="col-span-2">
                  {cartItems.length === 0 ? (
                    <div className="bg-[#141311] rounded-2xl p-12 text-center border border-[#e5c789]/15">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 flex items-center justify-center">
                        <svg
                          className="w-9 h-9 text-[#e5c789]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                          />
                        </svg>
                      </div>
                      <p className="font-serif text-xl text-[#f7f3eb] font-semibold mb-2">
                        Your shopping cart is empty
                      </p>
                      <p className="text-[#8a857d] text-sm mb-8 max-w-sm mx-auto">
                        Discover our exquisite collection of handcrafted gifts
                        and fine jewellery
                      </p>
                      <button
                        type="button"
                        onClick={handleContinueShopping}
                        className="group cursor-pointer inline-flex items-center gap-2.5 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-105"
                      >
                        <span>Continue Shopping</span>
                        <span className="transform group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {cartItems.map((it) => (
                        <div
                          key={it.id}
                          className="group bg-[#141311] rounded-2xl p-6 border border-[#e5c789]/15 hover:border-[#e5c789]/45 transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(229,199,137,0.15)]"
                        >
                          <div className="flex flex-col sm:flex-row gap-6">
                            {/* Image */}
                            <div
                              className="w-full sm:w-28 h-28 bg-black rounded-xl overflow-hidden border border-[#e5c789]/20 shrink-0 cursor-pointer"
                              onClick={() =>
                                navigate(`/GiftDetails`, {
                                  state: { product: it },
                                })
                              }
                            >
                              <img
                                src={it.image}
                                alt={it.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>

                            {/* Info */}
                            <div className="flex-1 flex flex-col justify-between">
                              <div className="flex items-start justify-between gap-4">
                                <h3
                                  className="font-serif text-lg text-[#f7f3eb] font-semibold group-hover:text-[#e5c789] transition-colors cursor-pointer"
                                  onClick={() =>
                                    navigate(`/GiftDetails`, {
                                      state: { product: it },
                                    })
                                  }
                                >
                                  {it.title}
                                </h3>

                                {/* Price */}
                                <div className="text-lg font-serif font-bold text-[#e5c789] whitespace-nowrap">
                                  ${(it.price || 0).toLocaleString()}
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-[#e5c789]/10">
                                <div className="flex flex-wrap items-center gap-5">
                                  {/* Size */}
                                  {it.size && (
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs uppercase tracking-wider text-[#8a857d]">
                                        Size:
                                      </span>
                                      <span className="text-xs text-[#f7f3eb] bg-black border border-[#e5c789]/25 rounded-lg px-2.5 py-1">
                                        {it.size}
                                      </span>
                                    </div>
                                  )}

                                  {/* Qty */}
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs uppercase tracking-wider text-[#8a857d]">
                                      Qty:
                                    </span>
                                    <select
                                      value={it.qty}
                                      onChange={(e) =>
                                        updateCartQty(
                                          it.id,
                                          parseInt(e.target.value),
                                        )
                                      }
                                      className="text-xs text-[#f7f3eb] bg-black border border-[#e5c789]/25 hover:border-[#e5c789]/60 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#e5c789] cursor-pointer transition-colors"
                                      style={{ colorScheme: "dark" }}
                                    >
                                      {it.qtyOptions?.map((q) => (
                                        <option
                                          key={q}
                                          value={q}
                                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                                        >
                                          {q}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeFromCart(it.id)}
                                  className="cursor-pointer text-xs text-[#8a857d] hover:text-red-400 transition-colors duration-300 flex items-center gap-1"
                                >
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* RIGHT: Summary - Desktop */}
                <aside className="col-span-1">
                  <div className="bg-[#141311] rounded-2xl p-6 sm:p-7 border border-[#e5c789]/20 shadow-xl sticky top-24">
                    <h3 className="font-serif text-xl text-[#f7f3eb] font-bold mb-2">
                      Order <span className="text-[#e5c789]">Summary</span>
                    </h3>
                    <div className="w-12 h-0.5 bg-[#e5c789]/60 mb-6" />

                    {cartItems.length > 0 ? (
                      <>
                        <div className="space-y-3.5 text-sm mb-6">
                          <div className="flex items-center justify-between text-[#c9c4ba]">
                            <span>Subtotal</span>
                            <span className="text-[#f7f3eb] font-medium">
                              {currencySymbol}
                              {subtotal.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[#c9c4ba]">
                            <span>Delivery</span>
                            <span className="text-[#e5c789] font-medium">
                              Free
                            </span>
                          </div>

                          <div className="border-t border-[#e5c789]/15 my-4" />

                          <div className="flex items-center justify-between text-base">
                            <span className="text-[#f7f3eb] font-semibold">
                              Total
                            </span>
                            <span className="text-[#e5c789] font-serif font-bold text-2xl">
                              {currencySymbol}
                              {total.toFixed(2)}
                            </span>
                          </div>

                          <p className="text-[11px] text-[#8a857d] text-right">
                            (Including VAT)
                          </p>
                        </div>

                        {/* Request via WhatsApp Button */}
                        <button
                          type="button"
                          onClick={handleWhatsAppCheckout}
                          className="cursor-pointer w-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full py-3.5 px-5 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.02] active:scale-[0.98] mb-4 flex items-center justify-center gap-2.5"
                        >
                          <svg
                            className="w-4 h-4 shrink-0"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                          </svg>
                          <span>Request via WhatsApp</span>
                        </button>

                        <p className="text-xs text-[#8a857d] text-center leading-relaxed">
                          Free delivery on all orders • 30-day returns
                        </p>
                      </>
                    ) : (
                      <div className="text-center py-6">
                        <p className="text-[#8a857d] text-sm">
                          Add items to see order summary
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Continue shopping link - Desktop */}
                  <button
                    type="button"
                    onClick={handleContinueShopping}
                    className="cursor-pointer mt-5 text-xs uppercase tracking-wider text-[#c9c4ba] hover:text-[#e5c789] flex items-center justify-center gap-2 transition-all duration-300 w-full group"
                  >
                    <span className="group-hover:-translate-x-1 transition-transform">
                      ←
                    </span>
                    <span>Continue Shopping</span>
                  </button>
                </aside>
              </div>
            </div>

            {/* ========== MOBILE VIEW CODE ========== */}
            <div className="block lg:hidden">
              <div className="flex flex-col gap-8">
                {/* LEFT: Items - Mobile (First on mobile) */}
                <section>
                  {cartItems.length === 0 ? (
                    <div className="bg-[#141311] rounded-2xl p-8 text-center border border-[#e5c789]/15">
                      <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 flex items-center justify-center">
                        <svg
                          className="w-7 h-7 text-[#e5c789]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                          />
                        </svg>
                      </div>
                      <p className="font-serif text-lg text-[#f7f3eb] font-semibold mb-1.5">
                        Your shopping cart is empty
                      </p>
                      <p className="text-[#8a857d] text-xs mb-6">
                        Discover our exquisite collection of gifts and jewellery
                      </p>
                      <button
                        type="button"
                        onClick={handleContinueShopping}
                        className="cursor-pointer inline-flex items-center gap-2 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase px-6 py-3 rounded-full transition-all duration-300 shadow-lg active:scale-[0.98]"
                      >
                        <span>Continue Shopping</span>
                        <span>→</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map((it) => (
                        <div
                          key={it.id}
                          className="bg-[#141311] rounded-2xl p-4 sm:p-5 border border-[#e5c789]/15"
                        >
                          <div className="flex flex-col gap-4">
                            {/* Image and basic info row */}
                            <div className="flex gap-4">
                              {/* Image */}
                              <div
                                className="w-20 h-20 sm:w-24 sm:h-24 bg-black rounded-xl overflow-hidden border border-[#e5c789]/20 shrink-0 cursor-pointer"
                                onClick={() =>
                                  navigate(`/GiftDetails`, {
                                    state: { product: it },
                                  })
                                }
                              >
                                <img
                                  src={it.image}
                                  alt={it.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              {/* Title and price */}
                              <div className="flex-1 flex flex-col justify-center">
                                <h3
                                  className="font-serif text-base text-[#f7f3eb] font-semibold mb-1.5 line-clamp-2 cursor-pointer hover:text-[#e5c789] transition-colors"
                                  onClick={() =>
                                    navigate(`/GiftDetails`, {
                                      state: { product: it },
                                    })
                                  }
                                >
                                  {it.title}
                                </h3>
                                <div className="text-base font-serif font-bold text-[#e5c789]">
                                  ${(it.price || 0).toLocaleString()}
                                </div>
                              </div>
                            </div>

                            {/* Options row */}
                            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#e5c789]/10">
                              {/* Size */}
                              {it.size && (
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] uppercase tracking-wider text-[#8a857d]">
                                    Size:
                                  </span>
                                  <span className="text-xs text-[#f7f3eb] bg-black border border-[#e5c789]/25 rounded-lg px-2.5 py-1">
                                    {it.size}
                                  </span>
                                </div>
                              )}

                              {/* Qty */}
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] uppercase tracking-wider text-[#8a857d]">
                                  Qty:
                                </span>
                                <select
                                  value={it.qty}
                                  onChange={(e) =>
                                    updateCartQty(
                                      it.id,
                                      parseInt(e.target.value),
                                    )
                                  }
                                  className="cursor-pointer text-xs text-[#f7f3eb] bg-black border border-[#e5c789]/25 rounded-lg px-2.5 py-1 outline-none focus:border-[#e5c789]"
                                  style={{ colorScheme: "dark" }}
                                >
                                  {it.qtyOptions?.map((q) => (
                                    <option
                                      key={q}
                                      value={q}
                                      className="bg-[#0b0b0d] text-[#f7f3eb]"
                                    >
                                      {q}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Remove button */}
                              <button
                                type="button"
                                onClick={() => removeFromCart(it.id)}
                                className="cursor-pointer text-xs text-[#8a857d] hover:text-red-400 transition-colors ml-auto"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* RIGHT: Summary - Mobile (Below items on mobile) */}
                <aside>
                  <div className="bg-[#141311] rounded-2xl p-5 sm:p-6 border border-[#e5c789]/20 shadow-xl">
                    <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-2">
                      Order <span className="text-[#e5c789]">Summary</span>
                    </h3>
                    <div className="w-10 h-0.5 bg-[#e5c789]/60 mb-5" />

                    {cartItems.length > 0 ? (
                      <>
                        <div className="space-y-3 text-sm mb-5">
                          <div className="flex items-center justify-between text-[#c9c4ba]">
                            <span>Subtotal</span>
                            <span className="text-[#f7f3eb] font-medium">
                              {currencySymbol}
                              {subtotal.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[#c9c4ba]">
                            <span>Delivery</span>
                            <span className="text-[#e5c789] font-medium">
                              Free
                            </span>
                          </div>

                          <div className="border-t border-[#e5c789]/15 my-3" />

                          <div className="flex items-center justify-between">
                            <span className="text-[#f7f3eb] font-semibold">
                              Total
                            </span>
                            <span className="text-[#e5c789] font-serif font-bold text-xl">
                              {currencySymbol}
                              {total.toFixed(2)}
                            </span>
                          </div>

                          <p className="text-[10px] text-[#8a857d] text-right">
                            (Including VAT)
                          </p>
                        </div>

                        {/* Request via WhatsApp Button - Mobile */}
                        <button
                          type="button"
                          onClick={handleWhatsAppCheckout}
                          className="cursor-pointer w-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full py-3.5 px-5 transition-all duration-300 shadow-lg active:scale-[0.98] mb-3 flex items-center justify-center gap-2"
                        >
                          <svg
                            className="w-4 h-4 shrink-0"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                          </svg>
                          <span>Request via WhatsApp</span>
                        </button>

                        <p className="text-[11px] text-[#8a857d] text-center">
                          Free delivery • 30-day returns
                        </p>
                      </>
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-[#8a857d] text-xs">
                          Add items to see order summary
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Continue shopping link - Mobile */}
                  <button
                    type="button"
                    onClick={handleContinueShopping}
                    className="cursor-pointer mt-5 text-xs uppercase tracking-wider text-[#c9c4ba] hover:text-[#e5c789] flex items-center justify-center gap-2 transition-all duration-300 w-full group"
                  >
                    <span>←</span>
                    <span>Continue Shopping</span>
                  </button>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
