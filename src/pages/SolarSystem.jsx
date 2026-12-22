
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Orbit,
  Sun,
  Thermometer,
  Ruler,
  RotateCw,
  Info,
  Sparkles
} from "lucide-react";
import "./SolarSystem.css";

const planets = [
  {
    name: "Mercury",
    type: "Terrestrial Planet",
    image: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=900",
    description:
      "Mercury is the smallest planet in our solar system and the closest planet to the Sun.",
    distance: "57.9 Million km",
    diameter: "4,879 km",
    temperature: "167°C",
    rotation: "58.6 Earth Days",
    moons: "0",
    year: "88 Earth Days",
    color: "#a7a7a7"
  },
  {
    name: "Venus",
    type: "Terrestrial Planet",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
    description:
      "Venus is the second planet from the Sun. It has a thick atmosphere and is the hottest planet in our solar system.",
    distance: "108.2 Million km",
    diameter: "12,104 km",
    temperature: "464°C",
    rotation: "243 Earth Days",
    moons: "0",
    year: "225 Earth Days",
    color: "#e7b36a"
  },
  {
    name: "Earth",
    type: "Terrestrial Planet",
    image: "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?w=900",
    description:
      "Earth is our home planet. It is the only known planet to support life and has liquid water on its surface.",
    distance: "149.6 Million km",
    diameter: "12,742 km",
    temperature: "15°C",
    rotation: "23.9 Hours",
    moons: "1",
    year: "365.25 Days",
    color: "#4b9eff"
  },
  {
    name: "Mars",
    type: "Terrestrial Planet",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
    description:
      "Mars is known as the Red Planet because of its reddish surface. Scientists are studying it for signs of ancient life.",
    distance: "227.9 Million km",
    diameter: "6,779 km",
    temperature: "-65°C",
    rotation: "24.6 Hours",
    moons: "2",
    year: "687 Earth Days",
    color: "#ed7955"
  },
  {
    name: "Jupiter",
    type: "Gas Giant",
    image: "https://images.unsplash.com/photo-1630839437035-dac17da580d0?w=900",
    description:
      "Jupiter is the largest planet in our solar system. Its Great Red Spot is a giant storm that has lasted for centuries.",
    distance: "778.6 Million km",
    diameter: "139,820 km",
    temperature: "-110°C",
    rotation: "9.9 Hours",
    moons: "95+",
    year: "11.86 Earth Years",
    color: "#d9a57c"
  },
  {
    name: "Saturn",
    type: "Gas Giant",
    image: "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?w=900",
    description:
      "Saturn is famous for its spectacular ring system made mainly of ice and rocky particles.",
    distance: "1.43 Billion km",
    diameter: "116,460 km",
    temperature: "-140°C",
    rotation: "10.7 Hours",
    moons: "274",
    year: "29.45 Earth Years",
    color: "#e9c47c"
  },
  {
    name: "Uranus",
    type: "Ice Giant",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
    description:
      "Uranus is an ice giant with a blue-green appearance. It rotates on its side compared with most other planets.",
    distance: "2.87 Billion km",
    diameter: "50,724 km",
    temperature: "-195°C",
    rotation: "17.2 Hours",
    moons: "28",
    year: "84 Earth Years",
    color: "#72d5e7"
  },
  {
    name: "Neptune",
    type: "Ice Giant",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
    description:
      "Neptune is the farthest recognized planet from the Sun. It is known for its deep blue colour and powerful winds.",
    distance: "4.50 Billion km",
    diameter: "49,244 km",
    temperature: "-200°C",
    rotation: "16.1 Hours",
    moons: "16",
    year: "164.8 Earth Years",
    color: "#5579ef"
  }
];

function SolarSystem() {
  const [selectedPlanet, setSelectedPlanet] = useState(2);

  const planet = planets[selectedPlanet];

  const previousPlanet = () => {
    setSelectedPlanet((current) =>
      current === 0 ? planets.length - 1 : current - 1
    );
  };

  const nextPlanet = () => {
    setSelectedPlanet((current) =>
      current === planets.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="solar-page">

      {/* PAGE HEADER */}

      <div className="solar-header">
        <div>
          <span className="solar-eyebrow">
            <Sparkles size={15} /> COSMIC EXPLORATION
          </span>

          <h1>Solar System Explorer</h1>

          <p>
            Discover the planets, explore their characteristics
            and learn about our cosmic neighbourhood.
          </p>
        </div>

        <div className="solar-header-icon">
          <Orbit size={38} />
        </div>
      </div>

      {/* SOLAR SYSTEM OVERVIEW */}

      <section className="solar-overview">

        <div className="overview-title">
          <div>
            <span>OUR PLANETARY SYSTEM</span>
            <h2>Explore Our Solar System</h2>
          </div>

          <div className="planet-count">
            <Orbit size={17} />
            8 PLANETS
          </div>
        </div>

        <div className="planet-selector">

          {planets.map((item, index) => (
            <button
              key={item.name}
              className={
                selectedPlanet === index
                  ? "planet-option selected"
                  : "planet-option"
              }
              onClick={() => setSelectedPlanet(index)}
            >
              <div
                className={`planet-orb planet-${item.name.toLowerCase()}`}
              />

              <span>{item.name}</span>

              {selectedPlanet === index && (
                <div className="planet-active-dot" />
              )}
            </button>
          ))}

        </div>

        <p className="planet-selector-note">
          Select a planet to discover its unique characteristics.
        </p>

      </section>

      {/* SELECTED PLANET DETAILS */}

      <section className="planet-details">

        <div className="planet-image-panel">

          <img
            src={planet.image}
            alt={planet.name}
            className="planet-main-image"
          />

          <div className="planet-image-overlay" />

          <div className="planet-image-caption">
            <span>PLANET {String(selectedPlanet + 1).padStart(2, "0")}</span>
            <h2>{planet.name}</h2>
            <p>{planet.type}</p>
          </div>

          <div className="planet-navigation">
            <button onClick={previousPlanet} aria-label="Previous planet">
              <ArrowLeft size={19} />
            </button>

            <span>
              {selectedPlanet + 1} / {planets.length}
            </span>

            <button onClick={nextPlanet} aria-label="Next planet">
              <ArrowRight size={19} />
            </button>
          </div>

        </div>

        <div className="planet-information">

          <span className="info-label">
            <Info size={15} /> PLANET OVERVIEW
          </span>

          <h2>{planet.name}</h2>

          <p className="planet-description">
            {planet.description}
          </p>

          <div className="planet-facts">

            <div className="fact-card">
              <div className="fact-icon purple">
                <Orbit size={19} />
              </div>
              <span>DISTANCE FROM SUN</span>
              <h3>{planet.distance}</h3>
            </div>

            <div className="fact-card">
              <div className="fact-icon blue">
                <Ruler size={19} />
              </div>
              <span>DIAMETER</span>
              <h3>{planet.diameter}</h3>
            </div>

            <div className="fact-card">
              <div className="fact-icon orange">
                <Thermometer size={19} />
              </div>
              <span>AVERAGE TEMPERATURE</span>
              <h3>{planet.temperature}</h3>
            </div>

            <div className="fact-card">
              <div className="fact-icon cyan">
                <RotateCw size={19} />
              </div>
              <span>ROTATION PERIOD</span>
              <h3>{planet.rotation}</h3>
            </div>

          </div>

        </div>

      </section>

      {/* ADDITIONAL INFORMATION */}

      <section className="planet-extra">

        <div className="extra-card">
          <Sun size={22} />
          <div>
            <span>NUMBER OF MOONS</span>
            <h3>{planet.moons}</h3>
          </div>
        </div>

        <div className="extra-card">
          <Orbit size={22} />
          <div>
            <span>ORBITAL PERIOD</span>
            <h3>{planet.year}</h3>
          </div>
        </div>

      </section>

    </div>
  );
}

export default SolarSystem;
