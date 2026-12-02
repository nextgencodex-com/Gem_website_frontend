import React, { useState } from "react";

export default function ContactUs() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: ""
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSending(true);
    setSent(false);
    
    // Prepare WhatsApp message
    const whatsappMessage = `
*New Contact Form Submission*

*Name:* ${form.fullName}
*Email:* ${form.email}
*Phone:* ${form.phone || 'Not provided'}
*Message:*
${form.message}

_Sent via website contact form_
    `.trim();

    // Encode for WhatsApp URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Your WhatsApp number
    const phoneNumber = "94759627589";
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in same tab
    window.location.href = whatsappUrl;
    
    setSent(true);
    setForm({ fullName: "", email: "", phone: "", message: "" });
    setSending(false);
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

      {/* Hero Section */}
      <div className="relative h-[420px] md:h-[500px] flex items-center justify-center text-center overflow-hidden bg-black border-b border-[#e5c789]/15">
        <img
          src="/images/contact.avif"
          alt="Luxury Gemstones Contact Us"
          className="absolute inset-0 w-full h-full object-cover scale-105 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black z-10" />

        <div className="relative z-20 space-y-5 px-6 lg:px-12 max-w-4xl mx-auto pt-6">
          <p className="text-[#e5c789]/90 text-xs tracking-[0.35em] uppercase font-medium">
            Concierge & Inquiries
          </p>

          <div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#f7f3eb] font-bold">
              Contact <span className="text-[#e5c789]">Us</span>
            </h1>
            <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
          </div>

          <p className="text-[#c9c4ba] text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed pt-1">
            Get in touch with our gemstone specialists for expert consultation 
            and personalized service. We're here to assist you with any inquiries.
          </p>
        </div>
      </div>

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

      {/* Contact Form Section */}
      <section className="relative z-20 max-w-6xl mx-auto -mt-16 bg-[#0b0b0d] rounded-2xl shadow-2xl p-8 md:p-12 lg:p-16 border border-[#e5c789]/20">
        {/* ======= DESKTOP VIEW CODE ======= */}
        <div className="hidden md:block">
          <div className="text-center mb-8">
            <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
              Direct Inquiries
            </p>
            <h2 className="font-serif text-4xl text-[#f7f3eb] font-bold">
              Get in <span className="text-[#e5c789]">Touch</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
          </div>

          {/* Company Logo */}
          <div className="flex justify-center mb-12">
            <div className="relative group">
              <div className="absolute -inset-2 bg-[#e5c789]/15 rounded-full blur-md group-hover:bg-[#e5c789]/25 transition-all duration-500" />
              <div className="relative bg-[#141311] p-3 rounded-full shadow-xl border border-[#e5c789]/30">
                <img
                  src="/images/Log 1.webp"
                  alt="Luxury Gemstones"
                  className="w-28 h-28 object-contain rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="fullName" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-2">
                  Full Name <span className="text-[#e5c789]">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  className="w-full p-3.5 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm transition-colors"
                  placeholder="Enter your full name"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-2">
                  Email Address <span className="text-[#e5c789]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-3.5 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm transition-colors"
                  placeholder="Enter your email address"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full p-3.5 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm transition-colors"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-2">
                  Message <span className="text-[#e5c789]">*</span>
                </label>
                <textarea
                  id="message"
                  rows="5"
                  className="w-full p-3.5 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm resize-y transition-colors"
                  placeholder="Type your message here..."
                  required
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="cursor-pointer w-full sm:w-auto px-8 py-3.5 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.25)] disabled:opacity-50"
                >
                  {sending ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </div>

              {sent && (
                <div className="text-[#e5c789] bg-[#e5c789]/10 border border-[#e5c789]/25 py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider text-center mt-3">
                  ✓ Message sent successfully! Our specialist will reach out shortly.
                </div>
              )}
            </form>

            {/* Contact Information */}
            <div className="space-y-6 p-8 bg-[#141311] rounded-2xl border border-[#e5c789]/15 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#e5c789]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-1">Phone</h3>
                    <p className="text-[#c9c4ba] text-sm">+94 11 234 5678</p>
                    <p className="text-[#8a857d] text-xs mt-1">Monday - Friday, 9am - 5pm</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#e5c789]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-1">Email</h3>
                    <p className="text-[#c9c4ba] text-sm">info@gemstones.com</p>
                    <p className="text-[#8a857d] text-xs mt-1">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#e5c789]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-1">Boutique Address</h3>
                    <p className="text-[#c9c4ba] text-sm">123 Gem Street</p>
                    <p className="text-[#c9c4ba] text-sm">Ratnapura, Sri Lanka</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#e5c789]/15">
                <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-3">Business Hours</h3>
                <ul className="space-y-2 text-sm text-[#c9c4ba]">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-[#f7f3eb] font-medium">9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-[#f7f3eb] font-medium">10:00 AM - 4:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-[#8a857d]">Closed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ========== MOBILE VIEW CODE ========== */}
        <div className="block md:hidden">
          <div className="text-center mb-6">
            <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium mb-2">
              Direct Inquiries
            </p>
            <h2 className="font-serif text-3xl text-[#f7f3eb] font-bold">
              Get in <span className="text-[#e5c789]">Touch</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#e5c789]/70 mx-auto mt-3" />
          </div>

          {/* Company Logo - Mobile */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute -inset-2 bg-[#e5c789]/15 rounded-full blur-sm" />
              <div className="relative bg-[#141311] p-2.5 rounded-full shadow-lg border border-[#e5c789]/30">
                <img
                  src="/images/Log 1.webp"
                  alt="Luxury Gemstones"
                  className="w-20 h-20 object-contain rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Contact Form - Mobile */}
          <form className="space-y-4 mb-10" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="fullName" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-1.5">
                Full Name <span className="text-[#e5c789]">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                className="w-full p-3 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm transition-colors"
                placeholder="Enter your full name"
                required
                value={form.fullName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-1.5">
                Email Address <span className="text-[#e5c789]">*</span>
              </label>
              <input
                type="email"
                id="email"
                className="w-full p-3 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm transition-colors"
                placeholder="Enter your email address"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                className="w-full p-3 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm transition-colors"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-1.5">
                Message <span className="text-[#e5c789]">*</span>
              </label>
              <textarea
                id="message"
                rows="4"
                className="w-full p-3 border border-[#e5c789]/25 rounded-xl bg-[#141311] text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] placeholder-[#8a857d] text-sm resize-y transition-colors"
                placeholder="Type your message here..."
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={sending}
                className="cursor-pointer w-full py-3 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg active:scale-[0.98] disabled:opacity-50"
              >
                {sending ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </div>

            {sent && (
              <div className="text-[#e5c789] bg-[#e5c789]/10 border border-[#e5c789]/25 py-2 px-3 rounded-xl text-xs uppercase tracking-wider text-center mt-2">
                ✓ Message sent successfully!
              </div>
            )}
          </form>

          {/* Contact Information - Mobile */}
          <div className="space-y-4 pt-6 border-t border-[#e5c789]/15">
            <h3 className="font-serif text-lg text-[#f7f3eb] font-bold mb-4 text-center">
              Contact Information
            </h3>

            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-[#141311] border border-[#e5c789]/15">
              <div className="p-2.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#e5c789]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-sm text-[#f7f3eb] font-semibold">Phone</h4>
                <p className="text-[#c9c4ba] text-xs">+94 11 234 5678</p>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-[#141311] border border-[#e5c789]/15">
              <div className="p-2.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#e5c789]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-sm text-[#f7f3eb] font-semibold">Email</h4>
                <p className="text-[#c9c4ba] text-xs">info@gemstones.com</p>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-[#141311] border border-[#e5c789]/15">
              <div className="p-2.5 rounded-full bg-[#e5c789]/5 border border-[#e5c789]/25 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#e5c789]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-sm text-[#f7f3eb] font-semibold">Address</h4>
                <p className="text-[#c9c4ba] text-xs">123 Gem Street, Ratnapura</p>
              </div>
            </div>

            <div className="pt-3 p-4 rounded-xl bg-[#141311] border border-[#e5c789]/15">
              <h4 className="font-serif text-sm text-[#f7f3eb] font-semibold mb-2 text-center">Business Hours</h4>
              <ul className="space-y-1.5 text-xs text-[#c9c4ba]">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="text-[#f7f3eb] font-medium">9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-[#f7f3eb] font-medium">10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-[#8a857d]">Closed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}