import React, { useState, useEffect } from "react";
import { Pencil, Trash2 } from "lucide-react";
import SpecController from "../../controllers/SpecController";
import SyncLoader from "../SyncLoader";
import { useToast } from "../Custom Alert/LuxuryToast";
import ConfirmModal from "../Custom Alert/ConfirmModal";

export default function AddJewelrySpecs() {
  const specController = new SpecController();

  const [types] = useState(["Ring", "Necklace", "Earrings", "Bracelet"]);
  const [selectedType, setSelectedType] = useState("");
  const [specs, setSpecs] = useState([]);
  const [specName, setSpecName] = useState("");
  const [specValue, setSpecValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Table & Pagination states
  const [savedSpecsList, setSavedSpecsList] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
  });

  // Edit Modal states
  const [editingDoc, setEditingDoc] = useState(null);
  const [editSpecs, setEditSpecs] = useState([]);
  const [editSpecName, setEditSpecName] = useState("");
  const [editSpecValue, setEditSpecValue] = useState("");

  // for custom alert
  const { showToast } = useToast();
  const [deleteSpecId, setDeleteSpecId] = useState(null);

  const quickSpecSuggestions = [
    "Size",
    "Material",
    "Purity",
    "Weight",
    "Finish",
    "Stone Cut",
  ];

  useEffect(() => {
    fetchAllSpecs(1);
  }, []);

  // Load existing specs when selecting a type
  useEffect(() => {
    if (!selectedType) return;
    setStatusMessage(null);
    const loadTypeSpecs = async () => {
      try {
        const existing = await specController.getSpecsByType(selectedType);
        setSpecs(existing?.specs || []);
      } catch (err) {
        console.error("Error loading type specs:", err);
        setSpecs([]);
      }
    };
    loadTypeSpecs();
  }, [selectedType]);

  const fetchAllSpecs = async (targetPage = page) => {
    const pageNum = typeof targetPage === "number" ? targetPage : page;
    try {
      setIsLoading(true);
      const { specsList, pagination: pag } =
        await specController.fetchSpecsPaginated(pageNum, 5);
      setSavedSpecsList(specsList || []);
      setPagination(pag);
      setPage(pag.page);
    } catch (err) {
      console.error("Error fetching specs:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSpec = () => {
    const errors = specController.validateSpecEntry(specName, specValue, specs);
    if (errors.length > 0) {
      showToast(errors.join("\n"), "error");
      return;
    }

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

    const errors = specController.validateSpecData(selectedType, specs);
    if (errors.length > 0) {
      showToast("Validation errors:\n" + errors.join("\n"), "error");
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    try {
      await specController.saveSpecs(selectedType, specs);
      showToast(
        `Specifications for ${selectedType} saved successfully!`,
        "success",
      );
      resetSpecForm();
      await fetchAllSpecs(1);
    } catch (err) {
      showToast("Error saving specifications: " + err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const resetSpecForm = () => {
    setSelectedType("");
    setSpecs([]);
    setSpecName("");
    setSpecValue("");
  };

  // Edit Modal handlers
  const openEditModal = (doc) => {
    setEditingDoc(doc);
    setEditSpecs(doc.specs ? [...doc.specs] : []);
    setEditSpecName("");
    setEditSpecValue("");
  };

  const handleAddEditSpec = () => {
    const errors = specController.validateSpecEntry(
      editSpecName,
      editSpecValue,
      editSpecs,
    );
    if (errors.length > 0) {
      showToast(errors.join("\n"), "error");
      return;
    }

    setEditSpecs((prev) => [
      ...prev,
      { name: editSpecName.trim(), value: editSpecValue.trim() },
    ]);
    setEditSpecName("");
    setEditSpecValue("");
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    const errors = specController.validateSpecData(editingDoc?.type, editSpecs);
    if (errors.length > 0) {
      showToast("Validation errors:\n" + errors.join("\n"), "error");
      return;
    }

    try {
      setIsLoading(true);
      await specController.updateSpecs(
        editingDoc.id,
        editingDoc.type,
        editSpecs,
      );
      showToast("Specifications updated successfully!", "success");
      setEditingDoc(null);
      await fetchAllSpecs(page);
    } catch (err) {
      showToast("Error updating specifications: " + err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id) => {
    setDeleteSpecId(id);
  };

  const confirmDelete = async () => {
    const id = deleteSpecId;
    setDeleteSpecId(null);
    if (!id) return;

    try {
      setIsLoading(true);
      await specController.deleteSpecs(id);
      showToast("Specifications deleted successfully!", "success");
      const targetPage =
        savedSpecsList.length === 1 && page > 1 ? page - 1 : page;
      await fetchAllSpecs(targetPage);
    } catch (err) {
      showToast("Error deleting specifications: " + err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] relative pb-16">
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Specifications Builder Form */}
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
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                  1. Select Jewelry Type{" "}
                  <span className="text-[#e5c789]">*</span>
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

              <div className="p-5 rounded-2xl bg-[#141311] border border-[#e5c789]/15 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                    2. Add Specification Entry
                  </label>
                  <span className="text-[10px] text-[#8a857d]">
                    Press Enter or click + Add
                  </span>
                </div>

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
                      No specifications added yet. Enter a name and value above
                      to build the list.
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

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading || !selectedType || specs.length === 0}
                  className="cursor-pointer w-full py-3.5 bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-40 disabled:pointer-events-none text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2.5"
                >
                  {isLoading && (
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-black border-t-transparent" />
                  )}
                  <span>✦ SAVE SPECIFICATIONS</span>
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: Live Spec Sheet Preview */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-8">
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
                    {selectedType
                      ? `${selectedType} Specifications`
                      : "Select a Type"}
                  </h3>
                </div>

                {specs.length === 0 ? (
                  <div className="py-8 text-center">
                    <span className="text-2xl text-[#e5c789]/40 block mb-2">
                      ✦
                    </span>
                    <p className="text-xs text-[#8a857d]">
                      Added attributes will preview here in real time
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#e5c789]/10">
                    {specs.map((spec, i) => (
                      <div
                        key={i}
                        className="py-2.5 flex items-center justify-between gap-4 text-xs"
                      >
                        <span className="text-[#8a857d] font-medium">
                          {spec.name}
                        </span>
                        <span className="text-[#f7f3eb] font-semibold text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#141311] rounded-2xl border border-[#e5c789]/15 p-5 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#e5c789] flex items-center gap-2">
                <span>✦</span> Specification Guidelines
              </p>
              <ul className="text-xs text-[#c9c4ba] space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>
                    Separate multiple dropdown options with commas (e.g.,{" "}
                    <em>6, 7, 8, 9</em>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>
                    Keep attribute names consistent across similar jewelry
                    categories.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>
                    Verify values in the Live Spec Sheet before saving to the
                    database.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* SAVED SPECIFICATIONS TABLE + PAGINATION */}
        <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-[#e5c789]/15">
            <div>
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Saved Attributes
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#f7f3eb]">
                Jewelry <span className="text-[#e5c789]">Specifications</span> (
                {pagination.total})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => fetchAllSpecs(page)}
              disabled={isLoading}
              className="cursor-pointer px-4 py-2 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black text-xs font-semibold tracking-wider uppercase transition-all"
            >
              Refresh
            </button>
          </div>

          {savedSpecsList.length === 0 ? (
            <div className="text-center py-12 bg-[#141311] rounded-xl border border-[#e5c789]/15">
              <p className="text-[#c9c4ba] text-sm">
                No specifications configured yet. Select a type above and save.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#e5c789]/15">
              <table className="w-full text-left text-sm text-[#c9c4ba]">
                <thead className="bg-[#141311] text-[#e5c789] text-xs uppercase tracking-wider border-b border-[#e5c789]/15">
                  <tr>
                    <th className="p-3.5">Jewelry Type</th>
                    <th className="p-3.5">Specifications</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5c789]/10">
                  {savedSpecsList.map((doc) => (
                    <tr
                      key={doc.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-3.5 font-semibold text-[#f7f3eb] whitespace-nowrap">
                        {doc.type}
                      </td>
                      <td className="p-3.5">
                        <div className="flex flex-wrap gap-2">
                          {(doc.specs || []).map((s, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-lg bg-[#141311] border border-[#e5c789]/25 text-xs"
                            >
                              <span className="text-[#e5c789] font-medium">
                                {s.name}:
                              </span>{" "}
                              <span className="text-[#f7f3eb]">{s.value}</span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => openEditModal(doc)}
                          className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e5c789]/10 hover:bg-[#e5c789]/20 text-[#e5c789] border border-[#e5c789]/25 hover:border-[#e5c789] text-xs transition-all mr-2"
                        >
                          <Pencil size={14} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id)}
                          className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/40 text-xs transition-all"
                        >
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#e5c789]/15">
              <p className="text-xs text-[#8a857d]">
                Page{" "}
                <span className="text-[#e5c789] font-semibold">
                  {pagination.page}
                </span>{" "}
                of{" "}
                <span className="text-[#f7f3eb]">{pagination.totalPages}</span>{" "}
                ({pagination.total} total)
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchAllSpecs(page - 1)}
                  disabled={page <= 1 || isLoading}
                  className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => fetchAllSpecs(page + 1)}
                  disabled={page >= pagination.totalPages || isLoading}
                  className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* EDIT SPECS MODAL */}
      {editingDoc && (
        <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl w-full max-w-lg p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#e5c789]/15">
              <h2 className="font-serif text-xl font-bold text-[#f7f3eb]">
                Edit <span className="text-[#e5c789]">{editingDoc.type}</span>{" "}
                Specs
              </h2>
              <button
                type="button"
                onClick={() => setEditingDoc(null)}
                className="cursor-pointer w-8 h-8 rounded-full bg-[#141311] border border-[#e5c789]/25 text-[#c9c4ba] hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div className="grid grid-cols-12 gap-2">
                <input
                  type="text"
                  placeholder="Spec Name"
                  value={editSpecName}
                  onChange={(e) => setEditSpecName(e.target.value)}
                  className="col-span-5 p-2.5 bg-[#141311] border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-xs focus:outline-none focus:border-[#e5c789]"
                />
                <input
                  type="text"
                  placeholder="Values"
                  value={editSpecValue}
                  onChange={(e) => setEditSpecValue(e.target.value)}
                  className="col-span-5 p-2.5 bg-[#141311] border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-xs focus:outline-none focus:border-[#e5c789]"
                />
                <button
                  type="button"
                  onClick={handleAddEditSpec}
                  className="col-span-2 cursor-pointer rounded-lg bg-[#e5c789]/20 hover:bg-[#e5c789] text-[#e5c789] hover:text-black text-xs font-semibold"
                >
                  + Add
                </button>
              </div>

              <ul className="space-y-2 max-h-56 overflow-y-auto">
                {editSpecs.map((s, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#141311] border border-[#e5c789]/20 text-xs"
                  >
                    <span>
                      <strong className="text-[#e5c789]">{s.name}:</strong>{" "}
                      {s.value}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditSpecs((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="cursor-pointer text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#e5c789]/15">
                <button
                  type="button"
                  onClick={() => setEditingDoc(null)}
                  className="cursor-pointer px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[#c9c4ba] text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="cursor-pointer px-6 py-2 rounded-full bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs uppercase"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LUXURY CONFIRM MODAL */}
      <ConfirmModal
        isOpen={Boolean(deleteSpecId)}
        title="Delete Specifications"
        message="Are you sure you want to delete these specifications? This action cannot be undone."
        onConfirm={confirmDelete}
        onClose={() => setDeleteSpecId(null)}
      />

      {/* Luxury Compact Gem Burst Loader */}
      <SyncLoader isLoading={isLoading} />
    </div>
  );
}
