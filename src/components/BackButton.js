import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function BackButton({ to }) {
  const navigate = useNavigate();
  return (
    <button
      className="back-btn"
      onClick={() => (to ? navigate(to) : navigate(-1))}
      aria-label="Back"
    >
      <FiArrowLeft size={22} />
    </button>
  );
}
