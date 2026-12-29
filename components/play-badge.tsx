import { site } from "@/lib/site";

// Bouton noir façon badge officiel : reste lisible en thème clair comme sombre.
export function PlayBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={site.playStore}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} Google Play`}
      className={`inline-flex h-14 items-center gap-3 rounded-2xl bg-black px-5 text-white ring-1 ring-white/15 transition-transform active:scale-[0.97] ${className}`}
    >
      <svg viewBox="0 0 24 26" className="h-7 w-auto shrink-0" aria-hidden="true">
        <path d="M.6.3C.2.7 0 1.3 0 2.1v21.8c0 .8.2 1.4.6 1.8l.1.1L13 13.6v-.3L.7.2z" fill="#00d7fe" />
        <path d="M17.1 17.7 13 13.6v-.3l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8z" fill="#ffce00" />
        <path d="M17.2 17.6 13 13.4.6 25.8c.5.5 1.2.5 2.1.1l14.5-8.3" fill="#ff3a44" />
        <path d="M17.2 9.3 2.7 1C1.8.5 1.1.6.6 1.1L13 13.4z" fill="#00f076" />
      </svg>
      <span className="flex flex-col text-left leading-none">
        <span className="text-[11px] font-medium uppercase tracking-wide text-white/75">{label}</span>
        <span className="mt-1 text-xl font-semibold tracking-tight">Google Play</span>
      </span>
    </a>
  );
}
