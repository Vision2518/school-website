import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#142C45] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

        <div>
          <div className="flex items-center gap-3">
            <GraduationCap size={35} className="text-[#C5A46D]" />
            <h2 className="text-2xl font-bold">EVERGREEN</h2>
          </div>

          <p className="text-gray-300 mt-5 leading-relaxed max-w-sm">
            Inspiring young minds, nurturing bright futures,
            and building a generation of responsible leaders.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-5">Quick Links</h3>
          <div className="flex flex-col gap-3 text-gray-300">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/academics">Academics</Link>
            <Link to="/facilities">Facilities</Link>
            <Link to="/admissions">Admissions</Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-5">Contact Us</h3>
          <p className="text-gray-300 leading-8">
            Nepal<br />
            info@evergreenacademy.edu.np<br />
            +977 9800000000
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-14 pt-6 border-t border-white/20 text-center text-gray-400 text-sm">
        © 2026 Evergreen Academy. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;