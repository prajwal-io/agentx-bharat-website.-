"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const fields = [
  ["name", "Enter your name", "Your name"],
  ["college", "Enter your college name", "Your college"],
  ["team", "Enter your team name", "Your team"],
  ["year", "Enter your year or profession", "Year or profession"],
] as const;

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;

type Field = (typeof fields)[number][0];

export default function SocialChallengeCardBuilder() {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", college: "", team: "", year: "" });
  const [photo, setPhoto] = useState("");
  const [zoom, setZoom] = useState(100);
  const [cropY, setCropY] = useState(50);
  const [message, setMessage] = useState("");
  const [activeField, setActiveField] = useState<Field | null>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const fieldRefs = useRef<Partial<Record<Field, HTMLInputElement>>>({});
  const completedFields = fields.filter(([field]) => values[field].trim()).length;

  useEffect(() => {
    setValues((current) => ({ ...current, ...Object.fromEntries(fields.map(([field]) => [field, fieldRefs.current[field]?.value ?? ""])) }));
  }, []);

  function updateField(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function uploadPhoto(file?: File) {
    if (!file) return;
    if (!new Set(["image/jpeg", "image/png"]).has(file.type)) {
      setMessage("Choose a JPEG or PNG image.");
      return;
    }
    if (file.size === 0) {
      setMessage("This image is empty. Choose another photo.");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setMessage("Choose a JPEG or PNG image up to 10 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhoto(reader.result);
        setMessage("Photo added. Adjust its zoom and crop in the preview.");
      }
    };
    reader.onerror = () => setMessage("This photo could not be read. Please choose another image.");
    reader.readAsDataURL(file);
  }

  async function makeCard() {
    const poster = posterRef.current;
    if (!poster) throw new Error("The poster is not available yet.");
    await poster.decode();

    const canvas = document.createElement("canvas");
    canvas.width = poster.naturalWidth;
    canvas.height = poster.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare the card.");
    context.drawImage(poster, 0, 0);

    if (photo) {
      const uploaded = new window.Image();
      uploaded.src = photo;
      await uploaded.decode();
      const x = canvas.width * 0.095;
      const y = canvas.height * 0.19;
      const width = canvas.width * 0.235;
      const height = canvas.height * 0.225;
      const scale = Math.max(width / uploaded.naturalWidth, height / uploaded.naturalHeight) * zoom / 100;
      const drawnWidth = uploaded.naturalWidth * scale;
      const drawnHeight = uploaded.naturalHeight * scale;
      context.save();
      context.translate(x + width / 2, y + height / 2);
      context.rotate(-0.17);
      context.beginPath();
      context.rect(-width / 2, -height / 2, width, height);
      context.clip();
      context.drawImage(uploaded, -drawnWidth / 2, (height - drawnHeight) * cropY / 100 - height / 2, drawnWidth, drawnHeight);
      context.restore();
    }

    fields.forEach(([field], index) => {
      const value = values[field].trim();
      if (!value) return;
      let size = canvas.height * 0.019;
      const valueStart = [0.59, 0.62, 0.65, 0.69][index];
      const maxWidth = canvas.width * (0.945 - valueStart);
      context.font = `700 ${size}px Arial, sans-serif`;
      while (context.measureText(value).width > maxWidth && size > 14) {
        size -= 1;
        context.font = `700 ${size}px Arial, sans-serif`;
      }
      context.fillStyle = "#112342";
      context.shadowColor = "rgba(255, 249, 238, 0.9)";
      context.shadowBlur = 3;
      context.textBaseline = "middle";
      context.fillText(value, canvas.width * valueStart, canvas.height * (0.337 + index * 0.049), maxWidth);
      context.shadowBlur = 0;
    });
    return canvas;
  }

  async function downloadCard() {
    try {
      const canvas = await makeCard();
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("The card could not be downloaded.")), "image/png"));
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "agentx-bharat-participant-card.png";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Your participant card is ready to share.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The card could not be downloaded.");
    }
  }

  async function shareCard() {
    try {
      const canvas = await makeCard();
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("The card could not be prepared for sharing.")), "image/png"));
      const file = new File([blob], "agentx-bharat-participant-card.png", { type: "image/png" });
      if (!navigator.share || !navigator.canShare?.({ files: [file] })) {
        setMessage("Direct sharing is not available here. Download the PNG, then attach it to your post.");
        return;
      }
      await navigator.share({ files: [file], title: "AgentX Bharat participant card", text: "#AgentXBharat2027 #AgentXBharatBuildathon #BacktoBase #CodeVivek" });
      setMessage("Your participant card has been shared.");
    } catch (error) {
      setMessage(error instanceof Error && error.name === "AbortError" ? "Sharing cancelled." : "The card could not be shared. Download the PNG to share it manually.");
    }
  }

  return (
    <section className="social-challenge section-wrap">
      <div className="social-challenge-heading">
        <p className="social-challenge-kicker"><span>AGENTX BHARAT</span><span>PARTICIPANT TOOL</span></p>
        <h1>Social Media<br /><em>Challenge</em></h1>
        <p className="social-challenge-intro">Create your own participant card</p>
      </div>

      <div className="social-challenge-grid">
        <div className="social-challenge-form social-reveal social-reveal-form">
          <p className="social-challenge-copy">We will overlay everything onto the official AgentX Bharat Buildathon poster, and you can download and share it with the call: #AgentXBharat2027.</p>

          <div className="social-form-progress" role="progressbar" aria-valuemin={0} aria-valuemax={fields.length} aria-valuenow={completedFields} aria-label="Participant details completed">
            <span>YOUR DETAILS</span>
            <span><output>{String(completedFields).padStart(2, "0")}</output> / {String(fields.length).padStart(2, "0")} COMPLETE</span>
            <div className="social-progress-track" aria-hidden="true"><span style={{ transform: `scaleX(${completedFields / fields.length})` }} /><i /><i /><i /></div>
          </div>

          <div className="social-fields">
            {fields.map(([field, label, placeholder], index) => (
              <label className={`social-field${values[field].trim() ? " is-complete" : ""}`} key={field}>
                <span className="social-field-label"><b aria-hidden="true">{values[field].trim() ? "✓" : `0${index + 1}`}</b>{label}</span>
                <input ref={(element) => { fieldRefs.current[field] = element ?? undefined; }} value={values[field]} onChange={(event) => updateField(field, event.target.value)} onFocus={() => setActiveField(field)} onBlur={() => setActiveField(null)} placeholder={placeholder} autoComplete="off" />
              </label>
            ))}
          </div>

          <div className="social-photo-tools">
            <label className="social-upload-label" htmlFor="participant-photo">Add a photo <span>JPEG or PNG</span></label>
            <input id="participant-photo" type="file" accept="image/jpeg,image/png" onChange={(event) => { const file = event.currentTarget.files?.[0]; if (file) uploadPhoto(file); event.currentTarget.value = ""; }} />
            {photo && <>
              <label className="social-range-label" htmlFor="photo-zoom">Photo zoom <output>{zoom}%</output></label>
              <input id="photo-zoom" type="range" min="100" max="160" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} />
              <label className="social-range-label" htmlFor="photo-crop">Vertical crop <output>{cropY}%</output></label>
              <input id="photo-crop" type="range" min="0" max="100" value={cropY} onChange={(event) => setCropY(Number(event.target.value))} />
            </>}
          </div>

          <div className="social-actions">
            <button className="button button-blue" type="button" onClick={downloadCard}>Download participant card <span aria-hidden="true">↓</span></button>
            <button className="social-share-button" type="button" onClick={shareCard}>Share card <span aria-hidden="true">↗</span></button>
          </div>
          <p className="social-status" role="status" aria-live="polite">{message}</p>

          <div className="social-sharing-guide">
            <h2>Make it yours. Share the build.</h2>
            <ol>
              <li>Enter your details and add a JPEG or PNG photo.</li>
              <li>Adjust the photo zoom and crop while checking the live card.</li>
              <li>Download the PNG, then share it on your social media.</li>
            </ol>
            <p>When you post this on your social media, don&apos;t forget to tag us.</p>
            <ul className="social-handles">
              <li><strong>BacktoBase Instagram</strong><span>ID not provided</span></li>
              <li><strong>BacktoBase LinkedIn</strong><span>ID not provided</span></li>
              <li><strong>CodeVivek Instagram</strong><span>ID not provided</span></li>
              <li><strong>CodeVivek LinkedIn</strong><span>ID not provided</span></li>
            </ul>
            <p>Make sure to include <span className="social-hashtags">#AgentXBharatBuildathon</span>, <span className="social-hashtags">#BacktoBase</span>, and <span className="social-hashtags">#CodeVivek</span> in the post.</p>
          </div>
        </div>

        <aside className="social-card-column social-reveal social-reveal-card" aria-label="Live participant card preview">
          <div className="social-proof-board">
            <div className="social-card-heading"><span className="social-live-label"><i aria-hidden="true" />LIVE PREVIEW</span><span>01 — PARTICIPANT CARD</span></div>
            <div className="social-card-preview">
              <Image ref={posterRef} src="/social-media-challenge-poster.png" alt="Official AgentX Bharat Buildathon participant poster preview" fill priority sizes="(max-width: 767px) 100vw, 54vw" />
              {photo && <div className="social-card-photo"><Image src={photo} alt="Your uploaded photo on the participant card" fill unoptimized sizes="28vw" style={{ objectFit: "cover", objectPosition: `center ${cropY}%`, transform: `scale(${zoom / 100})` }} /></div>}
              {fields.map(([field], index) => <span key={field} aria-hidden="true" data-active={activeField === field} className={`social-card-focus-row social-card-focus-row-${index + 1}`} />)}
              {fields.map(([field], index) => values[field].trim() && <span key={field} className={`social-card-value social-card-value-${index + 1}`}>{values[field].trim()}</span>)}
              <div className="social-register-marks" aria-hidden="true"><i /><i /><i /><i /></div>
            </div>
            <div className="social-card-caption-row">
              <p className="social-card-caption">Your details appear on the poster as you type.</p>
              <span className="social-card-spec">1:1 · PNG</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
