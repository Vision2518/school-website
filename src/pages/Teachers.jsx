
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Lightbulb,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const teachers = [
  {
    name: "Dr. Jonathan Sharma",
    role: "Principal & Academic Director",
    subject: "School Leadership",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85",
    description:
      "Believes in building a school culture where curiosity, character, and academic excellence grow together.",
  },
  {
    name: "Sarah Williams",
    role: "Senior Educator",
    subject: "English & Literature",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85",
    description:
      "Encourages students to find their voice through reading, writing, communication, and creative expression.",
  },
  {
    name: "David Anderson",
    role: "Science Educator",
    subject: "Science & Technology",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
    description:
      "Makes learning exciting through questions, experiments, exploration, and practical discovery.",
  },
  {
    name: "Emily Carter",
    role: "Mathematics Educator",
    subject: "Mathematics",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=85",
    description:
      "Helps learners develop confidence in problem-solving, logical reasoning, and mathematical thinking.",
  },
  {
    name: "Michael Thompson",
    role: "Creative Arts Educator",
    subject: "Arts & Creativity",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
    description:
      "Creates opportunities for students to express ideas, explore imagination, and appreciate creativity.",
  },
  {
    name: "Sophia Martin",
    role: "Student Development Mentor",
    subject: "Student Wellbeing",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85",
    description:
      "Supports students as they build confidence, positive relationships, and a strong sense of responsibility.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Teaching with Care",
    description:
      "Every student deserves encouragement, understanding, and a supportive learning environment.",
  },
  {
    icon: Lightbulb,
    title: "Inspiring Curiosity",
    description:
      "We encourage questions, exploration, creativity, and a lifelong love of learning.",
  },
  {
    icon: Users,
    title: "Growing Together",
    description:
      "Strong relationships between teachers, students, and families help every learner thrive.",
  },
];

const TeachersPage = () => {
  return (
    <main className="bg-[#F7F5EF]">
      {/* Hero */}
      <section className="px-6 pb-16 pt-24 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
            Our Faculty
          </p>

          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-tight text-[#142C45] md:text-7xl">
            The people behind
            <br />
            <span className="italic text-[#A78956]">
              every possibility.
            </span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              Great education begins with great people. Meet the educators
              and mentors who make learning meaningful through knowledge,
              encouragement, and genuine care.
            </p>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-3 font-semibold text-[#142C45] transition hover:text-[#A78956]"
            >
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative mt-14 overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=85"
              alt="Teachers working together in an educational environment"
              className="h-[350px] w-full object-cover md:h-[520px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#142C45]/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 text-white md:bottom-12 md:left-12">
              <p className="text-xs uppercase tracking-[0.25em] text-white/75">
                Beyond Teaching
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl">
                Mentors. Guides. Inspirations.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
                Meet The Team
              </p>

              <h2 className="mt-5 font-serif text-4xl text-[#142C45] md:text-5xl">
                Educators who
                <br />
                <span className="italic text-[#A78956]">make a difference.</span>
              </h2>
            </div>

            <p className="max-w-md leading-7 text-gray-600">
              Every educator brings a unique perspective, passion, and
              commitment to helping students discover their potential.
            </p>
          </div>

          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.map((teacher, index) => (
              <motion.article
                key={teacher.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 3) * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#EAE6DC]">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#142C45]">
                    {teacher.subject}
                  </span>
                </div>

                <div className="pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78956]">
                    {teacher.role}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl text-[#142C45]">
                    {teacher.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {teacher.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              Our Teaching Philosophy
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#142C45] md:text-5xl">
              More than lessons.
              <br />
              <span className="italic text-[#A78956]">
                A lasting influence.
              </span>
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              We believe meaningful teaching is built on relationships,
              inspiration, and the commitment to help every learner grow.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="rounded-2xl border border-[#E8E2D6] bg-white p-8"
                >
                  <Icon size={32} className="text-[#A78956]" />

                  <h3 className="mt-6 font-serif text-2xl text-[#142C45]">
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
          <BookOpen size={34} className="mx-auto text-[#C5A46D]" />

          <h2 className="mt-6 font-serif text-4xl text-white md:text-5xl">
            Great journeys begin
            <br />
            <span className="italic text-[#C5A46D]">
              with the right guidance.
            </span>
          </h2>

          <p className="mt-6 leading-7 text-white/65">
            Discover a learning community where students are encouraged
            to explore, grow, and become their best selves.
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
export default TeachersPage;
