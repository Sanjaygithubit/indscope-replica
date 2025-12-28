import { useState } from "react";
import { FaFacebookF, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
  <header className="header-safe animate-header w-full fixed top-0 left-0 z-[9999]
 bg-gradient-to-r from-[#0b0f1a] via-[#10152b] to-[#0b0f1a] border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-500 to-blue-400 rounded-md flex items-center justify-center font-bold text-white">
            I
          </div>

          <div>
            <h1 className="text-white text-lg font-bold tracking-wide">
              INDSCOPE
            </h1>
            <p className="text-xs text-gray-400">
              Design | Develop | Optimize
            </p>
          </div>
        </div>

        {/* ================= DESKTOP MENU ================= */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#home" className="text-yellow-400">
            Home
          </a>
          <a href="#about" className="text-white hover:text-yellow-400 transition">
            About Us
          </a>
          <a
            href="#services"
            className="text-white hover:text-yellow-400 transition flex items-center gap-1"
          >
            Services
            <span className="text-xs">▾</span>
          </a>
          <a href="#portfolio" className="text-white hover:text-yellow-400 transition">
            Portfolio
          </a>
          <a href="#contact" className="text-white hover:text-yellow-400 transition">
            Contact
          </a>
        </nav>

        {/* ================= SOCIAL ICONS ================= */}
        <div className="hidden md:flex items-center gap-5 text-white">
          <FaFacebookF className="cursor-pointer hover:text-yellow-400 transition" />
          <FaXTwitter className="cursor-pointer hover:text-yellow-400 transition" />
          <FaYoutube className="cursor-pointer hover:text-yellow-400 transition" />
        </div>

        {/* ================= MOBILE MENU ICON ================= */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {open && (
        <div className="md:hidden bg-[#0b0f1a] px-6 py-6 space-y-4 text-white text-sm animate-slide-down">
          <a href="#home" onClick={() => setOpen(false)} className="block text-yellow-400">
            Home
          </a>
          <a href="#about" onClick={() => setOpen(false)} className="block">
            About Us
          </a>
          <a href="#services" onClick={() => setOpen(false)} className="block">
            Services
          </a>
          <a href="#portfolio" onClick={() => setOpen(false)} className="block">
            Portfolio
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="block">
            Contact
          </a>

          <div className="flex gap-4 pt-4">
            <FaFacebookF />
            <FaXTwitter />
            <FaYoutube />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
