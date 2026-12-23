
import { useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Image as ImageIcon,
  RefreshCw,
  Telescope,
  ExternalLink,
  Heart,
} from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";
import "./APOD.css";

const APOD_API =
  "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

function getToday() {
  return new Date().toLocaleDateString("en-CA");
}

function convertDate(date) {
  const [year, month, day] = date.split("-");
  return `${year.slice(2)}${month}${day}`;
}

function cleanText(text = "") {
  return String(text)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function APOD() {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [favoriteMessage, setFavoriteMessage] = useState("");

  const { toggleFavorite, isFavorite } = useFavorites();

  const fetchAPOD = async (date) => {
    try {
      setLoading(true);
      setError("");
      setApod(null);
      setFavoriteMessage("");

      const dateCode = convertDate(date);

      const response = await axios.get(
        `${APOD_API}/${dateCode}`
      );

      setApod(response.data);
    } catch (err) {
      console.error("NASA APOD error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load NASA's picture. Please try another date."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAPOD(selectedDate);
  }, [selectedDate]);

  const handleToday = () => {
    setSelectedDate(getToday());
  };

  const favoriteId = apod?.date
    ? `apod-${apod.date}`
    : "";

  const saved = favoriteId ? isFavorite(favoriteId) : false;

  const handleFavorite = async () => {
    if (!apod || !favoriteId || favoriteLoading) return;

    setFavoriteLoading(true);
    setFavoriteMessage("");

    const result = await toggleFavorite({
      id: favoriteId,
      title: cleanText(apod.title),
      category: "NASA APOD",
      description: cleanText(apod.explanation),
      image: apod.hdurl || apod.url || apod.thumbnail_url || "",
      source: apod.permalink || "",
    });

    if (result?.error) {
      setFavoriteMessage(
        "Unable to update favorites. Please try again."
      );
    }

    setFavoriteLoading(false);
  };

  return (
    <div className="apod-page">

      <div className="apod-header">
        <div>
          <span className="apod-eyebrow">
            NASA DAILY DISCOVERY
          </span>

          <h1>Astronomy Picture of the Day</h1>

          <p>
            Explore the universe through astronomy images
            and discoveries selected by NASA.
          </p>
        </div>

        <div className="apod-header-icon">
          <Telescope size={35} />
        </div>
      </div>

      <section className="apod-date-section">
        <div className="apod-date-label">
          <CalendarDays size={19} />
          <span>Choose a date</span>
        </div>

        <div className="apod-date-controls">
          <input
            type="date"
            value={selectedDate}
            max={getToday()}
            min="1995-06-16"
            onChange={(event) =>
              setSelectedDate(event.target.value)
            }
          />

          <button type="button" onClick={handleToday}>
            <RefreshCw size={16} />
            Today
          </button>
        </div>
      </section>

      {loading && (
        <div className="apod-loading">
          <div className="apod-spinner" />
          <h3>Exploring the universe...</h3>
          <p>Loading NASA's astronomy discovery.</p>
        </div>
      )}

      {!loading && error && (
        <div className="apod-error">
          <ImageIcon size={35} />

          <h3>Something went wrong</h3>
          <p>{error}</p>

          <button
            type="button"
            onClick={() => fetchAPOD(selectedDate)}
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && apod && (
        <div className="apod-content">

          <div className="apod-media-card">

            {apod.hdurl ? (
              <a
                href={apod.hdurl}
                target="_blank"
                rel="noreferrer"
                className="apod-image-link"
              >
                <img
                  src={apod.hdurl}
                  alt={cleanText(apod.alt || apod.title)}
                  className="apod-image"
                />

                <span className="apod-image-overlay">
                  <ExternalLink size={17} />
                  View full image
                </span>
              </a>
            ) : (
              <div className="apod-unsupported">
                <ImageIcon size={35} />
                <p>
                  Image preview is not available for this discovery.
                </p>

                {apod.permalink && (
                  <a
                    href={apod.permalink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View NASA article
                  </a>
                )}
              </div>
            )}

          </div>

          <div className="apod-information">

            <div className="apod-information-top">
              <span className="apod-content-tag">
                {apod.media_type === "video"
                  ? "NASA VIDEO"
                  : "DAILY DISCOVERY"}
              </span>

              <span className="apod-date">
                <CalendarDays size={15} />
                {apod.date}
              </span>
            </div>

            <h2>{cleanText(apod.title)}</h2>

            {(apod.credit || apod.copyright) && (
              <p className="apod-copyright">
                Image credit:{" "}
                {cleanText(apod.credit || apod.copyright)}
              </p>
            )}

            <div className="apod-explanation">
              <h3>About this discovery</h3>
              <p>{cleanText(apod.explanation)}</p>
            </div>

            <div className="apod-actions">

              <button
                type="button"
                className={`apod-favorite-button ${
                  saved ? "active" : ""
                }`}
                onClick={handleFavorite}
                disabled={favoriteLoading}
                aria-pressed={saved}
              >
                <Heart
                  size={18}
                  fill={saved ? "currentColor" : "none"}
                />

                {favoriteLoading
                  ? "Updating..."
                  : saved
                    ? "Saved to Favorites"
                    : "Save to Favorites"}
              </button>

              {apod.permalink && (
                <a
                  href={apod.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="apod-hd-button"
                >
                  View NASA Article
                  <ExternalLink size={16} />
                </a>
              )}

            </div>

            {favoriteMessage && (
              <p className="apod-favorite-error">
                {favoriteMessage}
              </p>
            )}

            <p className="apod-source">
              Source: NASA Astronomy Picture of the Day
            </p>

          </div>
        </div>
      )}

      <div className="apod-footer-note">
        <Telescope size={20} />

        <p>
          Every day, NASA shares a different view of our
          fascinating universe. Explore past discoveries
          by selecting another date.
        </p>
      </div>

    </div>
  );
}

export default APOD;
