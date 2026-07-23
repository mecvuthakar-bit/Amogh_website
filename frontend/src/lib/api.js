const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed. Please try again.");
  }
  return data;
}

export function submitResponse(payload) {
  return request("/responses", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchResponses(adminKey) {
  return request("/responses", {
    headers: { "x-admin-key": adminKey },
  });
}
