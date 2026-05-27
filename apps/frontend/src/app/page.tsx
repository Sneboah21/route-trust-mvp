export default function HomePage() {
  return (
    <main style={{ padding: "32px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "8px" }}>
        Route Trust MVP
      </h1>
      <p style={{ color: "#555", marginBottom: "32px" }}>
        A personalized navigation trust layer — explainable, predictable, and yours.
      </p>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <a
          href="/plan"
          style={{
            background: "#01696f",
            color: "#fff",
            padding: "12px 24px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          Open Planner →
        </a>
      </div>
    </main>
  );
}