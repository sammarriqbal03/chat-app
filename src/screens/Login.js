import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { FiUser, FiLock, FiEye, FiEyeOff, FiX } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      navigate("/home");
    } catch (err) { alert(err.message); }
  };

  const google = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/home");
    } catch (err) { alert(err.message); }
  };

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="icon-btn" onClick={() => navigate(-1)}><FiX /></button>
        <div />
      </div>

      <img className="illus" src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png" alt="" />

      <h1 className="title">Welcome Back!</h1>
      <p className="subtitle">welcome back we missed you</p>

      <form onSubmit={login}>
        <div className="input-label">Email</div>
        <div className="input-wrap">
          <FiUser className="input-icon" />
          <input className="input" placeholder="yourname@gmail.com"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="input-label">Password</div>
        <div className="input-wrap">
          <FiLock className="input-icon" />
          <input className="input" type={show ? "text" : "password"} placeholder="••••••••"
            value={pass} onChange={(e) => setPass(e.target.value)} required />
          <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "rgba(255,255,255,0.6)" }}
            onClick={() => setShow(!show)}>
            {show ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <div style={{ textAlign: "right", marginBottom: 20 }}>
          <span className="link" style={{ fontSize: 12 }}></span>
        </div>

        <button type="submit" className="btn-gradient">Sign in</button>
      </form>

      <p style={{ textAlign: "center", marginTop: 18, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Or continue with</p>
      <div className="social-row">
        <button className="social-btn" onClick={google}><FcGoogle /></button>
      </div>

      <p style={{ textAlign: "center", marginTop: 24, fontSize: 13 }}>
        Don't have an account? <Link to="/signup" className="link">Sign up</Link>
      </p>
    </div>
  );
}
