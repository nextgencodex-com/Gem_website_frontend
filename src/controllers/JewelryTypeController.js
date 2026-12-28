import { apiRequest } from "./api";

class JewelryTypeController {
  async addJewelryType(name, description, imageFile) {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const result = await apiRequest("/jewelry-types", {
      method: "POST",
      body: formData,
    });

    return result.data;
  }

  async fetchJewelryTypesPaginated(page = 1, limit = 10) {
    const result = await apiRequest(
      `/jewelry-types?page=${page}&limit=${limit}`,
    );
    return {
      types: result.data,
      pagination: result.pagination,
    };
  }

  async updateJewelryType(id, name, description, imageFile) {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    if (imageFile) {
      formData.append("image", imageFile);
    }

    const result = await apiRequest(`/jewelry-types/${id}`, {
      method: "PUT",
      body: formData,
    });

    return result.data;
  }

  async deleteJewelryType(id) {
    const result = await apiRequest(`/jewelry-types/${id}`, {
      method: "DELETE",
    });
    return result;
  }

  async fetchJewelryTypeNames() {
    const result = await apiRequest("/jewelry-types/names");
    return result.data || [];
  }

  // Validate jewelry type form data & image
  validateJewelryTypeData(
    name,
    description,
    imageFile = null,
    requireImage = false,
  ) {
    const errors = [];
    const textRegex = /^[a-zA-Z0-9\s\-&'().,/]+$/;

    if (!name || name.trim().length < 2) {
      errors.push("Jewelry type name must be at least 2 characters");
    } else if (!textRegex.test(name.trim())) {
      errors.push("Jewelry type name contains invalid characters");
    }

    if (!description || description.trim().length < 5) {
      errors.push("Description must be at least 5 characters");
    }

    if (requireImage && !imageFile) {
      errors.push("Category cover image is required");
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
}

export default JewelryTypeController;
