import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BackButton from "../components/BackButton";

export default function Profile() {
  const { user } = useAuth(); const nav = useNavigate();
  const logout = async () => { await signOut(auth); nav("/login"); };
  if (!user) return null;
  return (
    <div className="screen">
      <BackButton />
      <div style={{ marginTop: 80, textAlign:"center" }}>
        <img className="avatar" src={user.photoURL} alt="" style={{ width: 110, height: 110 }} />
        <h1 className="title" style={{ marginTop: 16 }}>{user.displayName}</h1>
        <p className="sub">{user.email}</p>
        <div className="glass" style={{ padding: 16, marginTop: 20, textAlign:"left" }}>
          <p>🟢 Online</p>
          <p style={{ marginTop: 8 }}>🌙 Dark Theme</p>
        </div>
        <button className="btn-gradient" style={{ marginTop: 30 }} onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
