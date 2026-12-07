
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "We encourage students to ask questions, explore ideas, and develop a lifelong love for learning.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description:
      "We nurture empathy, kindness, and respect so students grow into thoughtful members of society.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We inspire honesty, responsibility, and the courage to make principled decisions.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We believe meaningful education thrives through strong partnerships between students, families, and teachers.",
  },
];

const AboutPage = () => {
  return (
    <main className="bg-[#F7F5EF]">
      {/* Page Hero */}
      <section className="px-6 pb-16 pt-24 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              Discover Evergreen
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-tight text-[#142C45] md:text-7xl">
              More than a school.
              <br />
              <span className="italic text-[#A78956]">
                A place to become.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600">
              We believe education is about discovering potential,
              developing character, and preparing young minds to make
              a meaningful difference in the world.
            </p>
          </motion.div>

          <div className="mt-14 overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=1800&q=85"
              alt="Students learning together"
              className="h-[350px] w-full object-cover md:h-[560px]"
            />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              Our Story
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#142C45] md:text-5xl">
              Education that sees the individual in every child.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-gray-600">
            <p>
              At Evergreen Academy, we see every learner as an individual
              with unique strengths, interests, and possibilities.
              Our approach brings meaningful learning together with
              personal growth and a strong sense of belonging.
            </p>

            <p>
              We strive to create an environment where students feel
              encouraged to explore, supported when challenges arise,
              and inspired to pursue their aspirations with confidence.
            </p>

            <p>
              Our school community is built on the belief that the
              best education prepares children not only for examinations,
              but for life.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              Our Philosophy
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#142C45] md:text-5xl">
              Growing minds.
              <br />
              <span className="italic text-[#A78956]">Building character.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Learning should empower students to think independently,
              act responsibly, and approach the future with optimism.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-[#E8E2D6] bg-white p-8"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EDE1] text-[#A78956]">
                    <Icon size={25} />
                  </div>

                  <h3 className="font-serif text-2xl text-[#142C45]">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#142C45] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-white md:text-5xl">
            Every great journey
            <span className="italic text-[#C5A46D]"> starts somewhere.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/65">
            Discover an educational experience that helps your child
            find their strengths and imagine what is possible.
          </p>

          <Link
            to="/admissions"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-8 py-4 font-semibold text-[#142C45] transition hover:bg-white"
          >
            Explore Admissions
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
