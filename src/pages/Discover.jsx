
import { useState } from "react";
import {
  Search,
  Telescope,
  Star,
  Orbit,
  Sparkles,
  ArrowUpRight,
  X,
  Clock,
  BookOpen,
} from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import "./Discover.css";

const discoveries = [
  {
    id: 1,
    title: "Galaxies",
    category: "Universe",
    subtitle: "Explore massive collections of stars",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900",
    description:
      "Galaxies are enormous systems containing stars, gas, dust, and dark matter.",
    details:
      "Galaxies are among the largest structures in the universe. They contain billions or even trillions of stars, along with planets, gas, dust, and dark matter. Our Solar System is located inside the Milky Way galaxy.",
    fact: "The Milky Way is estimated to contain hundreds of billions of stars.",
    readTime: "5 min read",
    icon: Orbit,
  },
  {
    id: 2,
    title: "Black Holes",
    category: "Cosmic Objects",
    subtitle: "Discover the mysteries of gravity",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900",
    description:
      "Black holes are regions of space where gravity is extremely strong.",
    details:
      "A black hole is a region of spacetime where gravity is so strong that nothing, not even light, can escape from beyond its event horizon. They can form when massive stars collapse under their own gravity.",
    fact: "Black holes do not actively suck in everything around them.",
    readTime: "6 min read",
    icon: Sparkles,
  },
  {
    id: 3,
    title: "Nebulae",
    category: "Deep Space",
    subtitle: "Discover beautiful clouds in space",
    image:
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=900",
    description:
      "Nebulae are enormous clouds of gas and dust in interstellar space.",
    details:
      "Nebulae are made primarily of hydrogen, helium, and cosmic dust. Some are regions where new stars are born, while others are formed from material released by dying stars.",
    fact: "Some nebulae are known as stellar nurseries because new stars form inside them.",
    readTime: "4 min read",
    icon: Star,
  },
  {
    id: 4,
    title: "Stars",
    category: "Cosmic Objects",
    subtitle: "Understand how stars are born and die",
    image:
      "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=900",
    description:
      "Stars are massive glowing spheres of hot gas held together by gravity.",
    details:
      "Stars produce energy through nuclear fusion in their cores. They begin in clouds of gas and dust and evolve over millions or billions of years depending on their mass.",
    fact: "Our Sun is a star and is the centre of our Solar System.",
    readTime: "5 min read",
    icon: Sparkles,
  },
  {
    id: 5,
    title: "Supernovae",
    category: "Cosmic Events",
    subtitle: "Witness the explosive end of stars",
    image:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900",
    description:
      "A supernova is an extremely powerful explosion associated with a star.",
    details:
      "A supernova can occur when a massive star reaches the end of its life or when a white dwarf in a binary system undergoes a runaway nuclear reaction. These events spread elements into space.",
    fact: "Elements such as iron can be produced or distributed through stellar explosions.",
    readTime: "4 min read",
    icon: Sparkles,
  },
  {
    id: 6,
    title: "Exoplanets",
    category: "Planets",
    subtitle: "Explore worlds beyond our Solar System",
    image:
      "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=900",
    description:
      "Exoplanets are planets that orbit stars outside our Solar System.",
    details:
      "Scientists discover exoplanets using methods such as observing tiny dips in a star's brightness or measuring the movement of stars caused by orbiting planets. Some exoplanets may have conditions suitable for liquid water.",
    fact: "Thousands of exoplanets have been confirmed by astronomers.",
    readTime: "5 min read",
    icon: Orbit,
  },
];

const categories = [
  "All",
  "Universe",
  "Cosmic Objects",
  "Deep Space",
  "Cosmic Events",
  "Planets",
];

function Discover() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDiscovery, setSelectedDiscovery] = useState(null);

  const { toggleFavorite, isFavorite } = useFavorites();

  const filteredDiscoveries = discoveries.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="discover-page">
      <div className="discover-header">
        <div>
          <div className="discover-label">
            <Sparkles size={15} />
            EXPLORE THE UNIVERSE
          </div>

          <h1>
            Discover <span>Space</span>
          </h1>

          <p>
            Explore the mysteries of our universe, from distant galaxies
            to extraordinary cosmic phenomena.
          </p>
        </div>

        <div className="discover-header-icon">
          <Telescope size={55} />
        </div>
      </div>

      <div className="discover-search-section">
        <div className="discover-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search galaxies, black holes, stars..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {searchQuery && (
            <button onClick={() => setSearchQuery("")}>
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="discover-categories">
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
      </div>

      <div className="discover-section-heading">
        <div>
          <h2>Explore Discoveries</h2>
          <p>
            Learn something extraordinary about our universe.
          </p>
        </div>

        <span className="discover-count">
          {filteredDiscoveries.length} Discoveries
        </span>
      </div>

      <div className="discover-grid">
        {filteredDiscoveries.length > 0 ? (
          filteredDiscoveries.map((item) => {
            const Icon = item.icon;
            const favoriteId = `discover-${item.id}`;
            const favorite = isFavorite(favoriteId);

            return (
              <article className="discovery-card" key={item.id}>
                <div className="discovery-card-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="discovery-category">
                    {item.category}
                  </span>

                  <div className="discovery-image-icon">
                    <Icon size={20} />
                  </div>
                </div>

                <div className="discovery-card-content">
                  <h3>{item.title}</h3>

                  <h4>{item.subtitle}</h4>

                  <p>{item.description}</p>

                  <div className="discovery-card-footer">
                    <span>
                      <Clock size={13} />
                      {item.readTime}
                    </span>

                    <div className="discovery-card-actions">
                      <button
                        className="discovery-read-btn"
                        onClick={() =>
                          setSelectedDiscovery(item)
                        }
                      >
                        Read More
                        <ArrowUpRight size={16} />
                      </button>

                      <button
                        className={`discovery-favorite-btn ${
                          favorite ? "active" : ""
                        }`}
                        onClick={() =>
                          toggleFavorite({
                            id: favoriteId,
                            title: item.title,
                            category: item.category,
                            description: item.description,
                            image: item.image,
                            source: "",
                          })
                        }
                        title={
                          favorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                        aria-label={
                          favorite
                            ? `Remove ${item.title} from favorites`
                            : `Add ${item.title} to favorites`
                        }
                      >
                        <Star
                          size={18}
                          fill={favorite ? "#ffd16c" : "none"}
                          color={
                            favorite ? "#ffd16c" : "currentColor"
                          }
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="discover-empty">
            <Search size={35} />
            <h3>No discoveries found</h3>
            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <div className="discover-learning-banner">
        <div className="learning-banner-icon">
          <BookOpen size={30} />
        </div>

        <div>
          <h3>Keep Exploring the Universe</h3>
          <p>
            Every discovery brings us closer to understanding the
            mysteries of space.
          </p>
        </div>
      </div>

      {selectedDiscovery && (
        <div
          className="discover-modal-overlay"
          onClick={() => setSelectedDiscovery(null)}
        >
          <div
            className="discover-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="discover-modal-close"
              onClick={() => setSelectedDiscovery(null)}
            >
              <X size={21} />
            </button>

            <img
              src={selectedDiscovery.image}
              alt={selectedDiscovery.title}
            />

            <div className="discover-modal-content">
              <span className="discover-modal-category">
                {selectedDiscovery.category}
              </span>

              <h2>{selectedDiscovery.title}</h2>

              <p className="discover-modal-subtitle">
                {selectedDiscovery.subtitle}
              </p>

              <p className="discover-modal-description">
                {selectedDiscovery.details}
              </p>

              <div className="discover-fact-box">
                <Sparkles size={19} />
                <div>
                  <strong>Did You Know?</strong>
                  <p>{selectedDiscovery.fact}</p>
                </div>
              </div>

              <button
                className="discover-modal-done"
                onClick={() => setSelectedDiscovery(null)}
              >
                Continue Exploring
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Discover;
