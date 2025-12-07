"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname() || "/";

  // Hide navbar on these routes:
  const hideOn = ["/login", "/register", "/dashboard"];
  const shouldHide = hideOn.some((p) => pathname.startsWith(p));

  if (shouldHide) return null;

  return (
    <nav className="fixed top-0 left-0 w-full px-6 py-4 bg-[#3b2a1c] shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[#fdfcf8] tracking-wide">☕ Beso Coffee</h1>

        <div className="flex gap-6 text-white">
          <Link href="/" className="hover:text-[#a5815a] transition">Home</Link>
          <Link href="/dashboard" className="hover:text-[#a5815a] transition">Dashboard</Link>
          <Link href="/login" className="hover:text-[#a5815a] transition">Login</Link>
          <Link href="/register" className="hover:text-[#a5815a] transition">Register</Link>
        </div>
      </div>
    </nav>
  );
}
