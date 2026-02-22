import { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  doc,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import "./AdminMessages.css";

export default function Chat({ chatId, chatName, role }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (!chatId) return;

    const messagesRef = collection(db, "chats", chatId, "messages");
    const q = query(messagesRef, orderBy("timestamp", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [chatId]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input) return;

    const messagesRef = collection(db, "chats", chatId, "messages");
    await addDoc(messagesRef, {
      text: input,
      senderId: auth.currentUser.uid,
      senderRole: role,
      timestamp: serverTimestamp()
    });

    setInput("");
  };

  return (
    <div className="chat-main">
      {/* Header */}
      <div className="chat-header">
        Chat with {chatId} {/* client name or UID */}
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`message ${msg.senderRole === role ? "admin" : "client"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <form className="chat-input" onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}