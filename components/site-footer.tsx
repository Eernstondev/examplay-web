import Image from "next/image";
import Link from "next/link";
import { PlayBadge } from "@/components/play-badge";
import { SocialIcon } from "@/components/social-icon";
import { site, socials } from "@/lib/site";
import { getT } from "@/lib/i18n/server";

const networks = [...socials, { label: "WhatsApp", href: site.whatsapp }];
const links = [
  { label: "Matières", href: "/matieres" },
  { label: "À propos", href: "/a-propos" },
  { label: "Nous contacter", href: "/contact" },
  { label: "Espace enseignants", href: "/contribuer" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Conditions", href: "/conditions" },
];

export async function SiteFooter() {
  const t = await getT();
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-8 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={36} height={36} className="rounded-[9px]" />
            <span className="text-lg font-semibold tracking-tight">{site.name}</span>
          </Link>
          <p className="mt-2 text-xs text-ink/55">
            © {new Date().getFullYear()}{t(" URBVEC Atelier. Tous droits réservés.")}
          </p>
        </div>

        <nav aria-label={t("Liens du pied de page")}>
          <ul className="grid grid-cols-2 gap-x-8 text-sm font-medium sm:flex sm:flex-wrap sm:justify-center sm:gap-x-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block whitespace-nowrap py-2 text-ink/70 hover:text-brand-fg">
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center gap-4 lg:items-end">
          <PlayBadge label={t("Disponible sur")} />
          <ul className="flex gap-2">
            {networks.map((n) => (
              <li key={n.label}>
                <a
                  href={n.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("{name} sur {label}", { name: site.name, label: n.label })}
                  className="grid size-11 place-items-center rounded-full bg-ink/[0.05] text-ink/70 transition-colors hover:bg-brand hover:text-white"
                >
                  <SocialIcon name={n.label} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
