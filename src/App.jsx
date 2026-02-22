import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminPanel from "./pages/AdminPanel";
import ClientPanel from "./pages/ClientPanel";
import AdminMessages from "./pages/AdminMessages";
import ClientMessages from "./pages/ClientMessages";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default redirect to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login & Register */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminPanel />}>
          <Route path="messages" element={<AdminMessages />} />
        </Route>

        {/* Client Routes */}
        <Route path="/client" element={<ClientPanel />}>
          <Route path="messages" element={<ClientMessages />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;