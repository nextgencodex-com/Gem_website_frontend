import React, { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import GemController from "../controllers/GemController";

const categoryChoices = [
  { value: "Rings", label: "Rings" },
  { value: "Necklace", label: "Necklace" },
  { value: "Bracelet", label: "Bracelet" },
  { value: "Earings", label: "Earrings" },
];

const materialOptions = ["Gold", "Platinum", "Silver", "Titanium"];

const goldTypes = [
  "White Gold",
  "Rose Gold",
  "Pink Gold",
  "Yellow Gold",
  "Green Gold",
];

const purityOptions = [
  "14K",
  "15K",
  "16K",
  "17K",
  "18K",
  "19K",
  "20K",
  "21K",
  "22K",
  "23K",
  "24K",
];

const ringStyleOptions = [
  "Solitaire",
  "Halo",
  "Vintage",
  "Modern",
  "Classic",
  "Art Deco",
  "Victorian",
  "Edwardian",
  "Contemporary",
  "Minimalist",
  "Statement",
  "Three-Stone",
  "Pave",
  "Channel Set",
  "Bezel Set",
  "Prong Set",
  "Tension Set",
  "Invisible Set",
  "Cluster",
  "Eternity",
];

const necklaceStyleOptions = [
  "Pendant",
  "Choker",
  "Princess",
  "Matinee",
  "Opera",
  "Rope",
  "Lariat",
  "Bib",
  "Collar",
  "Station",
  "Bar",
  "Y-Necklace",
  "Heart",
  "Locket",
  "Multi-Strand",
  "Beaded",
  "Charm",
  "Tennis",
  "Floating",
  "Bolo",
];

const braceletStyleOptions = [
  "Bangle",
  "Cuff",
  "Chain",
  "Charm",
  "Tennis",
  "Beaded",
  "Stretch",
  "Wrap",
  "Slave",
  "Shamballa",
  "Friendship",
  "Hinged",
  "Adjustable",
  "Mesh",
  "Pearl",
  "Gemstone",
  "Bar",
  "ID",
  "Personalized",
  "Lava",
];

const earringsStyleOptions = [
  "Stud",
  "Hoop",
  "Dangle",
  "Drop",
  "Huggie",
  "Chandelier",
  "Cluster",
  "Pearl",
  "Gemstone",
  "Jacket",
  "Threader",
  "Cuff",
  "Ear Cuff",
  "Ear Wrap",
  "Leverback",
  "Fishhook",
  "Clip-on",
  "Screw-back",
  "Push-back",
  "Magnetic",
];

const ringSizeOptions = {
  US: [
    "3",
    "3.5",
    "4",
    "4.5",
    "5",
    "5.5",
    "6",
    "6.5",
    "7",
    "7.5",
    "8",
    "8.5",
    "9",
    "9.5",
    "10",
    "10.5",
    "11",
    "11.5",
    "12",
    "12.5",
    "13",
  ],
  UK: [
    "F",
    "F.5",
    "G",
    "G.5",
    "H",
    "H.5",
    "I",
    "I.5",
    "J",
    "J.5",
    "K",
    "K.5",
    "L",
    "L.5",
    "M",
    "M.5",
    "N",
    "N.5",
    "O",
    "O.5",
    "P",
    "P.5",
    "Q",
    "Q.5",
    "R",
    "R.5",
    "S",
    "S.5",
    "T",
    "T.5",
    "U",
    "U.5",
    "V",
    "V.5",
    "W",
    "W.5",
    "X",
    "X.5",
    "Y",
    "Y.5",
    "Z",
    "Z.5",
  ],
};

const necklaceSizeOptions = {
  US: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
  UK: ["36cm", "40cm", "45cm", "50cm", "55cm", "60cm", "65cm", "70cm", "75cm"],
};

const braceletSizeOptions = {
  US: ['6"', '6.5"', '7"', '7.5"', '8"', '8.5"', '9"', '9.5"', '10"'],
  UK: [
    "15cm",
    "16.5cm",
    "18cm",
    "19cm",
    "20cm",
    "21.5cm",
    "23cm",
    "24cm",
    "25cm",
  ],
};

const earringsSizeOptions = {
  US: ['Small (0.5")', 'Medium (0.75")', 'Large (1")', 'Extra Large (1.25")'],
  UK: [
    "Small (1.3cm)",
    "Medium (1.9cm)",
    "Large (2.5cm)",
    "Extra Large (3.2cm)",
  ],
};

// Helper function to get proper image URL for gems
const getGemImageUrl = (gem) => {
  if (!gem) return null;

  const baseUrl = "http://localhost:3000";
  let imagePath = null;

  if (gem.imageUrl) {
    imagePath = gem.imageUrl;
  } else if (gem.images) {
    if (typeof gem.images === "string") {
      imagePath = gem.images;
    } else if (gem.images.main) {
      imagePath = gem.images.main;
    } else if (Array.isArray(gem.images) && gem.images.length > 0) {
      imagePath = gem.images[0];
    }
  }

  if (!imagePath) return "/images/placeholder.svg";

  // Return external URLs or local frontend public/images directly
  if (imagePath.startsWith("http") || imagePath.startsWith("/images/")) {
    return imagePath;
  }

  if (imagePath.startsWith("/")) {
    return `${baseUrl}${imagePath}`;
  }

  return `${baseUrl}/uploads/${imagePath}`;
};

export default function CustomJewelleryPage(props) {
  const location = useLocation();

  const name = props.name || location.state?.name || "";
  const image = props.image || location.state?.image || "";
  const initialCategory = props.category || location.state?.category || "";

  // Category state (defaults to "Rings" when opened directly from Header/Home)
  const [category, setCategory] = useState(initialCategory || "Rings");

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  // Display label helper ("Earings" -> "Earrings")
  const displayCategory = category === "Earings" ? "Earrings" : category;

  // Jewelry customization state
  const [ringStyle, setRingStyle] = useState("");
  const [necklaceStyle, setNecklaceStyle] = useState("");
  const [braceletStyle, setBraceletStyle] = useState("");
  const [earringsStyle, setEarringsStyle] = useState("");
  const [customStyle, setCustomStyle] = useState("");

  // Size states
  const [ringSize, setRingSize] = useState("");
  const [ringSizeType, setRingSizeType] = useState("US");
  const [necklaceSize, setNecklaceSize] = useState("");
  const [necklaceSizeType, setNecklaceSizeType] = useState("US");
  const [braceletSize, setBraceletSize] = useState("");
  const [braceletSizeType, setBraceletSizeType] = useState("US");
  const [earringsSize, setEarringsSize] = useState("");
  const [earringsSizeType, setEarringsSizeType] = useState("US");

  // Material states
  const [material, setMaterial] = useState(materialOptions[0]);
  const [goldType, setGoldType] = useState("");
  const [purity, setPurity] = useState("18K");

  // Gem selection state
  const [showGemModal, setShowGemModal] = useState(false);
  const [gems, setGems] = useState([]);
  const [selectedGem, setSelectedGem] = useState(null);
  const [gemSearch, setGemSearch] = useState("");
  const [gemColor, setGemColor] = useState("");
  const [gemType, setGemType] = useState("");
  const [gemOrigin, setGemOrigin] = useState("");

  const [hasReferenceImage, setHasReferenceImage] = useState(false);

  const gemController = new GemController();

  // Load gem from session storage or route state if available
  useEffect(() => {
    if (window.sessionStorage.getItem("returnToGemModal")) {
      setShowGemModal(true);
      window.sessionStorage.removeItem("returnToGemModal");
    }

    const gemJson = window.sessionStorage.getItem("selectedGemForCustom");
    if (gemJson) {
      try {
        setSelectedGem(JSON.parse(gemJson));
      } catch (error) {
        console.error("Error parsing gem from session storage:", error);
      }
    }

    if (location.state?.selectedGem) {
      setSelectedGem(location.state.selectedGem);
    }
  }, [location.state]);

  useEffect(() => {
    const loadGems = async () => {
      try {
        const data = await gemController.fetchGems(1, 50);
        setGems((data || []).filter((g) => g.inStock !== false));
      } catch (err) {
        console.error("Failed to fetch gems:", err);
      }
    };
    loadGems();
  }, []);

  // Style helpers
  const getStyleOptions = () => {
    switch (category) {
      case "Rings":
        return ringStyleOptions;
      case "Necklace":
        return necklaceStyleOptions;
      case "Bracelet":
        return braceletStyleOptions;
      case "Earings":
      case "Earrings":
        return earringsStyleOptions;
      default:
        return [];
    }
  };

  const getCurrentStyleValue = () => {
    switch (category) {
      case "Rings":
        return ringStyle;
      case "Necklace":
        return necklaceStyle;
      case "Bracelet":
        return braceletStyle;
      case "Earings":
      case "Earrings":
        return earringsStyle;
      default:
        return customStyle;
    }
  };

  const setStyleValue = (value) => {
    switch (category) {
      case "Rings":
        setRingStyle(value);
        break;
      case "Necklace":
        setNecklaceStyle(value);
        break;
      case "Bracelet":
        setBraceletStyle(value);
        break;
      case "Earings":
      case "Earrings":
        setEarringsStyle(value);
        break;
      default:
        setCustomStyle(value);
    }
  };

  // Size helpers
  const getSizeOptions = () => {
    switch (category) {
      case "Rings":
        return ringSizeOptions;
      case "Necklace":
        return necklaceSizeOptions;
      case "Bracelet":
        return braceletSizeOptions;
      case "Earings":
      case "Earrings":
        return earringsSizeOptions;
      default:
        return { US: [], UK: [] };
    }
  };

  const getCurrentSizeValue = () => {
    switch (category) {
      case "Rings":
        return ringSize;
      case "Necklace":
        return necklaceSize;
      case "Bracelet":
        return braceletSize;
      case "Earings":
      case "Earrings":
        return earringsSize;
      default:
        return "";
    }
  };

  const getCurrentSizeType = () => {
    switch (category) {
      case "Rings":
        return ringSizeType;
      case "Necklace":
        return necklaceSizeType;
      case "Bracelet":
        return braceletSizeType;
      case "Earings":
      case "Earrings":
        return earringsSizeType;
      default:
        return "US";
    }
  };

  const setSizeValue = (value) => {
    switch (category) {
      case "Rings":
        setRingSize(value);
        break;
      case "Necklace":
        setNecklaceSize(value);
        break;
      case "Bracelet":
        setBraceletSize(value);
        break;
      case "Earings":
      case "Earrings":
        setEarringsSize(value);
        break;
      default:
        break;
    }
  };

  const setSizeType = (value) => {
    switch (category) {
      case "Rings":
        setRingSizeType(value);
        break;
      case "Necklace":
        setNecklaceSizeType(value);
        break;
      case "Bracelet":
        setBraceletSizeType(value);
        break;
      case "Earings":
      case "Earrings":
        setEarringsSizeType(value);
        break;
      default:
        break;
    }
  };

  // WhatsApp integration (handles both standard and custom uploaded image requests)
  const handleRequestViaWhatsApp = (withUpload = false) => {
    let message = "Jewelry Customization Request:\n\n";
    message += `Category: ${displayCategory}\n`;
    if (name) {
      message += `Jewelry: ${name}\n`;
    }

    const activeStyle = getCurrentStyleValue() || customStyle;
    if (activeStyle) {
      message += `${displayCategory} Style: ${activeStyle}\n`;
    }

    const activeSize = getCurrentSizeValue();
    if (activeSize) {
      message += `${displayCategory} Size: ${activeSize} (${getCurrentSizeType()})\n`;
    }

    message += `Metal Type: ${material || "-"}\n`;
    if (material === "Gold" && goldType) {
      message += `Gold Type: ${goldType}\n`;
      message += `Purity: ${purity}\n`;
    }
    if (selectedGem) {
      message += `Gem: ${selectedGem.name || "-"}\n`;
    }
    if (withUpload) {
      message +=
        "Custom Design Image: Yes (I will attach the reference photo in this chat)\n";
    }

    window.open(
      `https://wa.me/94759627589?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  // Gem filter logic
  const uniqueGemTypes = useMemo(
    () => [...new Set(gems.map((g) => g.name))],
    [gems],
  );
  const uniqueGemColors = useMemo(
    () => [...new Set(gems.map((g) => g.color))],
    [gems],
  );
  const uniqueGemOrigins = useMemo(
    () => [...new Set(gems.map((g) => g.origin))],
    [gems],
  );

  const filteredGems = useMemo(() => {
    let result = gems;
    if (gemSearch) {
      const searchLower = gemSearch.toLowerCase();
      result = result.filter(
        (g) =>
          (g.name && g.name.toLowerCase().includes(searchLower)) ||
          (g.color && g.color.toLowerCase().includes(searchLower)) ||
          (g.origin && g.origin.toLowerCase().includes(searchLower)),
      );
    }
    if (gemType) result = result.filter((g) => g.name === gemType);
    if (gemColor) result = result.filter((g) => g.color === gemColor);
    if (gemOrigin) result = result.filter((g) => g.origin === gemOrigin);
    return result;
  }, [gems, gemSearch, gemType, gemColor, gemOrigin]);

  // Email modal state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailForm, setEmailForm] = useState({
    fullName: "",
    address: "",
    mobile: "",
    details: "",
  });
  const [emailSent, setEmailSent] = useState(false);

  const handleEmailInput = (e) =>
    setEmailForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSendEmail = () => {
    let body = `Jewelry Customization Request\n\nFull Name: ${emailForm.fullName}\nShipping Address: ${emailForm.address}\nMobile Number: ${emailForm.mobile}\nCategory: ${displayCategory}\n`;

    if (name) {
      body += `Jewelry: ${name}\n`;
    }

    const activeStyle = getCurrentStyleValue() || customStyle;
    if (activeStyle) {
      body += `${displayCategory} Style: ${activeStyle}\n`;
    }

    const activeSize = getCurrentSizeValue();
    if (activeSize) {
      body += `${displayCategory} Size: ${activeSize} (${getCurrentSizeType()})\n`;
    }

    body += `Metal Type: ${material || "-"}`;

    if (material === "Gold" && goldType) {
      body += `\nGold Type: ${goldType}\nPurity: ${purity}`;
    }

    if (selectedGem) {
      body += `\nGem: ${selectedGem.name}`;
    }

    if (hasReferenceImage) {
      body += `\nCustom Design Image: Reference photo attached/available`;
    }

    body += `\nOther Details: ${emailForm.details}`;

    const subject = encodeURIComponent("Custom Jewelry Request");
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=contact@luxirisgems.com&su=${subject}&body=${encodeURIComponent(
      body,
    )}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setEmailSent(true);
  };

  const hasStandardCategory = [
    "Rings",
    "Necklace",
    "Bracelet",
    "Earings",
    "Earrings",
  ].includes(category);

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] py-10 px-4 sm:px-6 lg:px-8 relative">
      {/* Subtle background pattern - Champagne Gold dots */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Page Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-2">
            Bespoke Studio
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#f7f3eb] font-bold">
            Create Your <span className="text-[#e5c789]">Custom Jewellery</span>
          </h1>
          <div className="w-20 h-0.5 bg-[#e5c789]/70 mx-auto mt-4" />
        </div>

        {/* ================= 2-COLUMN STUDIO LAYOUT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Customization Controls & Custom Upload (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Selected Base Jewellery, Category Switcher & Gemstone CTA */}
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-7 shadow-2xl space-y-5">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {image && (
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-[#e5c789]/30 bg-black shadow-xl shrink-0">
                    <img
                      src={image}
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex-1 text-center sm:text-left space-y-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.25em] text-[#8a857d] font-medium">
                      Base Selection
                    </p>
                    <h2 className="font-serif text-2xl text-[#f7f3eb] font-semibold">
                      Selected{" "}
                      <span className="text-[#e5c789]">{displayCategory}</span>
                    </h2>
                    {name && (
                      <p className="text-xs text-[#c9c4ba] mt-0.5">{name}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    className="cursor-pointer w-full sm:w-auto px-6 py-3 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.02] active:scale-[0.98]"
                    onClick={() => setShowGemModal(true)}
                  >
                    {selectedGem
                      ? "✦ Change Selected Gem"
                      : "✦ Customize Gem for Jewellery"}
                  </button>
                </div>
              </div>

              {/* Category Switcher (shown when opened directly without a locked product category) */}
              {!initialCategory && (
                <div className="pt-4 border-t border-[#e5c789]/15">
                  <p className="text-[11px] uppercase tracking-wider text-[#8a857d] font-medium mb-2.5 text-center sm:text-left">
                    Choose Jewellery Type:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {categoryChoices.map((cat) => {
                      const isActive = category === cat.value;
                      return (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => setCategory(cat.value)}
                          className={`cursor-pointer py-2 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                            isActive
                              ? "bg-[#e5c789]/15 border-[#e5c789] text-[#e5c789]"
                              : "bg-[#141311] border-[#e5c789]/20 text-[#c9c4ba] hover:border-[#e5c789]/50 hover:text-[#f7f3eb]"
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Jewelry Customization Form Card */}
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="border-b border-[#e5c789]/15 pb-4 flex items-center justify-between">
                <h3 className="font-serif text-xl sm:text-2xl text-[#f7f3eb] font-bold">
                  {displayCategory}{" "}
                  <span className="text-[#e5c789]">Customization</span>
                </h3>
                <span className="text-[10px] uppercase tracking-widest text-[#e5c789] bg-[#e5c789]/10 border border-[#e5c789]/25 px-3 py-1 rounded-full">
                  Specifications
                </span>
              </div>

              {/* Style Selection */}
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                  {displayCategory} Style
                </label>
                {hasStandardCategory ? (
                  <>
                    <select
                      className="cursor-pointer w-full bg-[#141311] border border-[#e5c789]/25 rounded-xl px-4 py-3 text-sm text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] transition-colors"
                      style={{ colorScheme: "dark" }}
                      value={getCurrentStyleValue()}
                      onChange={(e) => setStyleValue(e.target.value)}
                    >
                      <option value="" className="bg-[#0b0b0d] text-[#8a857d]">
                        Select {displayCategory} Style
                      </option>
                      {getStyleOptions().map((style) => (
                        <option
                          key={style}
                          value={style}
                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                        >
                          {style}
                        </option>
                      ))}
                    </select>

                    {/* Add custom style input */}
                    <div className="pt-1 space-y-1.5">
                      <label className="block text-[11px] uppercase tracking-wider font-medium text-[#8a857d]">
                        Or enter custom style:
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#141311] border border-[#e5c789]/25 rounded-xl px-4 py-3 text-sm text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789] transition-colors"
                        value={customStyle}
                        onChange={(e) => setCustomStyle(e.target.value)}
                        placeholder={`Enter custom ${displayCategory.toLowerCase()} style`}
                      />
                    </div>
                  </>
                ) : (
                  <input
                    type="text"
                    className="w-full bg-[#141311] border border-[#e5c789]/25 rounded-xl px-4 py-3 text-sm text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789] transition-colors"
                    value={customStyle}
                    onChange={(e) => setCustomStyle(e.target.value)}
                    placeholder={`Enter ${displayCategory.toLowerCase()} style`}
                  />
                )}
              </div>

              {/* Size Selection */}
              {hasStandardCategory && (
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                    {displayCategory} Size
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <select
                        className="cursor-pointer w-full bg-[#141311] border border-[#e5c789]/25 rounded-xl px-4 py-3 text-sm text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] transition-colors"
                        style={{ colorScheme: "dark" }}
                        value={getCurrentSizeValue()}
                        onChange={(e) => setSizeValue(e.target.value)}
                      >
                        <option
                          value=""
                          className="bg-[#0b0b0d] text-[#8a857d]"
                        >
                          Select Size
                        </option>
                        {getSizeOptions()[getCurrentSizeType()]?.map((size) => (
                          <option
                            key={size}
                            value={size}
                            className="bg-[#0b0b0d] text-[#f7f3eb]"
                          >
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="w-24 sm:w-28">
                      <select
                        className="cursor-pointer w-full bg-[#141311] border border-[#e5c789]/25 rounded-xl px-3 py-3 text-sm text-[#e5c789] font-medium focus:outline-none focus:border-[#e5c789] transition-colors"
                        style={{ colorScheme: "dark" }}
                        value={getCurrentSizeType()}
                        onChange={(e) => {
                          setSizeType(e.target.value);
                          setSizeValue("");
                        }}
                      >
                        <option
                          value="US"
                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                        >
                          US
                        </option>
                        <option
                          value="UK"
                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                        >
                          UK
                        </option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Metal Type */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                  Metal Type
                </label>
                <select
                  className="cursor-pointer w-full bg-[#141311] border border-[#e5c789]/25 rounded-xl px-4 py-3 text-sm text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] transition-colors"
                  style={{ colorScheme: "dark" }}
                  value={material}
                  onChange={(e) => {
                    setMaterial(e.target.value);
                    setGoldType("");
                    setPurity("18K");
                  }}
                >
                  <option value="" className="bg-[#0b0b0d] text-[#8a857d]">
                    Select Metal Type
                  </option>
                  {materialOptions.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-[#0b0b0d] text-[#f7f3eb]"
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Gold Type & Purity - Conditional Grid */}
              {material === "Gold" && (
                <div
                  className={`grid grid-cols-1 ${
                    goldType ? "sm:grid-cols-2" : "sm:grid-cols-1"
                  } gap-4 p-4 rounded-xl bg-[#e5c789]/5 border border-[#e5c789]/25`}
                >
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#e5c789]">
                      Gold Type{" "}
                      <span className="text-[10px] text-[#8a857d] normal-case">
                        (Required)
                      </span>
                    </label>
                    <select
                      className="cursor-pointer w-full bg-black border border-[#e5c789]/30 rounded-xl px-3.5 py-2.5 text-sm text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] transition-colors"
                      style={{ colorScheme: "dark" }}
                      value={goldType}
                      onChange={(e) => setGoldType(e.target.value)}
                    >
                      <option value="" className="bg-[#0b0b0d] text-[#8a857d]">
                        Select Gold Type
                      </option>
                      {goldTypes.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[#0b0b0d] text-[#f7f3eb]"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {goldType && (
                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-wider font-medium text-[#e5c789]">
                        Purity{" "}
                        <span className="text-[10px] text-[#8a857d] normal-case">
                          (Required)
                        </span>
                      </label>
                      <select
                        className="cursor-pointer w-full bg-black border border-[#e5c789]/30 rounded-xl px-3.5 py-2.5 text-sm text-[#f7f3eb] focus:outline-none focus:border-[#e5c789] transition-colors"
                        style={{ colorScheme: "dark" }}
                        value={purity}
                        onChange={(e) => setPurity(e.target.value)}
                      >
                        <option
                          value=""
                          className="bg-[#0b0b0d] text-[#8a857d]"
                        >
                          Select Purity
                        </option>
                        {purityOptions.map((purityOpt) => (
                          <option
                            key={purityOpt}
                            value={purityOpt}
                            className="bg-[#0b0b0d] text-[#f7f3eb]"
                          >
                            {purityOpt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3. Custom Design Reference Confirmation Section */}
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl space-y-5">
              <div>
                <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium mb-1">
                  Custom Reference (Optional)
                </p>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#f7f3eb]">
                  Have Your Own Dream Design?
                </h3>
                <p className="text-xs sm:text-sm text-[#c9c4ba] mt-1">
                  Our master artisans can craft a bespoke piece inspired by your
                  own photo or sketch.
                </p>
              </div>

              {/* Large Interactive Checkbox Card */}
              <label
                className={`cursor-pointer flex items-center gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 select-none ${
                  hasReferenceImage
                    ? "bg-[#e5c789]/10 border-[#e5c789] shadow-[0_0_20px_rgba(229,199,137,0.12)]"
                    : "bg-[#141311] border-[#e5c789]/25 hover:border-[#e5c789]/55"
                }`}
              >
                <input
                  type="checkbox"
                  checked={hasReferenceImage}
                  onChange={(e) => setHasReferenceImage(e.target.checked)}
                  className="sr-only"
                />

                {/* Custom Large Checkbox Indicator */}
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 border ${
                    hasReferenceImage
                      ? "bg-[#e5c789] border-[#e5c789] text-black scale-105"
                      : "bg-black border-[#e5c789]/40 text-transparent"
                  }`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#f7f3eb]">
                    Yes, I have a reference design image to share
                  </p>
                  <p className="text-xs text-[#8a857d] mt-0.5">
                    Tick this option to let our team know you will attach a
                    photo with your inquiry
                  </p>
                </div>
              </label>

              {/* Clear Attachment Instructions (Shown when ticked) */}
              {hasReferenceImage && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 space-y-1.5">
                    <p className="text-xs font-semibold text-[#e5c789] flex items-center gap-2">
                      <span>●</span> Ordering via WhatsApp
                    </p>
                    <p className="text-[11px] text-[#c9c4ba] leading-relaxed">
                      Click{" "}
                      <strong className="text-[#f7f3eb]">
                        Contact Via WhatsApp
                      </strong>
                      , then attach and send your design photo directly in the
                      WhatsApp chat.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 space-y-1.5">
                    <p className="text-xs font-semibold text-[#e5c789] flex items-center gap-2">
                      <span>●</span> Ordering via Email
                    </p>
                    <p className="text-[11px] text-[#c9c4ba] leading-relaxed">
                      Click{" "}
                      <strong className="text-[#f7f3eb]">
                        Request via Email
                      </strong>
                      , then attach your photo inside your email app before
                      sending.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Design Preview, Summary & Checkout (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/25 p-6 sm:p-8 shadow-2xl space-y-6">
              {/* Preview Section Header */}
              <div className="flex items-center justify-between border-b border-[#e5c789]/15 pb-4">
                <h3 className="font-serif text-xl text-[#f7f3eb] font-bold">
                  Preview Your <span className="text-[#e5c789]">Design</span>
                </h3>
                <span className="text-[10px] bg-[#e5c789]/15 text-[#e5c789] px-2.5 py-0.5 rounded-full font-medium uppercase tracking-wider">
                  Studio View
                </span>
              </div>

              {/* Visual Pairing Box (Jewellery + Gem) */}
              <div className="w-full min-h-[190px] bg-[#141311] rounded-2xl border border-[#e5c789]/15 p-5 flex items-center justify-center">
                {!image && !selectedGem ? (
                  <div className="text-center py-4">
                    <div className="w-12 h-12 rounded-full bg-[#e5c789]/10 border border-[#e5c789]/25 flex items-center justify-center mx-auto mb-3 text-[#e5c789]">
                      ✦
                    </div>
                    <p className="text-xs text-[#8a857d] max-w-[210px] mx-auto">
                      Select a gemstone to preview your custom jewellery pairing
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-4 sm:gap-5 w-full">
                    {/* Jewellery Image */}
                    {image && (
                      <div className="text-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-black border border-[#e5c789]/25 overflow-hidden p-1 shadow-lg">
                          <img
                            src={image}
                            alt={name}
                            className="w-full h-full object-contain rounded-lg"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-[#8a857d] mt-2 block">
                          Jewellery
                        </span>
                      </div>
                    )}

                    {/* Combined Center Connector */}
                    {image && selectedGem && (
                      <div className="flex flex-col items-center shrink-0">
                        <div className="w-10 h-10 rounded-full bg-[#e5c789]/15 border border-[#e5c789]/50 flex items-center justify-center text-[#e5c789] shadow-[0_0_15px_rgba(229,199,137,0.2)]">
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Selected Gem Image */}
                    {selectedGem && getGemImageUrl(selectedGem) && (
                      <div className="text-center">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-black border-2 border-[#e5c789]/40 overflow-hidden p-1 shadow-lg">
                          <img
                            src={getGemImageUrl(selectedGem)}
                            alt={selectedGem.name}
                            className="w-full h-full object-cover rounded-full"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-[#e5c789] mt-2 block">
                          Selected Gem
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Selected Gem Details */}
              {selectedGem && (
                <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/25 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#e5c789]/15 pb-2.5">
                    <h4 className="font-serif text-sm font-bold text-[#e5c789]">
                      Selected Gemstone
                    </h4>
                    <span className="w-5 h-5 rounded-full bg-[#e5c789] text-black flex items-center justify-center">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {getGemImageUrl(selectedGem) && (
                      <img
                        src={getGemImageUrl(selectedGem)}
                        alt={selectedGem.name}
                        className="w-16 h-16 object-cover rounded-xl border border-[#e5c789]/25 shrink-0"
                        onError={(e) => {
                          e.target.src = "/images/placeholder.svg";
                        }}
                      />
                    )}
                    <div className="space-y-1 text-xs">
                      <div className="font-serif text-base font-semibold text-[#f7f3eb]">
                        {selectedGem.name}
                      </div>
                      <div className="text-[#c9c4ba]">
                        Color:{" "}
                        <span className="text-[#f7f3eb] capitalize">
                          {selectedGem.color}
                        </span>
                      </div>
                      <div className="text-[#c9c4ba]">
                        Carat:{" "}
                        <span className="text-[#f7f3eb]">
                          {selectedGem.caratWeight ||
                            selectedGem.carats ||
                            selectedGem.specs?.caratWeight ||
                            "N/A"}
                        </span>
                      </div>
                      <div className="text-[#c9c4ba]">
                        Origin:{" "}
                        <span className="text-[#f7f3eb] capitalize">
                          {selectedGem.origin}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Summary of Selected Options */}
              <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/15 space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#e5c789] border-b border-[#e5c789]/15 pb-2">
                  Selected Specifications
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#8a857d]">Category:</span>
                    <span className="font-medium text-[#f7f3eb] text-right">
                      {displayCategory}
                    </span>
                  </div>
                  {(getCurrentStyleValue() || customStyle) && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8a857d]">
                        {displayCategory} Style:
                      </span>
                      <span className="font-medium text-[#f7f3eb] text-right">
                        {getCurrentStyleValue() || customStyle}
                      </span>
                    </div>
                  )}
                  {getCurrentSizeValue() && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8a857d]">
                        {displayCategory} Size:
                      </span>
                      <span className="font-medium text-[#f7f3eb] text-right">
                        {getCurrentSizeValue()} ({getCurrentSizeType()})
                      </span>
                    </div>
                  )}
                  {material && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8a857d]">Metal Type:</span>
                      <span className="font-medium text-[#f7f3eb] text-right">
                        {material}
                      </span>
                    </div>
                  )}
                  {material === "Gold" && goldType && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8a857d]">Gold Type:</span>
                      <span className="font-medium text-[#f7f3eb] text-right">
                        {goldType}
                      </span>
                    </div>
                  )}
                  {material === "Gold" && goldType && purity && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8a857d]">Purity:</span>
                      <span className="font-medium text-[#e5c789] text-right">
                        {purity}
                      </span>
                    </div>
                  )}
                  {hasReferenceImage && (
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8a857d]">Reference Image:</span>
                      <span className="font-medium text-[#e5c789] text-right">
                        Will attach in chat/email
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Single Clean Consultation Buttons Set */}
              <div className="space-y-3 pt-2 border-t border-[#e5c789]/15">
                <button
                  type="button"
                  onClick={() => handleRequestViaWhatsApp(hasReferenceImage)}
                  className="cursor-pointer w-full py-3.5 px-5 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2.5"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                  <span>Contact Via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowEmailModal(true)}
                  className="cursor-pointer w-full py-3.5 px-5 rounded-full bg-[#141311] border border-[#e5c789]/35 hover:border-[#e5c789] text-[#e5c789] hover:bg-[#e5c789]/10 font-semibold text-xs tracking-widest uppercase transition-all duration-300"
                >
                  Request via Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= GEM SELECTION MODAL ================= */}
      {showGemModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-3xl relative text-[#f7f3eb]">
            <button
              type="button"
              className="cursor-pointer absolute top-4 right-4 w-8 h-8 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#c9c4ba] hover:text-[#e5c789] flex items-center justify-center transition-colors"
              onClick={() => setShowGemModal(false)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="mb-6">
              <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium mb-1">
                Gemstone Vault
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#f7f3eb]">
                Select a <span className="text-[#e5c789]">Gem</span> for Your
                Piece
              </h3>
            </div>

            {/* Gem Collection Filter Section */}
            <div className="mb-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <input
                type="text"
                className="bg-[#141311] border border-[#e5c789]/25 rounded-xl px-3.5 py-2.5 text-xs text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789]"
                placeholder="Search name, color..."
                value={gemSearch}
                onChange={(e) => setGemSearch(e.target.value)}
              />
              <select
                className="cursor-pointer bg-[#141311] border border-[#e5c789]/25 rounded-xl px-3 py-2.5 text-xs text-[#f7f3eb] focus:outline-none focus:border-[#e5c789]"
                style={{ colorScheme: "dark" }}
                value={gemType}
                onChange={(e) => setGemType(e.target.value)}
              >
                <option value="" className="bg-[#0b0b0d]">
                  All Types
                </option>
                {uniqueGemTypes.map((type) => (
                  <option key={type} value={type} className="bg-[#0b0b0d]">
                    {type}
                  </option>
                ))}
              </select>
              <select
                className="cursor-pointer bg-[#141311] border border-[#e5c789]/25 rounded-xl px-3 py-2.5 text-xs text-[#f7f3eb] focus:outline-none focus:border-[#e5c789]"
                style={{ colorScheme: "dark" }}
                value={gemColor}
                onChange={(e) => setGemColor(e.target.value)}
              >
                <option value="" className="bg-[#0b0b0d]">
                  All Colors
                </option>
                {uniqueGemColors.map((color) => (
                  <option key={color} value={color} className="bg-[#0b0b0d]">
                    {color}
                  </option>
                ))}
              </select>
              <select
                className="cursor-pointer bg-[#141311] border border-[#e5c789]/25 rounded-xl px-3 py-2.5 text-xs text-[#f7f3eb] focus:outline-none focus:border-[#e5c789]"
                style={{ colorScheme: "dark" }}
                value={gemOrigin}
                onChange={(e) => setGemOrigin(e.target.value)}
              >
                <option value="" className="bg-[#0b0b0d]">
                  All Origins
                </option>
                {uniqueGemOrigins.map((origin) => (
                  <option key={origin} value={origin} className="bg-[#0b0b0d]">
                    {origin}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtered Gems Output */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-80 overflow-y-auto pr-1 mb-6">
              {filteredGems.length === 0 && (
                <div className="col-span-full text-center py-8 text-[#8a857d] text-sm">
                  No gems found matching your filters.
                </div>
              )}
              {filteredGems.map((gem) => (
                <div
                  key={gem.id}
                  className={`rounded-xl p-4 flex flex-col items-center cursor-pointer transition-all duration-200 border ${
                    selectedGem && selectedGem.id === gem.id
                      ? "border-[#e5c789] bg-[#e5c789]/10 shadow-[0_0_20px_rgba(229,199,137,0.15)]"
                      : "border-[#e5c789]/15 bg-[#141311] hover:border-[#e5c789]/45"
                  }`}
                  onClick={() => setSelectedGem(gem)}
                >
                  <div className="relative mb-2.5">
                    <img
                      src={getGemImageUrl(gem)}
                      alt={gem.name}
                      className="w-16 h-16 object-cover rounded-lg border border-[#e5c789]/20"
                      onError={(e) => {
                        e.target.src = "/images/placeholder.svg";
                      }}
                    />
                    {selectedGem && selectedGem.id === gem.id && (
                      <div className="absolute -top-1.5 -right-1.5 bg-[#e5c789] text-black rounded-full w-5 h-5 flex items-center justify-center shadow">
                        <svg
                          className="w-3 h-3"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="font-serif font-semibold text-sm text-[#f7f3eb] mb-1 text-center">
                    {gem.name}
                  </div>
                  <div className="text-[11px] text-[#c9c4ba] capitalize">
                    {gem.color}
                  </div>
                  <div className="text-[11px] text-[#8a857d] capitalize">
                    {gem.origin}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="cursor-pointer w-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full px-6 py-3.5 disabled:opacity-40 transition-all shadow-lg"
              disabled={!selectedGem}
              onClick={() => {
                window.sessionStorage.setItem(
                  "selectedGemForCustom",
                  JSON.stringify(selectedGem),
                );
                window.sessionStorage.removeItem("returnToGemModal");
                setShowGemModal(false);
              }}
            >
              Continue Customization with Selected Gem
            </button>
          </div>
        </div>
      )}

      {/* ================= EMAIL MODAL ================= */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md relative text-[#f7f3eb]">
            <button
              type="button"
              className="cursor-pointer absolute top-4 right-4 w-8 h-8 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#c9c4ba] hover:text-[#e5c789] flex items-center justify-center transition-colors"
              onClick={() => setShowEmailModal(false)}
              aria-label="Close modal"
            >
              &#10005;
            </button>

            <div className="text-center mb-6">
              <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium mb-1">
                Bespoke Consultation
              </p>
              <h3 className="font-serif text-xl font-bold text-[#f7f3eb]">
                Request via <span className="text-[#e5c789]">Email</span>
              </h3>
            </div>

            <div className="space-y-3">
              <input
                name="fullName"
                value={emailForm.fullName}
                onChange={handleEmailInput}
                placeholder="Full Name"
                className="w-full text-sm p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789]"
              />
              <input
                name="address"
                value={emailForm.address}
                onChange={handleEmailInput}
                placeholder="Shipping Address"
                className="w-full text-sm p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789]"
              />
              <input
                name="mobile"
                value={emailForm.mobile}
                onChange={handleEmailInput}
                placeholder="Mobile Number"
                className="w-full text-sm p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789]"
              />
              <textarea
                name="details"
                value={emailForm.details}
                onChange={handleEmailInput}
                placeholder="Other Jewelry Details"
                className="w-full text-sm p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] focus:outline-none focus:border-[#e5c789] resize-y"
                rows={3}
              />
            </div>

            <p className="text-[11px] text-[#8a857d] mt-3 mb-5 text-center">
              All gem & customization details will be included automatically.
            </p>

            <button
              type="button"
              className="cursor-pointer w-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full transition-all duration-300 shadow-lg"
              onClick={handleSendEmail}
            >
              Send Email Request
            </button>

            {emailSent && (
              <div className="mt-4 p-3 rounded-xl bg-[#e5c789]/10 border border-[#e5c789]/25 text-[#e5c789] text-xs text-center">
                Email client opened. Please send the email to complete your
                request.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
