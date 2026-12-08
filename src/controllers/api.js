const BASE_URL = "http://localhost:3000/api";

// Non-public (admin protected) endpoints 3
const PROTECTED_ROUTES = [
  { method: "POST", path: "/gems" },
  { method: "PUT", path: "/gems" },
  { method: "DELETE", path: "/gems" },
  { method: "POST", path: "/jewelry" },
  { method: "PUT", path: "/jewelry" },
  { method: "DELETE", path: "/jewelry" },
  { method: "POST", path: "/specs" },
  { method: "PUT", path: "/specs" },
  { method: "DELETE", path: "/specs" },
];

export async function apiRequest(url, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const isProtected = PROTECTED_ROUTES.some(
    (route) => route.method === method && url.includes(route.path)
  );

  // 1. Request part (attach accessToken if protected)
  const headers = { ...options.headers };

  // Set JSON header only when not sending FormData (image upload)
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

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
      localStorage.removeItem("admin");
      localStorage.removeItem("admin-auth");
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