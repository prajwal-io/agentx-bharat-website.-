type ProfileId = "dev" | "ai" | "design" | "entrepreneurs" | "beginners";

export default function ParticipantInkArt({ id }: { id: ProfileId }) {
  return (
    <svg className="profile-ink-art" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {id === "dev" && <>
          <path d="M13 27h36v23H13z" />
          <path d="m24 34-5 4 5 4m8-8 5 4-5 4m9-8-4 8" />
          <path d="M9 53h46M20 50v3m24-3v3" stroke="#c99a46" />
          <path d="M16 22c3-5 9-8 16-8s13 3 16 8" />
          <circle cx="32" cy="10" r="2" fill="#c99a46" stroke="none" />
        </>}
        {id === "ai" && <>
          <path d="M32 11v10m0 22v10M11 32h10m22 0h10M17 17l7 7m16 16 7 7m0-30-7 7m-16 16-7 7" stroke="#c99a46" />
          <path d="M32 21c6 0 11 5 11 11s-5 11-11 11-11-5-11-11 5-11 11-11Z" />
          <circle cx="32" cy="32" r="3.2" fill="#c99a46" stroke="none" />
          <circle cx="11" cy="32" r="2" fill="currentColor" /><circle cx="53" cy="32" r="2" fill="currentColor" />
          <circle cx="17" cy="17" r="2" fill="currentColor" /><circle cx="47" cy="17" r="2" fill="currentColor" />
          <circle cx="17" cy="47" r="2" fill="currentColor" /><circle cx="47" cy="47" r="2" fill="currentColor" />
        </>}
        {id === "design" && <>
          <path d="m15 45 22-22 9 9-22 22h-9v-9Z" />
          <path d="m33 27 9 9m-21 13 22-22m4-8 5 5-5 5-5-5 5-5Z" stroke="#c99a46" />
          <path d="M12 17c4-4 10-4 14 0l-7 7-7-7Z" />
          <circle cx="19" cy="17" r="1.6" fill="#c99a46" stroke="none" />
        </>}
        {id === "entrepreneurs" && <>
          <path d="M10 29h44v24H10z" />
          <path d="m8 29 5-11h38l5 11" />
          <path d="M8 29c2 5 7 5 9 0 2 5 7 5 9 0 2 5 7 5 9 0 2 5 7 5 9 0 2 5 7 5 9 0" stroke="#c99a46" />
          <path d="M18 53V39h12v14m7-11h11m-11 5h7" />
          <path d="M32 12v-4m-5 4 5-5 5 5" stroke="#c99a46" />
        </>}
        {id === "beginners" && <>
          <path d="M10 20c9-2 16 0 22 5 6-5 13-7 22-5v30c-9-2-16 0-22 5-6-5-13-7-22-5V20Z" />
          <path d="M32 25v30m-12-20h6m12 0h6m-12 6v7" stroke="#c99a46" />
          <path d="M29 39c-1-5 2-8 5-10m-2 7c-4-1-6-4-6-7 4 0 7 2 8 5m-1-1c1-3 4-4 7-4 0 4-3 7-7 8" />
          <circle cx="32" cy="25" r="1.8" fill="#c99a46" stroke="none" />
        </>}
      </g>
    </svg>
  );
}
