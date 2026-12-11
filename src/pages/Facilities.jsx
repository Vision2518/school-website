import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Laptop,
  Music,
  ShieldCheck,
  Trophy,
  Bus,
} from "lucide-react";
import { motion } from "framer-motion";

const facilities = [
  {
    number: "01",
    title: "Learning Library",
    category: "READ · EXPLORE · DISCOVER",
    description:
      "A place to slow down, follow an idea, and discover something unexpected. Reading and research help students build knowledge while developing curiosity that reaches beyond the classroom.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Science Laboratories",
    category: "QUESTION · TEST · UNDERSTAND",
    description:
      "Science becomes meaningful when students can investigate it. Practical learning encourages observation, thoughtful questions, experimentation, and a willingness to learn from results.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    icon: FlaskConical,
  },
  {
    number: "03",
    title: "Digital Learning",
    category: "CREATE · CONNECT · SOLVE",
    description:
      "Technology can open new ways to learn and communicate. Digital literacy helps students explore information, think critically, and approach problems with creativity and responsibility.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=85",
    icon: Laptop,
  },
  {
    number: "04",
    title: "Sports & Recreation",
    category: "MOVE · PLAY · PARTICIPATE",
    description:
      "Beyond the classroom, sport offers valuable lessons in teamwork, perseverance, discipline, and respect. Every game is an opportunity to take part, improve, and grow.",
    image:
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=85",
    icon: Trophy,
  },
  {
    number: "05",
    title: "Arts & Creativity",
    category: "IMAGINE · EXPRESS · MAKE",
    description:
      "Music, visual arts, and creative expression give students different ways to communicate ideas, explore their interests, and appreciate the perspectives of others.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85",
    icon: Music,
  },
  {
    number: "06",
    title: "School Transportation",
    category: "THE JOURNEY TO SCHOOL",
    description:
      "Families can learn about available transportation arrangements, service areas, and pickup and drop-off details by contacting the school directly.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=85",
    icon: Bus,
  },
];

const FacilitiesPage = () => {
  return (
    <main className="bg-[#F7F5EF] text-[#142C45]">
      {/* Editorial introduction */}
      <section className="px-6 pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
                Campus & Facilities
              </p>

              <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
                Learning happens
                <br />
                <span className="italic">everywhere.</span>
              </h1>
            </div>

            <div className="max-w-lg md:pb-2">
              <p className="text-lg leading-8 text-[#5D6267]">
                A school is more than its classrooms. The places students
                read, experiment, play, and create all contribute to the
                experience of growing up and learning.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#A78956] pb-2 font-medium transition-colors hover:text-[#8A6A35]"
              >
                Ask about a campus visit
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <figure className="mt-14 md:mt-20">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85"
              alt="School campus and learning environment"
              className="h-[300px] w-full object-cover md:h-[560px]"
            />
            <figcaption className="mt-3 flex justify-between gap-4 text-xs text-[#77766F]">
              <span>Spaces for learning, discovery, and everyday school life</span>
              <span className="hidden md:block">Campus overview</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Facility stories */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-6 border-b border-[#E5E0D7] pb-8 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
                A closer look
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                Room to discover
                <br />
                <span className="italic">your own interests.</span>
              </h2>
            </div>

            <p className="max-w-xl leading-7 text-[#686B6D] md:justify-self-end">
              Different spaces support different kinds of learning.
              Explore the environments and activities that can enrich
              a student's school experience.
            </p>
          </div>

          <div>
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={facility.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45 }}
                  className={`grid gap-8 border-b border-[#E5E0D7] py-12 md:py-16 lg:grid-cols-2 lg:gap-16 ${
                    reverse ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      loading="lazy"
                      className="h-[280px] w-full object-cover md:h-[390px]"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <div className="flex items-center justify-between border-b border-[#E5E0D7] pb-4">
                      <span className="font-serif text-lg text-[#8A6A35]">
                        {facility.number}
                        <span className="mx-2 text-[#B7B2A8]">/</span>
                        <span className="text-sm text-[#77766F]">
                          {String(facilities.length).padStart(2, "0")}
                        </span>
                      </span>
                      <Icon size={22} strokeWidth={1.5} className="text-[#8A6A35]" />
                    </div>

                    <p className="mt-6 text-[10px] font-semibold tracking-[0.18em] text-[#8A6A35]">
                      {facility.category}
                    </p>

                    <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                      {facility.title}
                    </h3>

                    <p className="mt-5 max-w-xl leading-8 text-[#686B6D]">
                      {facility.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <ShieldCheck
              size={34}
              strokeWidth={1.4}
              className="text-[#8A6A35]"
            />

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
              The environment matters
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Children learn
              <br />
              <span className="italic">best when they belong.</span>
            </h2>
          </div>

          <div className="border-l border-[#D9D2C5] pl-6 md:pl-10">
            <p className="max-w-2xl text-lg leading-8 text-[#5D6267]">
              A welcoming school culture is built through everyday
              interactions—kindness, respect, listening, and encouragement.
              We believe each learner should be treated with dignity and
              given room to develop confidence at their own pace.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-3 font-medium transition-colors hover:text-[#8A6A35]"
            >
              Learn about our values
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="border-t border-[#DED8CC] px-6 py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
              See it for yourself
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
              Get to know the school beyond the screen.
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-3 border-b border-[#A78956] pb-2 font-medium transition-colors hover:text-[#8A6A35]"
          >
            Contact the school
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default FacilitiesPage;