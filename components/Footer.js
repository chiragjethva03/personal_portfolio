"use client";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#222225] text-gray-300 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* Logo & About */}
        <div>
          <div className="flex items-center space-x-3">
            <Image
              src="/logo.png" // your logo path
              alt="KnC Future Tech"
              width={50}
              height={50}
              className="rounded"
            />
            <span className="text-lg font-semibold text-white">
              CHIRAG JETHVA
            </span>
          </div>
          <p className="mt-4 text-sm leading-6">
            Delivering high-quality web & mobile solutions with a focus on
            performance, scalability, and innovation.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              📞 <a href="tel:+919876543210" className="hover:text-white">+91 6354809704</a>
            </li>
            <li>
              📧 <a href="mailto:info@kncfuturetech.com" className="hover:text-white">
                chiragjethva23@gmail.com
              </a>
            </li>
            <li>
              🌐 <a href="https://kncfuturetech.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                www.kncfuturetech.com
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#projects" className="hover:text-white">Projects</Link>
            </li>
            <li>
              <Link href="#skills" className="hover:text-white">Skills</Link>
            </li>
            <li>
              <Link href="#experience" className="hover:text-white">Experience</Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-white">About</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} chirag jethva. All rights reserved.
      </div>
    </footer>
  );
}
