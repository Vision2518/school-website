
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const AdmissionsCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#142C45] py-24 md:py-32">
      {/* Decorative background */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C5A46D]/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/30 bg-white/5 px-5 py-2 text-sm text-[#D8BD8B]">
            <Sparkles size={15} />
            Admissions Open · 2083 B.S.
          </div>

          <h2 className="font-serif text-4xl leading-tight text-white md:text-6xl lg:text-7xl">
            Their future begins
            <br />
            <span className="italic text-[#C5A46D]">
              with a possibility.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Give your child an environment where curiosity is encouraged,
            confidence is nurtured, and every little achievement matters.
            Discover the Evergreen Academy difference.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/admissions"
              className="group inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-8 py-4 font-semibold text-[#142C45] transition hover:bg-white"
            >
              Begin Your Admission Journey
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-8 py-4 font-medium text-white transition hover:border-white hover:bg-white/10"
            >
              Talk to Our Team
            </Link>
          </div>

          <p className="mt-8 text-xs tracking-wide text-white/40">
            We look forward to welcoming your family.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AdmissionsCTA;
