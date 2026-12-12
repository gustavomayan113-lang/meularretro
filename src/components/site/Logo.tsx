import { Link } from "@tanstack/react-router";

export function Logo({ className = "w-28" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Meu Lar Retrô — início" className={`block shrink-0 ${className}`}>
      <svg viewBox="0 0 120 110" className="h-auto w-full">
        <path d="M8 46 L60 6 L112 46" fill="none" stroke="var(--brand-teal)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M20 40 V104 H100 V40" fill="var(--background)" stroke="var(--brand-teal)" strokeWidth="5" strokeLinejoin="round" />
        <path d="M60 24 c-3-4-9-2-7 3 l7 6 l7-6 c2-5-4-7-7-3z" fill="var(--brand-red)" />
        <text x="60" y="52" textAnchor="middle" fontFamily="var(--font-script)" fontSize="20" fill="var(--brand-red)">Meu</text>
        <rect x="27" y="56" width="66" height="24" rx="2" fill="var(--brand-teal)" />
        <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="700" fontSize="21" fill="var(--background)" letterSpacing="1">LAR</text>
        <text x="60" y="98" textAnchor="middle" fontFamily="var(--font-script)" fontSize="19" fill="var(--brand-red)">Retrô</text>
      </svg>
    </Link>
  );
}
