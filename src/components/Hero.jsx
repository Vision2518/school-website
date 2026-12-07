
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg-[#F7F5EF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-12 lg:pt-20 pb-20 lg:pb-28">

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative z-10"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-px bg-[#A78956]" />
              <p className="uppercase tracking-[4px] text-xs font-semibold text-[#A78956]">
                A legacy of excellence
              </p>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[82px] leading-[1.08] tracking-tight text-[#142C45] font-serif">
              Where
              <br />
              <span className="italic text-[#A78956]">
                curious
              </span>
              <br />
              minds grow.
            </h1>

            <p className="mt-7 max-w-lg text-gray-600 text-base sm:text-lg leading-8">
              Rooted in strong values and inspired by limitless
              possibilities, we nurture confident learners,
              compassionate leaders, and curious minds ready
              to shape tomorrow.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-4 bg-[#142C45] text-white px-7 py-4 hover:bg-[#A78956] transition duration-300 group"
              >
                Explore Admissions
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-[#142C45] px-2 sm:px-5 py-4 group"
              >
                <span className="border border-[#142C45]/30 rounded-full p-3 group-hover:bg-[#142C45] group-hover:text-white transition">
                  <Play size={15} />
                </span>
                Discover Our School
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                  alt="School community member"
                  className="w-10 h-10 rounded-full border-2 border-[#F7F5EF] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                  alt="School community member"
                  className="w-10 h-10 rounded-full border-2 border-[#F7F5EF] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100"
                  alt="School community member"
                  className="w-10 h-10 rounded-full border-2 border-[#F7F5EF] object-cover"
                />
              </div>

              <p className="text-sm text-gray-500">
                A community where
                <span className="block font-medium text-[#142C45]">
                  every learner belongs.
                </span>
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative ml-2 sm:ml-8 lg:ml-12">

              <div className="absolute -top-5 -right-5 w-32 h-32 border border-[#A78956]/50" />

              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=90"
                alt="Students learning collaboratively in a classroom"
                className="relative w-full h-[420px] sm:h-[550px] lg:h-[600px] object-cover"
              />

              {/* Philosophy Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
                className="absolute -left-4 sm:-left-10 bottom-8 bg-white p-6 sm:p-8 max-w-[260px] shadow-xl"
              >
                <Sparkles
                  className="text-[#A78956] mb-4"
                  size={24}
                />

                <p className="font-serif text-xl leading-snug text-[#142C45]">
                  Every child is a story waiting to unfold.
                </p>

                <p className="text-xs uppercase tracking-widest text-gray-400 mt-4">
                  The Evergreen Philosophy
                </p>
              </motion.div>

              {/* Image Label */}
              <div className="absolute top-7 right-7 text-white">
                <p className="text-xs tracking-[3px] uppercase">
                  Learn · Grow · Lead
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
export default Hero;
