"use client";

import Image from "next/image";
import { useState } from "react";
import { navigation, whatsapp } from "@/lib/site";
import Arrow from "./Arrow";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header${open ? " menu-open" : ""}`}>
        <div className="header-inner shell">
          <a className="brand" href="#home" aria-label="Isla Indah Retreat home" onClick={close}>
            <Image src="/images/logo.webp" alt="" width={512} height={512} priority sizes="52px" />
            <span>Isla Indah Retreat</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <nav id="primary-navigation" className="primary-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={close}>{item.label}</a>
            ))}
            <a className="button button-gold nav-cta" href={whatsapp()} target="_blank" rel="noreferrer">
              Plan your retreat <Arrow diagonal />
            </a>
          </nav>

          <a className="button button-gold header-cta" href={whatsapp()} target="_blank" rel="noreferrer">
            Plan your retreat <Arrow diagonal />
          </a>
        </div>
      </header>
    </>
  );
}
