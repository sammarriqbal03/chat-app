import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import TopBar from "../components/TopBar";

export default function UsersList() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getDocs(collection(db, "users")).then(snap =>
      setUsers(snap.docs.map(d => d.data()).filter(u => u.uid !== user.uid)));
  }, [user]);

  const start = async (other) => {
    const chatId = [user.uid, other.uid].sort().join("_");
    await setDoc(doc(db, "chats", chatId), {
      members: [user.uid, other.uid],
      membersInfo: [
        { uid: user.uid, name: user.displayName || user.email.split("@")[0] },
        { uid: other.uid, name: other.name },
      ],
      createdAt: Date.now(),
    }, { merge: true });
    navigate(`/chat/${chatId}/${other.uid}`);
  };

  return (
    <div className="screen">
      <TopBar title="New Chat" />
      {users.map(u => (
        <div key={u.uid} className="user-row" onClick={() => start(u)}>
          <div className="avatar">
            {u.name?.[0]?.toUpperCase()}
            {u.online && <span className="dot-online" />}
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>{u.name}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{u.email}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
