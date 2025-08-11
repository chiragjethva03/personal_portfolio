"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#222225]/95 shadow-md" : "bg-transparent"
        } text-white`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center relative z-50">
        {/* Logo */}
        <Link href="/" className="flex items-center cursor-pointer">
          <Image
            src="/logo.png"
            alt="KnC Logo"
            width={90}
            height={90}
            className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] object-contain"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center justify-end gap-5 md:gap-6 lg:gap-8 ml-auto pr-2 md:pr-4 font-semibold">
          <Link href="/about-me" onClick={() => setMenuOpen(false)} className="hover:text-yellowCustom">
            ABOUT
          </Link>
          <Link
            href="#projects" // anchor link
            onClick={(e) => {
              e.preventDefault(); // prevent default jump
              setMenuOpen(false);
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:text-yellowCustom"
          >
            PROJECTS
          </Link>


          <Link
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .getElementById("experience")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-yellowCustom"
            >
              EXPERIENCE
            </Link>

            <Link
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .getElementById("skills")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-yellowCustom"
            >
              SKILLS
            </Link>
          <Link
            href="mailto:chiragjethva23@gmail.com"
            className="bg-[#837cd1] text-white px-4 md:px-5 py-2 rounded-md font-semibold transition"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden focus:outline-none z-50"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu (hidden on desktop) */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-[#222225] z-40 pt-[130px] px-6 transition-transform duration-300 transform md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="h-[calc(100vh-130px)] overflow-y-auto pr-2">
          <nav className="flex flex-col gap-6 font-semibold text-white text-lg text-left">
            <Link href="/about-me" onClick={() => setMenuOpen(false)} className="hover:text-yellowCustom">
              ABOUT
            </Link>
            <Link
              href="#projects" // anchor link
              onClick={(e) => {
                e.preventDefault(); // prevent default jump
                setMenuOpen(false);
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-yellowCustom"
            >
              PROJECTS
            </Link>

            <Link
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .getElementById("experience")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-yellowCustom"
            >
              EXPERIENCE
            </Link>

            <Link
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .getElementById("skills")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-yellowCustom"
            >
              SKILLS
            </Link>

          </nav>
          <div className="flex justify-center mt-6">
            <Link
            href="mailto:chiragjethva23@gmail.com"
            className="bg-[#837cd1] text-white px-4 md:px-5 py-2 rounded-md font-semibold transition"
          >
            Contact Us
          </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
