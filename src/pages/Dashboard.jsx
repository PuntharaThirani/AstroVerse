
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Orbit,
  Telescope,
  Image,
  Newspaper,
  Rocket,
  Star,
  Sparkles,
  Globe,
  BookOpen,
  CircleHelp,
} from "lucide-react";
import "./Dashboard.css";

const features = [
  {
    title: "Solar System",
    description: "Explore the Sun and eight planets in our solar system.",
    icon: Orbit,
    path: "/solar-system",
    color: "blue",
  },
  {
    title: "Discover Space",
    description: "Learn about galaxies, black holes, stars and more.",
    icon: Telescope,
    path: "/discover",
    color: "purple",
  },
  {
    title: "NASA Astronomy Picture",
    description: "Explore fascinating astronomy images from NASA.",
    icon: Image,
    path: "/apod",
    color: "pink",
  },
  {
    title: "Space News",
    description: "Stay updated with the latest space discoveries.",
    icon: Newspaper,
    path: "/news",
    color: "orange",
  },
  {
    title: "Planet Explorer",
    description: "Explore and compare planets beyond Earth.",
    icon: Globe,
    path: "/planets",
    color: "cyan",
  },
  {
    title: "Space Quiz",
    description: "Test your astronomy knowledge and learn new facts.",
    icon: CircleHelp,
    path: "/quiz",
    color: "green",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">

      {/* Welcome Section */}
      <section className="dashboard-hero">
        <div className="dashboard-hero-content">
          <span className="dashboard-eyebrow">
            <Sparkles size={15} />
            WELCOME TO ASTROVERSE
          </span>

          <h1>
            Explore Beyond
            <span> Our World.</span>
          </h1>

          <p>
            Discover the wonders of the universe. Explore planets,
            galaxies, cosmic phenomena and the mysteries of deep space.
          </p>

          <div className="dashboard-hero-buttons">
            <button
              className="dashboard-primary-btn"
              onClick={() => navigate("/solar-system")}
            >
              Explore Solar System
              <ArrowRight size={17} />
            </button>

            <button
              className="dashboard-secondary-btn"
              onClick={() => navigate("/discover")}
            >
              Discover Space
            </button>
          </div>
        </div>

        <div className="dashboard-hero-visual">
          <div className="dashboard-orbit orbit-one">
            <div className="orbit-planet planet-one"></div>
          </div>

          <div className="dashboard-orbit orbit-two">
            <div className="orbit-planet planet-two"></div>
          </div>

          <div className="dashboard-orbit orbit-three">
            <div className="orbit-planet planet-three"></div>
          </div>

          <div className="dashboard-sun"></div>
          <div className="dashboard-visual-label">
            <Star size={13} />
            THE UNIVERSE AWAITS
          </div>
        </div>
      </section>

      {/* Quick Statistics */}
      <section className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon blue">
            <Orbit size={21} />
          </div>
          <div>
            <h3>8</h3>
            <p>Solar System Planets</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon purple">
            <Globe size={21} />
          </div>
          <div>
            <h3>1000s</h3>
            <p>Known Exoplanets</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon pink">
            <Sparkles size={21} />
          </div>
          <div>
            <h3>∞</h3>
            <p>Cosmic Discoveries</p>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon orange">
            <Rocket size={21} />
          </div>
          <div>
            <h3>Explore</h3>
            <p>Beyond Our Planet</p>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section className="dashboard-explore-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-section-label">
              START YOUR JOURNEY
            </span>
            <h2>Explore AstroVerse</h2>
            <p>
              Choose a destination and begin your journey through space.
            </p>
          </div>

          <button
            className="dashboard-view-all"
            onClick={() => navigate("/discover")}
          >
            Explore More
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="dashboard-feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <button
                className="dashboard-feature-card"
                key={feature.title}
                onClick={() => navigate(feature.path)}
              >
                <div
                  className={`dashboard-feature-icon ${feature.color}`}
                >
                  <Icon size={23} />
                </div>

                <div className="dashboard-feature-text">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                <div className="dashboard-feature-arrow">
                  <ArrowRight size={17} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Sections */}
      <section className="dashboard-featured-grid">

        {/* NASA APOD */}
        <div className="dashboard-highlight-card apod-highlight">
          <div className="dashboard-highlight-content">
            <span className="dashboard-highlight-label">
              <Sparkles size={14} />
              DAILY ASTRONOMY
            </span>

            <h2>
              Astronomy
              <span> Picture of the Day</span>
            </h2>

            <p>
              Discover fascinating images of our universe with
              NASA's Astronomy Picture of the Day.
            </p>

            <button
              onClick={() => navigate("/apod")}
            >
              View Today's Picture
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="dashboard-highlight-image apod-image">
            <Image size={48} />
          </div>
        </div>

        {/* Space News */}
        <div className="dashboard-highlight-card news-highlight">
          <div className="dashboard-highlight-content">
            <span className="dashboard-highlight-label">
              <Rocket size={14} />
              LATEST UPDATES
            </span>

            <h2>
              Explore the
              <span> Latest Space News</span>
            </h2>

            <p>
              Stay informed about space missions, scientific
              discoveries and the latest developments in astronomy.
            </p>

            <button
              onClick={() => navigate("/news")}
            >
              Read Space News
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="dashboard-highlight-image news-image">
            <Newspaper size={48} />
          </div>
        </div>
      </section>

      {/* Learning Banner */}
      <section className="dashboard-learning-banner">
        <div className="dashboard-learning-icon">
          <BookOpen size={27} />
        </div>

        <div className="dashboard-learning-content">
          <h3>Your Universe. Your Discovery.</h3>
          <p>
            Learn something new about space every day.
            The journey of discovery starts here.
          </p>
        </div>

        <button onClick={() => navigate("/quiz")}>
          Test Your Knowledge
          <ArrowRight size={16} />
        </button>
      </section>

    </div>
  );
}

export default Dashboard;
