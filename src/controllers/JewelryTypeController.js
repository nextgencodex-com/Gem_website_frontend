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
}

export default JewelryTypeController;
