
import {
  BookOpen,
  HeartHandshake,
  Lightbulb,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: BookOpen,
    title: "Meaningful Learning",
    description:
      "We go beyond textbooks to build understanding, curiosity and a genuine love for learning.",
  },
  {
    icon: HeartHandshake,
    title: "Individual Attention",
    description:
      "Every child matters. We create a supportive environment where students feel seen, valued and encouraged.",
  },
  {
    icon: Lightbulb,
    title: "Learning for Tomorrow",
    description:
      "We nurture creativity, critical thinking and practical skills for a changing world.",
  },
  {
    icon: GraduationCap,
    title: "Character & Values",
    description:
      "Respect, responsibility, confidence and compassion are part of the learning journey.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-[#A78956]" />
            <p className="uppercase tracking-[4px] text-xs font-semibold text-[#A78956]">
              The Evergreen difference
            </p>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#142C45] leading-tight">
            Why families choose
            <span className="italic text-[#A78956]"> Evergreen.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -top-5 -left-5 w-28 h-28 border border-[#A78956]/50" />

            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=90"
              alt="Students learning in a supportive classroom"
              className="relative w-full h-[480px] sm:h-[580px] object-cover"
            />

            <div className="absolute bottom-7 right-0 sm:-right-6 bg-[#142C45] text-white p-7 max-w-[260px]">
              <p className="font-serif text-3xl text-[#C5A46D]">
                Every child.
              </p>
              <p className="font-serif text-2xl italic mt-1">
                Every possibility.
              </p>
              <p className="text-white/60 text-xs uppercase tracking-widest mt-4">
                Our promise to learners
              </p>
            </div>
          </motion.div>

          {/* Reasons */}
          <div className="space-y-0">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="flex gap-5 py-7 border-b border-[#142C45]/15 first:pt-0"
                >
                  <div className="shrink-0 w-12 h-12 flex items-center justify-center bg-[#F7F5EF] text-[#A78956]">
                    <Icon size={23} strokeWidth={1.6} />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-[#142C45]">
                      {reason.title}
                    </h3>

                    <p className="text-gray-500 text-sm sm:text-base leading-7 mt-2">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <div className="pt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-[#142C45] font-medium group"
              >
                Discover what makes us different
                <ArrowRight
                  size={18}
                  className="text-[#A78956] group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
