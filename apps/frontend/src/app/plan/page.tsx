import { ApiStatusCard } from "@/components/ApiStatusCard";
import { MapPlaceholder } from "@/components/MapPlaceholder";

async function getBackendHealth() {
  try {
    const res = await fetch("http://localhost:4000/health", {
      cache: "no-store",
    });
    return res.json();
  } catch {
    return { status: "unreachable", service: "backend" };
  }
}

async function getDatabaseHealth() {
  try {
    const res = await fetch("http://localhost:4000/api/db/health", {
      cache: "no-store",
    });
    return res.json();
  } catch {
    return { status: "unreachable", database: "unknown" };
  }
}

export default async function PlanPage() {
  const backendHealth = await getBackendHealth();
  const databaseHealth = await getDatabaseHealth();

  return (
    <main style={{ padding: "32px", maxWidth: "800px", margin: "0 auto" }}>
      <a
        href="/"
        style={{
          color: "#01696f",
          textDecoration: "none",
          fontSize: "0.9rem",
        }}
      >
        ← Back to home
      </a>

      <h1
        style={{
          fontSize: "1.8rem",
          fontWeight: "700",
          margin: "16px 0 8px",
        }}
      >
        Plan Your Route
      </h1>
      <p style={{ color: "#555", marginBottom: "24px" }}>
        Phase 1 — service connectivity check
      </p>

      <ApiStatusCard title="Backend Status" data={backendHealth} />
      <ApiStatusCard title="Database Status" data={databaseHealth} />

      <MapPlaceholder />
    </main>
  );
}