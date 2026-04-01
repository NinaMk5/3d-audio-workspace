import { create } from "zustand";

export const useSceneStore = create((set) => ({
  selectedSpeaker: null,

  speakers: [
    { id: "speaker-1", position: [0, 0.4, 0] },
    { id: "speaker-2", position: [2, 0.4, 0] },
  ],

  setSelectedSpeaker: (id) =>
    set(() => ({
      selectedSpeaker: id,
    })),
}));