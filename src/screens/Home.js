import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import TopBar from "../components/TopBar";
import { FiEdit, FiUser } from "react-icons/fi";

export default function Home() {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "chats"), where("members", "array-contains", user.uid));
    return onSnapshot(q, (snap) => setChats(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  }, [user]);

  return (
    <div className="screen">
      <TopBar title="Chats" showBack={false}
        right={<button className="icon-btn" onClick={() => navigate("/profile")}><FiUser /></button>} />

      {chats.length === 0 ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
          <img className="illus" src="https://cdn-icons-png.flaticon.com/512/4076/4076478.png" alt="" />
          <h3 style={{ marginTop: 16 }}>No chats yet</h3>
          <p className="subtitle">Tap + to start a new conversation</p>
        </div>
      ) : (
        <div style={{ flex: 1, overflowY: "auto", marginTop: 10 }}>
          {chats.map(c => {
            const other = c.membersInfo?.find(m => m.uid !== user.uid);
            return (
              <div key={c.id} className="user-row"
                onClick={() => navigate(`/chat/${c.id}/${other?.uid}`)}>
                <div className="avatar">{other?.name?.[0]?.toUpperCase() || "U"}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{other?.name || "User"}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
                    {c.lastMessage || "Say hi!"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button className="btn-gradient" onClick={() => navigate("/users")}
        style={{ position: "absolute", bottom: 20, right: 20, width: 60, height: 60, borderRadius: "50%", padding: 0 }}>
        <FiEdit size={22} />
      </button>
    </div>
  );
}
