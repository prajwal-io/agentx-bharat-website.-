"use client";

import { useEffect, useRef, useState } from "react";

const finalStage = 3;

const stageNotes = [
  { label: "LISTEN", intent: "Waiting for the request", next: "Understand what the caller needs." },
  { label: "UNDERSTAND", intent: "Table for four · this evening", next: "Availability is still unknown." },
  { label: "CHECK", intent: "Table for four · this evening", next: "Check availability before confirming." },
  { label: "RESPOND", intent: "Table for four · this evening", next: "No reservation made. This is a simulation." },
] as const;

const agentReplies = [
  "",
  "You’re looking for a table for four this evening.",
  "I’ll need to check availability before I can confirm.",
  "Let me check availability before I confirm.",
] as const;

export default function InteractiveDemo() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [stage, setStage] = useState(0);
  const note = stageNotes[stage];
  const playbackStatus = isComplete ? "SIMULATION COMPLETE" : isPaused ? "PAUSED" : !hasStarted ? "PLAYS WHEN IN VIEW" : isVisible ? "PLAYING AUTOMATICALLY" : "PAUSED OFFSCREEN";

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotionPreference = (reduce: boolean) => {
      setPrefersReducedMotion(reduce);
      if (reduce) {
        setStage(finalStage);
        setHasStarted(true);
        setIsPaused(true);
        setIsComplete(true);
      } else {
        setStage(0);
        setHasStarted(false);
        setIsPaused(false);
        setIsComplete(false);
      }
    };
    applyMotionPreference(motionPreference.matches);

    const onMotionChange = (event: MediaQueryListEvent) => applyMotionPreference(event.matches);
    motionPreference.addEventListener("change", onMotionChange);

    const panel = panelRef.current;
    if (!panel) return () => motionPreference.removeEventListener("change", onMotionChange);

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting && entry.intersectionRatio >= 0.45), { threshold: 0.45 });
    observer.observe(panel);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (isVisible && !prefersReducedMotion && !hasStarted) setHasStarted(true);
  }, [hasStarted, isVisible, prefersReducedMotion]);

  useEffect(() => {
    if (!isVisible || !hasStarted || isPaused || isComplete || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      if (stage === finalStage) setIsComplete(true);
      else setStage((current) => current + 1);
    }, 1550);
    return () => window.clearTimeout(timer);
  }, [hasStarted, isComplete, isPaused, isVisible, prefersReducedMotion, stage]);

  function togglePlayback() {
    if (isComplete) {
      setStage(0);
      setIsComplete(false);
      setHasStarted(true);
      setIsPaused(false);
      return;
    }
    setHasStarted(true);
    setIsPaused(!isPaused);
  }

  function selectStage(index: number) {
    setStage(index);
    setHasStarted(true);
    setIsComplete(index === finalStage);
    setIsPaused(true);
  }

  return (
    <div className="demo-grid">
      <div className="demo-intro">
        <p className="eyebrow">A CUSTOMER CALL, HANDLED THOUGHTFULLY</p>
        <h2>Listen.<br /><em>Then act.</em></h2>
        <p className="section-intro">Follow one request as an agent understands the ask, checks what it cannot know, and responds without making a promise.</p>
      </div>

      <div className="demo-console" ref={panelRef}>
        <div className="console-top">
          <span><i /> SIMULATED CUSTOMER CALL</span>
          <span className="tabular-nums">STEP {String(stage + 1).padStart(2, "0")} / 04</span>
        </div>

        <div className="demo-steps" role="tablist" aria-label="Simulation stages">
          {stageNotes.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={stage === idx}
              className={`demo-step-tab${stage === idx ? " is-active" : stage > idx ? " is-done" : ""}`}
              onClick={() => selectStage(idx)}
            >
              <span className="tabular-nums">0{idx + 1}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="demo-progress" aria-hidden="true"><span style={{ transform: `scaleX(${stage / finalStage})` }} /></div>

        <div className="demo-body" aria-hidden="true">
          <div className="demo-transcript">
            <span className="transcript-tag">CUSTOMER</span>
            <p className="demo-quote">“Hi, do you have a table for four this evening?”</p>
            {stage > 0 && (
              <div className="demo-reply" key={stage}>
                <span className="transcript-tag">AGENT</span>
                <p>{agentReplies[stage]}</p>
              </div>
            )}
          </div>
          <aside className="demo-insight" key={`note-${stage}`}>
            <span className="transcript-tag">AGENT NOTES · {note.label}</span>
            <div><span>REQUEST</span><strong>{note.intent}</strong></div>
            <div><span>NEXT STEP</span><strong>{note.next}</strong></div>
          </aside>
        </div>

        <div className="demo-controls">
          {!prefersReducedMotion ? (
            <button
              className="demo-playback"
              type="button"
              onClick={togglePlayback}
              aria-label={isComplete ? "Replay the call simulation" : isPaused || !hasStarted ? "Play the call simulation" : "Pause the call simulation"}
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d={isComplete ? "M5 4v12l10-6-10-6Z" : isPaused || !hasStarted ? "M5 4v12l10-6-10-6Z" : "M7 5v10M13 5v10"} />
              </svg>
              {isComplete ? "Run again" : isPaused || !hasStarted ? "Play simulation" : "Pause simulation"}
            </button>
          ) : (
            <span className="demo-motion-note">Complete example shown · reduced motion</span>
          )}
          <span className="demo-auto-note">{playbackStatus}</span>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">Step {stage + 1} of 4. {note.label}. {note.intent}. {note.next}</p>
      </div>
    </div>
  );
}
