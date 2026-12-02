import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { VolumeX, Volume2 } from "lucide-react";

function HeroSection({ navigate }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMutedState = !muted;
      videoRef.current.muted = newMutedState;
      videoRef.current.volume = newMutedState ? 0 : 1;
      videoRef.current.play();
      setMuted(newMutedState);
    }
  };

  return (
    <div className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center overflow-hidden bg-black">
      {/* Background Image */}
      <img
        src="/images/Hero 23.jpeg"
        alt="Luxury Gemstones"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />
      
      {/* Text Content - Left Aligned */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-2xl">
          {/* Small Elegant Tagline */}
          <p className="text-[#e5c789]/85 text-sm md:text-base tracking-[0.3em] uppercase mb-4">
            Luxury Redefined
          </p>
          
          {/* Main Heading */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#f7f3eb] font-bold mb-6 leading-tight">
            Timeless 
            <span className="block text-[#e5c789]">Elegance</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-[#c9c4ba] text-base md:text-lg lg:text-xl mb-8 max-w-lg leading-relaxed">
            Discover exquisite gemstones and jewellery crafted to celebrate life's most precious moments.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => navigate("/gifts")}
              className="group cursor-pointer bg-[#e5c789] text-black hover:bg-[#d8b772] font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[0_0_25px_rgba(229,199,137,0.25)] flex items-center gap-2"
            >
              <span>Explore Collection</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            
            <button 
              onClick={() => navigate("/about")}
              className="group cursor-pointer border border-[#e5c789]/40 text-[#f7f3eb] hover:bg-[#e5c789]/10 hover:border-[#e5c789]/70 font-semibold px-8 py-3 rounded-full transition-all duration-300"
            >
              Our Story
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const Home = () => {
  const navigate = useNavigate();

  // Gift items data
  const giftItems = [
    {
      id: 1,
      title: "Gifts for Her",
      image: "/images/bl 1.jpg",
      link: "/birthday-collection"
    },
    {
      id: 2,
      title: "Gold Jewellery",
      image: "/images/bl 2.jpg",
      link: "/anniversary-collection"
    },
    {
      id: 3,
      title: "Heart-Shaped Jewellery",
      image: "/images/hs.webp",
      link: "/engagement-rings"
    },
    {
      id: 4,
      title: "Gift for Him",
      image: "/images/bl 4.jpg",
      link: "/luxury-collection"
    }
  ];

  // Shop by Category items
  const categoryItems = [
    {
      id: 1,
      title: "Necklaces & Pendants",
      image: "/images/bl 6.jpg",
      link: "/necklaces-pendants"
    },
    {
      id: 2,
      title: "Rings",
      image: "/images/bg.webp",
      link: "/rings"
    },
    {
      id: 3,
      title: "Earrings",
      image: "/images/bg.webp",
      link: "/earrings"
    },
    {
      id: 4,
      title: "Bracelets",
      image: "/images/bg.webp",
      link: "/bracelets"
    },
    {
      id: 5,
      title: "Love & Engagement",
      image: "/images/bg.webp",
      link: "/love-engagement"
    }
  ];

  // Gifting Services items
  const giftingServices = [
    {
      id: 1,
      title: "Book an Appointment",
      icon: (className) => (
        <svg className={className} fill="white" viewBox="0 0 24 24">
          <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" stroke="white" strokeWidth="1.5" fill="none"/>
          <circle cx="12" cy="15" r="1" fill="white"/>
          <circle cx="16" cy="15" r="1" fill="white"/>
          <circle cx="8" cy="15" r="1" fill="white"/>
        </svg>
      ),
      link: "/book-appointment",
    },
    {
      id: 2,
      title: "Engrave Your Gift",
      icon: (className) => (
        <svg className={className} fill="white" viewBox="0 0 24 24">
          <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke="white" strokeWidth="1.5" fill="none"/>
          <path d="M3 21h18" stroke="white" strokeWidth="1.5" fill="none"/>
        </svg>
      ),
      link: "/engraving-services",
    },
    {
      id: 3,
      title: "Contact Us",
      icon: (className) => (
        <svg className={className} fill="white" viewBox="0 0 24 24">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="white" strokeWidth="1.5" fill="none"/>
          <circle cx="12" cy="13" r="1" fill="white"/>
        </svg>
      ),
      link: "/contact",
    }
  ];

  // Placeholder images for gift section
  const giftImages = [
    "/images/bl 1.jpg",
    "/images/bl 2.jpg",
    "/images/hs.webp",
    "/images/bl 4.jpg"
  ];

  // Placeholder images for category section
  const categoryImages = [
    "/images/bl 6.jpg",
    "/images/bl 7.jpg",
    "/images/bl 8.jpg",
    "/images/bl 9.jpg",
    "/images/bl 10.jpg"
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Subtle background pattern - matching About Us page */}
      <div className="fixed inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Hero Section - This is already responsive, so we keep it as is */}
      <HeroSection navigate={navigate} />

      {/* WhatsApp Floating Button - Extra Large */}
      <div className="fixed left-4 bottom-4 md:left-6 md:bottom-6 z-40">
        <button
          type="button"
          aria-label="Chat on WhatsApp"
          className="cursor-pointer w-14 h-14 md:w-16 md:h-16 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_35px_rgba(37,211,102,0.65)] transition-all duration-300 hover:scale-110 active:scale-95"
          onClick={() =>
            window.open("https://wa.me/94759627589", "_blank", "noopener,noreferrer")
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

      {/* ========== DESKTOP VIEW CODE ========== */}
      <div className="hidden md:block">
        {/* Section 1: Find the Perfect Gift - Desktop */}
        <section className="py-20 bg-black border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Section Header - Desktop */}
            <div className="text-center mb-16">
              <h2 className="font-serif text-5xl text-[#f7f3eb] font-bold mb-4 relative inline-block">
                Find the Perfect <span className="text-[#e5c789]">Gift</span>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-[#e5c789]/70" />
              </h2>
              <p className="text-[#c9c4ba] text-lg max-w-3xl mx-auto mt-8">
                Discover our curated collection of exquisite gemstones and jewellery perfect for every special occasion
              </p>
            </div>

            {/* 4 Images in a Single Line - Desktop */}
            <div className="grid grid-cols-4 gap-8">
              {giftItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group cursor-pointer rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col"
                  onClick={() => navigate("/gifts", { state: { scrollToId: item.id } })}
                >
                  {/* Image Container */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                    <img
                      src={giftImages[index] || item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Subtle bottom fade to blend smoothly into card */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 text-center flex-1 flex flex-col justify-between items-center">
                    {/* Title Below Image */}
                    <h3 className="font-serif text-xl text-[#f7f3eb] font-bold mb-3 group-hover:text-[#e5c789] transition-colors duration-300">
                      {item.title}
                    </h3>

                    {/* Shop Now Button with Arrow Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/gifts", { state: { scrollToId: item.id } });
                      }}
                      className="cursor-pointer mt-2 px-6 py-2.5 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] group-hover:bg-[#e5c789] group-hover:text-black group-hover:border-[#e5c789] font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(229,199,137,0.25)]"
                    >
                      <span>Shop Now</span>
                      <svg
                        className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300"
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
        </section>

        {/* Section 2: Most Popular Item - Desktop */}
        <section className="py-20 bg-[#070709] border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Split Layout - Image Left, Content Right */}
            <div className="grid grid-cols-2 gap-14 items-center">
              {/* Left Side - Image */}
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#e5c789]/20 hover:border-[#e5c789]/50 shadow-2xl hover:shadow-[0_15px_40px_-15px_rgba(229,199,137,0.2)] transition-all duration-500 group bg-[#12110e]">
                <img
                  src="/images/bl 5.jpg"
                  alt="Most Popular Items"
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Right Side - Content */}
              <div className="text-left space-y-6">
                {/* Small Eyebrow Tag */}
                <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                  Signature Selection
                </p>

                {/* Title */}
                <div>
                  <h3 className="font-serif text-5xl text-[#f7f3eb] font-bold leading-tight">
                    Most Popular <span className="text-[#e5c789]">Items</span>
                  </h3>
                  <div className="w-16 h-0.5 bg-[#e5c789]/70 mt-4" />
                </div>

                {/* Description */}
                <p className="text-[#c9c4ba] text-lg leading-relaxed max-w-xl">
                  Discover our most loved and bestselling jewellery pieces.
                  These exquisite designs have captured the hearts of our customers
                  and continue to shine as timeless favorites.
                </p>

                {/* Features/Benefits List */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/20 text-[#f7f3eb]">
                    <svg className="w-4 h-4 text-[#e5c789]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">Certified Quality</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/20 text-[#f7f3eb]">
                    <svg className="w-4 h-4 text-[#e5c789]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">Best Seller</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/20 text-[#f7f3eb]">
                    <svg className="w-4 h-4 text-[#e5c789]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">Limited Edition</span>
                  </div>
                </div>

                {/* Shop Now Button */}
                <div className="pt-4">
                  <button
                    onClick={() => navigate("/popular")}
                    className="group cursor-pointer inline-flex items-center gap-3 bg-[#e5c789] text-black hover:bg-[#d8b772] font-semibold text-base px-8 py-3.5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[0_0_25px_rgba(229,199,137,0.3)]"
                  >
                    <span>Shop the Collection</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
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
            </div>
          </div>
        </section>

        {/* Section 3: Shop by Category - Desktop */}
        <section className="py-20 bg-black border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Section Header - Desktop */}
            <div className="text-center mb-16">
              <h2 className="font-serif text-5xl text-[#f7f3eb] font-bold mb-4 relative inline-block">
                Shop by <span className="text-[#e5c789]">Category</span>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-[#e5c789]/70" />
              </h2>
              <p className="text-[#c9c4ba] text-lg max-w-3xl mx-auto mt-8">
                Browse our exclusive collections categorized by jewellery type
              </p>
            </div>

            {/* 5 Images in a Single Line - Desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {categoryItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group cursor-pointer rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col"
                  onClick={() => navigate("/category", { state: { scrollToId: item.id } })}
                >
                  {/* Image Container */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                    <img
                      src={categoryImages[index] || item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Subtle bottom fade to blend smoothly into card */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Card Content */}
                  <div className="p-4 xl:p-5 text-center flex-1 flex flex-col justify-between items-center">
                    {/* Title Below Image */}
                    <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-3 group-hover:text-[#e5c789] transition-colors duration-300">
                      {item.title}
                    </h3>

                    {/* Shop Now Button with Arrow Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/category", { state: { scrollToId: item.id } });
                      }}
                      className="cursor-pointer mt-1 px-4 xl:px-5 py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] group-hover:bg-[#e5c789] group-hover:text-black group-hover:border-[#e5c789] font-semibold text-[11px] xl:text-xs tracking-wider xl:tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 xl:gap-2 group-hover:shadow-[0_0_20px_rgba(229,199,137,0.25)] whitespace-nowrap max-w-full"
                    >
                      <span>Shop Now</span>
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
        </section>

        {/* Section 4: Discover Our Gifting Services - Desktop */}
        <section className="py-20 bg-[#070709] border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Section Header - Desktop */}
            <div className="text-center mb-16">
              <h2 className="font-serif text-5xl text-[#f7f3eb] font-bold mb-4 relative inline-block">
                Discover Our <span className="text-[#e5c789]">Gifting Services</span>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-[#e5c789]/70" />
              </h2>
              <p className="text-[#c9c4ba] text-lg max-w-3xl mx-auto mt-8">
                Enhance your gift-giving experience with our exclusive services
              </p>
            </div>

            {/* 3 Service Cards in a Single Line - Desktop */}
            <div className="grid grid-cols-3 gap-8">
              {giftingServices.map((item) => (
                <div
                  key={item.id}
                  className="group text-center p-10 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(229,199,137,0.18)] flex flex-col items-center justify-center"
                >
                  {/* Icon Container */}
                  <div className="flex justify-center mb-6">
                    <div className="p-5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 group-hover:shadow-[0_0_25px_rgba(229,199,137,0.2)] transition-all duration-300">
                      {item.icon("w-11 h-11 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300")}
                    </div>
                  </div>

                  {/* Title Below Icon */}
                  <h3 className="font-serif text-xl text-[#f7f3eb] font-bold group-hover:text-[#e5c789] transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Subtle Gold Accent Line */}
                  <div className="w-10 h-0.5 bg-[#e5c789]/30 group-hover:w-16 group-hover:bg-[#e5c789]/80 mx-auto mt-4 transition-all duration-300" />

                  {/* Optional Description (renders if item.description exists) */}
                  {item.description && (
                    <p className="text-[#c9c4ba] text-sm mt-4 leading-relaxed max-w-xs">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Custom Jewellery CTA Banner */}
        <section className="py-14 md:py-20 bg-black border-t border-[#e5c789]/15">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/25 p-8 md:p-12 text-center shadow-2xl">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
                Bespoke Studio
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#f7f3eb] font-bold mb-4">
                Design Your <span className="text-[#e5c789]">Custom Piece</span>
              </h2>
              <p className="text-[#c9c4ba] text-sm md:text-base max-w-2xl mx-auto mb-7">
                Pair your favourite gemstone with handcrafted gold or platinum settings tailored exclusively for you.
              </p>
              <button
                type="button"
                onClick={() => navigate("/custom-jewellery")}
                className="cursor-pointer inline-flex items-center gap-2.5 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(229,199,137,0.3)] hover:scale-105"
              >
                <span>✦ Start Customizing</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ========== MOBILE VIEW CODE ========== */}
      <div className="block md:hidden">
        {/* Section 1: Find the Perfect Gift - Mobile */}
        <section className="py-14 bg-black border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-4">
            {/* Section Header - Mobile */}
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold mb-4 relative inline-block">
                Find the Perfect <span className="text-[#e5c789]">Gift</span>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#e5c789]/70" />
              </h2>
              <p className="text-[#c9c4ba] text-sm sm:text-base max-w-3xl mx-auto mt-6">
                Discover our curated collection of exquisite gemstones and jewellery
              </p>
            </div>

            {/* 4 Images in Grid - Mobile */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {giftItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group cursor-pointer rounded-xl sm:rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 active:scale-[0.98] flex flex-col"
                  onClick={() => navigate("/gifts", { state: { scrollToId: item.id } })}
                >
                  {/* Image Container */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                    <img
                      src={giftImages[index] || item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Subtle bottom fade */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Card Content */}
                  <div className="p-3.5 sm:p-5 text-center flex-1 flex flex-col justify-between items-center">
                    {/* Title Below Image */}
                    <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 leading-snug">
                      {item.title}
                    </h3>

                    {/* Shop Now Button with Arrow Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/gifts", { state: { scrollToId: item.id } });
                      }}
                      className="cursor-pointer px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] group-hover:bg-[#e5c789] group-hover:text-black group-hover:border-[#e5c789] font-semibold text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5 whitespace-nowrap max-w-full"
                    >
                      <span>Shop Now</span>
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
        </section>

        {/* Section 2: Most Popular Item - Mobile */}
        <section className="py-14 bg-[#070709] border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-4">
            {/* Split Layout - Image Top, Content Bottom for Mobile */}
            <div className="flex flex-col gap-8 items-center">
              {/* Image */}
              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-[#e5c789]/20 shadow-2xl group bg-[#12110e]">
                <img
                  src="/images/bl 5.jpg"
                  alt="Most Popular Items"
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              {/* Content */}
              <div className="text-center space-y-5">
                {/* Small Eyebrow Tag */}
                <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                  Signature Selection
                </p>

                {/* Title */}
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold leading-tight">
                    Most Popular <span className="text-[#e5c789]">Items</span>
                  </h3>
                  <div className="w-16 h-0.5 bg-[#e5c789]/70 mx-auto mt-3" />
                </div>

                {/* Description */}
                <p className="text-[#c9c4ba] text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                  Discover our most loved and bestselling jewellery pieces.
                  These exquisite designs have captured the hearts of our customers.
                </p>

                {/* Features/Benefits List */}
                <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/20 text-[#f7f3eb]">
                    <svg className="w-3.5 h-3.5 text-[#e5c789]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-medium">Certified</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/20 text-[#f7f3eb]">
                    <svg className="w-3.5 h-3.5 text-[#e5c789]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-medium">Best Seller</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/20 text-[#f7f3eb]">
                    <svg className="w-3.5 h-3.5 text-[#e5c789]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-medium">Limited</span>
                  </div>
                </div>

                {/* Shop Now Button */}
                <div className="pt-3">
                  <button
                    onClick={() => navigate("/popular")}
                    className="group cursor-pointer inline-flex items-center gap-2.5 bg-[#e5c789] text-black hover:bg-[#d8b772] active:scale-[0.98] font-semibold text-sm sm:text-base px-7 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(229,199,137,0.3)]"
                  >
                    <span>Shop Collection</span>
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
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
            </div>
          </div>
        </section>

        {/* Section 3: Shop by Category - Mobile */}
        <section className="py-14 bg-black border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-4">
            {/* Section Header - Mobile */}
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold mb-4 relative inline-block">
                Shop by <span className="text-[#e5c789]">Category</span>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#e5c789]/70" />
              </h2>
              <p className="text-[#c9c4ba] text-sm sm:text-base max-w-3xl mx-auto mt-6">
                Browse our exclusive collections
              </p>
            </div>

            {/* 5 Images in Grid - Mobile */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {categoryItems.map((item, index) => {
                const isLastOdd =
                  categoryItems.length % 2 !== 0 &&
                  index === categoryItems.length - 1;

                return (
                  <div
                    key={item.id}
                    className={`group cursor-pointer rounded-xl sm:rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 overflow-hidden transition-all duration-300 active:scale-[0.98] flex flex-col ${
                      isLastOdd
                        ? "col-span-2 w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] mx-auto"
                        : ""
                    }`}
                    onClick={() =>
                      navigate("/category", { state: { scrollToId: item.id } })
                    }
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square w-full overflow-hidden bg-[#141311]">
                      <img
                        src={categoryImages[index] || item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Subtle bottom fade */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>

                    {/* Card Content */}
                    <div className="p-3.5 sm:p-5 text-center flex-1 flex flex-col justify-between items-center">
                      {/* Title Below Image */}
                      <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold mb-3 group-hover:text-[#e5c789] transition-colors duration-300 leading-snug">
                        {item.title}
                      </h3>

                      {/* Shop Now Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/category", {
                            state: { scrollToId: item.id },
                          });
                        }}
                        className="cursor-pointer px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#e5c789]/35 bg-[#e5c789]/5 text-[#e5c789] group-hover:bg-[#e5c789] group-hover:text-black group-hover:border-[#e5c789] font-semibold text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5 whitespace-nowrap max-w-full"
                      >
                        <span>Shop Now</span>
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
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Discover Our Gifting Services - Mobile */}
        <section className="py-14 bg-[#070709] border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-4">
            {/* Section Header - Mobile */}
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#f7f3eb] font-bold mb-4 relative inline-block">
                Gifting <span className="text-[#e5c789]">Services</span>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#e5c789]/70" />
              </h2>
              <p className="text-[#c9c4ba] text-sm sm:text-base max-w-3xl mx-auto mt-6">
                Enhance your gift-giving experience
              </p>
            </div>

            {/* 3 Service Cards in Column for Mobile */}
            <div className="flex flex-col gap-4 max-w-md mx-auto">
              {giftingServices.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center gap-4 text-left p-4 sm:p-5 rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/15 hover:border-[#e5c789]/50 transition-all duration-300 hover:shadow-[0_10px_25px_-10px_rgba(229,199,137,0.18)]"
                >
                  {/* Icon Container */}
                  <div className="shrink-0 p-3.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 group-hover:border-[#e5c789]/60 group-hover:bg-[#e5c789]/15 transition-all duration-300">
                    {item.icon("w-7 h-7 text-[#e5c789] transform group-hover:scale-110 transition-transform duration-300")}
                  </div>

                  {/* Title & Optional Description */}
                  <div>
                    <h3 className="font-serif text-base sm:text-lg text-[#f7f3eb] font-bold group-hover:text-[#e5c789] transition-colors duration-300">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-[#c9c4ba] text-xs sm:text-sm mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Custom Jewellery CTA Banner - Mobile */}
        <section className="py-12 bg-black border-t border-[#e5c789]/15">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/25 p-6 sm:p-8 text-center shadow-xl">
              <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium mb-2.5">
                Bespoke Studio
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#f7f3eb] font-bold mb-3 leading-tight">
                Design Your <span className="text-[#e5c789]">Custom Piece</span>
              </h2>
              <p className="text-[#c9c4ba] text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-6">
                Pair your favourite gemstone with handcrafted gold or platinum settings tailored exclusively for you.
              </p>
              <button
                type="button"
                onClick={() => navigate("/custom-jewellery")}
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase px-7 py-3 rounded-full transition-all duration-300 shadow-lg active:scale-[0.98]"
              >
                <span>✦ Start Customizing</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;