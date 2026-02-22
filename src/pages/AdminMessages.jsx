import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import Chat from "./Chat";
import "./AdminMessages.css";

export default function AdminMessages() {
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState(null);

  // Load all client chats
  useEffect(() => {
    const chatsRef = collection(db, "chats");
    const unsubscribe = onSnapshot(chatsRef, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setClients(data);
      if (!selectedClientId && data.length > 0) setSelectedClientId(data[0].id);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="chat-container">

      {/* LEFT - client list */}
      <div className="chat-sidebar">
        <h3>Clients</h3>
        {clients.map(client => (
          <div
            key={client.id}
            className={`client-item ${selectedClientId === client.id ? "active" : ""}`}
            onClick={() => setSelectedClientId(client.id)}
          >
            👤 {client.clientId}
          </div>
        ))}
      </div>

      {/* RIGHT - chat area */}
      <div className="chat-main">
        {selectedClientId ? (
          <Chat chatId={selectedClientId} role="admin" />
        ) : (
          <p>Select a client to chat</p>
        )}
      </div>

    </div>
  );
}