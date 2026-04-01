import { useSceneStore } from "../../store/useSceneStore";
import { useMemo, useCallback } from "react";

export default function Inspector() {
  // select the active speaker directly to avoid multiple selectors and finds
  const speaker = useSceneStore((s) => s.speakers.find((sp) => sp.id === s.selectedSpeaker));
  const setSelectedSpeaker = useSceneStore((s) => s.setSelectedSpeaker);

  const posText = useMemo(() => (speaker ? speaker.position.map((v) => Number(v).toFixed(2)).join(', ') : ''), [speaker]);

  const handleClose = useCallback(() => setSelectedSpeaker?.(null), [setSelectedSpeaker]);
  const handleFocus = useCallback(() => speaker && console.debug('focus', speaker.id), [speaker]);
  const handleTransform = useCallback(() => speaker && console.debug('transform', speaker.id), [speaker]);

  if (!speaker) {
    return (
      <div className="inspector-container">
        <div className="inspector">
          <div className="inspector-empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path d="M9 12H15M12 9V15M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p>No speaker selected</p>
            <span>Click on a speaker to view details</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="inspector-container">
      <div className="inspector">
        <div className="inspector__head">
          <div className="inspector__dot" />
          <h3 className="inspector__title">Inspector</h3>
          <button className="inspector__close" aria-label="Close inspector" onClick={handleClose}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="inspector__body">
          <div className="inspector__avatar">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 20V19C5 15.6863 7.68629 13 11 13H13C16.3137 13 19 15.6863 19 19V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          <div>
            <div className="inspector__row">
              <div className="inspector__label">Speaker</div>
              <div className="inspector__value">{speaker.id}</div>
            </div>

            <div className="inspector__row">
              <div className="inspector__label">Position</div>
              <div className="inspector__value inline-pos">{posText}</div>
            </div>
          </div>

          <div className="inspector__actions">
            <button className="inspector__btn inspector__btn--primary" onClick={handleFocus}>Focus</button>
            <button className="inspector__btn inspector__btn--muted" onClick={handleTransform}>Transform</button>
          </div>
        </div>
      </div>
    </div>
  );
}