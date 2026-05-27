type Props = {
  title: string;
  data: Record<string, unknown>;
};

export function ApiStatusCard({ title, data }: Props) {
  const isOk =
    data.status === "ok" || data.database === "connected";

  return (
    <div
      style={{
        border: `1px solid ${isOk ? "#bbddd9" : "#f5c6cb"}`,
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "16px",
        background: isOk ? "#f0faf9" : "#fff5f5",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "8px",
        }}
      >
        <span style={{ fontSize: "1.1rem" }}>
          {isOk ? "✅" : "❌"}
        </span>
        <h3 style={{ margin: 0, fontWeight: "600" }}>{title}</h3>
      </div>
      <pre
        style={{
          background: "#f4f4f4",
          borderRadius: "8px",
          padding: "12px",
          fontSize: "0.85rem",
          overflowX: "auto",
          margin: 0,
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}