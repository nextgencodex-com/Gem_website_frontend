import { useState, useEffect } from "react";
import { Pencil, Trash2 } from "lucide-react";
import GemsController from "../../controllers/GemController";
import JewelryController from "../../controllers/JewelryController";
import JewelryTypeController from "../../controllers/JewelryTypeController";
import { useNavigate } from "react-router-dom";
import SyncLoader from "../SyncLoader";
import { useToast } from "../Custom Alert/LuxuryToast";
import ConfirmModal from "../Custom Alert/ConfirmModal";

export default function AdminPanel() {
  const navigate = useNavigate();

  // Initialize controllers
  const gemsController = new GemsController();
  const jewelryController = new JewelryController();
  const jewelryTypeController = new JewelryTypeController();

  // State management
  const [gemImage, setGemImage] = useState(null);
  const [, setJewelryImage] = useState(null);
  const [showGemsForm, setShowGemsForm] = useState(true);
  const [showTable, setShowTable] = useState(false);
  const [gems, setGems] = useState([]);
  const [jewelry, setJewelry] = useState([]);
  const [gemImageFile, setGemImageFile] = useState(null);
  const [jewelryImageFiles, setJewelryImageFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [gemData, setGemData] = useState(gemsController.getInitialGemData());
  const [jewelryData, setJewelryData] = useState({
    name: "",
    ...jewelryController.getInitialJewelryData(),
  });

  // Pagination state for gems
  const [gemPage, setGemPage] = useState(1);
  const [gemPagination, setGemPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
  });

  // Pagination state for jewelry
  const [jewelryPage, setJewelryPage] = useState(1);
  const [jewelryPagination, setJewelryPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
  });

  // State for editing gems
  const [editingGem, setEditingGem] = useState(null);
  const [editGemData, setEditGemData] = useState(
    gemsController.getInitialGemData(),
  );
  const [editGemImage, setEditGemImage] = useState(null);
  const [editGemImageFile, setEditGemImageFile] = useState(null);

  // State for editing jewelry
  const [editingJewelry, setEditingJewelry] = useState(null);
  const [editJewelryData, setEditJewelryData] = useState(
    jewelryController.getInitialJewelryData(),
  );
  const [editJewelryImages, setEditJewelryImages] = useState([]);
  const [editJewelryImageFiles, setEditJewelryImageFiles] = useState([]);

  const [jewelryTypes, setJewelryTypes] = useState([]);

  // for custom alert
  const { showToast } = useToast();
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    type: "",
    id: "",
  });

  // Load data when component mounts
  useEffect(() => {
    loadInitialData();
    loadJewelryTypes();
  }, []);

  const loadJewelryTypes = async () => {
    try {
      const data = await jewelryTypeController.fetchJewelryTypeNames();
      setJewelryTypes(data || []);
    } catch (err) {
      console.error("Failed to load jewelry types:", err);
    }
  };

  // Load initial data
  const loadInitialData = async () => {
    await Promise.all([fetchGems(), fetchJewelry()]);
  };

  // Fetch gems data
  const fetchGems = async (page = gemPage) => {
    const targetPage = typeof page === "number" ? page : gemPage;
    try {
      setIsLoading(true);
      const { gems: gemsData, pagination } =
        await gemsController.fetchGemsPaginated(targetPage, 4);
      setGems(gemsData);
      setGemPagination(pagination);
      setGemPage(pagination.page);
    } catch (error) {
      console.error("Error fetching gems:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch jewelry data
  const fetchJewelry = async (page = jewelryPage) => {
    const targetPage = typeof page === "number" ? page : jewelryPage;
    try {
      setIsLoading(true);
      const { jewelry: jewelryList, pagination } =
        await jewelryController.fetchJewelryPaginated(targetPage, 4);
      setJewelry(jewelryList || []);
      setJewelryPagination(pagination);
      setJewelryPage(pagination.page);
    } catch (error) {
      console.error("Error fetching jewelry:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle gem input changes
  const handleGemInput = (e) => {
    const { name, value } = e.target;
    if (["length", "width", "depth"].includes(name)) {
      setGemData((prev) => ({
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [name]: value,
        },
      }));
    } else {
      setGemData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle jewelry input changes
  const handleJewelryInput = (e) => {
    setJewelryData({ ...jewelryData, [e.target.name]: e.target.value });
  };

  // Handle gem image selection
  const handleGemImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setGemImage(URL.createObjectURL(file));
      setGemImageFile(file);
    }
  };

  // Add this helper for image preview/removal
  const JewelryImagePreview = ({ files, onRemove }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
      {files.map((file, idx) => (
        <div key={idx} className="relative group">
          <img
            src={URL.createObjectURL(file)}
            alt={`Jewelry ${idx + 1}`}
            className="w-24 h-24 object-cover rounded shadow"
          />
          <button
            type="button"
            onClick={() => onRemove(idx)}
            className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );

  // Handle jewelry image selection
  const handleJewelryImage = (e) => {
    const files = Array.from(e.target.files);
    setJewelryImageFiles((prev) => [...prev, ...files]);
    if (files.length > 0) {
      setJewelryImage(URL.createObjectURL(files[0]));
    } else {
      setJewelryImage(null);
    }
  };

  // Remove selected jewelry image
  const removeJewelryImage = (idx) => {
    setJewelryImageFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  // Add gem with validation (updated)
  const addGem = async () => {
    // Validate data first
    const validationErrors = gemsController.validateGemData(
      gemData,
      gemImageFile,
      true,
    );
    if (validationErrors.length > 0) {
      showToast("Validation errors:\n" + validationErrors.join("\n"), "error");
      return;
    }

    try {
      setIsLoading(true);
      await gemsController.addGem(gemData, gemImageFile ? [gemImageFile] : []);
      showToast("Gem successfully added!", "success");
      resetGemForm();
      await fetchGems();
    } catch (error) {
      console.error("Add gem error:", error);
      showToast("Error adding gem: " + error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Add jewelry using API
  const addJewelry = async () => {
    const validationErrors = jewelryController.validateJewelryData(
      jewelryData,
      jewelryImageFiles,
      [],
    );
    if (validationErrors.length > 0) {
      showToast("Validation errors:\n" + validationErrors.join("\n"), "error");
      return;
    }
    try {
      setIsLoading(true);
      await jewelryController.addJewelry(jewelryData, jewelryImageFiles);
      showToast("Jewelry successfully added!", "success");
      resetJewelryForm();
      await fetchJewelry();
    } catch (error) {
      console.error("Add jewelry error:", error);
      showToast("Error adding jewelry: " + error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Open delete confirmation modal for gem
  const deleteGem = (gemId) => {
    setDeleteModal({ isOpen: true, type: "gem", id: gemId });
  };

  // Open delete confirmation modal for jewelry
  const deleteJewelry = (jewelryId) => {
    setDeleteModal({ isOpen: true, type: "jewelry", id: jewelryId });
  };

  // Handle confirmation of deletion
  const handleConfirmDelete = async () => {
    const { type, id } = deleteModal;
    setDeleteModal({ isOpen: false, type: "", id: "" });

    if (type === "gem") {
      try {
        setIsLoading(true);
        await gemsController.deleteGem(id);
        showToast("Gem deleted successfully", "success");
        const targetPage =
          gems.length === 1 && gemPage > 1 ? gemPage - 1 : gemPage;
        await fetchGems(targetPage);
      } catch (error) {
        console.error("Error deleting gem:", error);
        showToast("Error deleting gem: " + error.message, "error");
      } finally {
        setIsLoading(false);
      }
    } else if (type === "jewelry") {
      try {
        setIsLoading(true);
        await jewelryController.deleteJewelry(id);
        showToast("Jewelry deleted successfully", "success");
        const targetPage =
          jewelry.length === 1 && jewelryPage > 1
            ? jewelryPage - 1
            : jewelryPage;
        await fetchJewelry(targetPage);
      } catch (error) {
        console.error("Error deleting jewelry:", error);
        showToast("Error deleting jewelry: " + error.message, "error");
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Reset gem form
  const resetGemForm = () => {
    setGemData(gemsController.getInitialGemData());
    setGemImage(null);
    setGemImageFile(null);
  };

  // Reset jewelry form
  const resetJewelryForm = () => {
    setJewelryData(jewelryController.getInitialJewelryData());
    setJewelryImage(null);
    setJewelryImageFiles([]);
  };

  // Open edit modal with selected gem data
  const openEditGemModal = (gem) => {
    setEditingGem(gem);
    setEditGemData({
      name: gem.name || "",
      category: gem.category || "",
      description: gem.description || "",
      clarity: gem.clarity || "",
      color: gem.color || "",
      origin: gem.origin || "",
      cut: gem.cut || "",
      treatment: gem.treatment || "",
      certificateNumber: gem.certificateNumber || "",
      laboratory: gem.laboratory || "",
      price: gem.price ?? "",
      caratWeight: gem.caratWeight ?? "",
      hardness: gem.hardness ?? "",
      inStock: gem.inStock ?? true,
      dimensions: {
        length: gem.dimensions?.length ?? "",
        width: gem.dimensions?.width ?? "",
        depth: gem.dimensions?.depth ?? "",
      },
    });
    const existingImg =
      gem.imageUrl || (Array.isArray(gem.images) ? gem.images[0] : "");
    setEditGemImage(gemsController.getImageUrl(existingImg));
    setEditGemImageFile(null);
  };

  const closeEditGemModal = () => {
    setEditingGem(null);
    setEditGemImage(null);
    setEditGemImageFile(null);
  };

  const handleEditGemInput = (e) => {
    const { name, value } = e.target;
    if (["length", "width", "depth"].includes(name)) {
      setEditGemData((prev) => ({
        ...prev,
        dimensions: { ...prev.dimensions, [name]: value },
      }));
    } else {
      setEditGemData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleEditGemImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditGemImage(URL.createObjectURL(file));
      setEditGemImageFile(file);
    }
  };

  const updateGem = async (e) => {
    e.preventDefault();
    const validationErrors = gemsController.validateGemData(
      editGemData,
      editGemImageFile,
      false,
    );
    if (validationErrors.length > 0) {
      showToast("Validation errors:\n" + validationErrors.join("\n"), "error");
      return;
    }

    try {
      setIsLoading(true);
      await gemsController.updateGem(
        editingGem._id || editingGem.id,
        editGemData,
        editGemImageFile ? [editGemImageFile] : [],
      );
      showToast("Gem updated successfully!", "success");
      closeEditGemModal();
      await fetchGems(gemPage);
    } catch (error) {
      console.error("Update gem error:", error);
      showToast("Error updating gem: " + error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const openEditJewelryModal = (item) => {
    setEditingJewelry(item);
    setEditJewelryData({
      name: item.name || "",
      type: item.type || "",
      category: item.category || "",
      material: item.material || "",
      caratWeight: item.caratWeight || "",
      priceRange: item.priceRange || "",
      size: item.size || "",
      inStock: item.inStock ?? true,
      isPopular: item.isPopular ?? true,
    });
    const existingImgs = Array.isArray(item.images)
      ? item.images
      : item.image
        ? [item.image]
        : [];
    setEditJewelryImages(existingImgs);
    setEditJewelryImageFiles([]);
  };

  const closeEditJewelryModal = () => {
    setEditingJewelry(null);
    setEditJewelryImages([]);
    setEditJewelryImageFiles([]);
  };

  const handleEditJewelryInput = (e) => {
    setEditJewelryData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleEditJewelryImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setEditJewelryImageFiles((prev) => [...prev, ...files]);
    }
    e.target.value = "";
  };

  const removeEditExistingImage = (idx) => {
    setEditJewelryImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const removeEditNewImage = (idx) => {
    setEditJewelryImageFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateJewelry = async (e) => {
    e.preventDefault();
    const errors = jewelryController.validateJewelryData(
      editJewelryData,
      editJewelryImageFiles,
      editJewelryImages,
    );
    if (errors.length > 0) {
      showToast("Validation errors:\n" + errors.join("\n"), "error");
      return;
    }

    try {
      setIsLoading(true);
      await jewelryController.updateJewelry(
        editingJewelry._id || editingJewelry.id,
        editJewelryData,
        editJewelryImageFiles,
        editJewelryImages,
      );
      showToast("Jewelry updated successfully!", "success");
      closeEditJewelryModal();
      await fetchJewelry(jewelryPage);
    } catch (error) {
      console.error("Update jewelry error:", error);
      showToast("Error updating jewelry: " + error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Enhanced image component with better error handling
  const ImageDisplay = ({ images, alt, className }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [imageError, setImageError] = useState(false);
    const [imageLoading, setImageLoading] = useState(true);

    // Handle case where images is an array
    const imageArray = Array.isArray(images) ? images : images ? [images] : [];
    const currentImage = imageArray[currentImageIndex];

    const handleImageLoad = () => {
      setImageLoading(false);
      setImageError(false);
    };

    const handleImageError = () => {
      setImageLoading(false);
      setImageError(true);
      console.error("Failed to load image:", currentImage);
      console.error("Attempted URL:", gemsController.getImageUrl(currentImage));
      if (currentImageIndex < imageArray.length - 1) {
        setCurrentImageIndex((prev) => prev + 1);
        setImageLoading(true);
        setImageError(false);
      }
    };

    if (!currentImage || imageError) {
      return (
        <div
          className={`bg-gray-200 rounded flex items-center justify-center text-xs ${className}`}
        >
          No Image
        </div>
      );
    }

    const imageUrl = gemsController.getImageUrl(currentImage);

    return (
      <div className="relative">
        {imageLoading && (
          <div
            className={`bg-gray-100 rounded flex items-center justify-center text-xs ${className}`}
          >
            Loading...
          </div>
        )}
        <img
          src={imageUrl}
          alt={alt}
          className={`${className} ${imageLoading ? "hidden" : "block"}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
        {imageArray.length > 1 && !imageLoading && !imageError && (
          <div className="absolute bottom-0 right-0 bg-black bg-opacity-50 text-white text-xs px-1 rounded">
            {currentImageIndex + 1}/{imageArray.length}
          </div>
        )}
      </div>
    );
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

      {/* Admin Header */}
      <header className="bg-[#0b0b0d] border-b border-[#e5c789]/20 shadow-2xl relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium mb-1">
                Luxury Management
              </p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#f7f3eb]">
                Admin <span className="text-[#e5c789]">Dashboard</span>
              </h1>
              <p className="text-sm md:text-base text-[#c9c4ba] mt-1">
                Manage Gems & Jewelry Collections
              </p>
            </div>

            {/* Stat Metric Cards */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-[#141311] border border-[#e5c789]/20 rounded-xl px-4 py-2 text-center min-w-[120px]">
                <span className="text-[10px] text-[#8a857d] uppercase tracking-wider block">
                  Total Gems
                </span>
                <span className="text-lg font-serif font-bold text-[#e5c789]">
                  {gemPagination.total}
                </span>
              </div>

              <div className="bg-[#141311] border border-[#e5c789]/20 rounded-xl px-4 py-2 text-center min-w-[120px]">
                <span className="text-[10px] text-[#8a857d] uppercase tracking-wider block">
                  Total Jewelry
                </span>
                <span className="text-lg font-serif font-bold text-[#e5c789]">
                  {jewelryPagination.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto relative z-10">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-8 gap-3 sm:gap-4">
          <button
            className={`cursor-pointer px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
              showGemsForm
                ? "bg-[#e5c789] text-black shadow-lg shadow-[#e5c789]/20"
                : "bg-[#0b0b0d] border border-[#e5c789]/25 text-[#c9c4ba] hover:text-[#f7f3eb] hover:border-[#e5c789]/60"
            }`}
            onClick={() => {
              setShowGemsForm(true);
              setShowTable(false);
            }}
          >
            + Add New Gem
          </button>

          <button
            className={`cursor-pointer px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
              !showGemsForm
                ? "bg-[#e5c789] text-black shadow-lg shadow-[#e5c789]/20"
                : "bg-[#0b0b0d] border border-[#e5c789]/25 text-[#c9c4ba] hover:text-[#f7f3eb] hover:border-[#e5c789]/60"
            }`}
            onClick={() => {
              setShowGemsForm(false);
              setShowTable(false);
            }}
          >
            + Add New Jewelry
          </button>

          <button
            className="cursor-pointer px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#0b0b0d] border border-[#e5c789]/25 text-[#c9c4ba] hover:text-[#e5c789] hover:border-[#e5c789]/60 transition-all duration-300"
            onClick={() => {
              navigate("/admin/jtype");
            }}
          >
            + Add New Type
          </button>

          <button
            className="cursor-pointer px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#0b0b0d] border border-[#e5c789]/25 text-[#c9c4ba] hover:text-[#e5c789] hover:border-[#e5c789]/60 transition-all duration-300"
            onClick={() => navigate("/admin/jspecs")}
          >
            + Add Jewelry Specs
          </button>
        </div>

        {/* ================= GEMS FORM (STUDIO STRUCTURE) ================= */}
        {showGemsForm && !showTable && (
          <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 lg:p-10 shadow-2xl">
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-5 border-b border-[#e5c789]/15">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#e5c789] animate-pulse" />
                  <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                    Studio Editor
                  </p>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
                  Add New <span className="text-[#e5c789]">Gemstone</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowTable(true)}
                className="cursor-pointer px-4 py-2 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 self-stretch sm:self-auto justify-center"
              >
                <span>View Gem Table</span>
                <span className="bg-[#e5c789]/20 px-2 py-0.5 rounded-full text-[10px]">
                  {gemPagination.total}
                </span>
              </button>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* 2-COLUMN STUDIO LAYOUT */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                {/* LEFT COLUMN: Media & Availability (4 Columns) */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Image Upload Box */}
                  <div className="p-5 rounded-2xl bg-[#141311] border border-[#e5c789]/20 flex flex-col items-center text-center">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#f7f3eb] mb-3 self-start">
                      Gemstone Media
                    </p>

                    <div className="relative aspect-square w-full rounded-xl overflow-hidden border-2 border-dashed border-[#e5c789]/30 bg-black/60 flex items-center justify-center group mb-4">
                      {gemImage ? (
                        <img
                          src={gemImage}
                          alt="Gem Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="p-6 text-center">
                          <svg
                            className="w-10 h-10 text-[#e5c789]/60 mx-auto mb-2"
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
                          <p className="text-xs text-[#c9c4ba]">
                            No image selected
                          </p>
                          <p className="text-[10px] text-[#8a857d] mt-1">
                            PNG, JPG, WEBP up to 10MB
                          </p>
                        </div>
                      )}
                    </div>

                    <label className="cursor-pointer w-full py-2.5 px-4 rounded-xl bg-[#e5c789]/10 hover:bg-[#e5c789]/20 border border-[#e5c789]/30 text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all duration-300 block text-center">
                      <span>{gemImage ? "Change Image" : "Upload Image"}</span>
                      <input
                        type="file"
                        onChange={handleGemImage}
                        accept="image/*"
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Stock Status Card */}
                  {"inStock" in gemData && (
                    <div className="p-4 rounded-2xl bg-[#141311] border border-[#e5c789]/20 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#f7f3eb] uppercase tracking-wider">
                          Availability Status
                        </p>
                        <p className="text-[11px] text-[#8a857d]">
                          {gemData.inStock
                            ? "Currently available for sale"
                            : "Marked as Out of Stock"}
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={gemData.inStock}
                          onChange={(e) =>
                            setGemData((prev) => ({
                              ...prev,
                              inStock: e.target.checked,
                            }))
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-black border border-[#e5c789]/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#8a857d] peer-checked:after:bg-[#0b0b0d] after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#e5c789]"></div>
                      </label>
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: Specifications (8 Columns) */}
                <div className="lg:col-span-8 space-y-6">
                  {/* 1. Primary Identification */}
                  <div className="p-6 rounded-2xl bg-[#141311] border border-[#e5c789]/20 space-y-4">
                    <h3 className="text-xs uppercase tracking-widest font-semibold text-[#e5c789] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                      1. General Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      {"name" in gemData && (
                        <div className="space-y-1.5">
                          <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                            Gem Name <span className="text-[#e5c789]">*</span>
                          </label>
                          <input
                            name="name"
                            type="text"
                            placeholder="e.g. Royal Blue Sapphire"
                            value={gemData.name}
                            onChange={handleGemInput}
                            className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                            required
                          />
                        </div>
                      )}

                      {/* Category */}
                      {"category" in gemData && (
                        <div className="space-y-1.5">
                          <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                            Category <span className="text-[#e5c789]">*</span>
                          </label>
                          <input
                            name="category"
                            type="text"
                            placeholder="e.g. Corundum / Sapphire"
                            value={gemData.category}
                            onChange={handleGemInput}
                            className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                            required
                          />
                        </div>
                      )}

                      {/* Any other arbitrary text fields in gemData */}
                      {Object.entries(gemData).map(([key, val]) => {
                        if (
                          [
                            "name",
                            "category",
                            "price",
                            "caratWeight",
                            "hardness",
                            "inStock",
                            "dimensions",
                          ].includes(key)
                        ) {
                          return null;
                        }
                        return (
                          <div key={key} className="space-y-1.5">
                            <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                              {key.charAt(0).toUpperCase() + key.slice(1)}
                            </label>
                            <input
                              name={key}
                              type="text"
                              placeholder={`Enter ${key}`}
                              value={val}
                              onChange={handleGemInput}
                              className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Gemological & Financial Metrics */}
                  <div className="p-6 rounded-2xl bg-[#141311] border border-[#e5c789]/20 space-y-4">
                    <h3 className="text-xs uppercase tracking-widest font-semibold text-[#e5c789] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                      2. Valuation & Weight
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Price */}
                      {"price" in gemData && (
                        <div className="space-y-1.5">
                          <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                            Price (USD)
                          </label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e5c789] text-sm font-semibold">
                              $
                            </span>
                            <input
                              name="price"
                              type="number"
                              placeholder="0.00"
                              value={gemData.price}
                              onChange={handleGemInput}
                              className="w-full pl-8 pr-3 py-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                            />
                          </div>
                        </div>
                      )}

                      {/* Carat Weight */}
                      {"caratWeight" in gemData && (
                        <div className="space-y-1.5">
                          <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                            Carat (ct)
                          </label>
                          <div className="relative">
                            <input
                              name="caratWeight"
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                              value={gemData.caratWeight}
                              onChange={handleGemInput}
                              className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                            />
                            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8a857d] text-xs">
                              ct
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Hardness */}
                      {"hardness" in gemData && (
                        <div className="space-y-1.5">
                          <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                            Mohs Hardness
                          </label>
                          <input
                            name="hardness"
                            type="number"
                            step="0.5"
                            placeholder="e.g. 9"
                            value={gemData.hardness}
                            onChange={handleGemInput}
                            className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 3. Dimensions Composite Bar */}
                  {gemData.dimensions && (
                    <div className="p-6 rounded-2xl bg-[#141311] border border-[#e5c789]/20 space-y-4">
                      <h3 className="text-xs uppercase tracking-widest font-semibold text-[#e5c789] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                        3. Physical Dimensions (L × W × D in mm)
                      </h3>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-black p-3 rounded-xl border border-[#e5c789]/20">
                        {["length", "width", "depth"].map((dim) => (
                          <div key={dim} className="space-y-1">
                            <span className="text-[10px] uppercase tracking-wider text-[#8a857d] block font-semibold">
                              {dim}
                            </span>
                            <div className="relative">
                              <input
                                name={dim}
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={gemData.dimensions[dim]}
                                onChange={handleGemInput}
                                className="w-full bg-[#141311] border border-[#e5c789]/25 rounded-lg px-2.5 py-2 text-xs text-[#f7f3eb] focus:outline-none focus:border-[#e5c789]"
                              />
                              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[#8a857d]">
                                mm
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTION BUTTONS BAR */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#e5c789]/15">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={addGem}
                    disabled={isLoading}
                    className="cursor-pointer px-7 py-3 rounded-full bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-105 active:scale-95"
                  >
                    {isLoading ? "Saving Record..." : "✦ Save Gemstone"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTable(true)}
                    className="cursor-pointer px-5 py-3 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all"
                  >
                    View Gem Table ({gemPagination.total})
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={fetchGems}
                    disabled={isLoading}
                    className="cursor-pointer px-4 py-2.5 rounded-full bg-[#141311] border border-[#e5c789]/20 hover:border-[#e5c789] text-[#c9c4ba] hover:text-[#f7f3eb] text-xs tracking-wider uppercase transition-all"
                  >
                    Refresh Data
                  </button>
                  <button
                    type="button"
                    onClick={resetGemForm}
                    className="cursor-pointer px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-[#8a857d] hover:text-red-400 text-xs tracking-wider uppercase transition-all"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* ================= JEWELRY FORM (STUDIO STRUCTURE) ================= */}
        {!showGemsForm && !showTable && (
          <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 lg:p-10 shadow-2xl">
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-5 border-b border-[#e5c789]/15">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#e5c789] animate-pulse" />
                  <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                    Studio Editor
                  </p>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
                  Add New <span className="text-[#e5c789]">Jewelry</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowTable(true)}
                className="cursor-pointer px-4 py-2 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 self-stretch sm:self-auto justify-center"
              >
                <span>View Jewelry Table</span>
                <span className="bg-[#e5c789]/20 px-2 py-0.5 rounded-full text-[10px]">
                  {jewelryPagination.total}
                </span>
              </button>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              {/* 2-COLUMN STUDIO LAYOUT */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                {/* LEFT COLUMN: Multiple Media Gallery (4 Columns) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-5 rounded-2xl bg-[#141311] border border-[#e5c789]/20 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#f7f3eb]">
                        Jewelry Gallery
                      </p>
                      <span className="text-[10px] text-[#8a857d] uppercase tracking-wider">
                        {jewelryImageFiles.length} Image(s)
                      </span>
                    </div>

                    {/* Upload Dropzone */}
                    <div className="relative w-full rounded-xl border-2 border-dashed border-[#e5c789]/30 bg-black/60 p-6 text-center group hover:border-[#e5c789]/60 transition-colors mb-4">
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
                        Click or browse to add photos
                      </p>
                      <p className="text-[10px] text-[#8a857d] mt-1">
                        Select one or multiple angles
                      </p>

                      <input
                        type="file"
                        multiple
                        onChange={handleJewelryImage}
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>

                    {/* Previews Container */}
                    {jewelryImageFiles.length > 0 && (
                      <div className="pt-2 border-t border-[#e5c789]/15">
                        <JewelryImagePreview
                          files={jewelryImageFiles}
                          onRemove={removeJewelryImage}
                        />
                      </div>
                    )}
                  </div>

                  {/* Stock Status Card */}
                  <div className="p-4 rounded-2xl bg-[#141311] border border-[#e5c789]/20 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#f7f3eb] uppercase tracking-wider">
                        Availability Status
                      </p>
                      <p className="text-[11px] text-[#8a857d]">
                        {(jewelryData.inStock ?? true)
                          ? "Currently available for sale"
                          : "Marked as Out of Stock"}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={jewelryData.inStock ?? true}
                        onChange={(e) =>
                          setJewelryData((prev) => ({
                            ...prev,
                            inStock: e.target.checked,
                          }))
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-black border border-[#e5c789]/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#8a857d] peer-checked:after:bg-[#0b0b0d] after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#e5c789]"></div>
                    </label>
                  </div>

                  {/* Popular Status Card */}
                  <div className="p-4 rounded-2xl bg-[#141311] border border-[#e5c789]/20 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#f7f3eb] uppercase tracking-wider">
                        Popular Status
                      </p>
                      <p className="text-[11px] text-[#8a857d]">
                        {(jewelryData.isPopular ?? false)
                          ? "Featured on Popular page"
                          : "Standard catalog item"}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={jewelryData.isPopular ?? false}
                        onChange={(e) =>
                          setJewelryData((prev) => ({
                            ...prev,
                            isPopular: e.target.checked,
                          }))
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-black border border-[#e5c789]/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#8a857d] peer-checked:after:bg-[#0b0b0d] after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#e5c789]"></div>
                    </label>
                  </div>
                </div>

                {/* RIGHT COLUMN: Jewelry Specifications (7 Columns) */}
                <div className="lg:col-span-7 space-y-6">
                  {/* 1. Primary Details Card (Dynamic Category Types) */}
                  <div className="p-6 rounded-2xl bg-[#141311] border border-[#e5c789]/20 space-y-4 shadow-xl">
                    <h3 className="text-xs uppercase tracking-widest font-semibold text-[#e5c789] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                      1. Primary Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Jewelry Title */}
                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                          Jewelry Title{" "}
                          <span className="text-[#e5c789]">*</span>
                        </label>
                        <input
                          name="name"
                          type="text"
                          placeholder="e.g. Celestial Solitaire Ring"
                          value={jewelryData.name}
                          onChange={handleJewelryInput}
                          className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                          required
                        />
                      </div>

                      {/* Dynamic Category Type Dropdown */}
                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                          Category Type{" "}
                          <span className="text-[#e5c789]">*</span>
                        </label>
                        <select
                          name="type"
                          value={jewelryData.type}
                          onChange={handleJewelryInput}
                          className="cursor-pointer w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                          style={{ colorScheme: "dark" }}
                          required
                        >
                          <option
                            value=""
                            className="bg-[#0b0b0d] text-[#8a857d]"
                          >
                            Select Category Type
                          </option>
                          {jewelryTypes.map((t, idx) => {
                            const val =
                              typeof t === "string" ? t : t.name || t.type;
                            return (
                              <option
                                key={t._id || t.id || idx}
                                value={val}
                                className="bg-[#0b0b0d] text-[#f7f3eb]"
                              >
                                {val}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 2. Attributes & Specifications Card (Card එකක් විදියට wrap කළා) */}
                  <div className="p-6 rounded-2xl bg-[#141311] border border-[#e5c789]/20 space-y-4 shadow-xl">
                    <h3 className="text-xs uppercase tracking-widest font-semibold text-[#e5c789] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e5c789]" />
                      2. Attributes & Specifications
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(jewelryData).map(([key, val]) => {
                        if (
                          key === "name" ||
                          key === "type" ||
                          key === "inStock" ||
                          key === "isPopular"
                        )
                          return null;

                        const isRequired =
                          key === "category" || key === "material";

                        // Curated Category Dropdown
                        if (key === "category") {
                          return (
                            <div key={key} className="space-y-1.5">
                              <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                                Category{" "}
                                <span className="text-[#e5c789]">*</span>
                              </label>
                              <select
                                name={key}
                                value={val}
                                onChange={handleJewelryInput}
                                className="cursor-pointer w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                                style={{ colorScheme: "dark" }}
                                required
                              >
                                <option
                                  value=""
                                  className="bg-[#0b0b0d] text-[#8a857d]"
                                >
                                  Select Category
                                </option>
                                <option
                                  value="Gifts for Her"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Gifts for Her
                                </option>
                                <option
                                  value="Gold Jewellery"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Gold Jewellery
                                </option>
                                <option
                                  value="Heart Shaped Jewellery"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Heart Shaped Jewellery
                                </option>
                                <option
                                  value="Gifts for Him"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Gifts for Him
                                </option>
                              </select>
                            </div>
                          );
                        }

                        // Other Dynamic Fields (Material, CaratWeight, PriceRange, Size, etc.)
                        return (
                          <div key={key} className="space-y-1.5">
                            <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba]">
                              {key.charAt(0).toUpperCase() + key.slice(1)}
                              {isRequired && (
                                <span className="text-[#e5c789]"> *</span>
                              )}
                            </label>
                            <input
                              name={key}
                              type={key === "price" ? "number" : "text"}
                              placeholder={`Enter ${key}`}
                              value={val}
                              onChange={handleJewelryInput}
                              className="w-full p-3 bg-black border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                              required={isRequired}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS BAR */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#e5c789]/15">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={addJewelry}
                    disabled={isLoading}
                    className="cursor-pointer px-7 py-3 rounded-full bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] hover:scale-105 active:scale-95"
                  >
                    {isLoading ? "Saving Record..." : "✦ Save Jewelry"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTable(true)}
                    className="cursor-pointer px-5 py-3 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all"
                  >
                    View Jewelry Table ({jewelryPagination.total})
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={fetchJewelry}
                    disabled={isLoading}
                    className="cursor-pointer px-4 py-2.5 rounded-full bg-[#141311] border border-[#e5c789]/20 hover:border-[#e5c789] text-[#c9c4ba] hover:text-[#f7f3eb] text-xs tracking-wider uppercase transition-all"
                  >
                    Refresh Data
                  </button>
                  <button
                    type="button"
                    onClick={resetJewelryForm}
                    className="cursor-pointer px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-[#8a857d] hover:text-red-400 text-xs tracking-wider uppercase transition-all"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* ================= GEMS TABLE ================= */}
        {showGemsForm && showTable && (
          <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-[#e5c789]/15">
              <div>
                <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                  Records Management
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
                  Gems <span className="text-[#e5c789]">Database</span> (
                  {gems.length})
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowTable(false)}
                  className="cursor-pointer px-4 py-2 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all"
                >
                  ← Back to Form
                </button>
                <button
                  onClick={fetchGems}
                  disabled={isLoading}
                  className="cursor-pointer px-4 py-2 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black text-xs font-semibold tracking-wider uppercase transition-all"
                >
                  Refresh
                </button>
              </div>
            </div>

            {gems.length === 0 ? (
              <div className="text-center py-16 bg-[#141311] rounded-xl border border-[#e5c789]/15 p-6">
                <p className="text-[#c9c4ba] text-sm">
                  No gems found in the database. Add some items above.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#e5c789]/15">
                <table className="w-full text-left text-sm text-[#c9c4ba]">
                  <thead className="bg-[#141311] text-[#e5c789] text-xs uppercase tracking-wider border-b border-[#e5c789]/15">
                    <tr>
                      <th className="p-3.5">Image</th>
                      {Object.keys(gemData).map((key) => (
                        <th key={key} className="p-3.5 whitespace-nowrap">
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </th>
                      ))}
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5c789]/10">
                    {gems.map((gem, idx) => (
                      <tr
                        key={gem._id || gem.id || idx}
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="p-3.5">
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-black border border-[#e5c789]/20 flex items-center justify-center">
                            <ImageDisplay
                              images={gem.imageUrl || gem.images}
                              alt="Gem"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </td>
                        {Object.keys(gemData).map((key) => (
                          <td
                            key={key}
                            className="p-3.5 max-w-[160px] truncate text-xs text-[#f7f3eb]/90"
                            title={gemsController.renderGemFieldValue(gem, key)}
                          >
                            {gemsController.renderGemFieldValue(gem, key)}
                          </td>
                        ))}
                        <td className="p-3.5 text-right whitespace-nowrap">
                          <button
                            onClick={() => openEditGemModal(gem)}
                            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e5c789]/10 hover:bg-[#e5c789]/20 text-[#e5c789] border border-[#e5c789]/25 hover:border-[#e5c789] text-xs transition-all mr-2"
                            title="Edit gem"
                          >
                            <Pencil size={14} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => deleteGem(gem._id || gem.id, idx)}
                            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/40 text-xs transition-all"
                            title="Delete gem"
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
            {gemPagination.totalPages > 1 && (
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#e5c789]/15">
                <p className="text-xs text-[#8a857d]">
                  Page{" "}
                  <span className="text-[#e5c789] font-semibold">
                    {gemPagination.page}
                  </span>{" "}
                  of{" "}
                  <span className="text-[#f7f3eb]">
                    {gemPagination.totalPages}
                  </span>{" "}
                  ({gemPagination.total} total)
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchGems(gemPage - 1)}
                    disabled={gemPage <= 1 || isLoading}
                    className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={() => fetchGems(gemPage + 1)}
                    disabled={gemPage >= gemPagination.totalPages || isLoading}
                    className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= JEWELRY TABLE ================= */}
        {!showGemsForm && showTable && (
          <div className="bg-[#0b0b0d] rounded-2xl border border-[#e5c789]/20 p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-[#e5c789]/15">
              <div>
                <p className="text-[#e5c789]/85 text-xs tracking-[0.3em] uppercase font-medium">
                  Records Management
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
                  Jewelry <span className="text-[#e5c789]">Database</span> (
                  {jewelry.length})
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowTable(false)}
                  className="cursor-pointer px-4 py-2 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#e5c789] text-xs font-semibold tracking-wider uppercase transition-all"
                >
                  ← Back to Form
                </button>
                <button
                  onClick={fetchJewelry}
                  disabled={isLoading}
                  className="cursor-pointer px-4 py-2 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black text-xs font-semibold tracking-wider uppercase transition-all"
                >
                  Refresh
                </button>
              </div>
            </div>

            {jewelry.length === 0 ? (
              <div className="text-center py-16 bg-[#141311] rounded-xl border border-[#e5c789]/15 p-6">
                <p className="text-[#c9c4ba] text-sm">
                  No jewelry found in the database. Add some items above.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#e5c789]/15">
                <table className="w-full text-left text-sm text-[#c9c4ba]">
                  <thead className="bg-[#141311] text-[#e5c789] text-xs uppercase tracking-wider border-b border-[#e5c789]/15">
                    <tr>
                      <th className="p-3.5">Image</th>
                      {Object.keys(jewelryData).map((key) => (
                        <th key={key} className="p-3.5 whitespace-nowrap">
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </th>
                      ))}
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5c789]/10">
                    {jewelry.map((item, idx) => (
                      <tr
                        key={item._id || item.id || idx}
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="p-3.5">
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-black border border-[#e5c789]/20 flex items-center justify-center">
                            {item.image || item.images ? (
                              <ImageDisplay
                                images={item.images || item.image}
                                alt="Jewelry"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-[10px] text-[#8a857d]">
                                No Image
                              </span>
                            )}
                          </div>
                        </td>
                        {Object.keys(jewelryData).map((key) => (
                          <td
                            key={key}
                            className="p-3.5 max-w-[160px] truncate text-xs text-[#f7f3eb]/90"
                            title={jewelryController.renderJewelryFieldValue(
                              item,
                              key,
                            )}
                          >
                            {jewelryController.renderJewelryFieldValue(
                              item,
                              key,
                            )}
                          </td>
                        ))}
                        <td className="p-3.5 text-right whitespace-nowrap">
                          <button
                            onClick={() => openEditJewelryModal(item)}
                            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e5c789]/10 hover:bg-[#e5c789]/20 text-[#e5c789] border border-[#e5c789]/25 hover:border-[#e5c789] text-xs transition-all mr-2"
                            title="Edit jewelry"
                          >
                            <Pencil size={14} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() =>
                              deleteJewelry(item._id || item.id, idx)
                            }
                            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/40 text-xs transition-all"
                            title="Delete jewelry"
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
            {jewelryPagination.totalPages > 1 && (
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#e5c789]/15">
                <p className="text-xs text-[#8a857d]">
                  Page{" "}
                  <span className="text-[#e5c789] font-semibold">
                    {jewelryPagination.page}
                  </span>{" "}
                  of{" "}
                  <span className="text-[#f7f3eb]">
                    {jewelryPagination.totalPages}
                  </span>{" "}
                  ({jewelryPagination.total} total)
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchJewelry(jewelryPage - 1)}
                    disabled={jewelryPage <= 1 || isLoading}
                    className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                  >
                    ← Prev
                  </button>
                  <button
                    onClick={() => fetchJewelry(jewelryPage + 1)}
                    disabled={
                      jewelryPage >= jewelryPagination.totalPages || isLoading
                    }
                    className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] disabled:opacity-40 text-[#e5c789] text-xs font-semibold transition-all"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= EDIT GEM POPUP MODAL ================= */}
        {editingGem && (
          <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#e5c789]/15">
                <div>
                  <p className="text-[#e5c789]/80 text-xs uppercase tracking-widest">
                    Update Record
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-[#f7f3eb]">
                    Edit{" "}
                    <span className="text-[#e5c789]">{editingGem.name}</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeEditGemModal}
                  className="cursor-pointer w-9 h-9 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#c9c4ba] hover:text-white flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={updateGem} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left: Image & Stock */}
                  <div className="md:col-span-4 space-y-4">
                    <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 text-center">
                      <div className="aspect-square w-full rounded-lg overflow-hidden bg-black border border-[#e5c789]/20 mb-3 flex items-center justify-center">
                        {editGemImage ? (
                          <img
                            src={editGemImage}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs text-[#8a857d]">
                            No Image
                          </span>
                        )}
                      </div>
                      <label className="cursor-pointer block py-2 px-3 rounded-lg bg-[#e5c789]/10 hover:bg-[#e5c789]/20 border border-[#e5c789]/30 text-[#e5c789] text-xs font-semibold uppercase">
                        Change Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleEditGemImage}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#f7f3eb] uppercase">
                        In Stock
                      </span>
                      <input
                        type="checkbox"
                        checked={editGemData.inStock}
                        onChange={(e) =>
                          setEditGemData((prev) => ({
                            ...prev,
                            inStock: e.target.checked,
                          }))
                        }
                        className="w-5 h-5 accent-[#e5c789] cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Right: Fields */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { name: "name", label: "Gem Name *" },
                        { name: "category", label: "Category *" },
                        { name: "description", label: "Description" },
                        { name: "clarity", label: "Clarity" },
                        { name: "color", label: "Color" },
                        { name: "origin", label: "Origin" },
                        { name: "cut", label: "Cut" },
                        { name: "treatment", label: "Treatment" },
                        {
                          name: "certificateNumber",
                          label: "Certificate Number",
                        },
                        { name: "laboratory", label: "Laboratory" },
                      ].map(({ name, label }) => (
                        <div key={name}>
                          <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                            {label}
                          </label>
                          <input
                            name={name}
                            type="text"
                            value={editGemData[name]}
                            onChange={handleEditGemInput}
                            className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                          Price (USD)
                        </label>
                        <input
                          name="price"
                          type="number"
                          value={editGemData.price}
                          onChange={handleEditGemInput}
                          className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                          Carat (ct)
                        </label>
                        <input
                          name="caratWeight"
                          type="number"
                          step="0.01"
                          value={editGemData.caratWeight}
                          onChange={handleEditGemInput}
                          className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                          Hardness
                        </label>
                        <input
                          name="hardness"
                          type="number"
                          step="0.5"
                          value={editGemData.hardness}
                          onChange={handleEditGemInput}
                          className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {["length", "width", "depth"].map((dim) => (
                        <div key={dim}>
                          <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                            {dim} (mm)
                          </label>
                          <input
                            name={dim}
                            type="number"
                            step="0.01"
                            value={editGemData.dimensions[dim]}
                            onChange={handleEditGemInput}
                            className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-[#e5c789]/15">
                  <button
                    type="button"
                    onClick={closeEditGemModal}
                    className="cursor-pointer px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#c9c4ba] text-xs uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="cursor-pointer px-6 py-2.5 rounded-full bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs uppercase"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= EDIT JEWELRY POPUP MODAL ================= */}
        {editingJewelry && (
          <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#e5c789]/15">
                <div>
                  <p className="text-[#e5c789]/80 text-xs uppercase tracking-widest">
                    Update Record
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-[#f7f3eb]">
                    Edit{" "}
                    <span className="text-[#e5c789]">
                      {editingJewelry.name}
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeEditJewelryModal}
                  className="cursor-pointer w-9 h-9 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#c9c4ba] hover:text-white flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={updateJewelry} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left: Images & Stock */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 text-center">
                      {editJewelryImages.length > 0 ||
                      editJewelryImageFiles.length > 0 ? (
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {editJewelryImages.map((imgSrc, idx) => (
                            <div key={`old-${idx}`} className="relative group">
                              <img
                                src={imgSrc}
                                alt={`Jewelry ${idx + 1}`}
                                className="w-full aspect-square object-cover rounded-lg border border-[#e5c789]/20"
                              />
                              <button
                                type="button"
                                onClick={() => removeEditExistingImage(idx)}
                                className="cursor-pointer absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center opacity-80 hover:opacity-100"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                          {editJewelryImageFiles.map((file, idx) => (
                            <div key={`new-${idx}`} className="relative group">
                              <img
                                src={URL.createObjectURL(file)}
                                alt={`New ${idx + 1}`}
                                className="w-full aspect-square object-cover rounded-lg border border-[#e5c789]/50"
                              />
                              <button
                                type="button"
                                onClick={() => removeEditNewImage(idx)}
                                className="cursor-pointer absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center opacity-80 hover:opacity-100"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="aspect-square w-full rounded-lg bg-black border border-[#e5c789]/20 mb-3 flex items-center justify-center">
                          <span className="text-xs text-[#8a857d]">
                            No Images
                          </span>
                        </div>
                      )}
                      <label className="cursor-pointer block py-2 px-3 rounded-lg bg-[#e5c789]/10 hover:bg-[#e5c789]/20 border border-[#e5c789]/30 text-[#e5c789] text-xs font-semibold uppercase">
                        + Add / Upload Images
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleEditJewelryImages}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#f7f3eb] uppercase">
                        In Stock
                      </span>
                      <input
                        type="checkbox"
                        checked={editJewelryData.inStock}
                        onChange={(e) =>
                          setEditJewelryData((prev) => ({
                            ...prev,
                            inStock: e.target.checked,
                          }))
                        }
                        className="w-5 h-5 accent-[#e5c789] cursor-pointer"
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-[#141311] border border-[#e5c789]/20 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#f7f3eb] uppercase">
                        Popular
                      </span>
                      <input
                        type="checkbox"
                        checked={Boolean(editJewelryData.isPopular)}
                        onChange={(e) =>
                          setEditJewelryData((prev) => ({
                            ...prev,
                            isPopular: e.target.checked,
                          }))
                        }
                        className="w-5 h-5 accent-[#e5c789] cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Right: Fields */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Jewelry Title */}
                      <div>
                        <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                          Jewelry Title *
                        </label>
                        <input
                          name="name"
                          type="text"
                          value={editJewelryData.name}
                          onChange={handleEditJewelryInput}
                          className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                        />
                      </div>

                      {/* Dynamic Category Type Dropdown (Backend Types වලින් load වෙනවා) */}
                      <div>
                        <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                          Category Type *
                        </label>
                        <select
                          name="type"
                          value={editJewelryData.type}
                          onChange={handleEditJewelryInput}
                          className="cursor-pointer w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                          style={{ colorScheme: "dark" }}
                          required
                        >
                          <option
                            value=""
                            className="bg-[#0b0b0d] text-[#8a857d]"
                          >
                            Select Category Type
                          </option>
                          {jewelryTypes.map((t, idx) => {
                            const val =
                              typeof t === "string" ? t : t.name || t.type;
                            return (
                              <option
                                key={t._id || t.id || idx}
                                value={val}
                                className="bg-[#0b0b0d] text-[#f7f3eb]"
                              >
                                {val}
                              </option>
                            );
                          })}
                        </select>
                      </div>

                      {[
                        { name: "category", label: "Category *" },
                        { name: "material", label: "Material *" },
                        { name: "caratWeight", label: "Carat Weight" },
                        { name: "priceRange", label: "Price Range" },
                        { name: "size", label: "Size" },
                      ].map(({ name, label }) => {
                        // Category Dropdown for Jewelry
                        if (name === "category") {
                          return (
                            <div key={name}>
                              <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                                {label}
                              </label>
                              <select
                                name={name}
                                value={editJewelryData[name] || ""}
                                onChange={handleEditJewelryInput}
                                className="cursor-pointer w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                                style={{ colorScheme: "dark" }}
                                required
                              >
                                <option
                                  value=""
                                  className="bg-[#0b0b0d] text-[#8a857d]"
                                >
                                  Select Category
                                </option>
                                <option
                                  value="Gifts for Her"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Gifts for Her
                                </option>
                                <option
                                  value="Gold Jewellery"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Gold Jewellery
                                </option>
                                <option
                                  value="Heart Shaped Jewellery"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Heart Shaped Jewellery
                                </option>
                                <option
                                  value="Gifts for Him"
                                  className="bg-[#0b0b0d] text-[#f7f3eb]"
                                >
                                  Gifts for Him
                                </option>
                              </select>
                            </div>
                          );
                        }

                        // Other inputs
                        return (
                          <div key={name}>
                            <label className="block text-[11px] uppercase text-[#c9c4ba] mb-1">
                              {label}
                            </label>
                            <input
                              name={name}
                              type="text"
                              value={editJewelryData[name] || ""}
                              onChange={handleEditJewelryInput}
                              className="w-full p-2.5 bg-black border border-[#e5c789]/25 rounded-lg text-[#f7f3eb] text-sm focus:outline-none focus:border-[#e5c789]"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-[#e5c789]/15">
                  <button
                    type="button"
                    onClick={closeEditJewelryModal}
                    className="cursor-pointer px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#c9c4ba] text-xs uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="cursor-pointer px-6 py-2.5 rounded-full bg-[#e5c789] hover:bg-[#d8b772] disabled:opacity-50 text-black font-semibold text-xs uppercase"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* LUXURY CONFIRM MODAL */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        title={`Delete ${deleteModal.type === "gem" ? "Gemstone" : "Jewelry"}`}
        message={`Are you sure you want to permanently delete this ${deleteModal.type}? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteModal({ isOpen: false, type: "", id: "" })}
      />

      {/* Luxury Compact Gem Burst Loader */}
      <SyncLoader isLoading={isLoading} />
    </div>
  );
}
