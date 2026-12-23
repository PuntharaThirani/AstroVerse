
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  CalendarDays,
  Edit3,
  Save,
  X,
  ShieldCheck,
  Camera,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import "./Profile.css";

function Profile() {
  const { user } = useAuth();

  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [editName, setEditName] = useState("");
  const [editAvatar, setEditAvatar] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!user) return;

    const loadProfile = async () => {
      setLoading(true);
      setError("");

      const { data, error: fetchError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (fetchError) {
        setError(fetchError.message);
      }

      const name =
        data?.display_name ||
        user.user_metadata?.display_name ||
        "";

      const avatar = data?.avatar_url || "";

      setDisplayName(name);
      setEditName(name);
      setAvatarUrl(avatar);
      setEditAvatar(avatar);

      setLoading(false);
    };

    loadProfile();
  }, [user]);

  const handleEdit = () => {
    setEditName(displayName);
    setEditAvatar(avatarUrl);
    setError("");
    setSuccess("");
    setEditing(true);
  };

  const handleCancel = () => {
    setEditName(displayName);
    setEditAvatar(avatarUrl);
    setEditing(false);
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const trimmedName = editName.trim();
    const trimmedAvatar = editAvatar.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    if (
      trimmedAvatar &&
      !/^https?:\/\/.+/i.test(trimmedAvatar)
    ) {
      setError("Please enter a valid image URL starting with http:// or https://.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const { error: updateError } = await supabase
      .from("profiles")
      .upsert(
        {
          id: user.id,
          display_name: trimmedName,
          avatar_url: trimmedAvatar || null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      );

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setDisplayName(trimmedName);
    setAvatarUrl(trimmedAvatar);
    setEditing(false);
    setSuccess("Your profile has been updated successfully.");
  };

  const initials = (displayName || user?.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="profile-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <div>
          <span className="profile-eyebrow">ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>

        {!editing && (
          <button className="profile-edit-btn" onClick={handleEdit}>
            <Edit3 size={17} />
            Edit Profile
          </button>
        )}
      </div>

      {error && <div className="profile-message profile-error">{error}</div>}
      {success && (
        <div className="profile-message profile-success">{success}</div>
      )}

      <div className="profile-grid">
        <section className="profile-card profile-main-card">
          <div className="profile-cover">
            <div className="profile-avatar">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Profile"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
          </div>

          <div className="profile-main-info">
            <h2>{displayName || "AstroVerse User"}</h2>
            <p>{user?.email}</p>
            <span className="profile-status">
              <ShieldCheck size={15} />
              Registered User
            </span>
          </div>

          {editing ? (
            <form className="profile-form" onSubmit={handleSave}>
              <div className="profile-field">
                <label htmlFor="displayName">Display Name</label>
                <input
                  id="displayName"
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Enter your name"
                  maxLength={80}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="avatarUrl">Profile Image URL</label>
                <input
                  id="avatarUrl"
                  type="url"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
                <small>
                  Optional. Add a publicly accessible image URL.
                </small>
              </div>

              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={saving}
                >
                  <Save size={16} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="profile-detail-item">
                <UserRound size={19} />
                <div>
                  <span>Full Name</span>
                  <strong>{displayName || "Not added yet"}</strong>
                </div>
              </div>

              <div className="profile-detail-item">
                <Mail size={19} />
                <div>
                  <span>Email Address</span>
                  <strong>{user?.email || "Not available"}</strong>
                </div>
              </div>

              <div className="profile-detail-item">
                <CalendarDays size={19} />
                <div>
                  <span>Account Created</span>
                  <strong>
                    {user?.created_at
                      ? new Date(user.created_at).toLocaleDateString()
                      : "Not available"}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="profile-card profile-side-card">
          <div className="profile-side-icon">
            <Camera size={24} />
          </div>

          <h3>Your AstroVerse Account</h3>
          <p>
            Your account allows you to explore astronomy content and save
            your favourite discoveries.
          </p>

          <div className="profile-account-info">
            <span>Account Status</span>
            <strong>
              <span className="profile-online-dot"></span>
              Active
            </strong>
          </div>

          <div className="profile-account-info">
            <span>Authentication</span>
            <strong>Supabase Auth</strong>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;
