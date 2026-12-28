import { apiRequest } from "./api";

class SpecController {
  async saveSpecs(type, specs) {
    const result = await apiRequest("/specs", {
      method: "POST",
      body: JSON.stringify({ type, specs }),
    });
    return result.data;
  }

  async getSpecsByType(type) {
    const result = await apiRequest(`/specs?type=${encodeURIComponent(type)}`);
    return result.data;
  }

  async fetchSpecsPaginated(page = 1, limit = 10) {
    const result = await apiRequest(`/specs?page=${page}&limit=${limit}`);
    return {
      specsList: result.data,
      pagination: result.pagination,
    };
  }

  async updateSpecs(id, type, specs) {
    const result = await apiRequest(`/specs/${id}`, {
      method: "PUT",
      body: JSON.stringify({ type, specs }),
    });
    return result.data;
  }

  async deleteSpecs(id) {
    const result = await apiRequest(`/specs/${id}`, {
      method: "DELETE",
    });
    return result;
  }

  // Validate a single spec item before adding to list
  validateSpecEntry(name, value, existingSpecs = []) {
    const errors = [];
    const textRegex = /^[a-zA-Z0-9\s\-&'().,/]+$/;

    if (!name || name.trim().length < 2) {
      errors.push("Spec name must be at least 2 characters");
    } else if (!textRegex.test(name.trim())) {
      errors.push("Spec name contains invalid characters");
    }

    if (!value || !value.trim()) {
      errors.push("Spec value is required");
    }

    const isDuplicate = existingSpecs.some(
      (s) => s.name.trim().toLowerCase() === name.trim().toLowerCase(),
    );
    if (isDuplicate) {
      errors.push(`Spec '${name.trim()}' already added in the list`);
    }

    return errors;
  }

  // Validate the full specifications list before saving/updating
  validateSpecData(type, specs = []) {
    const errors = [];

    if (!type || !type.trim()) {
      errors.push("Please select a jewelry type");
    }

    if (!Array.isArray(specs) || specs.length === 0) {
      errors.push("At least one specification entry is required");
    } else {
      const hasInvalid = specs.some((s) => !s.name?.trim() || !s.value?.trim());
      if (hasInvalid) {
        errors.push("All specifications must have a valid name and value");
      }
    }

    return errors;
  }
}

export default SpecController;
