import { auth } from "../firebase";
import Chat from "./Chat";


export default function ClientMessages() {
  const clientId = auth.currentUser.uid; 

  return (
    <div className="chat-main">
      <Chat chatId={clientId} role="client" />
    </div>
  );
}