// Loading.js
export default function Loading() {
  return (
    <div className="screen" style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 50, height: 50, border: "4px solid rgba(255,255,255,0.1)", borderTop: "4px solid #ff5a8c", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
