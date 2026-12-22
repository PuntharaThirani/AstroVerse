
import { useMemo, useState } from "react";
import { Search, X, ExternalLink, Image as ImageIcon } from "lucide-react";
import "./Gallery.css";

const galleryItems = [
  {
    id: 1,
    title: "The Milky Way",
    category: "Galaxies",
    description:
      "The Milky Way is the galaxy that contains our Solar System. It is a barred spiral galaxy filled with billions of stars.",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
    source: "https://science.nasa.gov/universe/galaxies/",
  },
  {
    id: 2,
    title: "Cosmic Nebula",
    category: "Nebulae",
    description:
      "Nebulae are enormous clouds of gas and dust in space. Many are regions where new stars are formed.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    source: "https://science.nasa.gov/universe/",
  },
  {
    id: 3,
    title: "Deep Space",
    category: "Deep Space",
    description:
      "Deep space observations help astronomers understand distant galaxies and the evolution of the universe.",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
    source: "https://science.nasa.gov/",
  },
  {
    id: 4,
    title: "Star Formation",
    category: "Stars",
    description:
      "Stars form inside dense clouds of gas and dust. Gravity causes these clouds to collapse and become hotter.",
    image:
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986",
    source: "https://science.nasa.gov/universe/stars/",
  },
  {
    id: 5,
    title: "Galaxy Exploration",
    category: "Galaxies",
    description:
      "Galaxies contain stars, planets, gas, dust and dark matter, all held together by gravity.",
    image:
      "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0",
    source: "https://science.nasa.gov/universe/galaxies/",
  },
  {
    id: 6,
    title: "The Universe",
    category: "Deep Space",
    description:
      "The observable universe contains an enormous number of galaxies and continues to expand.",
    image:
      "https://images.unsplash.com/photo-1464802686167-b939a6910659",
    source: "https://science.nasa.gov/universe/",
  },
  {
    id: 7,
    title: "Stellar Landscape",
    category: "Stars",
    description:
      "Stars produce light and heat through nuclear fusion in their cores.",
    image:
      "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e",
    source: "https://science.nasa.gov/universe/stars/",
  },
  {
    id: 8,
    title: "Nebula Colours",
    category: "Nebulae",
    description:
      "The colours seen in nebulae are produced by different gases interacting with radiation from nearby stars.",
    image:
      "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227",
    source: "https://science.nasa.gov/universe/",
  },
];

const categories = [
  "All",
  "Galaxies",
  "Nebulae",
  "Stars",
  "Deep Space",
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <div className="gallery-page">
      <div className="gallery-heading">
        <div>
          <span className="gallery-eyebrow">VISUAL UNIVERSE</span>
          <h1>Galaxy Gallery</h1>
          <p>
            Explore the beauty of galaxies, nebulae, stars and deep space.
          </p>
        </div>

        <div className="gallery-heading-icon">
          <ImageIcon size={34} />
        </div>
      </div>

      <div className="gallery-toolbar">
        <div className="gallery-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search space images..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="gallery-count">
          {filteredItems.length} Images
        </div>
      </div>

      <div className="gallery-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "gallery-category active"
                : "gallery-category"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <article
            className="gallery-card"
            key={item.id}
            onClick={() => setSelectedImage(item)}
          >
            <div className="gallery-image-wrapper">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="gallery-image-overlay">
                <span>View Image</span>
              </div>
            </div>

            <div className="gallery-card-info">
              <span className="gallery-card-category">
                {item.category}
              </span>
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="gallery-empty">
          <Search size={35} />
          <h3>No images found</h3>
          <p>Try another search term or category.</p>
        </div>
      )}

      {selectedImage && (
        <div
          className="gallery-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="gallery-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gallery-modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
            >
              <X size={22} />
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <div className="gallery-modal-details">
              <span>{selectedImage.category}</span>
              <h2>{selectedImage.title}</h2>
              <p>{selectedImage.description}</p>

              <a
                href={selectedImage.source}
                target="_blank"
                rel="noreferrer"
              >
                Explore source <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
