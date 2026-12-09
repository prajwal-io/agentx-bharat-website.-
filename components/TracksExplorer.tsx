"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { EventTrack } from "@/lib/event";

type TracksExplorerProps = {
  tracks: readonly EventTrack[];
  registrationOpen: boolean;
  registrationUrl: string;
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className={`arrow${diagonal ? " arrow-diagonal" : ""}`} viewBox="0 0 24 24" fill="none">
      <path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

function BackArrow() {
  return (
    <svg aria-hidden="true" className="arrow arrow-back" viewBox="0 0 24 24" fill="none">
      <path d="M20 12H4m7-7-7 7 7 7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export default function TracksExplorer({ tracks, registrationOpen, registrationUrl }: TracksExplorerProps) {
  const [selectedTrackNumber, setSelectedTrackNumber] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedTrackRef = useRef<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const activeTrack = selectedTrackNumber
    ? tracks.find((track) => track.number === selectedTrackNumber) ?? null
    : null;

  function openTrack(trackNumber: string) {
    lastOpenedTrackRef.current = trackNumber;
    setSelectedTrackNumber(trackNumber);
  }

  function closeModal() {
    const returnTrack = lastOpenedTrackRef.current;
    setSelectedTrackNumber(null);
    if (returnTrack) {
      requestAnimationFrame(() => {
        triggerRefs.current[returnTrack]?.focus();
      });
    }
  }

  useEffect(() => {
    if (!activeTrack) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    function keepFocusInDialog(event: KeyboardEvent) {
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current!.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focused = document.activeElement;

      if (!first || !last) {
        event.preventDefault();
      } else if (!dialogRef.current!.contains(focused) || (event.shiftKey && focused === first)) {
        event.preventDefault();
        last.focus();
      } else if (focused === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", keepFocusInDialog, true);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", keepFocusInDialog, true);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [activeTrack]);

  return (
    <>
      <div className="track-list">
        {tracks.map((track) => (
          <article className="track-row" key={track.number}>
            <span className="track-number tabular-nums">{track.number}</span>
            <div className="track-icon-box" aria-hidden="true">
              <Image
                className={track.icon.variant === "voice" ? "track-row-icon-voice" : "track-row-icon-workflow"}
                src={track.icon.src}
                alt=""
                width={96}
                height={96}
              />
            </div>
            <div className="track-main">
              <h3>{track.title}</h3>
              <p>{track.description}</p>
              <div className="track-main-footer">
                <span className="track-example">{track.example}</span>
                <button
                  ref={(el) => {
                    triggerRefs.current[track.number] = el;
                  }}
                  type="button"
                  className="track-statements-btn"
                  onClick={() => openTrack(track.number)}
                  aria-haspopup="dialog"
                  aria-expanded={selectedTrackNumber === track.number}
                >
                  View Problem Statements
                  <Arrow />
                </button>
              </div>
            </div>
            <a
              className="track-arrow"
              href={registrationOpen ? registrationUrl : "#registration"}
              aria-label={`Registration information for ${track.title}`}
            >
              <Arrow diagonal />
            </a>
          </article>
        ))}
      </div>

      {activeTrack && (
        <dialog
          ref={dialogRef}
          className="ps-modal-backdrop"
          aria-labelledby="ps-modal-title"
          onCancel={(event) => {
            event.preventDefault();
            closeModal();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="ps-modal">
            <div className="ps-modal-topbar">
              <button
                type="button"
                className="ps-back-btn"
                onClick={closeModal}
              >
                <BackArrow />
                Back to Tracks
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                className="ps-close-btn"
                onClick={closeModal}
                aria-label="Close problem statements"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="ps-track-switcher" role="tablist" aria-label="Select track">
              {tracks.map((track) => {
                const isSelected = track.number === activeTrack.number;
                return (
                  <button
                    key={track.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={isSelected ? "ps-track-tab is-active" : "ps-track-tab"}
                    onClick={() => setSelectedTrackNumber(track.number)}
                  >
                    <span className="tabular-nums">TRACK {track.number}</span>
                    <span>{track.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="ps-modal-body" role="tabpanel" key={activeTrack.number}>
              <header className="ps-track-header">
                <div className="ps-track-kicker">
                  <span className="tabular-nums">TRACK {activeTrack.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeTrack.problemStatements.length > 0
                      ? `${activeTrack.problemStatements.length} ${activeTrack.problemStatements.length === 1 ? "Problem Statement" : "Problem Statements"}`
                      : "Problem Statements Pending"}
                  </span>
                </div>
                <h3 id="ps-modal-title">{activeTrack.title}</h3>
                <p className="ps-track-description">{activeTrack.description}</p>
                <p className="ps-track-example">{activeTrack.example}</p>
              </header>

              {activeTrack.problemStatements.length > 0 ? (
                <ol className="ps-list">
                  {activeTrack.problemStatements.map((statement, idx) => (
                    <li className="ps-item" key={statement.id}>
                      <div className="ps-item-head">
                        <span className="ps-item-num tabular-nums">
                          PS {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h4>{statement.title}</h4>
                      </div>
                      <p className="ps-item-desc">{statement.description}</p>
                      {(statement.context || statement.objective || (statement.requirements && statement.requirements.length > 0)) && (
                        <div className="ps-item-details">
                          {statement.context && (
                            <div className="ps-detail-block">
                              <span>CONTEXT &amp; BACKGROUND</span>
                              <p>{statement.context}</p>
                            </div>
                          )}
                          {statement.objective && (
                            <div className="ps-detail-block">
                              <span>EXPECTED SOLUTION &amp; OBJECTIVE</span>
                              <p>{statement.objective}</p>
                            </div>
                          )}
                          {statement.requirements && statement.requirements.length > 0 && (
                            <div className="ps-detail-block">
                              <span>REQUIREMENTS &amp; CONSTRAINTS</span>
                              <ul>
                                {statement.requirements.map((req) => (
                                  <li key={req}>{req}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="ps-empty-state">
                  <span className="ps-empty-kicker">OFFICIAL PROBLEM STATEMENTS · TO BE PUBLISHED</span>
                  <h4>Detailed problem statements for this track will be shared soon.</h4>
                  <p>
                    Organizers have not published individual problem briefs for Track {activeTrack.number} ({activeTrack.title}) yet. Use the official track overview above to frame early ideas, or switch tracks above to inspect other tracks.
                  </p>
                </div>
              )}
            </div>

            <div className="ps-modal-footer">
              <button
                type="button"
                className="ps-footer-back"
                onClick={closeModal}
              >
                <BackArrow />
                Back to Tracks
              </button>
              <a
                className="button button-blue ps-footer-cta"
                href={registrationOpen ? registrationUrl : "#registration"}
                onClick={() => {
                  if (!registrationOpen) setSelectedTrackNumber(null);
                }}
              >
                {registrationOpen ? "Register for AgentX" : "Registration opening soon"}
                <Arrow diagonal={registrationOpen} />
              </a>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
