"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-6">
        <div className="flex h-20 items-center justify-between rounded-full border border-white/10 bg-[#0b1020]/80 px-8 backdrop-blur-xl">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Comorynto"
              width={170}
              height={48}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative pb-1 text-sm font-medium transition ${
                    active
                      ? "text-cyan-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}

                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 -bottom-1 h-[2px] w-full rounded-full bg-cyan-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Button */}
          <Link
            href="/contact"
            className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-black transition hover:scale-105"
          >
            Let's Talk
          </Link>

        </div>
      </div>
    </header>
  );
}