
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Brain, Compass, FlaskConical } from "lucide-react";
import { motion } from "framer-motion";

const stages = [
  {
    number: "01",
    title: "Primary Education",
    grades: "Grades 1–5",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    description:
      "Building strong foundations through discovery, creativity, literacy, numeracy, and joyful learning experiences.",
    outcomes: ["Foundational literacy", "Numeracy skills", "Creative expression"],
  },
  {
    number: "02",
    title: "Middle School",
    grades: "Grades 6–8",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=85",
    description:
      "Helping learners develop independence, explore new interests, and connect knowledge across different subjects.",
    outcomes: ["Critical thinking", "Collaborative learning", "Independent study"],
  },
  {
    number: "03",
    title: "Secondary Education",
    grades: "Grades 9–12",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    description:
      "Preparing students for future academic pathways through deeper subject understanding, responsibility, and confidence.",
    outcomes: ["Subject mastery", "Career exploration", "Future readiness"],
  },
];

const approaches = [
  {
    icon: Brain,
    title: "Critical Thinking",
    description:
      "Students learn to question, analyze, reason, and develop thoughtful solutions.",
  },
  {
    icon: FlaskConical,
    title: "Learning by Doing",
    description:
      "Experiments, projects, and practical activities bring classroom concepts to life.",
  },
  {
    icon: BookOpen,
    title: "Meaningful Learning",
    description:
      "Lessons connect academic knowledge with real-world experiences and everyday life.",
  },
  {
    icon: Compass,
    title: "Personal Growth",
    description:
      "Learners develop confidence, responsibility, resilience, and a sense of purpose.",
  },
];

const AcademicsPage = () => {
  return (
    <main className="bg-[#F7F5EF]">
      {/* Hero */}
      <section className="px-6 pb-16 pt-24 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
            Academic Excellence
          </p>

          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-tight text-[#142C45] md:text-7xl">
            Learning that goes
            <br />
            <span className="italic text-[#A78956]">beyond the classroom.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              We create meaningful learning experiences that help students
              develop knowledge, discover their strengths, and prepare
              confidently for the world ahead.
            </p>

            <Link
              to="/admissions"
              className="inline-flex shrink-0 items-center gap-3 font-semibold text-[#142C45] transition hover:text-[#A78956]"
            >
              Join Our Community <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-14 overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=85"
              alt="Students learning in a classroom"
              className="h-[350px] w-full object-cover md:h-[550px]"
            />
          </div>
        </div>
      </section>

      {/* Learning Stages */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              Learning Journey
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#142C45] md:text-5xl">
              Every stage.
              <br />
              <span className="italic text-[#A78956]">A new possibility.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Our learning journey supports children as they grow,
              discover new abilities, and develop the skills to take
              their next steps with confidence.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {stages.map((stage, index) => (
              <motion.article
                key={stage.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="group overflow-hidden rounded-2xl border border-[#E8E2D6] bg-[#F7F5EF]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#142C45]">
                    {stage.grades}
                  </span>
                </div>

                <div className="p-7">
                  <span className="text-sm text-[#A78956]">
                    Journey {stage.number}
                  </span>

                  <h3 className="mt-2 font-serif text-2xl text-[#142C45]">
                    {stage.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {stage.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#E8E2D6] pt-6">
                    {stage.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-center gap-3 text-sm text-[#142C45]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              How We Learn
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#142C45] md:text-5xl">
              Education designed
              <span className="italic text-[#A78956]"> for real life.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Meaningful education is more than memorizing information.
              It is about learning to think, communicate, collaborate,
              and apply knowledge in new situations.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Our approach aims to make learning engaging, relevant,
              and supportive of each student's development.
            </p>

            <Link
              to="/facilities"
              className="mt-8 inline-flex items-center gap-3 font-semibold text-[#142C45] hover:text-[#A78956]"
            >
              Explore Learning Spaces <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {approaches.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl bg-white p-7"
                >
                  <Icon size={28} className="text-[#A78956]" />

                  <h3 className="mt-5 font-serif text-xl text-[#142C45]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#142C45] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-white md:text-5xl">
            Discover what learning
            <span className="italic text-[#C5A46D]"> can become.</span>
          </h2>

          <p className="mt-6 leading-7 text-white/65">
            Take the next step toward an inspiring educational journey
            for your child.
          </p>

          <Link
            to="/admissions"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-8 py-4 font-semibold text-[#142C45] transition hover:bg-white"
          >
            Explore Admissions <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};
export default AcademicsPage;
