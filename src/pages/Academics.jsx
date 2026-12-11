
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
      "The early years are about building confidence, asking questions and finding joy in discovering something new.",
    outcomes: ["Literacy and numeracy", "Creative expression", "Learning through discovery"],
  },
  {
    number: "02",
    title: "Middle School",
    grades: "Grades 6–8",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=85",
    description:
      "As children grow, they begin to connect ideas, explore interests and take greater ownership of their learning.",
    outcomes: ["Independent thinking", "Collaborative projects", "Growing responsibility"],
  },
  {
    number: "03",
    title: "Secondary Education",
    grades: "Grades 9–12",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    description:
      "A time to deepen understanding, develop direction and prepare thoughtfully for the choices that lie ahead.",
    outcomes: ["Subject understanding", "Future pathways", "Confidence and responsibility"],
  },
];

const approaches = [
  {
    number: "01",
    icon: Brain,
    title: "Thinking, not just memorising",
    description:
      "Encouraging students to question, analyse and work through unfamiliar problems.",
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "Learning through experience",
    description:
      "Making room for experiments, projects and practical ways to explore ideas.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Knowledge with context",
    description:
      "Helping students connect what they study with the world around them.",
  },
  {
    number: "04",
    icon: Compass,
    title: "Growing as individuals",
    description:
      "Developing confidence, resilience and the ability to make thoughtful decisions.",
  },
];

const AcademicsPage = () => {
  return (
    <main className="bg-[#F7F5EF] text-[#142C45]">

      {/* Introduction */}
      <section className="px-5 pb-16 pt-20 sm:px-10 lg:px-16 lg:pb-24 lg:pt-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#806C57]">
                Academics / The learning journey
              </p>

              <h1 className="mt-7 max-w-5xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Learning is not
                <br className="hidden sm:block" /> just about getting
                <span className="block text-[#A78956]">the answers.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="max-w-lg text-base leading-8 text-[#625D56]">
                It is about the questions students learn to ask,
                the connections they begin to make, and the confidence
                to try something they have never done before.
              </p>

              <Link
                to="/admissions"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#142C45] pb-2 text-sm font-medium transition hover:text-[#8A6A35]"
              >
                Admissions and enquiries <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-[1.6fr_1fr] sm:items-stretch">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=85"
              alt="Students taking part in classroom learning"
              className="h-[340px] w-full object-cover sm:h-[470px]"
            />

            <div className="flex flex-col justify-between bg-[#EAE4D8] p-7 sm:p-9 lg:p-11">
              <span className="text-xs uppercase tracking-[0.16em] text-[#806C57]">
                Our perspective
              </span>

              <div className="my-8">
                <p className="font-serif text-3xl leading-snug sm:text-4xl">
                  A good education should leave room for curiosity.
                </p>

                <p className="mt-5 text-sm leading-7 text-[#625D56]">
                  For trying, making mistakes, finding a different way
                  and discovering what makes learning meaningful.
                </p>
              </div>

              <span className="border-t border-[#CFC4B2] pt-4 text-xs text-[#806C57]">
                Knowledge · Understanding · Growth
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Learning stages */}
      <section className="border-y border-[#E4DDD1] bg-[#FBFAF6] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#806C57]">
                From one stage to the next
              </p>

              <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
                Growing into
                <span className="italic text-[#A78956]"> new possibilities.</span>
              </h2>
            </div>

            <p className="max-w-lg leading-7 text-[#625D56] md:justify-self-end">
              Each stage brings its own questions, challenges and
              discoveries. Learning should evolve as the learner does.
            </p>
          </div>

          <div className="divide-y divide-[#DED6C9] border-t border-[#DED6C9]">
            {stages.map((stage, index) => (
              <motion.article
                key={stage.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="grid gap-6 py-9 sm:grid-cols-[70px_1fr] lg:grid-cols-[90px_1.1fr_1fr] lg:gap-12 lg:py-12"
              >
                <span className="font-serif text-2xl text-[#A78956]">
                  {stage.number}
                </span>

                <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_180px] sm:items-start lg:grid-cols-1">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#806C57]">
                      {stage.grades}
                    </p>

                    <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                      {stage.title}
                    </h3>

                    <p className="mt-4 max-w-xl leading-7 text-[#625D56]">
                      {stage.description}
                    </p>
                  </div>

                  <img
                    src={stage.image}
                    alt={`${stage.title} learning environment`}
                    className="h-36 w-full object-cover sm:h-32 lg:hidden"
                  />
                </div>

                <div className="lg:pl-5">
                  <img
                    src={stage.image}
                    alt={`${stage.title} learning environment`}
                    className="hidden h-44 w-full object-cover lg:block"
                  />

                  <ul className="mt-4 space-y-2">
                    {stage.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 text-sm leading-6 text-[#625D56]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#A78956]" />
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

      {/* Educational approach */}
      <section className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#806C57]">
              Beyond the lesson
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              What matters
              <span className="block italic text-[#A78956]">
                in the way we learn.
              </span>
            </h2>

            <p className="mt-6 max-w-md leading-8 text-[#625D56]">
              Learning has lasting value when students understand
              ideas, know how to use them and become comfortable
              thinking for themselves.
            </p>

            <Link
              to="/facilities"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#142C45] pb-2 text-sm font-medium hover:text-[#8A6A35]"
            >
              Explore learning spaces <ArrowRight size={17} />
            </Link>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {approaches.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="grid grid-cols-[42px_1fr] gap-4 border-t border-[#DED6C9] py-7 sm:grid-cols-[55px_1fr] sm:gap-6"
                >
                  <span className="pt-1 text-xs text-[#A78956]">
                    {item.number}
                  </span>

                  <div>
                    <div className="flex items-center gap-3">
                      <Icon size={19} strokeWidth={1.5} className="text-[#806C57]" />

                      <h3 className="font-serif text-xl sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-[#625D56]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-[#DED6C9] bg-[#EAE4D8] px-5 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#806C57]">
              The next chapter
            </p>

            <h2 className="mt-5 max-w-2xl font-serif text-3xl leading-snug sm:text-4xl lg:text-5xl">
              Every child's journey is different.
              <span className="block text-[#8A6A35]">
                Let's talk about yours.
              </span>
            </h2>
          </div>

          <Link
            to="/admissions"
            className="inline-flex shrink-0 items-center gap-3 border-b border-[#142C45] pb-3 text-sm font-medium hover:text-[#8A6A35]"
          >
            Talk to our admissions team <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AcademicsPage;
