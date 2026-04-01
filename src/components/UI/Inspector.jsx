import { useSceneStore } from "../../store/useSceneStore";

export default function Inspector() {
  const selectedSpeaker = useSceneStore((state) => state.selectedSpeaker);
  const speakers = useSceneStore((state) => state.speakers);

  const speaker = speakers.find((s) => s.id === selectedSpeaker);

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        width: 250,
        padding: 12,
        background: "#111",
        color: "white",
        borderRadius: 8,
        fontFamily: "sans-serif",
      }}
    >
      <h3>Inspector</h3>

      {speaker ? (
        <>
          <p><b>ID:</b> {speaker.id}</p>
          <p><b>Position:</b> {speaker.position.join(", ")}</p>
        </>
      ) : (
        <p>No speaker selected</p>
      )}
    </div>
  );
}