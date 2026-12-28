import React, { useState, useEffect } from "react";
import { Pencil, Trash2 } from "lucide-react";
import JewelryTypeController from "../../controllers/JewelryTypeController";
import SyncLoader from "../SyncLoader";
import { useToast } from "../Custom Alert/LuxuryToast";
import ConfirmModal from "../Custom Alert/ConfirmModal";

export default function AddJewelryType() {
  const jewelryTypeController = new JewelryTypeController();

  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Table & Pagination states
  const [typesList, setTypesList] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
  });

  // Edit Modal states
  const [editingType, setEditingType] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImageFile, setEditImageFile] = useState(null);
  const [editPreview, setEditPreview] = useState(null);

  // for custom alert
  const { showToast } = useToast();
  const [deleteTypeId, setDeleteTypeId] = useState(null);

  useEffect(() => {
    fetchTypes(1);
  }, []);

  // Fetch jewelry types with pagination
  const fetchTypes = async (targetPage = page) => {
    const pageNum = typeof targetPage === "number" ? targetPage : page;
    try {
      setIsLoading(true);
      const { types, pagination: pag } =
        await jewelryTypeController.fetchJewelryTypesPaginated(pageNum, 5);
      setTypesList(types || []);
      setPagination(pag);
      setPage(pag.page);
    } catch (err) {
      console.error("Error fetching jewelry types:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file || null);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  // Handle form submission for adding a new jewelry type
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = jewelryTypeController.validateJewelryTypeData(
      type,
      description,
      imageFile,
      true, // image is required for create
    );
    if (errors.length > 0) {
      showToast("Validation errors:\n" + errors.join("\n"), "error");
      return;
    }

    try {
      setIsLoading(true);
      await jewelryTypeController.addJewelryType(type, description, imageFile);
      showToast("Jewelry type added successfully!", "success");
      setType("");
      setDescription("");
      setImageFile(null);
      setPreview(null);
      await fetchTypes(1);
    } catch (err) {
      showToast("Error adding jewelry type: " + err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const openEditModal = (item) => {
    setEditingType(item);
    setEditName(item.name || "");
    setEditDescription(item.description || "");
    setEditPreview(item.imageUrl || null);
    setEditImageFile(null);
  };

  const handleEditImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditImageFile(file);
      setEditPreview(URL.createObjectURL(file));
    }
  };

  // Handle form submission for updating an existing jewelry type
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    const errors = jewelryTypeController.validateJewelryTypeData(
      editName,
      editDescription,
      editImageFile,
      false, // image is optional for update
    );
    if (errors.length > 0) {
      showToast("Validation errors:\n" + errors.join("\n"), "error");
      return;
    }

    try {
      setIsLoading(true);
      await jewelryTypeController.updateJewelryType(
        editingType.id,
        editName,
        editDescription,
        editImageFile,
      );
      showToast("Jewelry type updated successfully!", "success");
      setEditingType(null);
      await fetchTypes(page);
    } catch (err) {
      showToast("Error updating jewelry type: " + err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle deletion of a jewelry type with confirmation
  const handleDelete = (id) => {
    setDeleteTypeId(id);
  };

  // Confirm deletion of a jewelry type
  const confirmDelete = async () => {
    const id = deleteTypeId;
    setDeleteTypeId(null);
    if (!id) return;

    try {
      setIsLoading(true);
      await jewelryTypeController.deleteJewelryType(id);
      showToast("Jewelry type deleted successfully!", "success");
      const targetPage = typesList.length === 1 && page > 1 ? page - 1 : page;
      await fetchTypes(targetPage);
    } catch (err) {
      showToast("Error deleting jewelry type: " + err.message, "error");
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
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
                  <p className="text-xs text-[#c9c4ba] font-medium">
                    Click to select cover photo
                  </p>
                  <p className="text-[10px] text-[#8a857d] mt-1">
                    Recommended 800×800 square image
                  </p>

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
                  className="cursor-pointer disabled:cursor-not-allowed w-full py-3.5 bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2.5"
                >
                  {isLoading && (
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-black border-t-transparent" />
                  )}
                  <span>✦ CREATE JEWELRY TYPE</span>
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: Live Storefront Preview & Guidelines (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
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
                How this category card will appear to customers on the homepage
                & collections page:
              </p>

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
                      <span className="text-2xl text-[#e5c789]/40 mb-1">
                        💎
                      </span>
                      <span className="text-[11px] text-[#8a857d]">
                        Cover image preview will appear here
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                <div className="p-4 text-center">
                  <h3 className="font-serif text-base text-[#f7f3eb] font-bold mb-1 truncate">
                    {type || "Category Title"}
                  </h3>
                  <p className="text-[11px] text-[#c9c4ba] line-clamp-2 mb-3">
                    {description ||
                      "Category description will be displayed here for clients."}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#141311] rounded-2xl border border-[#e5c789]/15 p-5 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#e5c789] flex items-center gap-2">
                <span>✦</span> Curation Guidelines
              </p>
              <ul className="text-xs text-[#c9c4ba] space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>
                    Use high-contrast photography with clean dark or neutral
                    backdrops.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>
                    Keep titles concise (e.g., <em>Engagement Rings</em> rather
                    than sentences).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#e5c789]">•</span>
                  <span>
                    Descriptions help SEO ranking and appear in preview
                    snippets.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* JEWELRY TYPES TABLE + PAGINATION */}
        <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-[#e5c789]/15">
            <div>
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                Catalog Management
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#f7f3eb]">
                Jewelry <span className="text-[#e5c789]">Types</span> (
                {pagination.total})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => fetchTypes(page)}
              disabled={isLoading}
              className="cursor-pointer px-4 py-2 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black text-xs font-semibold tracking-wider uppercase transition-all"
            >
              Refresh
            </button>
          </div>

          {typesList.length === 0 ? (
            <div className="text-center py-12 bg-[#141311] rounded-xl border border-[#e5c789]/15">
              <p className="text-[#c9c4ba] text-sm">
                No jewelry types found. Create one above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#e5c789]/15">
              <table className="w-full text-left text-sm text-[#c9c4ba]">
                <thead className="bg-[#141311] text-[#e5c789] text-xs uppercase tracking-wider border-b border-[#e5c789]/15">
                  <tr>
                    <th className="p-3.5">Cover</th>
                    <th className="p-3.5">Type Name</th>
                    <th className="p-3.5">Description</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5c789]/10">
                  {typesList.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-3.5">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-black border border-[#e5c789]/20 flex items-center justify-center">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-[10px] text-[#8a857d]">
                              No Image
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3.5 font-medium text-[#f7f3eb]">
                        {item.name}
                      </td>
                      <td className="p-3.5 max-w-md truncate text-xs text-[#c9c4ba]">
                        {item.description}
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => openEditModal(item)}
                          className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e5c789]/10 hover:bg-[#e5c789]/20 text-[#e5c789] border border-[#e5c789]/25 hover:border-[#e5c789] text-xs transition-all mr-2"
                        >
                          <Pencil size={14} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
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
                  onClick={() => fetchTypes(page - 1)}
                  disabled={page <= 1 || isLoading}
                  className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => fetchTypes(page + 1)}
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

      {/* EDIT JEWELRY TYPE MODAL */}
      {editingType && (
        <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl w-full max-w-lg p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#e5c789]/15">
              <h2 className="font-serif text-xl font-bold text-[#f7f3eb]">
                Edit <span className="text-[#e5c789]">{editingType.name}</span>
              </h2>
              <button
                type="button"
                onClick={() => setEditingType(null)}
                className="cursor-pointer w-8 h-8 rounded-full bg-[#141311] border border-[#e5c789]/25 text-[#c9c4ba] hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-[#c9c4ba] mb-1">
                  Jewelry Type Name *
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase text-[#c9c4ba] mb-1">
                  Category Description *
                </label>
                <textarea
                  rows="3"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                  required
                />
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-black border border-[#e5c789]/25 flex items-center justify-center shrink-0">
                  {editPreview ? (
                    <img
                      src={editPreview}
                      alt="Edit Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] text-[#8a857d]">No Image</span>
                  )}
                </div>
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-[#e5c789]/10 hover:bg-[#e5c789]/20 border border-[#e5c789]/30 text-[#e5c789] text-xs font-semibold uppercase">
                  Change Cover Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleEditImageChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#e5c789]/15">
                <button
                  type="button"
                  onClick={() => setEditingType(null)}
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
        isOpen={Boolean(deleteTypeId)}
        title="Delete Jewelry Type"
        message="Are you sure you want to delete this jewelry type? This action cannot be undone."
        onConfirm={confirmDelete}
        onClose={() => setDeleteTypeId(null)}
      />

      {/* Luxury Compact Gem Burst Loader */}
      <SyncLoader isLoading={isLoading} />
    </div>
  );
}
