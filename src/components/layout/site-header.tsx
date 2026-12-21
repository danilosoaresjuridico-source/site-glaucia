"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { site } from "@/lib/site";
import styles from "./site-header.module.css";

const links = [
  ["Consulta", "/#consulta"],
  ["Cuidados", "/#servicos"],
  ["Kits", "/kit"],
  ["Glaucia", "/#sobre"],
  ["Contato", "/#contato"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      requestAnimationFrame(() => buttonRef.current?.focus());
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <Link className={styles.logo} href="/" onClick={close}>
        <Image src="/images/marca/monograma-aurora.png" alt="" width={52} height={52} priority />
        Glaucia Soares
      </Link>
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.menuButton} ${open ? styles.menuButtonOpen : ""}`}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="site-navigation" aria-label="Navegação principal" className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
        <ul className={styles.links}>
          {links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} onClick={close}>{label}</Link>
            </li>
          ))}
        </ul>
        <a className="button button-primary" href={site.whatsappBooking} target="_blank" rel="noopener noreferrer" onClick={close}>
          <WhatsAppIcon />
          <span>Agendar</span>
        </a>
      </nav>
    </header>
  );
}
