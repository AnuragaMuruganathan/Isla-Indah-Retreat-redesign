"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { email, navigation, phoneDisplay, whatsapp } from "@/lib/site";
import Arrow from "./Arrow";

export default function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="footer-inner shell">
        <div className="footer-main">
          <a className="footer-brand" href="#home" aria-label="Back to Isla Indah Retreat home">
            <Image src="/images/logo.webp" alt="" width={512} height={512} sizes="58px" />
            <span>Isla Indah Retreat</span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${email}`}>{email}</a>
            <a href="tel:+6281237128977">{phoneDisplay}</a>
            <span>Jungutbatu Village, Nusa Lembongan</span>
          </div>
          <a className="text-link text-link-light footer-book" href={whatsapp()} target="_blank" rel="noreferrer">
            WhatsApp the retreat team <Arrow diagonal />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Isla Indah Retreat</span>
          <span>Yoga, surf and island stays in Bali</span>
        </div>
      </div>
    </footer>
  );
}
