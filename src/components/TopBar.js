import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiMoreVertical } from "react-icons/fi";

export default function TopBar({ title, showBack = true, right = null }) {
  const navigate = useNavigate();
  return (
    <div className="top-bar">
      {showBack ? (
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft />
        </button>
      ) : <div style={{ width: 40 }} />}
      <h3 style={{ fontSize: 16, fontWeight: 600 }}>{title}</h3>
      {right || <button className="icon-btn"><FiMoreVertical /></button>}
    </div>
  );
}
