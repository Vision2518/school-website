
import { ArrowRight, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const PrincipalWelcome = () => {
  return (
    <section className="bg-[#F7F5EF] py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Principal Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -top-5 -left-5 w-32 h-32 border border-[#A78956]/50" />

            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=90"
              alt="Evergreen Academy principal"
              className="relative w-full h-[450px] sm:h-[560px] object-cover object-center"
            />

            <div className="absolute bottom-0 left-0 bg-[#142C45] text-white px-7 py-5">
              <p className="font-serif text-xl">Dr. Jonathan Sharma</p>
              <p className="text-xs uppercase tracking-[2px] text-[#C5A46D] mt-2">
                Principal, Evergreen Academy
              </p>
            </div>
          </motion.div>

          {/* Welcome Message */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-px bg-[#A78956]" />
              <p className="uppercase tracking-[4px] text-xs font-semibold text-[#A78956]">
                A message from our principal
              </p>
            </div>

            <Quote size={38} className="text-[#A78956]/50 mb-5" />

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-tight text-[#142C45]">
              Education is not just about
              <span className="italic text-[#A78956]"> what we learn,</span>
              but who we become.
            </h2>

            <div className="w-16 h-px bg-[#A78956] my-8" />

            <p className="text-gray-600 leading-8 text-base sm:text-lg">
              At Evergreen Academy, we believe every child carries
              unique potential. Our responsibility is to create an
              environment where curiosity is encouraged, character
              is strengthened, and every learner feels valued.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              Together with our dedicated teachers and supportive
              families, we strive to prepare young minds not only
              for academic success, but for a meaningful future.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 bg-[#142C45] text-white px-7 py-4 hover:bg-[#A78956] transition group"
              >
                Read Our Story
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <p className="font-serif italic text-2xl text-[#A78956]">
                With warm regards.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PrincipalWelcome;
