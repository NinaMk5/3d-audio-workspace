import { useSceneStore } from "../store/useSceneStore";

export default function Speaker({ id, position = [0, 0, 0] }) {
  const selectedSpeaker = useSceneStore((state) => state.selectedSpeaker);
  const setSelectedSpeaker = useSceneStore((state) => state.setSelectedSpeaker);

  const isSelected = selectedSpeaker === id;

  return (
    <mesh
      position={position}
      scale={isSelected ? [1.2, 1.2, 1.2] : [1, 1, 1]}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedSpeaker(id);
      }}
    >
      <boxGeometry args={[0.4, 0.8, 0.4]} />
      <meshStandardMaterial color={isSelected ? "orange" : "purple"} />
    </mesh>
  );
}