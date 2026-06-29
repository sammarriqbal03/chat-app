import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Splash from "./screens/Splash";
import Onboarding from "./screens/Onboarding";
import Login from "./screens/Login";
import Signup from "./screens/Signup";
import Home from "./screens/Home";
import Chat from "./screens/Chat";
import ImagePreview from "./screens/ImagePreview";
import FilePreview from "./screens/FilePreview";
import Profile from "./screens/Profile";
import UsersList from "./screens/UsersList";
import Loading from "./screens/Loading";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-bg">
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/home" element={<Protected><Home /></Protected>} />
            <Route path="/chat/:chatId/:otherUid" element={<Protected><Chat /></Protected>} />
            <Route path="/users" element={<Protected><UsersList /></Protected>} />
            <Route path="/profile" element={<Protected><Profile /></Protected>} />
            <Route path="/image-preview/:url" element={<Protected><ImagePreview /></Protected>} />
            <Route path="/file-preview/:url" element={<Protected><FilePreview /></Protected>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
