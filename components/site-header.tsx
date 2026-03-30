import Image from "next/image";
import Link from "next/link";

import { CartButton } from "@/components/cart-ui";
import { brand, createWhatsAppLink } from "@/lib/site-content";

type SiteHeaderProps = {
  compact?: boolean;
};

const navigationLinks = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/#processos", label: "Processos" },
  { href: "/certificacao", label: "Certificação" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader({ compact = false }: SiteHeaderProps) {
  return (
    <header className={`site-header ${compact ? "site-header--compact" : ""}`}>
      <div className="site-header__inner">
        <Link className="brand-lockup" href="/">
          <Image
            src="/images/branding/logo-landerlan.jpeg"
            alt="Landerlan"
            width={48}
            height={48}
            priority
          />
          <div>
            <strong>{brand.name}</strong>
            <span>{brand.line}</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Navegação principal">
          {navigationLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <CartButton className="cart-button--header" />
          <a
            className={`button button--ghost button--header ${compact ? "button--compact" : ""}`}
            href={createWhatsAppLink(
              "Olá! Gostaria de falar com o atendimento oficial da linha Gold Premium."
            )}
            target="_blank"
            rel="noreferrer"
          >
            Atendimento
          </a>
        </div>
      </div>

      <nav className="site-header__rail" aria-label="Atalhos principais">
        {navigationLinks.map((link) => (
          <Link key={link.href} className="anchor-chip" href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
