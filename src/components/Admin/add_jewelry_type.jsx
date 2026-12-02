import React, { useState } from "react";

export default function AddJewelryType() {
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!type || !description || !imageFile) {
      alert("Please fill all fields and select an image.");
      return;
    }
    setIsLoading(true);
    const formData = new FormData();
    formData.append("type", type);
    formData.append("description", description);
    formData.append("image", imageFile);

    try {
      const res = await fetch("http://localhost:3000/api/jewelry-types", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        alert("Jewelry type added!");
        setType("");
        setDescription("");
        setImageFile(null);
        setPreview(null);
      } else {
        alert("Failed to add jewelry type.");
      }
    } catch (err) {
      alert("Error adding jewelry type.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] relative pb-16">
  {/* Subtle background pattern - Champagne Gold dots */}
  <div
    className="fixed inset-0 opacity-10 pointer-events-none"
    style={{
      backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
      backgroundSize: "50px 50px",
    }}
  />

  {/* Header Bar */}
  <header className="bg-[#0b0b0d] border-b border-[#e5c789]/20 shadow-2xl relative z-10 mb-10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-1">
            Taxonomy & Catalog
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
            Create Jewelry <span className="text-[#e5c789]">Type</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="cursor-pointer px-4 py-2 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2"
        >
          <span>← Back to Dashboard</span>
        </button>
      </div>
    </div>
  </header>

  <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: The Input Form (7 Cols) */}
      <div className="lg:col-span-7 bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl">
        <div className="mb-6 pb-4 border-b border-[#e5c789]/15">
          <h2 className="font-serif text-xl font-bold text-[#f7f3eb]">
            Type Details & Media
          </h2>
          <p className="text-xs text-[#8a857d] mt-1">
            Define a new jewelry category for customer navigation
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Type Name */}
          <div className="space-y-1.5">
            <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
              Jewelry Type Name <span className="text-[#e5c789]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Solitaire Rings, Choker Necklaces"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full p-3.5 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
              Category Description <span className="text-[#e5c789]">*</span>
            </label>
            <textarea
              rows="4"
              placeholder="Provide a short description celebrating this collection..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3.5 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors resize-y"
              required
            />
          </div>

          {/* Image Upload Dropzone */}
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
              Category Cover Image <span className="text-[#e5c789]">*</span>
            </label>
            
            <div className="relative rounded-2xl border-2 border-dashed border-[#e5c789]/30 bg-[#141311] p-6 text-center group hover:border-[#e5c789]/60 transition-colors">
              <svg
                className="w-10 h-10 text-[#e5c789]/60 mx-auto mb-2 group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-xs text-[#c9c4ba] font-medium">Click to select cover photo</p>
              <p className="text-[10px] text-[#8a857d] mt-1">Recommended 800×800 square image</p>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                required={!preview}
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="cursor-pointer w-full py-3.5 bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.01] active:scale-[0.99]"
            >
              {isLoading ? "CREATING TYPE..." : "✦ CREATE JEWELRY TYPE"}
            </button>
          </div>
        </form>
      </div>

      {/* RIGHT COLUMN: Live Storefront Preview & Guidelines (5 Cols) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Live Preview Card */}
        <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#e5c789]/15">
            <p className="text-xs uppercase tracking-wider font-semibold text-[#f7f3eb]">
              Live Storefront Preview
            </p>
            <span className="text-[10px] bg-[#e5c789]/15 text-[#e5c789] px-2.5 py-0.5 rounded-full font-medium">
              Live Mockup
            </span>
          </div>

          <p className="text-[11px] text-[#8a857d] mb-4">
            How this category card will appear to customers on the homepage & collections page:
          </p>

          {/* Mockup Card (Exact Category Card Design) */}
          <div className="max-w-[280px] mx-auto rounded-2xl bg-[#0b0b0d] border border-[#e5c789]/25 overflow-hidden shadow-xl">
            <div className="relative aspect-square w-full bg-[#141311] overflow-hidden">
              {preview ? (
                <img
                  src={preview}
                  alt="Type Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-2xl text-[#e5c789]/40 mb-1">💎</span>
                  <span className="text-[11px] text-[#8a857d]">Cover image preview will appear here</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            <div className="p-4 text-center">
              <h3 className="font-serif text-base text-[#f7f3eb] font-bold mb-1 truncate">
                {type || "Category Title"}
              </h3>
              <p className="text-[11px] text-[#c9c4ba] line-clamp-2 mb-3">
                {description || "Category description will be displayed here for clients."}
              </p>
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/30 text-[#e5c789] text-[10px] font-semibold tracking-wider uppercase">
                <span>Shop Now</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guidelines Box */}
        <div className="bg-[#141311] rounded-2xl border border-[#e5c789]/15 p-5 space-y-3">
          <p className="text-xs uppercase tracking-wider font-semibold text-[#e5c789] flex items-center gap-2">
            <span>✦</span> Curation Guidelines
          </p>
          <ul className="text-xs text-[#c9c4ba] space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#e5c789]">•</span>
              <span>Use high-contrast photography with clean dark or neutral backdrops.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#e5c789]">•</span>
              <span>Keep titles concise (e.g., <em>Engagement Rings</em> rather than sentences).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#e5c789]">•</span>
              <span>Descriptions help SEO ranking and appear in preview snippets.</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  </main>
</div>
  );
}