
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Search,
  RefreshCw,
  Newspaper,
  CalendarDays,
  ExternalLink,
  Clock,
  Rocket,
  Heart,
} from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";
import "./SpaceNews.css";

const NEWS_API = "https://api.spaceflightnewsapi.net/v4/articles/";

const categories = [
  "All",
  "SpaceX",
  "NASA",
  "Space Exploration",
  "Astronomy",
];

function SpaceNews() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingFavorites, setPendingFavorites] = useState([]);
  const [favoriteError, setFavoriteError] = useState("");

  const { toggleFavorite, isFavorite } = useFavorites();

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(NEWS_API, {
        params: {
          limit: 40,
          ordering: "-published_at",
        },
      });

      setArticles(response.data.results || []);
    } catch (err) {
      console.error("Space News API Error:", err);
      setError("Unable to load space news. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleFavorite = async (article) => {
    const favoriteId = `news-${article.id}`;

    if (pendingFavorites.includes(favoriteId)) return;

    setPendingFavorites((previous) => [...previous, favoriteId]);
    setFavoriteError("");

    const result = await toggleFavorite({
      id: favoriteId,
      title: article.title,
      category: `Space News - ${article.news_site || "News"}`,
      description: article.summary || "",
      image: article.image_url || "",
      source: article.url || "",
    });

    if (result?.error) {
      setFavoriteError(
        "Unable to update favorites. Please try again."
      );
    }

    setPendingFavorites((previous) =>
      previous.filter((id) => id !== favoriteId)
    );
  };

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const title = article.title?.toLowerCase() || "";
      const summary = article.summary?.toLowerCase() || "";
      const query = search.toLowerCase();

      const matchesSearch =
        title.includes(query) || summary.includes(query);

      const categoryText = [
        article.title,
        article.summary,
        ...(article.news_site ? [article.news_site] : []),
        ...(article.launches || []).map(
          (item) => item.provider || ""
        ),
      ]
        .join(" ")
        .toLowerCase();

      let matchesCategory = true;

      if (activeCategory === "SpaceX") {
        matchesCategory = categoryText.includes("spacex");
      } else if (activeCategory === "NASA") {
        matchesCategory = categoryText.includes("nasa");
      } else if (activeCategory === "Space Exploration") {
        matchesCategory =
          /mission|rocket|launch|spacecraft|satellite|exploration/.test(
            categoryText
          );
      } else if (activeCategory === "Astronomy") {
        matchesCategory =
          /galaxy|planet|star|nebula|black hole|astronomy|telescope|cosmic/.test(
            categoryText
          );
      }

      return matchesSearch && matchesCategory;
    });
  }, [articles, search, activeCategory]);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  const renderFavoriteButton = (article) => {
    const favoriteId = `news-${article.id}`;
    const saved = isFavorite(favoriteId);
    const pending = pendingFavorites.includes(favoriteId);

    return (
      <button
        type="button"
        className={`space-news-favorite ${
          saved ? "active" : ""
        }`}
        onClick={() => handleFavorite(article)}
        disabled={pending}
        aria-label={
          saved
            ? "Remove from favorites"
            : "Save to favorites"
        }
        aria-pressed={saved}
        title={
          saved
            ? "Remove from Favorites"
            : "Save to Favorites"
        }
      >
        <Heart
          size={18}
          fill={saved ? "currentColor" : "none"}
        />

        <span>
          {pending
            ? "Updating..."
            : saved
              ? "Saved"
              : "Save"}
        </span>
      </button>
    );
  };

  return (
    <div className="space-news-page">

      <div className="space-news-header">
        <div>
          <span className="space-news-eyebrow">
            BEYOND EARTH
          </span>

          <h1>Space News</h1>

          <p>
            Stay updated with the latest discoveries,
            missions and developments in space science.
          </p>
        </div>

        <div className="space-news-header-icon">
          <Newspaper size={35} />
        </div>
      </div>

      <section className="space-news-toolbar">
        <div className="space-news-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search space news..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <button
          className="space-news-refresh"
          onClick={fetchNews}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </section>

      <section className="space-news-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "active" : ""
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      {favoriteError && (
        <p className="space-news-favorite-error">
          {favoriteError}
        </p>
      )}

      {loading && (
        <div className="space-news-loading">
          <div className="space-news-spinner" />
          <h3>Discovering the latest news...</h3>
          <p>Loading space exploration updates.</p>
        </div>
      )}

      {!loading && error && (
        <div className="space-news-error">
          <Newspaper size={35} />
          <h3>Unable to load news</h3>
          <p>{error}</p>

          <button onClick={fetchNews}>
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {featuredArticle && (
            <section className="space-news-featured">
              <div className="space-news-featured-image">
                <img
                  src={featuredArticle.image_url}
                  alt={featuredArticle.title}
                />

                <span className="space-news-featured-label">
                  LATEST STORY
                </span>

                <div className="space-news-featured-favorite">
                  {renderFavoriteButton(featuredArticle)}
                </div>
              </div>

              <div className="space-news-featured-content">
                <span className="space-news-source">
                  {featuredArticle.news_site}
                </span>

                <h2>{featuredArticle.title}</h2>

                <p>{featuredArticle.summary}</p>

                <div className="space-news-meta">
                  <span>
                    <CalendarDays size={15} />
                    {formatDate(featuredArticle.published_at)}
                  </span>

                  <span>
                    <Clock size={15} />
                    {featuredArticle.updated_at
                      ? "Updated"
                      : "Published"}
                  </span>
                </div>

                <a
                  href={featuredArticle.url}
                  target="_blank"
                  rel="noreferrer"
                  className="space-news-read-more"
                >
                  Read Full Story
                  <ExternalLink size={16} />
                </a>
              </div>
            </section>
          )}

          <div className="space-news-list-heading">
            <div>
              <span className="space-news-eyebrow">
                EXPLORE MORE
              </span>
              <h2>Latest Stories</h2>
            </div>

            <span className="space-news-count">
              {filteredArticles.length} articles
            </span>
          </div>

          {remainingArticles.length > 0 ? (
            <section className="space-news-grid">
              {remainingArticles.map((article) => (
                <article
                  className="space-news-card"
                  key={article.id}
                >
                  <div className="space-news-card-image">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      loading="lazy"
                    />

                    <div className="space-news-card-favorite">
                      {renderFavoriteButton(article)}
                    </div>
                  </div>

                  <div className="space-news-card-content">
                    <span className="space-news-source">
                      {article.news_site}
                    </span>

                    <h3>{article.title}</h3>

                    <p>{article.summary}</p>

                    <div className="space-news-card-footer">
                      <span>
                        <CalendarDays size={13} />
                        {formatDate(article.published_at)}
                      </span>

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Read ${article.title}`}
                      >
                        Read More
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          ) : (
            !featuredArticle && (
              <div className="space-news-empty">
                <Search size={30} />
                <h3>No articles found</h3>
                <p>
                  Try another search term or choose a different category.
                </p>
              </div>
            )
          )}
        </>
      )}

      <div className="space-news-footer">
        <Rocket size={21} />
        <p>
          News is collected from Spaceflight News API.
          Select an article to read the complete story from its publisher.
        </p>
      </div>

    </div>
  );
}

export default SpaceNews;
