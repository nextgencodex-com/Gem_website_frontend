import { useNavigate } from "react-router-dom"

const AboutUs = () => {

  const navigate = useNavigate();

  return (
    <main className="bg-black min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      {/* Subtle background pattern - Champagne Gold dots */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />
      
      {/* ========== DESKTOP VIEW CODE ========== */}
      <div className="hidden md:block">
        {/* Hero Section - Desktop */}
        <div className="relative h-[500px] flex items-center justify-center text-center overflow-hidden bg-black -mt-20 mb-16 border-b border-[#e5c789]/15">
          <img
            src="/images/Ab.webp"
            alt="Luxury Gemstones About Us"
            className="absolute inset-0 w-full h-full object-cover z-0 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black z-10" />
          <div className="relative z-20 pt-14 space-y-5 px-12 max-w-4xl mx-auto">
            <p className="text-[#e5c789]/90 text-xs tracking-[0.35em] uppercase font-medium">
              Our Heritage
            </p>
            <div>
              <h1 className="font-serif text-6xl text-[#f7f3eb] font-bold">
                About <span className="text-[#e5c789]">Us</span>
              </h1>
              <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
            </div>
            <p className="text-[#c9c4ba] text-xl max-w-2xl mx-auto leading-relaxed pt-1">
              Crafting timeless elegance with exceptional artistry, bringing you
              the finest jewelry that celebrates life's precious moments.
            </p>
          </div>
        </div>

        {/* Desktop Content */}
        <div className="max-w-7xl mx-auto relative">
          {/* Section 1: Our Story - Desktop */}
          <section className="grid md:grid-cols-2 gap-12 lg:gap-14 items-center mb-28">
            <div className="relative h-[360px] lg:h-[450px] rounded-2xl overflow-hidden border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl hover:shadow-[0_15px_40px_-15px_rgba(229,199,137,0.2)] transition-all duration-500 group bg-black flex items-center justify-center p-8 lg:p-12">
              <img
                src="/images/Log 1.webp"
                alt="Our jewelry story"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="space-y-6">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Our Legacy
              </p>

              <div>
                <h2 className="font-serif text-4xl lg:text-5xl text-[#f7f3eb] font-bold leading-tight">
                  Our <span className="text-[#e5c789]">Story</span>
                </h2>
                <div className="w-16 h-0.5 bg-[#e5c789]/70 mt-4" />
              </div>

              <p className="text-[#c9c4ba] leading-relaxed text-lg">
                Founded in the heart of the city, our journey began with a simple passion
                for creating exquisite jewelry that tells a story. What started as a small
                family workshop has blossomed into a destination for those who appreciate
                fine craftsmanship and timeless design. Each piece we create carries forward
                generations of expertise and an unwavering commitment to beauty.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {["1985", "Tradition", "Excellence"].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-4 py-2 bg-[#e5c789]/5 rounded-full border border-[#e5c789]/20 text-[#f7f3eb] text-sm font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: What We Offer - Desktop */}
          <section className="grid md:grid-cols-2 gap-12 lg:gap-14 items-center mb-28">
            <div className="order-2 md:order-1 space-y-6">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Curated Excellence
              </p>

              <div>
                <h2 className="font-serif text-4xl lg:text-5xl text-[#f7f3eb] font-bold leading-tight">
                  What We <span className="text-[#e5c789]">Offer</span>
                </h2>
                <div className="w-16 h-0.5 bg-[#e5c789]/70 mt-4" />
              </div>

              <ul className="space-y-3 pt-2">
                {[
                  {
                    title: "Fine Jewelry:",
                    desc: "Exquisite diamonds, gemstones, and precious metals",
                  },
                  {
                    title: "Wedding Collections:",
                    desc: "Timeless engagement rings and bridal sets",
                  },
                  {
                    title: "Custom Design:",
                    desc: "Bring your vision to life with our artisans",
                    link: "/custom-jewellery",
                  },
                  {
                    title: "Vintage Revival:",
                    desc: "Restored heirloom pieces with modern touches",
                  },
                  {
                    title: "Everyday Elegance:",
                    desc: "Minimalist designs for daily wear",
                  },
                ].map((offer, i) => (
                  <li
                    key={i}
                    onClick={() => offer.link && navigate(offer.link)}
                    className={`group flex items-start gap-3.5 p-3.5 rounded-xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/45 transition-all duration-300 ${
                      offer.link ? "cursor-pointer" : ""
                    }`}
                  >
                    <span className="w-7 h-7 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/25 group-hover:bg-[#e5c789] text-[#e5c789] group-hover:text-black flex items-center justify-center shrink-0 text-xs transition-colors duration-300 mt-0.5">
                      ✦
                    </span>
                    <span className="text-[#c9c4ba] text-sm lg:text-base leading-relaxed flex-1">
                      <span className="font-semibold text-[#f7f3eb] group-hover:text-[#e5c789] transition-colors duration-300">
                        {offer.title}
                      </span>{" "}
                      {offer.desc}
                    </span>
                    {offer.link && (
                      <span className="text-[#e5c789] text-sm self-center group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl hover:shadow-[0_15px_40px_-15px_rgba(229,199,137,0.2)] transition-all duration-500 group order-1 md:order-2 bg-[#0b0b0d]">
              <img
                src="/images/i2.jpg"
                alt="What we offer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          </section>

          {/* Section 3: Our Promise - Desktop */}
          <section className="mb-28">
            <div className="text-center mb-14">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-3">
                Our Commitment
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#f7f3eb] font-bold">
                Our <span className="text-[#e5c789]">Promise</span>
              </h2>
              <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Premium Quality Material */}
              <div className="group text-center p-8 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col items-center">
                <div className="p-4 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 group-hover:shadow-[0_0_25px_rgba(229,199,137,0.2)] transition-all duration-300 mb-5">
                  <svg
                    className="w-10 h-10 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-[#f7f3eb] font-bold group-hover:text-[#e5c789] transition-colors duration-300">
                  Premium Quality Material
                </h3>
                <div className="w-8 h-0.5 bg-[#e5c789]/30 group-hover:w-14 group-hover:bg-[#e5c789]/80 mx-auto my-3 transition-all duration-300" />
                <p className="text-[#c9c4ba] text-sm leading-relaxed">
                  Only the finest metals and gems
                </p>
              </div>

              {/* Affordable Luxury */}
              <div className="group text-center p-8 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col items-center">
                <div className="p-4 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 group-hover:shadow-[0_0_25px_rgba(229,199,137,0.2)] transition-all duration-300 mb-5">
                  <svg
                    className="w-10 h-10 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2v20M17 5H9.5C7.8 5 6 6.5 6 9c0 2.5 2 4 4 4h4c2 0 4 1.5 4 4 0 2.5-1.8 4-3.5 4H6" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-[#f7f3eb] font-bold group-hover:text-[#e5c789] transition-colors duration-300">
                  Affordable Luxury
                </h3>
                <div className="w-8 h-0.5 bg-[#e5c789]/30 group-hover:w-14 group-hover:bg-[#e5c789]/80 mx-auto my-3 transition-all duration-300" />
                <p className="text-[#c9c4ba] text-sm leading-relaxed">
                  Exceptional value for timeless pieces
                </p>
              </div>

              {/* Fast & Reliable Delivery */}
              <div className="group text-center p-8 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col items-center">
                <div className="p-4 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 group-hover:shadow-[0_0_25px_rgba(229,199,137,0.2)] transition-all duration-300 mb-5">
                  <svg
                    className="w-10 h-10 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="7" cy="17" r="2" />
                    <circle cx="17" cy="17" r="2" />
                    <path d="M3 11h4l3-5h8l2 5h3" />
                    <path d="M3 11v6h2M19 11v6h-2" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-[#f7f3eb] font-bold group-hover:text-[#e5c789] transition-colors duration-300">
                  Fast & Reliable Delivery
                </h3>
                <div className="w-8 h-0.5 bg-[#e5c789]/30 group-hover:w-14 group-hover:bg-[#e5c789]/80 mx-auto my-3 transition-all duration-300" />
                <p className="text-[#c9c4ba] text-sm leading-relaxed">
                  Secure shipping worldwide
                </p>
              </div>

              {/* Customer Satisfaction Guarantee */}
              <div className="group text-center p-8 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col items-center">
                <div className="p-4 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 group-hover:shadow-[0_0_25px_rgba(229,199,137,0.2)] transition-all duration-300 mb-5">
                  <svg
                    className="w-10 h-10 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg text-[#f7f3eb] font-bold group-hover:text-[#e5c789] transition-colors duration-300">
                  Customer Satisfaction Guarantee
                </h3>
                <div className="w-8 h-0.5 bg-[#e5c789]/30 group-hover:w-14 group-hover:bg-[#e5c789]/80 mx-auto my-3 transition-all duration-300" />
                <p className="text-[#c9c4ba] text-sm leading-relaxed">
                  100% happiness guaranteed
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Why Choose Us - Desktop */}
          <section className="grid md:grid-cols-2 gap-12 lg:gap-14 items-center mb-28">
            <div className="relative h-[550px] rounded-2xl overflow-hidden border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl hover:shadow-[0_15px_40px_-15px_rgba(229,199,137,0.2)] transition-all duration-500 group bg-[#0b0b0d]">
              <img
                src="/images/i3.jpg"
                alt="Why choose us"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            <div className="space-y-6">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Our Distinction
              </p>

              <div>
                <h2 className="font-serif text-4xl lg:text-5xl text-[#f7f3eb] font-bold leading-tight">
                  Why Choose <span className="text-[#e5c789]">Us</span>
                </h2>
                <div className="w-16 h-0.5 bg-[#e5c789]/70 mt-4" />
              </div>

              <ul className="space-y-3.5 pt-2">
                {[
                  {
                    title: "Heritage Craftsmanship",
                    desc: "Three generations of master artisans",
                  },
                  {
                    title: "Certified Authentic",
                    desc: "All diamonds and gemstones are IGI/HRD certified",
                  },
                  {
                    title: "Lifetime Service",
                    desc: "Free cleaning, polishing, and inspections",
                  },
                  {
                    title: "Secure Shopping",
                    desc: "100% insured shipping and easy returns",
                  },
                  {
                    title: "Personalized Service",
                    desc: "Dedicated consultant for every client",
                  },
                ].map((reason, i) => (
                  <li
                    key={i}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/45 hover:shadow-[0_8px_25px_-10px_rgba(229,199,137,0.15)] transition-all duration-300"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/25 group-hover:bg-[#e5c789] text-[#e5c789] group-hover:text-black flex items-center justify-center shrink-0 text-xs transition-colors duration-300 mt-0.5">
                      ✦
                    </span>
                    <div>
                      <h4 className="font-semibold text-[#f7f3eb] group-hover:text-[#e5c789] transition-colors duration-300 mb-0.5">
                        {reason.title}
                      </h4>
                      <p className="text-[#c9c4ba] text-sm leading-relaxed">
                        {reason.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 5: Our Vision - Desktop */}
          <section className="max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-0.5 rounded-3xl blur-2xl bg-[#e5c789]/10 group-hover:bg-[#e5c789]/15 transition-all duration-500 pointer-events-none" />
              <div className="relative bg-[#0b0b0d]/95 backdrop-blur-md rounded-3xl p-10 md:p-12 border border-[#e5c789]/25 group-hover:border-[#e5c789]/50 shadow-[0_15px_40px_-15px_rgba(229,199,137,0.15)] transition-all duration-500 text-center">
                <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
                  Looking Ahead
                </p>

                <h2 className="font-serif text-4xl lg:text-5xl text-[#f7f3eb] font-bold">
                  Our <span className="text-[#e5c789]">Vision</span>
                </h2>
                <div className="w-16 h-0.5 bg-[#e5c789]/70 mx-auto mt-4 mb-6" />

                <p className="text-[#c9c4ba] text-lg leading-relaxed max-w-2xl mx-auto">
                  To become the world's most trusted jewelry destination, where every piece tells
                  a unique story and creates lasting memories. We envision a future where fine
                  jewelry is accessible, sustainable, and continues to celebrate life's most
                  precious moments across generations.
                </p>

                <div className="flex justify-center items-center gap-3 mt-8">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#e5c789]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]/40" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ========== MOBILE VIEW CODE ========== */}
      <div className="block md:hidden">
        {/* Hero Section - Mobile */}
        <div className="relative h-[400px] flex items-center justify-center text-center overflow-hidden bg-black -mt-20 mb-12">
          <img
            src="/images/Ab.webp"
            alt="Luxury Gemstones About Us"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="absolute inset-0 bg-black/50 z-10" />
          <div className="relative z-20 space-y-4 px-6 max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl text-white font-bold mb-4 relative">
              About Us
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-white/30" />
            </h1>
            <p className="text-gray-400 text-base max-w-3xl mx-auto leading-relaxed">
              Crafting timeless elegance with exceptional artistry, bringing you 
              the finest jewelry that celebrates life's precious moments.
            </p>
          </div>
        </div>

        {/* Mobile Content */}
        <div className="max-w-7xl mx-auto relative px-4">
          {/* Section 1: Our Story - Mobile */}
          <section className="flex flex-col gap-8 mb-16">
            <div className="relative h-[260px] sm:h-[300px] rounded-2xl overflow-hidden border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl transition-all duration-500 group bg-black flex items-center justify-center p-6 sm:p-8">
              <img
                src="/images/Log 1.webp"
                alt="Our jewelry story"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="space-y-4">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Our Legacy
              </p>

              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold">
                  Our <span className="text-[#e5c789]">Story</span>
                </h2>
                <div className="w-14 h-0.5 bg-[#e5c789]/70 mt-3" />
              </div>

              <p className="text-[#c9c4ba] leading-relaxed text-sm sm:text-base">
                Founded in the heart of the city, our journey began with a simple passion
                for creating exquisite jewelry that tells a story. What started as a small
                family workshop has blossomed into a destination for those who appreciate
                fine craftsmanship and timeless design.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {["1985", "Tradition", "Excellence"].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#e5c789]/5 rounded-full border border-[#e5c789]/20 text-[#f7f3eb] text-xs font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: What We Offer - Mobile */}
          <section className="flex flex-col gap-8 mb-16">
            <div className="relative h-[280px] sm:h-[320px] rounded-2xl overflow-hidden border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl transition-all duration-500 group bg-[#0b0b0d]">
              <img
                src="/images/i2.jpg"
                alt="What we offer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            <div className="space-y-4">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Curated Excellence
              </p>

              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold">
                  What We <span className="text-[#e5c789]">Offer</span>
                </h2>
                <div className="w-14 h-0.5 bg-[#e5c789]/70 mt-3" />
              </div>

              <ul className="space-y-2.5 pt-2">
                {[
                  {
                    title: "Fine Jewelry:",
                    desc: "Exquisite diamonds and gemstones",
                  },
                  {
                    title: "Wedding Collections:",
                    desc: "Timeless engagement rings",
                  },
                  {
                    title: "Custom Design:",
                    desc: "Bring your vision to life",
                    link: "/custom-jewellery",
                  },
                  {
                    title: "Vintage Revival:",
                    desc: "Restored heirloom pieces",
                  },
                  {
                    title: "Everyday Elegance:",
                    desc: "Minimalist designs",
                  },
                ].map((offer, i) => (
                  <li
                    key={i}
                    onClick={() => offer.link && navigate(offer.link)}
                    className={`group flex items-start gap-3 p-3 rounded-xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/45 transition-all duration-300 ${
                      offer.link ? "cursor-pointer" : ""
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/25 group-hover:bg-[#e5c789] text-[#e5c789] group-hover:text-black flex items-center justify-center shrink-0 text-[10px] transition-colors duration-300 mt-0.5">
                      ✦
                    </span>
                    <span className="text-[#c9c4ba] text-sm leading-relaxed flex-1">
                      <span className="font-semibold text-[#f7f3eb] group-hover:text-[#e5c789] transition-colors duration-300">
                        {offer.title}
                      </span>{" "}
                      {offer.desc}
                    </span>
                    {offer.link && (
                      <span className="text-[#e5c789] text-sm self-center group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 3: Our Promise - Mobile */}
          <section className="mb-16">
            <div className="text-center mb-10">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-2">
                Our Commitment
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold">
                Our <span className="text-[#e5c789]">Promise</span>
              </h2>
              <div className="w-16 h-0.5 bg-[#e5c789]/70 mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
              {/* Premium Quality Material */}
              <div className="group flex items-center gap-4 text-left p-4 sm:p-5 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(229,199,137,0.18)]">
                <div className="shrink-0 p-3.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 transition-all duration-300">
                  <svg
                    className="w-7 h-7 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold mb-0.5 group-hover:text-[#e5c789] transition-colors duration-300">
                    Premium Quality Material
                  </h3>
                  <p className="text-[#c9c4ba] text-xs sm:text-sm leading-relaxed">
                    Only the finest metals and gems
                  </p>
                </div>
              </div>

              {/* Affordable Luxury */}
              <div className="group flex items-center gap-4 text-left p-4 sm:p-5 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(229,199,137,0.18)]">
                <div className="shrink-0 p-3.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 transition-all duration-300">
                  <svg
                    className="w-7 h-7 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2v20M17 5H9.5C7.8 5 6 6.5 6 9c0 2.5 2 4 4 4h4c2 0 4 1.5 4 4 0 2.5-1.8 4-3.5 4H6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold mb-0.5 group-hover:text-[#e5c789] transition-colors duration-300">
                    Affordable Luxury
                  </h3>
                  <p className="text-[#c9c4ba] text-xs sm:text-sm leading-relaxed">
                    Exceptional value for timeless pieces
                  </p>
                </div>
              </div>

              {/* Fast & Reliable Delivery */}
              <div className="group flex items-center gap-4 text-left p-4 sm:p-5 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(229,199,137,0.18)]">
                <div className="shrink-0 p-3.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 transition-all duration-300">
                  <svg
                    className="w-7 h-7 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="7" cy="17" r="2" />
                    <circle cx="17" cy="17" r="2" />
                    <path d="M3 11h4l3-5h8l2 5h3" />
                    <path d="M3 11v6h2M19 11v6h-2" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold mb-0.5 group-hover:text-[#e5c789] transition-colors duration-300">
                    Fast & Reliable Delivery
                  </h3>
                  <p className="text-[#c9c4ba] text-xs sm:text-sm leading-relaxed">
                    Secure shipping worldwide
                  </p>
                </div>
              </div>

              {/* Customer Satisfaction Guarantee */}
              <div className="group flex items-center gap-4 text-left p-4 sm:p-5 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(229,199,137,0.18)]">
                <div className="shrink-0 p-3.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 transition-all duration-300">
                  <svg
                    className="w-7 h-7 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold mb-0.5 group-hover:text-[#e5c789] transition-colors duration-300">
                    Customer Satisfaction Guarantee
                  </h3>
                  <p className="text-[#c9c4ba] text-xs sm:text-sm leading-relaxed">
                    100% happiness guaranteed
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Why Choose Us - Mobile */}
          <section className="flex flex-col gap-8 mb-16">
            <div className="relative h-[280px] sm:h-[320px] rounded-2xl overflow-hidden border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl transition-all duration-500 group bg-[#0b0b0d]">
              <img
                src="/images/i3.jpg"
                alt="Why choose us"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            <div className="space-y-4">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Our Distinction
              </p>

              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold">
                  Why Choose <span className="text-[#e5c789]">Us</span>
                </h2>
                <div className="w-14 h-0.5 bg-[#e5c789]/70 mt-3" />
              </div>

              <ul className="space-y-3 pt-2">
                {[
                  {
                    title: "Heritage Craftsmanship",
                    desc: "Three generations of master artisans",
                  },
                  {
                    title: "Certified Authentic",
                    desc: "All diamonds IGI/HRD certified",
                  },
                  {
                    title: "Lifetime Service",
                    desc: "Free cleaning, polishing, inspections",
                  },
                  {
                    title: "Secure Shopping",
                    desc: "100% insured shipping, easy returns",
                  },
                  {
                    title: "Personalized Service",
                    desc: "Dedicated consultant for every client",
                  },
                ].map((reason, i) => (
                  <li
                    key={i}
                    className="group flex items-start gap-3.5 p-3.5 rounded-xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/45 transition-all duration-300"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/25 group-hover:bg-[#e5c789] text-[#e5c789] group-hover:text-black flex items-center justify-center shrink-0 text-xs transition-colors duration-300 mt-0.5">
                      ✦
                    </span>
                    <div>
                      <h4 className="font-semibold text-[#f7f3eb] group-hover:text-[#e5c789] transition-colors duration-300 text-sm sm:text-base mb-0.5">
                        {reason.title}
                      </h4>
                      <p className="text-[#c9c4ba] text-xs sm:text-sm leading-relaxed">
                        {reason.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 5: Our Vision - Mobile */}
          <section className="max-w-3xl mx-auto mb-8">
            <div className="relative group">
              <div className="absolute -inset-0.5 rounded-3xl blur-2xl bg-[#e5c789]/10 group-hover:bg-[#e5c789]/15 transition-all duration-500 pointer-events-none" />
              <div className="relative bg-[#0b0b0d]/95 backdrop-blur-md rounded-3xl p-7 sm:p-10 border border-[#e5c789]/25 group-hover:border-[#e5c789]/50 shadow-[0_15px_40px_-15px_rgba(229,199,137,0.15)] transition-all duration-500 text-center">
                <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-2.5">
                  Looking Ahead
                </p>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold">
                  Our <span className="text-[#e5c789]">Vision</span>
                </h2>
                <div className="w-14 h-0.5 bg-[#e5c789]/70 mx-auto mt-3 mb-5" />

                <p className="text-[#c9c4ba] text-sm sm:text-base leading-relaxed">
                  To become the world's most trusted jewelry destination, where every piece tells
                  a unique story and creates lasting memories. We envision a future where fine
                  jewelry is accessible, sustainable, and continues to celebrate life's most
                  precious moments across generations.
                </p>

                <div className="flex justify-center items-center gap-2.5 mt-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]/40" />
                  <span className="w-2 h-2 rounded-full bg-[#e5c789]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]/40" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default AboutUs;