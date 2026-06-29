import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  collection, addDoc, onSnapshot, orderBy, query,
  serverTimestamp, doc, deleteDoc, updateDoc
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { FiArrowLeft, FiSend, FiSmile, FiPaperclip, FiTrash2, FiMoreVertical } from "react-icons/fi";
import EmojiPicker from "emoji-picker-react";

export default function Chat() {
  const { chatId, otherUid } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [menuFor, setMenuFor] = useState(null); // message id
  const scrollRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    });
    return unsub;
  }, [chatId]);

  const send = async () => {
    if (!text.trim()) return;
    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: text.trim(),
      senderId: user.uid,
      createdAt: serverTimestamp(),
      type: "text",
    });
    setText("");
    setShowEmoji(false);
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `chats/${chatId}/${Date.now()}_${file.name}`;
    const r = ref(storage, path);
    await uploadBytes(r, file);
    const url = await getDownloadURL(r);
    const isImg = file.type.startsWith("image/");
    await addDoc(collection(db, "chats", chatId, "messages"), {
      senderId: user.uid,
      createdAt: serverTimestamp(),
      type: isImg ? "image" : "file",
      url,
      fileName: file.name,
    });
    e.target.value = "";
  };

  // Delete from your view + db (Delete for everyone)
  const deleteMessage = async (id) => {
    await deleteDoc(doc(db, "chats", chatId, "messages", id));
    setMenuFor(null);
  };

  // Unsend = mark deleted, keep placeholder "This message was deleted"
  const unsendMessage = async (id) => {
    await updateDoc(doc(db, "chats", chatId, "messages", id), {
      text: "",
      url: "",
      type: "deleted",
    });
    setMenuFor(null);
  };

  // Delete the whole chat (all messages)
  const deleteChat = async () => {
    if (!window.confirm("Delete entire chat?")) return;
    for (const m of messages) {
      await deleteDoc(doc(db, "chats", chatId, "messages", m.id));
    }
    navigate("/home");
  };

  return (
    <div className="screen chat-screen">
      {/* Top bar with back arrow + delete chat */}
      <div className="chat-topbar glass">
        <button className="icon-btn" onClick={() => navigate("/home")} aria-label="Back">
          <FiArrowLeft size={22} />
        </button>
        <div className="chat-title">Chat</div>
        <button className="icon-btn" onClick={deleteChat} aria-label="Delete chat" title="Delete chat">
          <FiTrash2 size={20} />
        </button>
      </div>

      <div className="messages">
        {messages.map((m) => {
          const mine = m.senderId === user.uid;
          return (
            <div key={m.id} className={`msg-row ${mine ? "mine" : "theirs"}`}>
              <div className={mine ? "bubble-me" : "bubble-you"}>
                {m.type === "deleted" && <i className="deleted-text">This message was deleted</i>}
                {m.type === "text" && <span>{m.text}</span>}
                {m.type === "image" && <img src={m.url} alt="" className="msg-img" />}
                {m.type === "file" && (
                  <a href={m.url} target="_blank" rel="noreferrer">📎 {m.fileName}</a>
                )}
              </div>

              {/* 3-dot menu on each message */}
              <button
                className="msg-menu-btn"
                onClick={() => setMenuFor(menuFor === m.id ? null : m.id)}
              >
                <FiMoreVertical />
              </button>

              {menuFor === m.id && (
                <div className="msg-menu glass">
                  {mine && m.type !== "deleted" && (
                    <button onClick={() => unsendMessage(m.id)}>Unsend</button>
                  )}
                  <button onClick={() => deleteMessage(m.id)}>Delete</button>
                </div>
              )}
            </div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      {showEmoji && (
        <div className="emoji-wrap">
          <EmojiPicker
            onEmojiClick={(e) => setText((t) => t + e.emoji)}
            theme="dark"
          />
        </div>
      )}

      <div className="chat-input-bar">
        <button className="icon-btn" onClick={() => setShowEmoji((s) => !s)}>
          <FiSmile size={22} />
        </button>
        <button className="icon-btn" onClick={() => fileRef.current.click()}>
          <FiPaperclip size={22} />
        </button>
        <input type="file" hidden ref={fileRef} onChange={handleFile} />
        <input
          className="input"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="btn-gradient send-btn" onClick={send}>
          <FiSend size={20} />
        </button>
      </div>
    </div>
  );
}
