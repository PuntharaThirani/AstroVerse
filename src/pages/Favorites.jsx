
import { useState } from "react";

import {
  Star,
  Trash2,
  ExternalLink,
  Search,
  BookmarkX,
  LoaderCircle,
  ImageOff,
} from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";
import "./Favorites.css";

function Favorites() {
  const {
    favorites,
    removeFavorite,
    loading,
  } = useFavorites();

  const [searchTerm, setSearchTerm] = useState("");
  const [removingId, setRemovingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const filteredFavorites = favorites.filter((item) =>
    item.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRemove = async (id) => {
    if (removingId !== null) return;

    try {
      setRemovingId(id);
      setErrorMessage("");

      const result = await removeFavorite(id);

      if (result?.error) {
        setErrorMessage(
          "Could not remove favorite. Please try again."
        );
      }
    } catch (error) {
      console.error("Remove favorite error:", error);

      setErrorMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setRemovingId(null);
    }
  };

  if (loading) {
    return (
      <div className="favorites-loading">
        <LoaderCircle
          size={35}
          className="favorites-spinner"
        />
        <p>Loading your favorites...</p>
      </div>
    );
  }

  return (
    <div className="favorites-page">

      {/* Header */}
      <div className="favorites-header">
        <div>
          <span className="favorites-eyebrow">
            YOUR PERSONAL COLLECTION
          </span>

          <h1>My Favorites</h1>

          <p>
            All your saved discoveries in one place.
          </p>
        </div>

        <div className="favorites-header-icon">
          <Star size={34} />
        </div>
      </div>

      {/* Summary */}
      <div className="favorites-summary">
        <div className="favorites-summary-icon">
          <BookmarkX size={23} />
        </div>

        <div>
          <span>Saved Discoveries</span>
          <h2>{favorites.length}</h2>
        </div>
      </div>

      {/* Search */}
      {favorites.length > 0 && (
        <div className="favorites-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search your favorites..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}

      {/* Error */}
      {errorMessage && (
        <p className="favorites-error">
          {errorMessage}
        </p>
      )}

      {/* Favorites Cards */}
      {filteredFavorites.length > 0 ? (
        <div className="favorites-grid">

          {filteredFavorites.map((item) => (
            <article
              className="favorite-card"
              key={item.id}
            >

              <div className="favorite-image">

                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextElementSibling.style.display =
                        "flex";
                    }}
                  />
                ) : null}

                <div
                  className="favorite-image-fallback"
                  style={{
                    display: item.image ? "none" : "flex",
                  }}
                >
                  <ImageOff size={35} />
                  <span>Image unavailable</span>
                </div>

                <button
                  type="button"
                  className="favorite-remove"
                  onClick={() => handleRemove(item.id)}
                  disabled={removingId !== null}
                  title="Remove from favorites"
                  aria-label={`Remove ${item.title} from favorites`}
                >
                  {removingId === item.id ? (
                    <LoaderCircle
                      size={17}
                      className="favorites-spinner"
                    />
                  ) : (
                    <Trash2 size={17} />
                  )}
                </button>

              </div>

              <div className="favorite-card-content">

                <span>
                  {item.category || "Astronomy"}
                </span>

                <h3>{item.title}</h3>

                <p>
                  {item.description || "No description available."}
                </p>

                {item.source && (
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore
                    <ExternalLink size={14} />
                  </a>
                )}

              </div>
            </article>
          ))}

        </div>
      ) : (
        <div className="favorites-empty">

          <div className="favorites-empty-icon">
            <Star size={35} />
          </div>

          <h2>
            {favorites.length === 0
              ? "No Favorites Yet"
              : "No Matching Discoveries"}
          </h2>

          <p>
            {favorites.length === 0
              ? "Explore AstroVerse and save the discoveries you find interesting."
              : "Try another search term."}
          </p>

        </div>
      )}

    </div>
  );
}

export default Favorites;
