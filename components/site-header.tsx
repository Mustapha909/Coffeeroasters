"use client";

import Link from "next/link";
import { useState } from "react";

import { navLinks } from "@/lib/content";

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="container-site relative flex items-center justify-between">
      <Link href="/">
        <img src="/assets/shared/desktop/header-logo.svg" alt="Coffeeroasters" />
      </Link>

      <nav aria-label="Primary">
        <ul
          id="primary-menu"
          className={`${
            isOpen ? "flex" : "hidden"
          } absolute inset-x-0 top-full z-10 flex-col gap-8 bg-neutral-50 px-4 pb-8 md:static md:flex md:flex-row md:bg-transparent md:p-0`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="md:hidden"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="primary-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <img
          src={
            isOpen
              ? "/assets/shared/mobile/icon-close.svg"
              : "/assets/shared/mobile/icon-hamburger.svg"
          }
          alt=""
        />
      </button>
    </header>
  );
}
