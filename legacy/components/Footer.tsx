import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#fdf9f1] border-t border-[#2b2622]/[0.08] py-8 lg:py-12 mt-16">
      <div className="w-full px-5 md:px-12 lg:px-20 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Atelier Copyright */}
        <div className="flex items-center gap-2 text-sm text-[#665d54] font-light">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c37d5c] inline-block"></span>
          <span>© 2025 Nishita Bajirao — Fashion Design & Atelier</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#665d54]">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#c37d5c] transition-colors duration-300"
          >
            Instagram
          </a>
          <Link
            to="/collections"
            className="hover:text-[#c37d5c] transition-colors duration-300"
          >
            Archive Index
          </Link>
          <Link
            to="/contact"
            className="hover:text-[#c37d5c] transition-colors duration-300"
          >
            Inquiries
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1 hover:text-[#c37d5c] transition-colors duration-300 focus:outline-none cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

