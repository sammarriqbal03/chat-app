import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate("/onboarding"), 2200);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="screen" style={{ justifyContent: "center", alignItems: "center" }}>
      <img className="illus" style={{ width: 200 }}
        src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png" alt="logo" />
      <h1 className="title" style={{ background: "linear-gradient(90deg,#9b48dc,#ff5a8c)", WebkitBackgroundClip: "text", color: "transparent" }}>
        ChatVerse
      </h1>
      <p className="subtitle">Connect. Chat. Share.</p>
    </div>
  );
}
