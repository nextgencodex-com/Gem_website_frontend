import { apiRequest } from "./api";

class JewelryController {
  async fetchJewelry(page = 1, limit = 50) {
    const result = await apiRequest(`/jewelry?page=${page}&limit=${limit}`);
    return result.data;
  }

  // // Fetches jewelry with pagination support, returning both the jewelry and pagination info
  async fetchJewelryPaginated(page = 1, limit = 2) {
    const result = await apiRequest(`/jewelry?page=${page}&limit=${limit}`);
    return {
      jewelry: result.data,
      pagination: result.pagination,
    };
  }

  // Add a new jewelry item
  async addJewelry(jewelryData, jewelryImageFiles = []) {
    const formData = new FormData();

    Object.entries(jewelryData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    const files = Array.isArray(jewelryImageFiles)
      ? jewelryImageFiles
      : jewelryImageFiles
        ? [jewelryImageFiles]
        : [];

    files.forEach((file) => {
      formData.append("images", file);
    });

    const result = await apiRequest("/jewelry", {
      method: "POST",
      body: formData,
    });

    return result.data;
  }

  // Renders the value of a jewelry field based on its key
  renderJewelryFieldValue(item, key) {
    const value = item[key];
    if (key === "inStock") return value ? "In Stock" : "Out of Stock";
    if (key === "isPopular") return item.isPopular ? "Popular" : "No";
    if (key === "caratWeight" && value !== undefined && value !== "") {
      return String(value).toLowerCase().includes("ct") ? value : `${value} ct`;
    }
    if (value === undefined || value === null || value === "") return "—";
    return String(value);
  }

  // Validates jewelry form data & images
  validateJewelryData(jewelryData, imageFiles = [], existingImages = null) {
    const errors = [];
    const textRegex = /^[a-zA-Z0-9\s\-&'().,/]+$/;
    const priceRangeRegex = /^\$?\s*\d[\d,.]*(\s*-\s*\$?\s*\d[\d,.]*)?$/;

    if (!jewelryData.name || jewelryData.name.trim().length < 2) {
      errors.push("Jewelry title must be at least 2 characters");
    } else if (!textRegex.test(jewelryData.name.trim())) {
      errors.push("Jewelry title contains invalid characters");
    }

    if (!jewelryData.type || !jewelryData.type.trim()) {
      errors.push("Category type is required");
    }

    if (!jewelryData.category || jewelryData.category.trim().length < 2) {
      errors.push("Category is required");
    }

    if (!jewelryData.material || jewelryData.material.trim().length < 2) {
      errors.push("Material is required");
    }

    if (
      jewelryData.caratWeight !== "" &&
      jewelryData.caratWeight !== undefined &&
      (isNaN(jewelryData.caratWeight) || Number(jewelryData.caratWeight) <= 0)
    ) {
      errors.push("Carat weight must be greater than 0");
    }

    if (
      jewelryData.priceRange &&
      !priceRangeRegex.test(jewelryData.priceRange.trim())
    ) {
      errors.push("Price range must be valid (e.g. $750 - $1,100 or $500)");
    }

    // Image checks (count + type + 10MB max)
    if (existingImages !== null) {
      const totalImages = existingImages.length + imageFiles.length;
      if (totalImages === 0) {
        errors.push("At least one jewelry image is required");
      } else if (totalImages > 10) {
        errors.push("Maximum 10 images allowed");
      }
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    for (const file of imageFiles) {
      if (!allowedTypes.includes(file.type)) {
        errors.push("All images must be PNG, JPG, or WEBP");
        break;
      }
      if (file.size > 10 * 1024 * 1024) {
        errors.push("Each image must be under 10MB");
        break;
      }
    }

    return errors;
  }

  async updateJewelry(id, jewelryData, jewelryImageFiles = []) {
    const formData = new FormData();

    Object.entries(jewelryData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    const files = Array.isArray(jewelryImageFiles)
      ? jewelryImageFiles
      : jewelryImageFiles
        ? [jewelryImageFiles]
        : [];

    files.forEach((file) => {
      formData.append("images", file);
    });

    const result = await apiRequest(`/jewelry/${id}`, {
      method: "PUT",
      body: formData,
    });

    return result.data;
  }

  // Delete a jewelry item
  async deleteJewelry(id) {
    const result = await apiRequest(`/jewelry/${id}`, {
      method: "DELETE",
    });
    return result;
  }

  // Get initial jewelry data structure
  getInitialJewelryData() {
    return {
      name: "",
      type: "",
      category: "",
      material: "",
      caratWeight: "",
      priceRange: "",
      size: "",
      inStock: true,
      isPopular: false,
    };
  }

  // Fetch jewelry by category with pagination support
  async fetchJewelryByCategory(category, page = 1, limit = 4) {
    const result = await apiRequest(
      `/jewelry/category?category=${encodeURIComponent(category)}&page=${page}&limit=${limit}`,
    );
    return {
      jewelry: result.data || [],
      pagination: result.pagination || { total: 0, page: 1, totalPages: 1 },
    };
  }

  // Fetch jewelry by type (Ring, Necklace, Earring, Bracelet) with pagination support
  async fetchJewelryByType(type, page = 1, limit = 4) {
    const result = await apiRequest(
      `/jewelry/type?type=${encodeURIComponent(type)}&page=${page}&limit=${limit}`,
    );
    return {
      jewelry: result.data || [],
      pagination: result.pagination || { total: 0, page: 1, totalPages: 1 },
    };
  }

  // Fetch popular jewelry with pagination support
  async fetchPopularJewelry(page = 1, limit = 8) {
    const result = await apiRequest(
      `/jewelry/popular?page=${page}&limit=${limit}`,
    );
    return {
      jewelry: result.data || [],
      pagination: result.pagination || { total: 0, page: 1, totalPages: 1 },
    };
  }

  // Local storage methods (for client-side only jewelry management)
  addJewelryLocal(jewelry, jewelryData, jewelryImage) {
    return [...jewelry, { ...jewelryData, image: jewelryImage }];
  }

  deleteJewelryLocal(jewelry, index) {
    const newJewelry = [...jewelry];
    newJewelry.splice(index, 1);
    return newJewelry;
  }

  // Helper method to get proper image URL
  getImageUrl(imagePath, baseUrl = this.baseUrl) {
    if (!imagePath) {
      return null;
    }

    // If it's already a full URL or blob URL, return as is
    if (imagePath.startsWith("http") || imagePath.startsWith("blob:")) {
      return imagePath;
    }

    // If it starts with /, it's a relative path from public folder
    if (imagePath.startsWith("/")) {
      return `${baseUrl}${imagePath}`;
    }

    // If it's just a filename, assume it's in uploads folder
    return `${baseUrl}/uploads/${imagePath}`;
  }
}

export default JewelryController;
