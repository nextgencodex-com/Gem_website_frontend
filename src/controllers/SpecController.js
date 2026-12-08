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
}

export default SpecController;