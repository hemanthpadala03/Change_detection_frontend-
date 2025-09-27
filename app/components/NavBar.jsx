"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true); // Component is now mounted on the client
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!hasMounted) {
    return null; // Prevent rendering on server, only render on client
  }

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-brand">ChangeAI</div>
      <div className="navbar-links">
        <Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link href="/about" className={pathname === "/about" ? "active" : ""}>About</Link>
        <Link href="/login" className={pathname === "/login" ? "active" : ""}>Login</Link>
        <Link href="/register" className={pathname === "/register" ? "active" : ""}>Register</Link>
      </div>

      <style jsx>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          background-color: #000;
          position: sticky;
          top: 0;
          z-index: 999;
          transition: all 0.3s ease-in-out;
        }

        .scrolled {
          background-color: #111;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
        }

        .navbar-brand {
          font-size: 1.8rem;
          font-weight: bold;
          color: #32CD32;
          letter-spacing: 1px;
        }

        .navbar-links a {
          color: #ccc;
          margin-left: 25px;
          font-size: 1.15rem;
          transition: color 0.3s ease, transform 0.2s ease;
        }

        .navbar-links a:hover {
          color: #32CD32;
          transform: scale(1.05);
        }

        .active {
          color: #32CD32;
          border-bottom: 2px solid #32CD32;
          padding-bottom: 3px;
        }
      `}</style>
    </nav>
  );
}
