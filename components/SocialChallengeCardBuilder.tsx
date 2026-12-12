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
type TextStyle = {
  font: "Arial" | "Georgia" | "Trebuchet MS" | "Verdana";
  size: number;
  weight: "500" | "700";
  x: number;
  y: number;
  align: "left" | "center" | "right";
  color: string;
};
type DownloadFormat = "png" | "jpeg" | "pdf";

const fieldPositions = [
  { left: 59, top: 31.7, width: 35.5 },
  { left: 62, top: 36.6, width: 32.5 },
  { left: 65, top: 41.55, width: 29.5 },
  { left: 69, top: 46.45, width: 25.5 },
] as const;

const makeDefaultTextStyles = (): Record<Field, TextStyle> => Object.fromEntries(
  fields.map(([field]) => [field, { font: "Arial", size: 100, weight: "700", x: 0, y: 0, align: "left", color: "#112342" }])
) as Record<Field, TextStyle>;

function makePdf(canvas: HTMLCanvasElement) {
  const encoder = new TextEncoder();
  const jpegData = canvas.toDataURL("image/jpeg", 0.94).split(",")[1];
  const jpegBinary = window.atob(jpegData);
  const jpeg = new Uint8Array(jpegBinary.length);
  for (let index = 0; index < jpegBinary.length; index += 1) jpeg[index] = jpegBinary.charCodeAt(index);

  const width = canvas.width;
  const height = canvas.height;
  const pageContent = encoder.encode(`q\n${width} 0 0 ${height} 0 0 cm\n/Im0 Do\nQ\n`);
  const chunks: Uint8Array[] = [];
  const offsets = [0, 0, 0, 0, 0, 0];
  let length = 0;
  const push = (chunk: Uint8Array) => { chunks.push(chunk); length += chunk.length; };
  const object = (id: number, parts: Uint8Array[]) => {
    offsets[id] = length;
    push(encoder.encode(`${id} 0 obj\n`));
    parts.forEach(push);
    push(encoder.encode("\nendobj\n"));
  };

  push(encoder.encode("%PDF-1.4\n"));
  object(1, [encoder.encode("<< /Type /Catalog /Pages 2 0 R >>")]);
  object(2, [encoder.encode("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")]);
  object(3, [encoder.encode(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`)]);
  object(4, [
    encoder.encode(`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`),
    jpeg,
    encoder.encode("\nendstream"),
  ]);
  object(5, [
    encoder.encode(`<< /Length ${pageContent.length} >>\nstream\n`),
    pageContent,
    encoder.encode("endstream"),
  ]);

  const xrefOffset = length;
  const xref = `xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  push(encoder.encode(xref));
  return new Blob(chunks as BlobPart[], { type: "application/pdf" });
}

// Coordinates in the original 1254px artwork. Follow the tape and lettering.
const frame = { centerX: 263, centerY: 360, width: 276, height: 289, angle: -9.6 };
const edge = [[0,0],[28,0],[28,3],[47,0],[100,0],[100,100],[53,100],[53,96],[49,94],[26,93],[26,90],[23,87],[18,86],[0,86]];
const mask = "polygon(" + edge.map(([x,y]) => x + "% " + y + "%").join(",") + ")";
const percent = (value: number) => (value / 1254 * 100) + "%";

export default function SocialChallengeCardBuilder() {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", college: "", team: "", year: "" });
  const [photo, setPhoto] = useState("");
  const [zoom, setZoom] = useState(100);
  const [cropY, setCropY] = useState(50);
  const [message, setMessage] = useState("");
  const [styleField, setStyleField] = useState<Field>("name");
  const [textStyles, setTextStyles] = useState<Record<Field, TextStyle>>(makeDefaultTextStyles);
  const [downloadFormat, setDownloadFormat] = useState<DownloadFormat>("png");
  const posterRef = useRef<HTMLImageElement>(null);
  const fieldRefs = useRef<Partial<Record<Field, HTMLInputElement>>>({});
  const completedFields = fields.filter(([field]) => values[field].trim()).length;

  useEffect(() => {
    setValues((current) => ({ ...current, ...Object.fromEntries(fields.map(([field]) => [field, fieldRefs.current[field]?.value ?? ""])) }));
  }, []);

  function updateField(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function updateStyle<K extends keyof TextStyle>(key: K, value: TextStyle[K]) {
    setTextStyles((current) => ({ ...current, [styleField]: { ...current[styleField], [key]: value } }));
  }

  function resetStyle() {
    setTextStyles((current) => ({ ...current, [styleField]: makeDefaultTextStyles()[styleField] }));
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

  const textLayer = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = textLayer.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    fields.forEach(([field], index) => {
      const value = values[field].trim();
      if (!value) return;
      const style = textStyles[field];
      let size = canvas.height * 0.019 * style.size / 100;
      const position = fieldPositions[index];
      const maxWidth = canvas.width * position.width / 100;
      context.font = `${style.weight} ${size}px "${style.font}", sans-serif`;
      while (context.measureText(value).width > maxWidth && size > 14) {
        size -= 1;
        context.font = `${style.weight} ${size}px "${style.font}", sans-serif`;
      }
      context.fillStyle = style.color;
      context.shadowColor = "rgba(255, 249, 238, 0.9)";
      context.shadowBlur = 3;
      context.textBaseline = "middle";
      context.textAlign = style.align;
      const rowLeft = canvas.width * position.left / 100 + canvas.width * style.x / 100;
      const textX = rowLeft + (style.align === "center" ? maxWidth / 2 : style.align === "right" ? maxWidth : 0);
      const textY = canvas.height * (position.top + 1.95 + style.y) / 100;
      context.fillText(value, textX, textY, maxWidth);
      context.shadowBlur = 0;
    });
  }, [values, textStyles]);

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
      const ratio = canvas.width / 1254;
      const width = frame.width * ratio;
      const height = frame.height * ratio;
      const scale = Math.max(width / uploaded.naturalWidth, height / uploaded.naturalHeight) * zoom / 100;
      const drawnWidth = uploaded.naturalWidth * scale;
      const drawnHeight = uploaded.naturalHeight * scale;
      context.save();
      context.translate(frame.centerX * ratio, frame.centerY * ratio);
      context.rotate(frame.angle * Math.PI / 180);
      context.beginPath();
      edge.forEach(([x,y]) => context.lineTo((x / 100 - .5) * width, (y / 100 - .5) * height));
      context.clip();
      context.fillStyle = "#eee6d8";
      context.fillRect(-width / 2, -height / 2, width, height);
      context.drawImage(uploaded, -drawnWidth / 2, (height - drawnHeight) * cropY / 100 - height / 2, drawnWidth, drawnHeight);
      context.restore();
    }

    if (textLayer.current) context.drawImage(textLayer.current, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  async function downloadCard() {
    try {
      const canvas = await makeCard();
      const mimeType = downloadFormat === "jpeg" ? "image/jpeg" : "image/png";
      const blob = downloadFormat === "pdf"
        ? makePdf(canvas)
        : await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("The card could not be downloaded.")), mimeType, 0.94));
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `agentx-bharat-participant-card.${downloadFormat === "jpeg" ? "jpg" : downloadFormat}`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      setMessage(`Your ${downloadFormat.toUpperCase()} participant card is ready to share.`);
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
        <div id="participant-details" className="social-challenge-form social-reveal social-reveal-form">
          <p className="social-challenge-copy">We will overlay everything onto the official AgentX Bharat Buildathon poster, and you can download and share it with the call: #AgentXBharat2027.</p>

          <div className="social-form-progress" role="progressbar" aria-valuemin={0} aria-valuemax={fields.length} aria-valuenow={completedFields} aria-label="Participant details completed">
            <span>YOUR DETAILS</span>
            <span><output>{String(completedFields).padStart(2, "0")}</output> / {String(fields.length).padStart(2, "0")} COMPLETE</span>
            <div className="social-progress-track" aria-hidden="true"><span style={{ transform: `scaleX(${completedFields / fields.length})` }} /><i /><i /><i /></div>
          </div>
          <a className="social-mobile-preview-link" href="#participant-card-preview">Preview your card <span aria-hidden="true">↓</span></a>

          <div className="social-fields">
            {fields.map(([field, label, placeholder], index) => (
              <label className={`social-field${values[field].trim() ? " is-complete" : ""}`} key={field}>
                <span className="social-field-label"><b aria-hidden="true">{values[field].trim() ? "✓" : `0${index + 1}`}</b>{label}</span>
                <input ref={(element) => { fieldRefs.current[field] = element ?? undefined; }} value={values[field]} onChange={(event) => updateField(field, event.target.value)} onFocus={() => setStyleField(field)} placeholder={placeholder} autoComplete="off" />
              </label>
            ))}
          </div>

          <fieldset className="social-text-editor">
            <legend>Customize text</legend>
            <label className="social-control-label" htmlFor="style-field">Detail to style</label>
            <select id="style-field" value={styleField} onChange={(event) => setStyleField(event.target.value as Field)}>
              {fields.map(([field, label]) => <option key={field} value={field}>{label.replace("Enter your ", "")}</option>)}
            </select>

            <div className="social-style-pair">
              <label className="social-style-control" htmlFor="style-font">
                <span>Font</span>
                <select id="style-font" value={textStyles[styleField].font} onChange={(event) => updateStyle("font", event.target.value as TextStyle["font"])}>
                  <option value="Arial">Arial</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Trebuchet MS">Trebuchet</option>
                  <option value="Verdana">Verdana</option>
                </select>
              </label>
              <label className="social-style-control social-color-control" htmlFor="style-color">
                <span>Text color</span>
                <input id="style-color" type="color" value={textStyles[styleField].color} onChange={(event) => updateStyle("color", event.target.value)} />
              </label>
            </div>

            <label className="social-range-label" htmlFor="style-size">Text size <output>{textStyles[styleField].size}%</output></label>
            <input id="style-size" type="range" min="70" max="130" step="5" value={textStyles[styleField].size} onChange={(event) => updateStyle("size", Number(event.target.value))} />

            <div className="social-style-pair social-position-pair">
              <label className="social-range-label" htmlFor="style-x">Horizontal <output>{textStyles[styleField].x}%</output></label>
              <input id="style-x" type="range" min="-2" max="2" step="0.25" value={textStyles[styleField].x} onChange={(event) => updateStyle("x", Number(event.target.value))} />
              <label className="social-range-label" htmlFor="style-y">Vertical <output>{textStyles[styleField].y}%</output></label>
              <input id="style-y" type="range" min="-1" max="1" step="0.25" value={textStyles[styleField].y} onChange={(event) => updateStyle("y", Number(event.target.value))} />
            </div>

            <div className="social-style-footer">
              <div className="social-weight-control" role="group" aria-label="Text weight">
                <span>Weight</span>
                <button type="button" aria-pressed={textStyles[styleField].weight === "500"} onClick={() => updateStyle("weight", "500")}>Regular</button>
                <button type="button" aria-pressed={textStyles[styleField].weight === "700"} onClick={() => updateStyle("weight", "700")}>Bold</button>
              </div>
              <div className="social-align-control" role="group" aria-label="Text alignment">
                <span>Align</span>
                {(["left", "center", "right"] as const).map((alignment) => (
                  <button key={alignment} type="button" aria-label={`Align ${alignment}`} aria-pressed={textStyles[styleField].align === alignment} onClick={() => updateStyle("align", alignment)}>{alignment === "left" ? "←" : alignment === "center" ? "↔" : "→"}</button>
                ))}
              </div>
              <button className="social-reset-style" type="button" onClick={resetStyle}>Reset detail</button>
            </div>
          </fieldset>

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

          <div className="social-export-control">
            <label className="social-upload-label" htmlFor="download-format">Download format</label>
            <select id="download-format" value={downloadFormat} onChange={(event) => setDownloadFormat(event.target.value as DownloadFormat)}>
              <option value="png">PNG · crisp graphics</option>
              <option value="jpeg">JPEG · smaller file</option>
              <option value="pdf">PDF · print ready</option>
            </select>
          </div>

          <div className="social-actions">
            <button className="button button-blue" type="button" onClick={downloadCard}>Download {downloadFormat.toUpperCase()} <span aria-hidden="true">↓</span></button>
            <button className="social-share-button" type="button" onClick={shareCard}>Share card <span aria-hidden="true">↗</span></button>
          </div>
          <p className="social-status" role="status" aria-live="polite">{message}</p>

        </div>

        <aside id="participant-card-preview" className="social-card-column social-reveal social-reveal-card" aria-label="Live participant card preview">
          <div className="social-proof-board">
            <div className="social-card-heading"><span className="social-live-label"><i aria-hidden="true" />LIVE PREVIEW</span><span>01 — PARTICIPANT CARD</span></div>
            <div className="social-card-preview">
              <Image ref={posterRef} src="/social-media-challenge-poster-no-date-venue.webp" alt="Official AgentX Bharat Buildathon participant poster preview" fill priority unoptimized sizes="(max-width: 767px) 100vw, 54vw" />
              {photo && <div className="social-card-photo" style={{
                left: percent(frame.centerX - frame.width / 2), top: percent(frame.centerY - frame.height / 2),
                width: percent(frame.width), height: percent(frame.height),
                transform: "rotate(" + frame.angle + "deg)", clipPath: mask,
              }}><Image src={photo} alt="Your uploaded photo on the participant card" fill unoptimized sizes="28vw" style={{ objectFit: "cover", objectPosition: `center ${cropY}%`, transformOrigin: `center ${cropY}%`, transform: `scale(${zoom / 100})` }} /></div>}
              <canvas ref={textLayer} className="poster-text" width={1254} height={1254} aria-hidden="true" />
              <div className="social-register-marks" aria-hidden="true"><i /><i /><i /><i /></div>
            </div>
            <div className="social-card-caption-row">
              <p className="social-card-caption">Your details appear on the poster as you type.</p>
              <span className="social-card-spec">1:1 · {downloadFormat.toUpperCase()}</span>
            </div>
            <a className="social-mobile-details-link" href="#participant-details"><span aria-hidden="true">↑</span> Back to your details</a>
          </div>
        </aside>
      </div>

      <div className="social-sharing-guide">
        <h2>Make it yours. Share the build.</h2>
        <ol>
          <li>Enter your details and add a JPEG or PNG photo.</li>
          <li>Adjust the photo zoom and crop while checking the live card.</li>
          <li>Download a PNG, JPEG, or PDF and share it on your social media.</li>
        </ol>
        <p>When you post this on your social media, don&apos;t forget to tag us.</p>
        <ul className="social-handles">
          <li className="social-handle-group">
            <div className="social-handle-group-heading"><span aria-hidden="true">01</span><h3>BacktoBase</h3></div>
            <div className="social-handle-stack">
              <a className="social-handle-button" href="https://www.instagram.com/backtobase_xyz" target="_blank" rel="noopener noreferrer" aria-label="BacktoBase on Instagram">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.25" cy="6.75" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram
                <svg className="social-link-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" /></svg>
              </a>
              <a className="social-handle-button" href="https://www.linkedin.com/company/backtobasee/" target="_blank" rel="noopener noreferrer" aria-label="BacktoBase on LinkedIn">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3.5" />
                  <path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13a2.5 2.5 0 0 1 5 0v3.5" />
                </svg>
                LinkedIn
                <svg className="social-link-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" /></svg>
              </a>
            </div>
          </li>
          <li className="social-handle-group">
            <div className="social-handle-group-heading"><span aria-hidden="true">02</span><h3>Code Viveks</h3></div>
            <div className="social-handle-stack">
              <a className="social-handle-button" href="https://www.instagram.com/code_viveks?dmpr=MTR0dWNtbHFzbWVoMg==" target="_blank" rel="noopener noreferrer" aria-label="Code Viveks on Instagram">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.25" cy="6.75" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram
                <svg className="social-link-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" /></svg>
              </a>
              <a className="social-handle-button" href="https://www.linkedin.com/in/code-viveks-6b0111390/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BMpljhYupTty5629fFfBpkg%3D%3D" target="_blank" rel="noopener noreferrer" aria-label="Code Viveks on LinkedIn">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3.5" />
                  <path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13a2.5 2.5 0 0 1 5 0v3.5" />
                </svg>
                LinkedIn
                <svg className="social-link-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" /></svg>
              </a>
            </div>
          </li>
        </ul>
        <p>Make sure to include <span className="social-hashtags">#AgentXBharatBuildathon</span>, <span className="social-hashtags">#BacktoBase</span>, and <span className="social-hashtags">#CodeVivek</span> in the post.</p>
      </div>
    </section>
  );
}
