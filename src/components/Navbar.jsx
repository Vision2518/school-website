
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Academics", path: "/academics" },
    { name: "Facilities", path: "/facilities" },
    { name: "Teachers", path: "/teachers" },
    { name: "Events", path: "/events" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[#142C45]/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-[#142C45] text-[#C5A46D] p-2.5 rounded-lg">
            <GraduationCap size={29} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#142C45] tracking-wide">
              EVERGREEN
            </h1>
            <p className="text-[10px] tracking-[4px] text-[#A78956]">
              ACADEMY
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-7">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-[#A78956]"
                    : "text-[#142C45] hover:text-[#A78956]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Admission CTA */}
        <Link
          to="/admissions"
          className="hidden xl:flex items-center gap-2 bg-[#142C45] text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-[#A78956] transition duration-300"
        >
          Apply for Admission
          <ChevronDown size={16} />
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="xl:hidden text-[#142C45]"
          aria-label="Toggle navigation"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="xl:hidden bg-[#F7F5EF] border-t border-gray-200 px-6 py-5 flex flex-col gap-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-medium ${
                  isActive ? "text-[#A78956]" : "text-[#142C45]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/admissions"
            onClick={() => setOpen(false)}
            className="bg-[#142C45] text-white text-center py-3 rounded-md"
          >
            Apply for Admission
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
