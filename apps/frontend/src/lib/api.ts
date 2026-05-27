const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function getBackendHealth() {
  const res = await fetch(`${API_BASE_URL}/health`, {
    cache: "no-store"
  });

  if (!res.ok) {
    throw new Error("Failed to fetch backend health");
  }

  return res.json();
}

export async function getDatabaseHealth() {
  const res = await fetch(`${API_BASE_URL}/api/db/health`, {
    cache: "no-store"
  });

  if (!res.ok) {
    throw new Error("Failed to fetch database health");
  }

  return res.json();
}

export async function fetchFromApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}