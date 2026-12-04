import { ArrowRight, PlayCircle, Star } from "lucide-react";

const Hero = () => {
return (
<section    id="home"    className="relative overflow-hidden bg-slate-50"  >
<div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-16 items-center">

    {/* Left Content */}
    <div>
      <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold mb-6">
        <Star size={16} fill="currentColor" />
        Excellence in Education Since 1998
      </div>

      <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight">
        Building Bright
        <span className="text-blue-900"> Futures </span>
        Together.
      </h1>

      <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg">
        Empowering young minds through innovative learning,
        meaningful experiences, and a commitment to excellence.
      </p>

      <div className="flex flex-wrap gap-4 mt-9">
        <a
          href="#admission"
          className="bg-blue-900 text-white px-7 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-800 transition"
        >
          Explore Admissions
          <ArrowRight size={20} />
        </a>

        <a
          href="#about"
          className="flex items-center gap-3 px-6 py-4 font-semibold text-slate-800 hover:text-blue-900 transition"
        >
          <PlayCircle size={25} />
          Discover Our School
        </a>
      </div>

      {/* Stats */}
      <div className="flex gap-10 mt-12 border-t border-gray-200 pt-8">
        <div>
          <h3 className="text-3xl font-bold text-blue-950">1.2k+</h3>
          <p className="text-sm text-gray-500 mt-1">Happy Students</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-blue-950">85+</h3>
          <p className="text-sm text-gray-500 mt-1">Expert Teachers</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-blue-950">25+</h3>
          <p className="text-sm text-gray-500 mt-1">Years Excellence</p>
        </div>
      </div>
    </div>

    {/* Right Image */}
    <div className="relative">
      <div className="absolute -top-8 -right-8 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-60"></div>

      <img
        src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80"
        alt="Students learning at school"
        className="relative w-full h-[480px] object-cover rounded-[2rem] shadow-2xl"
      />

      {/* Floating Card */}
      <div className="absolute -bottom-7 -left-5 md:-left-10 bg-white shadow-xl rounded-2xl p-5 flex items-center gap-4">
        <div className="bg-green-100 text-green-700 rounded-xl p-3">
          <Star size={28} fill="currentColor" />
        </div>

        <div>
          <h3 className="font-bold text-slate-900">
            Top Rated School
          </h3>
          <p className="text-sm text-gray-500">
            Inspiring excellence every day
          </p>
        </div>
      </div>
    </div>

  </div>
</section>

);
};

export default Hero;