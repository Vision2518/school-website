import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Academics",
    "Facilities",
    "Events",
    "Contact",
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="bg-blue-900 text-white p-2 rounded-xl">
            <GraduationCap size={28} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-blue-950">
              Evergreen
            </h1>
            <p className="text-xs tracking-widest text-gray-500">
              ACADEMY
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-gray-600 font-medium hover:text-blue-900 transition"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Admission Button */}
        <a
          href="#admission"
          className="hidden lg:block bg-blue-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-800 transition"
        >
          Apply Now →
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-blue-950"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden px-6 pb-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-gray-700 font-medium"
            >
              {link}
            </a>
          ))}

          <a
            href="#admission"
            onClick={() => setOpen(false)}
            className="bg-blue-900 text-white text-center py-3 rounded-full"
          >
            Apply Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;