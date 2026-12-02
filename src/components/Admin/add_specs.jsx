import React, { useState, useEffect } from "react";

export default function AddJewelrySpecs() {
  const [types, setTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [specs, setSpecs] = useState([]);
  const [specName, setSpecName] = useState("");
  const [specValue, setSpecValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const quickSpecSuggestions = ["Size", "Material", "Purity", "Weight", "Finish", "Stone Cut"];

  // Fetch jewelry types from backend (or hardcode for now)
  useEffect(() => {
    // Example: fetch("/api/jewelry-type").then...
    setTypes(["Ring", "Necklace", "Earrings", "Bracelet"]);
  }, []);

  // Fetch existing specs for selected type
  useEffect(() => {
    if (!selectedType) return;
    // Example: fetch(`/api/specs?type=${selectedType}`).then...
    setSpecs([]); // Clear or load from backend
    setStatusMessage(null);
  }, [selectedType]);

  const handleAddSpec = () => {
    if (!specName.trim() || !specValue.trim()) return;
    setSpecs((prev) => [
      ...prev,
      { name: specName.trim(), value: specValue.trim() },
    ]);
    setSpecName("");
    setSpecValue("");
    setStatusMessage(null);
  };

  const handleRemoveSpec = (idx) => {
    setSpecs((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedType || specs.length === 0) {
      setStatusMessage({
        type: "error",
        text: "Please select a jewelry type and add at least one specification.",
      });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/specs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selectedType, specs }),
      });
      if (res.ok) {
        setStatusMessage({
          type: "success",
          text: `Specifications for ${selectedType} saved successfully!`,
        });
        setSpecs([]);
      } else {
        setStatusMessage({
          type: "error",
          text: "Failed to save specifications. Please try again.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving specifications.",
      });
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
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-1">
                Catalog Attributes
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
                Jewelry <span className="text-[#e5c789]">Specifications</span>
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
          {/* LEFT COLUMN: Specifications Builder Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl">
            <div className="mb-6 pb-4 border-b border-[#e5c789]/15">
              <h2 className="font-serif text-xl font-bold text-[#f7f3eb]">
                Configure Type Specifications
              </h2>
              <p className="text-xs text-[#8a857d] mt-1">
                Choose a jewelry type and define custom specification attributes
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Step 1: Jewelry Type Pill Selector */}
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                  1. Select Jewelry Type <span className="text-[#e5c789]">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {types.map((type) => {
                    const isSelected = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`cursor-pointer py-3 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 border ${
                          isSelected
                            ? "bg-[#e5c789] text-black border-[#e5c789] shadow-[0_0_18px_rgba(229,199,137,0.25)]"
                            : "bg-[#141311] text-[#c9c4ba] border-[#e5c789]/20 hover:border-[#e5c789]/55 hover:text-[#f7f3eb]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Add New Specification */}
              <div className="p-5 rounded-2xl bg-[#141311] border border-[#e5c789]/15 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                    2. Add Specification Entry
                  </label>
                  <span className="text-[10px] text-[#8a857d]">
                    Press Enter or click + Add
                  </span>
                </div>

                {/* Quick Suggestions */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#8a857d] mr-1">
                    Quick Fill:
                  </span>
                  {quickSpecSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSpecName(item)}
                      className={`cursor-pointer px-2.5 py-1 rounded-full text-[11px] border transition-colors ${
                        specName === item
                          ? "bg-[#e5c789]/20 border-[#e5c789] text-[#e5c789]"
                          : "bg-black border-[#e5c789]/20 text-[#8a857d] hover:text-[#f7f3eb] hover:border-[#e5c789]/50"
                      }`}
                    >
                      + {item}
                    </button>
                  ))}
                </div>

                {/* Inputs Row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                  <input
                    type="text"
                    placeholder="Spec Name (e.g. Size)"
                    value={specName}
                    onChange={(e) => setSpecName(e.target.value)}
                    className="sm:col-span-5 p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Values (e.g. 6, 7, 8)"
                    value={specValue}
                    onChange={(e) => setSpecValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSpec();
                      }
                    }}
                    className="sm:col-span-5 p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={handleAddSpec}
                    disabled={!specName.trim() || !specValue.trim()}
                    className="sm:col-span-2 cursor-pointer py-3 px-4 rounded-xl bg-[#e5c789]/15 hover:bg-[#e5c789] border border-[#e5c789]/40 text-[#e5c789] hover:text-black disabled:opacity-40 disabled:pointer-events-none font-semibold text-xs uppercase tracking-wider transition-all"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* Step 3: Current Specifications Queue */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                    Added Specifications ({specs.length})
                  </span>
                  {specs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSpecs([])}
                      className="cursor-pointer text-[11px] text-[#8a857d] hover:text-red-400 transition-colors"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {specs.length === 0 ? (
                  <div className="p-6 rounded-xl border border-dashed border-[#e5c789]/20 bg-[#141311]/50 text-center">
                    <p className="text-xs text-[#8a857d]">
                      No specifications added yet. Enter a name and value above to build the list.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {specs.map((spec, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#141311] border border-[#e5c789]/20 hover:border-[#e5c789]/45 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="px-2.5 py-1 rounded-lg bg-[#e5c789]/10 border border-[#e5c789]/25 text-[#e5c789] text-xs font-semibold shrink-0">
                            {spec.name}
                          </span>
                          <span className="text-sm text-[#f7f3eb] truncate">
                            {spec.value}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveSpec(idx)}
                          className="cursor-pointer px-2.5 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs transition-colors shrink-0"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Status Feedback Banner */}
              {statusMessage && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-medium text-center border ${
                    statusMessage.type === "success"
                      ? "bg-[#e5c789]/10 border-[#e5c789]/30 text-[#e5c789]"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading || !selectedType || specs.length === 0}
                  className="cursor-pointer w-full py-3.5 bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-40 disabled:pointer-events-none text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.01] active:scale-[0.99]"
                >
                  {isLoading ? "SAVING SPECIFICATIONS..." : "✦ SAVE SPECIFICATIONS"}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: Live Spec Sheet Preview & Guidelines (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-8">
            {/* Live Spec Sheet Preview */}
            <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#e5c789]/15">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#f7f3eb]">
                  Live Spec Sheet Preview
                </p>
                <span className="text-[10px] bg-[#e5c789]/15 text-[#e5c789] px-2.5 py-0.5 rounded-full font-medium">
                  {selectedType || "No Type"}
                </span>
              </div>

              <div className="rounded-xl bg-[#141311] border border-[#e5c789]/15 p-5 space-y-4">
                <div className="text-center border-b border-[#e5c789]/15 pb-3">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#e5c789]/80">
                    Luxiris Standards
                  </p>
                  <h3 className="font-serif text-lg font-bold text-[#f7f3eb] mt-1">
                    {selectedType ? `${selectedType} Specifications` : "Select a Type"}
                  </h3>
                </div>

                {specs.length === 0 ? (
                  <div className="py-8 text-center">
                    <span className="text-2xl text-[#e5c789]/40 block mb-2">✦</span>
                    <p className="text-xs text-[#8a857d]">
                      Added attributes will preview here in real time
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#e5c789]/10">
                    {specs.map((spec, i) => (
                      <div key={i} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                        <span className="text-[#8a857d] font-medium">{spec.name}</span>
                        <span className="text-[#f7f3eb] font-semibold text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Guidelines Card */}
            <div className="bg-[#141311] rounded-2xl border border-[#e5c789]/15 p-5 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#e5c789] flex items-center gap-2">
                <span>✦</span> Specification Guidelines
              </p>
              <ul className="text-xs text-[#c9c4ba] space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>Separate multiple dropdown options with commas (e.g., <em>6, 7, 8, 9</em>).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>Keep attribute names consistent across similar jewelry categories.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>Verify values in the Live Spec Sheet before saving to the database.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}