import Link from "next/link";

import { navLinks, socialLinks } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="container-site">
      <div className="flex flex-col items-center gap-8 bg-neutral-900 px-6 py-8 text-white md:flex-row md:justify-between md:px-12">
        <Link href="/">
          <img
            src="/assets/shared/desktop/footer-logo.svg"
            alt="Coffeeroasters"
          />
        </Link>

        <nav aria-label="Footer">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-8">
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a href={social.href}>{social.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
