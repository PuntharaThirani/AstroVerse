
import { useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Image as ImageIcon,
  RefreshCw,
  Telescope,
  ExternalLink,
} from "lucide-react";
import "./APOD.css";

const APOD_API =
  "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

function getToday() {
  return new Date().toLocaleDateString("en-CA");
}

// Convert YYYY-MM-DD into NASA's YYMMDD date format
function convertDate(date) {
  const [year, month, day] = date.split("-");
  return `${year.slice(2)}${month}${day}`;
}

// Remove HTML tags from NASA explanation text
function cleanText(text = "") {
  return text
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

  const fetchAPOD = async (date) => {
    try {
      setLoading(true);
      setError("");
      setApod(null);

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

          <button onClick={handleToday}>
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

          <button onClick={() => fetchAPOD(selectedDate)}>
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

              <p>
                {cleanText(apod.explanation)}
              </p>
            </div>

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
