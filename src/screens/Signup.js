import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db, googleProvider } from "../firebase";
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { FiUser, FiLock, FiMail, FiEye, FiEyeOff, FiX } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const signup = async (e) => {
    e.preventDefault();
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid, name, email, photo: "", online: true, createdAt: Date.now(),
      });
      navigate("/home");
    } catch (err) { alert(err.message); }
  };

  const google = async () => {
    try { await signInWithPopup(auth, googleProvider); navigate("/home"); }
    catch (err) { alert(err.message); }
  };

  const strength = pass.length >= 8 ? "Strong" : pass.length >= 5 ? "Medium" : pass.length > 0 ? "Weak" : "";

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="icon-btn" onClick={() => navigate(-1)}><FiX /></button>
        <div />
      </div>

      <img className="illus" src="https://cdn-icons-png.flaticon.com/512/4712/4712139.png" alt="" />

      <h1 className="title">Get Started </h1>
     

      <form onSubmit={signup}>
        <div className="input-label">Email Address</div>
        <div className="input-wrap">
          <FiMail className="input-icon" />
          <input className="input" placeholder="yourname@gmail.com"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="input-label">Your Name</div>
        <div className="input-wrap">
          <FiUser className="input-icon" />
          <input className="input" placeholder="@yourname"
            value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className="input-label">Password</div>
        <div className="input-wrap">
          <FiLock className="input-icon" />
          <input className="input" type={show ? "text" : "password"} placeholder="••••••••"
            value={pass} onChange={(e) => setPass(e.target.value)} required />
          <span style={{ position: "absolute", right: 50, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#4ade80" }}>{strength}</span>
          <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "rgba(255,255,255,0.6)" }}
            onClick={() => setShow(!show)}>{show ? <FiEyeOff /> : <FiEye />}</span>
        </div>

        <button type="submit" className="btn-gradient" style={{ marginTop: 10 }}>Sign up</button>
      </form>

      <p style={{ textAlign: "center", marginTop: 18, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Or sign up with</p>
      <div className="social-row">
        <button className="social-btn" onClick={google}><FcGoogle /></button>
      </div>

      <p style={{ textAlign: "center", marginTop: 20, fontSize: 13 }}>
        Already have account? <Link to="/login" className="link">Sign in</Link>
      </p>
    </div>
  );
}
