type AgentXBharatMarkProps = { className?: string; size?: number };

export function AgentXBharatMark({ className, size = 40 }: AgentXBharatMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M7 54H57M12 51V34M10 34H14M11 31L12 26L14 31M52 51V34M50 34H54M51 31L52 26L54 31" stroke="currentColor" strokeWidth="2" />
      <path d="M23 51V40C23 35.03 27.03 31 32 31C36.97 31 41 35.03 41 40V51M23 39H41M27 30V21L29 18H35L37 21V30M29 18V13L32 9L35 13V18M18 51V38L21 34M46 51V38L43 34" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 24L27 34M47 24L37 34M20 21L24 25M44 21L40 25" stroke="var(--mark-accent, #c99a46)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="24" r="2" fill="var(--mark-accent, #c99a46)" />
      <circle cx="47" cy="24" r="2" fill="var(--mark-accent, #c99a46)" />
    </svg>
  );
}
