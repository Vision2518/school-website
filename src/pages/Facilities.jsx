
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Laptop,
  Music,
  ShieldCheck,
  Trophy,
  Bus
} from "lucide-react";
import { motion } from "framer-motion";

const facilities = [
  {
    number: "01",
    title: "Learning Library",
    category: "READ · EXPLORE · DISCOVER",
    description:
      "A welcoming space where students explore books, discover new perspectives, develop research skills, and nurture a lifelong love of reading.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Science Laboratories",
    category: "QUESTION · EXPERIMENT · UNDERSTAND",
    description:
      "Encouraging scientific curiosity through practical investigation, experimentation, observation, and hands-on discovery.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    icon: FlaskConical,
  },
  {
    number: "03",
    title: "Digital Learning",
    category: "CREATE · CONNECT · INNOVATE",
    description:
      "Supporting digital literacy and responsible technology use while helping learners explore creative and modern ways to solve problems.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=85",
    icon: Laptop,
  },
  {
    number: "04",
    title: "Sports & Recreation",
    category: "MOVE · PLAY · GROW",
    description:
      "Opportunities to develop teamwork, resilience, healthy habits, confidence, and a spirit of friendly competition.",
    image:
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=85",
    icon: Trophy,
  },
  {
    number: "05",
    title: "Arts & Creativity",
    category: "IMAGINE · EXPRESS · INSPIRE",
    description:
      "Spaces and experiences that encourage students to express themselves through music, visual arts, performance, and imagination.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85",
    icon: Music,
  },
  
{
  number: "06",
  title: "School Transportation",
  category: "SAFE · RELIABLE · CONVENIENT",
  description:
    "Our school transportation service aims to make daily journeys convenient for students and families, with organized pickup and drop-off arrangements and a focus on student safety.",
  image:
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=85",
  icon: Bus,
},

];

const FacilitiesPage = () => {
  return (
    <main className="bg-[#F7F5EF]">
      {/* Hero */}
      <section className="px-6 pb-16 pt-24 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
            Campus & Facilities
          </p>

          <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-tight text-[#142C45] md:text-7xl">
            Spaces that inspire.
            <br />
            <span className="italic text-[#A78956]">
              Experiences that stay.
            </span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              A thoughtful learning environment creates room for curiosity,
              creativity, collaboration, and personal growth—inside and
              beyond the classroom.
            </p>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-3 font-semibold text-[#142C45] transition hover:text-[#A78956]"
            >
              Visit Our Campus <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative mt-14 overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1562774053-Closed?auto=format&fit=crop&w=1800&q=85"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85";
              }}
              alt="School campus architecture"
              className="h-[350px] w-full object-cover md:h-[550px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#142C45]/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 text-white md:bottom-12 md:left-12">
              <p className="text-xs uppercase tracking-[0.25em] text-white/75">
                A place to belong
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl">
                Designed for discovery.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Showcase */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
              Explore Our Spaces
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#142C45] md:text-5xl">
              Every space has
              <br />
              <span className="italic text-[#A78956]">a purpose.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              From quiet moments of reading to energetic collaboration,
              each learning environment can become an opportunity to
              explore, create, and grow.
            </p>
          </div>

          <div className="space-y-20">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={facility.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    reverse ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-3xl">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="h-[320px] w-full object-cover transition duration-700 hover:scale-105 md:h-[430px]"
                    />
                  </div>

                  <div className="py-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#A78956]">
                        {facility.number} / 05
                      </span>

                      <Icon size={28} className="text-[#A78956]" />
                    </div>

                    <p className="mt-7 text-[10px] font-semibold tracking-[0.2em] text-gray-500">
                      {facility.category}
                    </p>

                    <h3 className="mt-4 font-serif text-3xl text-[#142C45] md:text-4xl">
                      {facility.title}
                    </h3>

                    <p className="mt-6 max-w-lg leading-8 text-gray-600">
                      {facility.description}
                    </p>

                    <div className="mt-8 h-px w-full bg-[#E8E2D6]" />

                    <p className="mt-5 text-sm text-gray-500">
                      Supporting a richer, more engaging learning journey.
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-3xl bg-[#EAE6DC] p-8 md:p-14 lg:grid-cols-2">
          <div>
            <ShieldCheck size={38} className="text-[#A78956]" />

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#142C45] md:text-5xl">
              A welcoming place
              <br />
              <span className="italic text-[#A78956]">to grow confidently.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              A positive school environment begins with care, respect,
              inclusion, and a shared commitment to student wellbeing.
              We believe every learner deserves to feel valued and
              supported throughout their educational journey.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 font-semibold text-[#142C45] transition hover:text-[#A78956]"
            >
              Discover Our Values <ArrowRight size={18} />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85"
              alt="Students enjoying a supportive learning environment"
              className="h-[350px] w-full object-cover md:h-[440px]"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#142C45] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
            Come Experience It
          </p>

          <h2 className="mt-5 font-serif text-4xl text-white md:text-5xl">
            There's more to
            <br />
            <span className="italic text-[#C5A46D]">discover in person.</span>
          </h2>

          <p className="mt-6 leading-7 text-white/65">
            Get in touch and learn more about the environment where
            your child's next chapter could begin.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C5A46D] px-8 py-4 font-semibold text-[#142C45] transition hover:bg-white"
          >
            Arrange a Visit <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default FacilitiesPage;
