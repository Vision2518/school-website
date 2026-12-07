
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const programs = [
  {
    number: "01",
    title: "Primary Education",
    grades: "Grades 1–5",
    description:
      "Building strong foundations through curiosity, creativity, exploration and joyful learning.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    title: "Middle School",
    grades: "Grades 6–8",
    description:
      "Encouraging independent thinking, collaboration and confidence as young learners discover their strengths.",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    title: "Secondary Education",
    grades: "Grades 9–12",
    description:
      "Preparing students for higher education and life through academic depth, leadership and practical skills.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85",
  },
];

const AcademicJourney = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-[#A78956]" />
              <p className="uppercase tracking-[4px] text-xs font-semibold text-[#A78956]">
                Learning at every stage
              </p>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#142C45] leading-tight">
              A journey of
              <br />
              <span className="italic text-[#A78956]">
                discovery and growth.
              </span>
            </h2>
          </div>

          <p className="text-gray-500 leading-7 max-w-md">
            Every stage of education brings new opportunities.
            We guide students through each step with care,
            purpose and a commitment to lifelong learning.
          </p>
        </motion.div>

        {/* Programs */}
        <div className="grid md:grid-cols-3 gap-7">
          {programs.map((program, index) => (
            <motion.div
              key={program.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative overflow-hidden h-[280px] sm:h-[330px]">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#142C45]/70 via-transparent to-transparent" />

                <span className="absolute top-5 left-5 text-white text-sm tracking-widest">
                  {program.number}
                </span>

                <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[2px] text-white/80">
                  {program.grades}
                </span>
              </div>

              <div className="pt-6 pb-7 border-b border-[#142C45]/15">
                <div className="flex justify-between items-center gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#142C45]">
                    {program.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="text-[#A78956] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <p className="text-gray-500 leading-7 mt-4 text-sm sm:text-base">
                  {program.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/academics"
            className="inline-flex items-center gap-3 text-[#142C45] border-b border-[#A78956] pb-2 hover:text-[#A78956] transition"
          >
            Explore all academic programs
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
};
export default AcademicJourney;
