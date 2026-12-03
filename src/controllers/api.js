const BASE_URL = "http://localhost:3000/api";

// Non-public (admin protected) endpoints 3
const PROTECTED_ENDPOINTS = ["/gems/create", "/gems/update", "/gems/delete"];

export async function apiRequest(url, options = {}) {
  const isProtected = PROTECTED_ENDPOINTS.some((path) => url.includes(path));

  // 1. Request part (attach accessToken if protected)
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = localStorage.getItem("accessToken");
  if (token && isProtected) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  // 2. Response part (if 401, refresh token and retry)
  if (response.status === 401 && isProtected && !options._retry) {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) throw new Error("Refresh token not found");

      const refreshRes = await fetch(`${BASE_URL}/auth/admin/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      const refreshData = await refreshRes.json();
      if (!refreshRes.ok) throw new Error("Token refresh failed");

      localStorage.setItem("accessToken", refreshData.data.accessToken);

      // Retry the failed request
      return apiRequest(url, { ...options, _retry: true });
    } catch (error) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      window.location.href = "/login";
      throw error;
    }
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}