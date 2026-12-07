
import { motion } from "framer-motion";

const stats = [
  {
    number: "25+",
    label: "Years of Excellence",
    description: "A tradition of learning and growth",
  },
  {
    number: "1,200+",
    label: "Growing Learners",
    description: "A vibrant and diverse community",
  },
  {
    number: "85+",
    label: "Dedicated Educators",
    description: "Passionate about every child's journey",
  },
  {
    number: "98%",
    label: "Parent Satisfaction",
    description: "Built on trust and partnership",
  },
];

const SchoolAtGlance = () => {
  return (
    <section className="bg-[#142C45] text-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-32 h-px bg-[#C5A46D]" />

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">

        {/* Section Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <p className="uppercase tracking-[4px] text-xs text-[#C5A46D] mb-4">
              Evergreen at a glance
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">
              A community built
              <br />
              <span className="italic text-[#C5A46D]">
                around possibility.
              </span>
            </h2>
          </div>

          <p className="text-white/60 max-w-md leading-7">
            Every number reflects a shared commitment to creating
            meaningful learning experiences and helping every
            student discover their potential.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className={`py-9 lg:py-12 px-5 lg:px-8 border-white/15
                ${index % 2 === 0 ? "border-r" : ""}
                ${index < 2 ? "border-b lg:border-b-0" : ""}
                ${index !== 0 ? "lg:border-l" : ""}
              `}
            >
              <p className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#C5A46D]">
                {stat.number}
              </p>

              <h3 className="mt-5 text-sm sm:text-base font-semibold tracking-wide">
                {stat.label}
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SchoolAtGlance;
