
import { useState } from "react";
import {
  Star,
  Trash2,
  ExternalLink,
  Search,
  BookmarkX,
} from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import "./Favorites.css";

function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFavorites = favorites.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <div>
          <span className="favorites-eyebrow">YOUR PERSONAL COLLECTION</span>
          <h1>My Favorites</h1>
          <p>All your saved discoveries in one place.</p>
        </div>

        <div className="favorites-header-icon">
          <Star size={34} />
        </div>
      </div>

      <div className="favorites-summary">
        <div className="favorites-summary-icon">
          <BookmarkX size={23} />
        </div>

        <div>
          <span>Saved Discoveries</span>
          <h2>{favorites.length}</h2>
        </div>
      </div>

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

      {filteredFavorites.length > 0 ? (
        <div className="favorites-grid">
          {filteredFavorites.map((item) => (
            <article className="favorite-card" key={item.id}>
              <div className="favorite-image">
                <img src={item.image} alt={item.title} />

                <button
                  className="favorite-remove"
                  onClick={() => removeFavorite(item.id)}
                  title="Remove from favorites"
                  aria-label={`Remove ${item.title} from favorites`}
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="favorite-card-content">
                <span>{item.category || "Astronomy"}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                {item.source && (
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore <ExternalLink size={14} />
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
