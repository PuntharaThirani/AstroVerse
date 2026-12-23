
import { Search, Bell, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Topbar() {
  const { user } = useAuth();

  const displayName =
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    "Explorer";

  return (
    <header className="topbar">
      <div className="topbar-title">
        <span>ASTRONOMY / EXPLORATION</span>
        <h3>Explore Beyond Limits</h3>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search the universe..."
          />
        </div>

        <button
          type="button"
          className="icon-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={20} />
        </button>

        <Link
          to="/profile"
          className="topbar-profile"
          title="My Profile"
        >
          <UserCircle size={25} />

          <div className="topbar-profile-details">
            <strong>{displayName}</strong>
            <span>AstroVerse Explorer</span>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Topbar;
