type ExpectationNumber = "01" | "02" | "03" | "04" | "05" | "06";

export function ExperienceInkArt({ number }: { number: ExpectationNumber }) {
  return (
    <svg className="expect-ink-art" viewBox="0 0 56 56" fill="none" aria-hidden="true" focusable="false">
      {number === "01" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 43h37M14 39V15l13-5 14 5v24M19 18l7-3 9 3M19 24h14M19 29h9M21 39v-6h10v6" stroke="var(--blue)" strokeWidth="1.8" />
          <path d="M38 12 44 8m-1 10 5-2M8 19l4 2m21 22 4 4" stroke="var(--gold)" strokeWidth="1.6" />
          <circle cx="27" cy="36" r="1.2" fill="var(--gold)" stroke="none" />
        </g>
      )}
      {number === "02" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 43c1-7 5-11 11-11s10 4 11 11M27 43c1-9 6-14 12-14s10 5 11 14" stroke="var(--blue)" strokeWidth="1.8" />
          <circle cx="19" cy="21" r="6" fill="var(--paper)" stroke="var(--blue)" strokeWidth="1.8" />
          <circle cx="39" cy="19" r="7" fill="var(--paper)" stroke="var(--blue)" strokeWidth="1.8" />
          <path d="M14 20c1-5 7-7 10-3M33 17c2-5 10-5 12 0" stroke="var(--gold)" strokeWidth="1.6" />
          <path d="M20 29c5-5 12-7 18-6m0 0-3-3m3 3-4 2" stroke="var(--gold)" strokeWidth="1.5" />
        </g>
      )}
      {number === "03" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 38 5-20 5 20m-8-7h7M25 39l7-21 7 21m-11-7h7" stroke="var(--blue)" strokeWidth="1.8" />
          <path d="m17 16 4-3m11 2 4 3m-21 25 5-3m12 4 6-3" stroke="var(--gold)" strokeWidth="1.6" />
          <circle cx="40" cy="20" r="5" fill="var(--paper)" stroke="var(--gold)" strokeWidth="1.6" />
          <path d="M40 15v-4m-3 1h6M43 25l4 5" stroke="var(--blue)" strokeWidth="1.5" />
          <path d="M9 44h34" stroke="var(--blue)" strokeWidth="1.6" />
        </g>
      )}
      {number === "04" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 43V23l14-11 14 11v20M14 23h18M15 27h15M17 43V31h12v12M37 35l5-5 5 5m-5-5v13" stroke="var(--blue)" strokeWidth="1.8" />
          <path d="m7 22 16-13 16 13M35 17l4-2 4 3" stroke="var(--gold)" strokeWidth="1.6" />
          <path d="M11 47h37" stroke="var(--gold)" strokeWidth="1.5" />
          <circle cx="23" cy="36" r="1.3" fill="var(--gold)" stroke="none" />
        </g>
      )}
      {number === "05" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="12" r="5" fill="var(--paper)" stroke="var(--blue)" strokeWidth="1.7" />
          <circle cx="14" cy="23" r="4.5" fill="var(--paper)" stroke="var(--blue)" strokeWidth="1.7" />
          <circle cx="42" cy="23" r="4.5" fill="var(--paper)" stroke="var(--blue)" strokeWidth="1.7" />
          <path d="M20 44c0-8 3-13 8-13s8 5 8 13M6 43c0-7 3-11 8-11s8 4 8 11m12 0c0-7 3-11 8-11s8 4 8 11" stroke="var(--blue)" strokeWidth="1.8" />
          <path d="M21 18c4 3 10 3 14 0M14 28l6 3m22-3-6 3" stroke="var(--gold)" strokeWidth="1.6" />
          <path d="M6 47h44" stroke="var(--gold)" strokeWidth="1.5" />
        </g>
      )}
      {number === "06" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 40h9V29h9v-9h11v20h5M9 44h39" stroke="var(--blue)" strokeWidth="1.8" />
          <path d="m37 11 1.8 3.8 4.2.6-3 2.9.7 4.1-3.7-2-3.8 2 .8-4.1-3-2.9 4.1-.6L37 11Z" fill="var(--paper)" stroke="var(--gold)" strokeWidth="1.6" />
          <path d="M17 27v-4m9 4v-4m13 21v4m-19-4v3" stroke="var(--gold)" strokeWidth="1.6" />
          <circle cx="14" cy="18" r="2" fill="var(--gold)" stroke="none" />
          <circle cx="48" cy="14" r="1.7" fill="var(--blue)" stroke="none" />
        </g>
      )}
    </svg>
  );
}
