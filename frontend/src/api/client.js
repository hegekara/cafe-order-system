const BASE = "/api";

async function request(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `HTTP ${res.status}`);
  }

  return data;
}

// Orders
export const orderApi = {
  list: () => request("GET", "/order/list"),
  add: (dto) => request("POST", "/order/add", dto),
  delete: (id) => request("DELETE", `/order/delete/${id}`),
};

// Categories
export const categoryApi = {
  list: () => request("GET", "/category/list"),
  add: (dto) => request("POST", "/category/add", dto),
  delete: (id) => request("DELETE", `/category/delete/${id}`),
};

// Tables
export const tableApi = {
  list: () => request("GET", "/table/list"),
  add: (dto) => request("POST", "/table/add", dto),
  delete: (id) => request("DELETE", `/table/delete/${id}`),
};

// System
export const systemApi = {
  health: () => request("GET", "/system/health"),
  info: () => request("GET", "/system/info"),
};
