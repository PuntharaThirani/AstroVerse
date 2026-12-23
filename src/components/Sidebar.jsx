import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Orbit,
  Telescope,
  Image,
  Newspaper,
  Globe,
  Brain,
  Heart,
  Rocket,
  LogOut,
  UserCircle,
  UserRound
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Solar System", path: "/solar-system", icon: Orbit },
  { name: "Discover", path: "/discover", icon: Telescope },
  { name: "NASA APOD", path: "/apod", icon: Image },
  { name: "Space News", path: "/news", icon: Newspaper },
  { name: "Galaxy Gallery", path: "/gallery", icon: Globe },
  { name: "Planet Explorer", path: "/planets", icon: Rocket },
  { name: "Space Quiz", path: "/quiz", icon: Brain },
  { name: "Favorites", path: "/favorites", icon: Heart },
  { name: "My Profile", path: "/profile", icon: UserRound }
];

function Sidebar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const { error } = await signOut();

      if (error) {
        throw error;
      }

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
      setLogoutError("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const displayName =
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    "Explorer";

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Orbit size={25} />
        </div>

        <div>
          <h2>AstroVerse</h2>
          <span>EXPLORE THE UNIVERSE</span>
        </div>
      </div>

      <div className="menu-label">MAIN MENU</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <Rocket size={20} />
        <p>Discover the universe, one star at a time.</p>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-user-info">
          <UserCircle size={30} />

          <div>
            <strong>{displayName}</strong>
            <span>{user?.email}</span>
          </div>
        </div>

        {logoutError && (
          <p className="logout-error">{logoutError}</p>
        )}

        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <LogOut size={17} />
          <span>{loggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;