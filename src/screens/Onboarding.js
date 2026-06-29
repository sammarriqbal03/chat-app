import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const slides = [
  {
    title: "Welcome to ChatVerse",
    desc: "Chat with friends instantly anywhere, anytime.",
  },
  {
    title: "Share Moments",
    desc: "Send photos, files and emojis in real-time.",
  },
  {
    title: "Stay Connected",
    desc: "Secure, fast and always online.",
  },
];

export default function Onboarding() {
  const [i, setI] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (i < slides.length - 1) setI(i + 1);
    else navigate("/login");
  };

  const back = () => {
    if (i > 0) setI(i - 1);
    else navigate("/");
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding">

        {/* Back Button */}
        <button className="back-btn" onClick={back}>
          <FiArrowLeft size={20} />
        </button>

        {/* CENTER CONTENT */}
        <div className="center-content">
          {/* Illustration */}
          <div className="onb-illustration">
            <div className="bubble-illus">💬</div>
          </div>

          {/* Title */}
          <h1 className="onb-title">{slides[i].title}</h1>

          {/* Description */}
          <p className="onb-desc">{slides[i].desc}</p>
        </div>

        {/* BOTTOM CONTENT */}
        <div className="bottom-section">
          {/* Dots */}
          <div className="dots">
            {slides.map((_, idx) => (
              <span
                key={idx}
                className={`dot ${idx === i ? "active" : ""}`}
              />
            ))}
          </div>

          {/* Button */}
          <button className="btn-gradient" onClick={next}>
            {i === slides.length - 1 ? "Get Started" : "Next"}
          </button>
        </div>

      </div>
    </div>
  );
}