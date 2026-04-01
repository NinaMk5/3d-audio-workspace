import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import Speaker from "./Speaker";
import { useSceneStore } from "../store/useSceneStore";
import { MeshStandardMaterial } from "three";

export default function Scene() {
  const speakers = useSceneStore((s) => s.speakers);

  return (
    <Canvas camera={{ position: [0, 3, 6] }} shadows dpr={[1, 2]}>
      <hemisphereLight skyColor={0xbfe3dd} groundColor={0x444444} intensity={0.6} />
      <directionalLight
        castShadow
        intensity={0.9}
        position={[5, 10, 5]}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      <ambientLight intensity={0.15} />

      <Grid args={[20, 20]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#222" roughness={0.9} metalness={0.0} />
      </mesh>

      <OrbitControls />

      {speakers.map((sp) => (
        <Speaker key={sp.id} id={sp.id} position={sp.position} />
      ))}
    </Canvas>
  );
}