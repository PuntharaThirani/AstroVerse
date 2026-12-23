
import { useMemo, useState } from "react";
import {
  Search,
  X,
  ArrowLeftRight,
  Globe2,
  Thermometer,
  Orbit,
  Clock3,
  Ruler,
} from "lucide-react";
import "./PlanetExplorer.css";
import Planet3D from "../components/Planet3D";

const planets = [
  {
    name: "Mercury",
    type: "Terrestrial",
    color: "#a9a9a9",
    distance: "57.9 million km",
    diameter: "4,879 km",
    temperature: "167°C",
    day: "58.6 Earth days",
    year: "88 Earth days",
    moons: "0",
    description:
      "Mercury is the smallest planet in our Solar System and the closest planet to the Sun. It has a heavily cratered surface.",
    fact: "A year on Mercury is shorter than an Earth day.",
    gravity: "3.7 m/s²",
    axialTilt: "0.03°",
    atmosphere: "Very thin exosphere",
  },
  {
    name: "Venus",
    type: "Terrestrial",
    color: "#e6ad72",
    distance: "108.2 million km",
    diameter: "12,104 km",
    temperature: "464°C",
    day: "243 Earth days",
    year: "225 Earth days",
    moons: "0",
    description:
      "Venus is the hottest planet in our Solar System. Its thick atmosphere traps heat through an intense greenhouse effect.",
    fact: "Venus rotates in the opposite direction to most planets.",
    gravity: "8.87 m/s²",
    axialTilt: "177.4°",
    atmosphere: "Carbon dioxide, nitrogen",
  },
  {
    name: "Earth",
    type: "Terrestrial",
    color: "#3999e8",
    distance: "149.6 million km",
    diameter: "12,756 km",
    temperature: "15°C",
    day: "24 hours",
    year: "365.25 days",
    moons: "1",
    description:
      "Earth is our home planet. It has liquid water on its surface and is currently the only known planet to support life.",
    fact: "About 71% of Earth's surface is covered by water.",
    gravity: "9.81 m/s²",
    axialTilt: "23.4°",
    atmosphere: "Nitrogen, oxygen",
  },
  {
    name: "Mars",
    type: "Terrestrial",
    color: "#df684c",
    distance: "227.9 million km",
    diameter: "6,792 km",
    temperature: "-65°C",
    day: "24.6 hours",
    year: "687 Earth days",
    moons: "2",
    description:
      "Mars is known as the Red Planet because of iron minerals in its soil. Scientists study it for clues about the possibility of ancient life.",
    fact: "Mars has the largest volcano in the Solar System, Olympus Mons.",
    gravity: "3.71 m/s²",
    axialTilt: "25.2°",
    atmosphere: "Carbon dioxide, nitrogen, argon",
  },
  {
    name: "Jupiter",
    type: "Gas Giant",
    color: "#d7a477",
    distance: "778.6 million km",
    diameter: "142,984 km",
    temperature: "-110°C",
    day: "9.9 hours",
    year: "11.86 Earth years",
    moons: "95+",
    description:
      "Jupiter is the largest planet in the Solar System. It is a gas giant with powerful storms, including the famous Great Red Spot.",
    fact: "Jupiter's Great Red Spot is a giant storm that has lasted for centuries.",
    gravity: "24.79 m/s²",
    axialTilt: "3.1°",
    atmosphere: "Hydrogen, helium",
  },
  {
    name: "Saturn",
    type: "Gas Giant",
    color: "#d9c18b",
    distance: "1.43 billion km",
    diameter: "120,536 km",
    temperature: "-140°C",
    day: "10.7 hours",
    year: "29.4 Earth years",
    moons: "146+",
    description:
      "Saturn is a gas giant famous for its spectacular ring system, which is made mainly of ice and rocky particles.",
    fact: "Saturn is so low in density that it would float in water if a large enough ocean existed.",
    gravity: "10.44 m/s²",
    axialTilt: "26.7°",
    atmosphere: "Hydrogen, helium",
  },
  {
    name: "Uranus",
    type: "Ice Giant",
    color: "#75d2d4",
    distance: "2.87 billion km",
    diameter: "51,118 km",
    temperature: "-195°C",
    day: "17.2 hours",
    year: "84 Earth years",
    moons: "28+",
    description:
      "Uranus is an ice giant with a blue-green appearance caused by methane in its atmosphere. It rotates on its side.",
    fact: "Uranus has an extreme axial tilt of about 98 degrees.",
    gravity: "8.69 m/s²",
    axialTilt: "97.8°",
    atmosphere: "Hydrogen, helium, methane",
  },
  {
    name: "Neptune",
    type: "Ice Giant",
    color: "#4269d8",
    distance: "4.50 billion km",
    diameter: "49,528 km",
    temperature: "-200°C",
    day: "16.1 hours",
    year: "165 Earth years",
    moons: "16",
    description:
      "Neptune is the farthest recognised planet from the Sun. It is a cold, dark world with extremely powerful winds.",
    fact: "Neptune has some of the fastest winds measured on any planet.",
    gravity: "11.15 m/s²",
    axialTilt: "28.3°",
    atmosphere: "Hydrogen, helium, methane",
  },
];

function PlanetExplorer() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [selectedPlanet, setSelectedPlanet] = useState(planets[2]);
  const [compareA, setCompareA] = useState("Earth");
  const [compareB, setCompareB] = useState("Mars");

  const filteredPlanets = useMemo(() => {
    return planets.filter((planet) => {
      const matchesSearch = planet.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        activeType === "All" || planet.type === activeType;

      return matchesSearch && matchesType;
    });
  }, [search, activeType]);

  const planetA = planets.find((planet) => planet.name === compareA);
  const planetB = planets.find((planet) => planet.name === compareB);

  const comparisonRows = [
  { label: "Type", key: "type", icon: Globe2 },
  { label: "Diameter", key: "diameter", icon: Ruler },
  { label: "Distance from Sun", key: "distance", icon: Orbit },
  { label: "Average temperature", key: "temperature", icon: Thermometer },
  { label: "Gravity", key: "gravity", icon: Globe2 },
  { label: "Axial tilt", key: "axialTilt", icon: Orbit },
  { label: "Day length", key: "day", icon: Clock3 },
  { label: "Year length", key: "year", icon: Orbit },
  { label: "Atmosphere", key: "atmosphere", icon: Globe2 },
  { label: "Known moons", key: "moons", icon: Globe2 },
];

  return (
    <div className="planet-explorer-page">
      <div className="planet-page-heading">
        <div>
          <span className="planet-eyebrow">EXPLORE THE COSMOS</span>
          <h1>Planet Explorer</h1>
          <p>Discover the planets that make up our Solar System.</p>
        </div>
        <div className="planet-heading-icon">
          <Globe2 size={34} />
        </div>
      </div>

      <section className="planet-search-section">
        <div className="planet-search-box">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search for a planet..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button
              className="planet-clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="planet-filter-buttons">
          {["All", "Terrestrial", "Gas Giant", "Ice Giant"].map((type) => (
            <button
              key={type}
              className={activeType === type ? "active" : ""}
              onClick={() => setActiveType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      <section className="planet-card-grid">
        {filteredPlanets.length > 0 ? (
          filteredPlanets.map((planet) => (
            <button
              key={planet.name}
              className={`planet-explorer-card ${
                selectedPlanet.name === planet.name ? "selected" : ""
              }`}
              onClick={() => setSelectedPlanet(planet)}
            >
              <div className="planet-card-visual">
                <div
                  className={`planet-sphere sphere-${planet.name.toLowerCase()}`}
                  style={{ "--planet-color": planet.color }}
                />
              </div>
              <div className="planet-card-info">
                <h3>{planet.name}</h3>
                <span>{planet.type}</span>
                <p>{planet.distance} from Sun</p>
              </div>
            </button>
          ))
        ) : (
          <div className="planet-empty-state">
            <Search size={28} />
            <h3>No planets found</h3>
            <p>Try another planet name or category.</p>
          </div>
        )}
      </section>

      <section className="planet-details-section">
        <div className="planet-details-visual">
  <Planet3D name={selectedPlanet.name} />
</div>

        <div className="planet-details-content">
          <span className="planet-eyebrow">PLANET PROFILE</span>
          <h2>{selectedPlanet.name}</h2>
          <span className="planet-type-tag">{selectedPlanet.type}</span>
          <p>{selectedPlanet.description}</p>

          <div className="planet-detail-stats">
  <div>
    <span>Diameter</span>
    <strong>{selectedPlanet.diameter}</strong>
  </div>

  <div>
    <span>Distance from Sun</span>
    <strong>{selectedPlanet.distance}</strong>
  </div>

  <div>
    <span>Temperature</span>
    <strong>{selectedPlanet.temperature}</strong>
  </div>

  <div>
    <span>Gravity</span>
    <strong>{selectedPlanet.gravity}</strong>
  </div>

  <div>
    <span>Day Length</span>
    <strong>{selectedPlanet.day}</strong>
  </div>

  <div>
    <span>Year Length</span>
    <strong>{selectedPlanet.year}</strong>
  </div>

  <div>
    <span>Axial Tilt</span>
    <strong>{selectedPlanet.axialTilt}</strong>
  </div>

  <div>
    <span>Known Moons</span>
    <strong>{selectedPlanet.moons}</strong>
  </div>
</div>

<div className="planet-atmosphere">
  <span>ATMOSPHERE</span>
  <p>{selectedPlanet.atmosphere}</p>
</div>

          <div className="planet-fun-fact">
            <strong>Did you know?</strong>
            <p>{selectedPlanet.fact}</p>
          </div>
        </div>
      </section>

      <section className="planet-comparison-section">
        <div className="planet-section-heading">
          <div>
            <span className="planet-eyebrow">SIDE-BY-SIDE ANALYSIS</span>
            <h2>Compare Planets</h2>
            <p>Choose two planets to compare their characteristics.</p>
          </div>
          <ArrowLeftRight size={28} />
        </div>

        <div className="planet-compare-selectors">
          <label>
            First planet
            <select value={compareA} onChange={(e) => setCompareA(e.target.value)}>
              {planets.map((planet) => (
                <option key={planet.name} value={planet.name}>
                  {planet.name}
                </option>
              ))}
            </select>
          </label>

          <span className="planet-vs">VS</span>

          <label>
            Second planet
            <select value={compareB} onChange={(e) => setCompareB(e.target.value)}>
              {planets.map((planet) => (
                <option key={planet.name} value={planet.name}>
                  {planet.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {compareA === compareB ? (
          <p className="planet-compare-warning">
            Select two different planets to compare them.
          </p>
        ) : (
          <div className="planet-comparison-table-wrap">
            <table className="planet-comparison-table">
              <thead>
                <tr>
                  <th>Characteristic</th>
                  <th>{planetA.name}</th>
                  <th>{planetB.name}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((item) => {
                  const Icon = item.icon;
                  return (
                    <tr key={item.key}>
                      <td>
                        <span className="planet-table-label">
                          <Icon size={16} />
                          {item.label}
                        </span>
                      </td>
                      <td>{planetA[item.key]}</td>
                      <td>{planetB[item.key]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default PlanetExplorer;
