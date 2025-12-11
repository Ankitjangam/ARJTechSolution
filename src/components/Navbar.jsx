import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className="
        fixed top-0 w-full z-50
        bg-white/80 backdrop-blur-xl
        border-b border-gray-200/60
        shadow-[0_2px_12px_rgba(0,0,0,0.05)]
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          <span className="text-4xl font-extrabold tracking-tight flex leading-none">
            <span className="bg-gradient-to-r from-[#00A8FF] to-[#0084FF] text-transparent bg-clip-text">A</span>
            <span className="bg-gradient-to-r from-[#0084FF] to-[#FF6A00] text-transparent bg-clip-text mx-0.5">R</span>
            <span className="bg-gradient-to-r from-[#FF6A00] to-[#FF8C1A] text-transparent bg-clip-text">J</span>
          </span>

          <span className="text-lg font-semibold text-gray-900 tracking-wide">
            Tech Solutions
          </span>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center space-x-10 text-gray-900 font-medium text-lg">

          {["about", "services", "projects", "reviews", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="relative group hover:text-black transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}

              {/* Hover underline */}
              <span
                className="
                  absolute left-0 -bottom-1 w-0 h-[3px]
                  bg-gradient-to-r from-[#0084FF] to-[#FF6A00]
                  transition-all duration-300 group-hover:w-full
                "
              ></span>
            </button>
          ))}

        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-3xl text-gray-900"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-300
          ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="bg-white/95 backdrop-blur-xl shadow-xl px-6 py-4 space-y-4 text-gray-900 font-medium">

          {["about", "services", "projects", "reviews", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="block w-full text-left py-2 border-b last:border-none hover:text-orange-600 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}

        </div>
      </div>
    </nav>
  );
}
