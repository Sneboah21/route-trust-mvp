export async function getAiHealth() {
  const res = await fetch("http://localhost:5000/health");

  if (!res.ok) {
    throw new Error("Failed to fetch AI layer health");
  }

  return res.json();
}