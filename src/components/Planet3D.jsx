
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  useTexture,
} from "@react-three/drei";
import { SRGBColorSpace, DoubleSide } from "three";
import { Play, Pause } from "lucide-react";
import "./Planet3D.css";

const planetTextures = {
  Mercury: "/textures/2k_mercury.jpg",
  Venus: "/textures/2k_venus_surface.jpg",
  Earth: "/textures/2k_earth_daymap.jpg",
  Mars: "/textures/2k_mars.jpg",
  Jupiter: "/textures/2k_jupiter.jpg",
  Saturn: "/textures/2k_saturn.jpg",
  Uranus: "/textures/2k_uranus.jpg",
  Neptune: "/textures/2k_neptune.jpg",
};

function Planet({ name }) {
  const texture = useTexture(planetTextures[name]);
  texture.colorSpace = SRGBColorSpace;

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.5, 96, 96]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {name === "Saturn" && (
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <ringGeometry args={[2, 3.1, 128]} />
          <meshStandardMaterial
            color="#c9b58b"
            side={DoubleSide}
            transparent
            opacity={0.8}
            roughness={1}
          />
        </mesh>
      )}
    </group>
  );
}

function Planet3D({ name }) {
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div className="planet-3d-view">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.7} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={2}
        />

        <Stars
          radius={90}
          depth={50}
          count={2500}
          factor={4}
          fade
        />

        <Planet name={name} />

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={2.5}
          maxDistance={8}
          rotateSpeed={0.7}
          autoRotate={autoRotate}
          autoRotateSpeed={1}
        />
      </Canvas>

      <div className="planet-3d-controls">
        <button
          type="button"
          onClick={() => setAutoRotate(!autoRotate)}
          title={autoRotate ? "Stop rotation" : "Start rotation"}
        >
          {autoRotate ? <Pause size={15} /> : <Play size={15} />}
          {autoRotate ? "Pause Rotation" : "Auto Rotate"}
        </button>
      </div>

      <div className="planet-3d-hint">
        Drag to rotate · Scroll to zoom
      </div>
    </div>
  );
}

export default Planet3D;
