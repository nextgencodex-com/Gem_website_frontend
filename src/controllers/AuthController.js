import { apiRequest } from "./api";

class AuthController {
  async login(email, password) {
    const result = await apiRequest("/auth/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    // Save tokens and admin info in localStorage
    localStorage.setItem("accessToken", result.data.accessToken);
    localStorage.setItem("refreshToken", result.data.refreshToken);
    localStorage.setItem("admin", result.data.admin.name);

    return result.data;
  }
}

export default AuthController;