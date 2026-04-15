"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navLinks } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="text-lg font-semibold tracking-wide">
          VIBRO-LASER
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                pathname === link.href ? "text-white" : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/download"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black"
          >
            Download
          </Link>
        </nav>
        <button className="inline-flex lg:hidden" aria-label="Open navigation">
          <Menu className="size-5" />
        </button>
      </div>
    </header>
  );
}
