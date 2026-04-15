import Link from "next/link";
import { navLinks } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 md:px-8">
        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-zinc-100">
              {item.label}
            </Link>
          ))}
          <Link href="/download" className="hover:text-zinc-100">
            Download
          </Link>
          <Link href="/privacy-policy" className="hover:text-zinc-100">
            Privacy Policy
          </Link>
        </div>
        <p className="text-sm text-zinc-500">
          401, 4th fl, Busan Knowledge Industry Center 2, Sinseon-ro, Nam-gu, Busan, South Korea
          48480
        </p>
        <p className="text-xs text-zinc-400">VIBRO-LASER 2026 © All rights reserved</p>
      </div>
    </footer>
  );
}
