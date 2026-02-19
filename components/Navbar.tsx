'use client';
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://github.com/your-github", // Replace with your GitHub
    label: "GitHub",
    icon: (
      <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.686-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.699 1.028 1.593 1.028 2.686 0 3.847-2.337 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .267.18.579.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/></svg>
    ),
  },
  {
    href: "https://linkedin.com/in/your-linkedin", // Replace with your LinkedIn
    label: "LinkedIn",
    icon: (
      <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.844-1.563 3.042 0 3.604 2.003 3.604 4.605v5.591z"/></svg>
    ),
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#");

  // Smooth scroll and active link highlight
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sections = ["#", "#about", "#projects", "#contact"];
      let current = "#";
      for (const id of sections) {
        const el = id === "#" ? document.body : document.querySelector(id);
        if (el && el.getBoundingClientRect().top + window.scrollY - 80 <= scrollY) {
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Add smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md shadow-lg">
      <nav className="w-full flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-md fixed top-0 left-0 z-40 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img src="/images/logo.webp" alt="Andrew Logo" className="w-10 h-10 rounded-full animate-spin" />
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Andrew</span>
        </div>
        <ul className="hidden md:flex gap-8 text-lg font-medium items-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`px-2 py-1 rounded transition-colors duration-200 ${active === link.href ? "text-blue-400 font-bold" : "text-gray-200 hover:text-blue-400"}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          {/* Social Icons */}
          <li className="flex gap-3 ml-4">
            {socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-300 hover:text-blue-400 transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </li>
        </ul>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-200 hover:text-blue-400 focus:outline-none"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 8h16M4 16h16"}
            />
          </svg>
        </button>
      </nav>
      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-sm absolute top-full left-0 w-full shadow-lg animate-fade-in z-40">
          <ul className="flex flex-col items-center gap-6 py-8 text-lg font-semibold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`px-4 py-2 block rounded transition-colors duration-200 ${active === link.href ? "text-blue-400 font-bold" : "text-gray-200 hover:text-blue-400"}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {/* Social Icons */}
            <li className="flex gap-4 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
