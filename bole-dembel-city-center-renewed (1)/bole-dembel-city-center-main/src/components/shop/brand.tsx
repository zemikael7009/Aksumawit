export function Emblem({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 54" fill="none" aria-hidden="true">
      <path d="M20 2 29 12v32l8 7H3l8-7V12L20 2Z" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M20 8v39M11 18h18M11 27h18M11 36h18M7 47h26M16 13v28M24 13v28"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="m15 5 5-3 5 3" stroke="currentColor" />
    </svg>
  );
}
export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Aksumawit home">
      <Emblem />
      <span>
        AKSUMAWIT<small>FINE JEWELRY · ETHIOPIA</small>
      </span>
    </a>
  );
}
