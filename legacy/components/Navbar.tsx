import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Work", path: "/work" },
    { label: "Collections", path: "/collections" },
    { label: "Case Study", path: "/case-study" },
    { label: "Process", path: "/process" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/work" && location.pathname === "/") return false;
    return location.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#fdf9f1]/90 backdrop-blur-md border-b border-[#2b2622]/[0.08] transition-all">
      <div className="h-20 w-full px-5 md:px-12 lg:px-20 flex items-center justify-between max-w-7xl mx-auto">
        {/* Brand Logo & Name */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            alt="Nishita Bajirao Monogram Logo"
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida/ALJJyrC8iedmy2_MF5gyUbhdIWtNAUwPAPoGMeWJM5pwgfNlDKeX_2dAinf2nx2SseSAYW361DBrfGDoqpjEaWm3cr9vk2fcNWNpSEEaImtn_mho_Sb8VgDasrjsDrJOQZImf377ngpMzZvYfjl2XJj-h-W7Q2KMqGj5qzONHcIrADkuthBDPPtz3oZ3tm_bw0m5OvKd9XOpgt_I3s0wPOtrPMLW5BT4Lp8UZnjLK1YaNt4"
          />
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-tight text-[#16120e] font-normal transition-opacity duration-300 group-hover:opacity-75">
              Nishita Bajirao
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#665d54] -mt-1 hidden sm:block">
              Atelier & Digital Fashion
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <nav className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 py-1 border-b ${
                    active
                      ? "text-[#16120e] font-medium border-[#c37d5c]"
                      : "text-[#665d54] font-normal border-transparent hover:text-[#c37d5c] hover:border-[#c37d5c]/40"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Profile Avatar */}
          <Link
            to="/about"
            className="pl-3 flex items-center border-l border-[#2b2622]/10 group"
            title="About Nishita"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-[#2b2622]/15 transition-transform duration-300 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4j3N-1g6MO4sYCfUMUuccQTv_04i2k35FrnBYau9Gr3AZ282Hd1G6nAI5edYrKyukhL7sOpD6acJZqJAmThx1DUJ6t0aRWHBueuirfhclm7zifyeE84M7UAa26xV2oN5hmIER26kXv35r7Qpnra11z1FqNyckzUINbhU_DgVe52q66vBnpy3-jS9HAdUX9r_EGwqbjqrQYih2IITZUvxVYKyNFIbq6JYk5OMyKxA"
            />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#16120e] hover:text-[#c37d5c] focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fdf9f1] border-b border-[#2b2622]/10 px-6 py-6 flex flex-col gap-4 shadow-lg animate-fadeIn">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm uppercase tracking-[0.2em] py-2 border-b border-[#2b2622]/5 ${
                isActive(item.path)
                  ? "text-[#16120e] font-medium border-[#c37d5c]"
                  : "text-[#665d54] hover:text-[#c37d5c]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex items-center gap-3">
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-[#2b2622]/15"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4j3N-1g6MO4sYCfUMUuccQTv_04i2k35FrnBYau9Gr3AZ282Hd1G6nAI5edYrKyukhL7sOpD6acJZqJAmThx1DUJ6t0aRWHBueuirfhclm7zifyeE84M7UAa26xV2oN5hmIER26kXv35r7Qpnra11z1FqNyckzUINbhU_DgVe52q66vBnpy3-jS9HAdUX9r_EGwqbjqrQYih2IITZUvxVYKyNFIbq6JYk5OMyKxA"
            />
            <span className="font-serif text-sm text-[#16120e]">Nishita Bajirao</span>
          </div>
        </div>
      )}
    </header>
  );
};

