import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import Speaker from "./Speaker";
import { useSceneStore } from "../store/useSceneStore";

export default function Scene() {
  const speakers = useSceneStore((s) => s.speakers);

  return (
    <Canvas camera={{ position: [0, 3, 6] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Grid args={[20, 20]} />
      <OrbitControls />
      {speakers.map((sp) => (
        <Speaker key={sp.id} id={sp.id} position={sp.position} />
      ))}
    </Canvas>
  );
}