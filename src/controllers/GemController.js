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

  // Validates the gem data and returns an array of error messages if any validation fails
  validateGemData(gemData) {
    const errors = [];

    if (!gemData.name || !gemData.name.trim()) {
      errors.push("Gem name is required");
    }
    if (!gemData.category || !gemData.category.trim()) {
      errors.push("Category is required");
    }
    if (gemData.price !== "" && Number(gemData.price) < 0) {
      errors.push("Price cannot be negative");
    }
    if (gemData.caratWeight !== "" && Number(gemData.caratWeight) < 0) {
      errors.push("Carat weight cannot be negative");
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
  async updateJewelry(
    id,
    jewelryData,
    jewelryImageFiles = [],
    existingImages = null,
  ) {
    const formData = new FormData();

    Object.entries(jewelryData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (existingImages !== null) {
      formData.append("existingImages", JSON.stringify(existingImages));
    }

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
