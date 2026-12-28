import { apiRequest } from "./api";

class GemController {
  // Returns the initial data structure for a new gem
  getInitialGemData() {
    return {
      name: "",
      category: "",
      description: "",
      clarity: "",
      color: "",
      origin: "",
      cut: "",
      treatment: "",
      certificateNumber: "",
      laboratory: "",
      price: "",
      caratWeight: "",
      hardness: "",
      inStock: true,
      dimensions: {
        length: "",
        width: "",
        depth: "",
      },
    };
  }

  // Validates gem form data & optional image file
  validateGemData(gemData, imageFile = null, requireImage = false) {
    const errors = [];
    const textRegex = /^[a-zA-Z0-9\s\-&'().,/]+$/;

    if (!gemData.name || gemData.name.trim().length < 2) {
      errors.push("Gem name must be at least 2 characters");
    } else if (!textRegex.test(gemData.name.trim())) {
      errors.push("Gem name contains invalid characters");
    }

    if (!gemData.category || gemData.category.trim().length < 2) {
      errors.push("Category is required");
    }

    if (
      gemData.certificateNumber &&
      !/^[a-zA-Z0-9\-/]+$/.test(gemData.certificateNumber.trim())
    ) {
      errors.push(
        "Certificate number can only contain letters, numbers, '-' or '/'",
      );
    }

    if (
      gemData.price !== "" &&
      (isNaN(gemData.price) || Number(gemData.price) <= 0)
    ) {
      errors.push("Price must be greater than 0");
    }

    if (
      gemData.caratWeight !== "" &&
      (isNaN(gemData.caratWeight) || Number(gemData.caratWeight) <= 0)
    ) {
      errors.push("Carat weight must be greater than 0");
    }

    if (
      gemData.hardness !== "" &&
      (isNaN(gemData.hardness) ||
        Number(gemData.hardness) < 1 ||
        Number(gemData.hardness) > 10)
    ) {
      errors.push("Mohs hardness must be between 1 and 10");
    }

    if (gemData.dimensions) {
      ["length", "width", "depth"].forEach((dim) => {
        const val = gemData.dimensions[dim];
        if (
          val !== "" &&
          val !== undefined &&
          (isNaN(val) || Number(val) <= 0)
        ) {
          errors.push(`Dimension ${dim} must be greater than 0`);
        }
      });
    }

    // Image validation (PNG/JPG/WEBP, max 10MB)
    if (requireImage && !imageFile) {
      errors.push("Gemstone image is required");
    } else if (imageFile) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(imageFile.type)) {
        errors.push("Image must be PNG, JPG, or WEBP");
      } else if (imageFile.size > 10 * 1024 * 1024) {
        errors.push("Image size must be under 10MB");
      }
    }

    return errors;
  }

  // Adds a new gem to the backend by sending a POST request with the gem data and an optional image file
  async addGem(gemData, imageFiles = []) {
    const formData = new FormData();

    Object.entries(gemData).forEach(([key, value]) => {
      if (key === "dimensions") {
        formData.append("dimensions", JSON.stringify(value));
      } else if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    const imageFile = Array.isArray(imageFiles) ? imageFiles[0] : imageFiles;
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const result = await apiRequest("/gems", {
      method: "POST",
      body: formData,
    });

    return result.data;
  }

  async fetchGems(page = 1, limit = 50) {
    const result = await apiRequest(`/gems?page=${page}&limit=${limit}`);
    return result.data;
  }

  // Fetches gems with pagination support, returning both the gems and pagination info
  async fetchGemsPaginated(page = 1, limit = 6) {
    const result = await apiRequest(`/gems?page=${page}&limit=${limit}`);
    return {
      gems: result.data,
      pagination: result.pagination,
    };
  }

  // Fetches a single gem by its ID
  async getGemById(id) {
    const result = await apiRequest(`/gems/${id}`);
    return result.data;
  }

  // Updates an existing gem by sending a PUT request with the updated gem data and an optional image file
  async updateGem(id, gemData, imageFiles = []) {
    const formData = new FormData();

    Object.entries(gemData).forEach(([key, value]) => {
      if (key === "dimensions") {
        formData.append("dimensions", JSON.stringify(value));
      } else if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    const imageFile = Array.isArray(imageFiles) ? imageFiles[0] : imageFiles;
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const result = await apiRequest(`/gems/${id}`, {
      method: "PUT",
      body: formData,
    });

    return result.data;
  }

  // Deletes a gem by its ID
  async deleteGem(id) {
    const result = await apiRequest(`/gems/${id}`, {
      method: "DELETE",
    });
    return result;
  }

  // Generates the full URL for an image based on its path
  getImageUrl(image) {
    if (!image) return "";
    if (image.startsWith("http")) return image;
    return `http://localhost:5000${image}`;
  }

  // Renders the value of a gem field based on its key, applying specific formatting for certain fields
  renderGemFieldValue(gem, key) {
    const value = gem[key];
    if (key === "inStock") return value ? "In Stock" : "Out of Stock";
    if (key === "dimensions" && value && typeof value === "object") {
      return `${value.length || 0} × ${value.width || 0} × ${value.depth || 0} mm`;
    }
    if (key === "price" && value !== undefined && value !== "") {
      return `$${value}`;
    }
    if (value === undefined || value === null || value === "") return "-";
    return String(value);
  }
}

export default GemController;
