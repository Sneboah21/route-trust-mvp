export function MapPlaceholder() {
  return (
    <div
      style={{
        width: "100%",
        height: "400px",
        borderRadius: "16px",
        background: "#e5e7eb",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "24px",
        gap: "8px",
        color: "#555",
      }}
    >
      <span style={{ fontSize: "2rem" }}>🗺️</span>
      <span style={{ fontWeight: "600", fontSize: "1rem" }}>
        Map Placeholder
      </span>
      <span style={{ fontSize: "0.85rem", color: "#888" }}>
        Mapbox integration coming in Phase 2
      </span>
    </div>
  );
}