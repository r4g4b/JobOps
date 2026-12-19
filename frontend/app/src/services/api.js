const API_URL = "/api";

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

export function getProfile() {
  return request("/profiles/1");
}

export function updateProfile(profile) {
  return request("/profiles/1", {
    method: "PUT",
    body: JSON.stringify({ id: 1, ...profile }),
  });
}

export function getSettings() {
  return request("/settings/1");
}

export function updateSettings(settings) {
  return request("/settings/1", {
    method: "PUT",
    body: JSON.stringify({ id: 1, ...settings }),
  });
}
