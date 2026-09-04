import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/auth/login";
import Register from "./pages/auth/Register";

import Home from "./pages/Home";
import Communities from "./pages/Communities";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";

import Layout from "./components/Layout";
import PostDetails from "./pages/PostDetails";
import CommunityDetails from "./pages/CommunityDetails";
import CommunityMembers from "./pages/CommunityMembers";

import Messages from "./pages/Messages";
function App() {
  return (
    <Routes>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main application */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>

        <Route path="/" element={<Home />} />

        <Route
          path="/communities"
          element={<Communities />}
        />


        <Route
          path="/chat/:username"
          element={<Chat />}
        />

        <Route
          path="/profile/:username"
          element={<Profile />}
        />

        <Route
          path="/post/:postId"
          element={<PostDetails />}
        />

        <Route
          path="/communities/:communityId"
          element={<CommunityDetails />}
        />

        <Route
          path="/communities/:communityId/members"
          element={<CommunityMembers />}
        />

        <Route
          path="/chat"
          element={<Messages />}
        />

      </Route>
      </Route>

    </Routes>
  );
}

export default App;