
import { Routes, Route, Outlet } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import SolarSystem from "./pages/SolarSystem";
import Discover from "./pages/Discover";
import PlanetExplorer from "./pages/PlanetExplorer";
import APOD from "./pages/APOD";
import SpaceNews from "./pages/SpaceNews";
import Gallery from "./pages/Gallery";
import Quiz from "./pages/Quiz";
import Favorites from "./pages/Favorites";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

// Layout for authenticated pages
function MainLayout() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/solar-system" element={<SolarSystem />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/apod" element={<APOD />} />
          <Route path="/news" element={<SpaceNews />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/planets" element={<PlanetExplorer />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
}

export default App;
