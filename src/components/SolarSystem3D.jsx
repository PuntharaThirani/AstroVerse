
import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  useTexture,
  Html,
} from "@react-three/drei";
import { DoubleSide, SRGBColorSpace } from "three";
import { Play, Pause, Orbit, RotateCcw } from "lucide-react";
import "./SolarSystem3D.css";

const solarPlanets = [
  { name: "Mercury", size: 0.18, orbit: 2.2, speed: 1.6, texture: "/textures/2k_mercury.jpg" },
  { name: "Venus", size: 0.27, orbit: 3.1, speed: 1.2, texture: "/textures/2k_venus_surface.jpg" },
  { name: "Earth", size: 0.3, orbit: 4.1, speed: 1, texture: "/textures/2k_earth_daymap.jpg" },
  { name: "Mars", size: 0.23, orbit: 5.1, speed: 0.8, texture: "/textures/2k_mars.jpg" },
  { name: "Jupiter", size: 0.7, orbit: 7, speed: 0.45, texture: "/textures/2k_jupiter.jpg" },
  { name: "Saturn", size: 0.6, orbit: 9, speed: 0.32, texture: "/textures/2k_saturn.jpg" },
  { name: "Uranus", size: 0.42, orbit: 11, speed: 0.23, texture: "/textures/2k_uranus.jpg" },
  { name: "Neptune", size: 0.4, orbit: 13, speed: 0.18, texture: "/textures/2k_neptune.jpg" },
];

// SUN
function SunModel() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color="#ffb52e" />
      </mesh>

      <pointLight intensity={180} distance={100} decay={2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffb347" />

      <Html
        position={[0, 1.5, 0]}
        center
        distanceFactor={12}
        style={{ pointerEvents: "none" }}
      >
        <div className="solar-sun-label">
          SUN
        </div>
      </Html>
    </group>
  );
}

// PLANET
function PlanetModel({
  planet,
  index,
  selectedPlanet,
  onSelect,
  speed,
  isPlaying,
}) {
  const orbitRef = useRef();
  const planetRef = useRef();

  const texture = useTexture(planet.texture);
  texture.colorSpace = SRGBColorSpace;

  useFrame((_, delta) => {
    if (isPlaying && orbitRef.current) {
      orbitRef.current.rotation.y +=
        delta * planet.speed * speed * 0.12;
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.18;
    }
  });

  const isSelected = selectedPlanet === planet.name;

  return (
    <group ref={orbitRef}>
      <group position={[planet.orbit, 0, 0]}>

        {/* Planet Surface */}
        <mesh
          ref={planetRef}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(index);
          }}
        >
          <sphereGeometry args={[planet.size, 48, 48]} />
          <meshStandardMaterial
            map={texture}
            roughness={0.9}
          />
        </mesh>

        {/* Saturn Rings */}
        {planet.name === "Saturn" && (
          <mesh
            rotation={[Math.PI / 2, 0, 0]}
            onClick={(event) => {
              event.stopPropagation();
              onSelect(index);
            }}
          >
            <ringGeometry
              args={[planet.size * 1.25, planet.size * 2, 80]}
            />
            <meshStandardMaterial
              color="#cbb78e"
              side={DoubleSide}
              transparent
              opacity={0.8}
            />
          </mesh>
        )}

        {/* Selected Planet Highlight */}
        {isSelected && (
          <mesh>
            <sphereGeometry
              args={[planet.size * 1.25, 32, 32]}
            />
            <meshBasicMaterial
              color="#a99aff"
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        )}

        {/* Planet Name */}
        <Html
          position={[0, planet.size + 0.5, 0]}
          center
          distanceFactor={12}
          style={{ pointerEvents: "none" }}
        >
          <div className={`solar-planet-label ${isSelected ? "active" : ""}`}>
            {planet.name.toUpperCase()}
          </div>
        </Html>

      </group>
    </group>
  );
}

// ORBIT PATHS
function OrbitPaths({ visible }) {
  if (!visible) return null;

  return (
    <group>
      {solarPlanets.map((planet) => (
        <mesh
          key={planet.name}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry
            args={[planet.orbit, 0.008, 8, 160]}
          />
          <meshBasicMaterial
            color="#7785b5"
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

// SOLAR SYSTEM SCENE
function SolarScene({
  selectedPlanet,
  onSelect,
  speed,
  isPlaying,
  showOrbits,
}) {
  return (
    <>
      <ambientLight intensity={0.55} />

      <Stars
        radius={100}
        depth={60}
        count={3500}
        factor={4}
        fade
      />

      <SunModel />

      <OrbitPaths visible={showOrbits} />

      {solarPlanets.map((planet, index) => (
        <PlanetModel
          key={planet.name}
          planet={planet}
          index={index}
          selectedPlanet={selectedPlanet}
          onSelect={onSelect}
          speed={speed}
          isPlaying={isPlaying}
        />
      ))}

      <OrbitControls
        enablePan
        enableZoom
        minDistance={8}
        maxDistance={35}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  );
}

// MAIN COMPONENT
function SolarSystem3D({ selectedPlanet, onSelect }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showOrbits, setShowOrbits] = useState(true);
  const [speed, setSpeed] = useState(1);

  return (
    <section className="solar-3d-section">

      <div className="solar-3d-heading">
        <div>
          <span>INTERACTIVE EXPERIENCE</span>
          <h2>Explore in 3D</h2>
          <p>
            Click a planet to explore it. Drag to rotate the view.
          </p>
        </div>

        <Orbit size={28} />
      </div>

      <div className="solar-3d-view">

        <Canvas camera={{ position: [0, 15, 22], fov: 48 }}>
          <Suspense fallback={null}>
            <SolarScene
              selectedPlanet={selectedPlanet}
              onSelect={onSelect}
              speed={speed}
              isPlaying={isPlaying}
              showOrbits={showOrbits}
            />
          </Suspense>
        </Canvas>

        {/* CONTROLS */}
        <div className="solar-3d-controls">

          <button
            type="button"
            onClick={() => setIsPlaying((value) => !value)}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? "Pause" : "Play"}
          </button>

          <button
            type="button"
            onClick={() => setShowOrbits((value) => !value)}
          >
            <Orbit size={15} />
            {showOrbits ? "Hide Orbits" : "Show Orbits"}
          </button>

          <button
            type="button"
            onClick={() => setSpeed(1)}
          >
            <RotateCcw size={15} />
            Reset Speed
          </button>

        </div>

        {/* SPEED CONTROL */}
        <div className="solar-3d-speed">
          <label htmlFor="solar-speed">
            Animation speed: {speed.toFixed(1)}x
          </label>

          <input
            id="solar-speed"
            type="range"
            min="0.2"
            max="3"
            step="0.1"
            value={speed}
            onChange={(event) =>
              setSpeed(Number(event.target.value))
            }
          />
        </div>

        {/* HINT */}
        <div className="solar-3d-hint">
          Drag to rotate · Scroll to zoom · Click a planet to select
        </div>

      </div>
    </section>
  );
}

export default SolarSystem3D;
