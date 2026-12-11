import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const events = [
  {
    category: "Academic",
    date: "15",
    month: "JAN",
    title: "Annual Science Exhibition",
    description:
      "An opportunity for students to present their ideas, demonstrate experiments, and share what they have been exploring in science.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    location: "School Science Block",
  },
  {
    category: "Culture & Arts",
    date: "22",
    month: "FEB",
    title: "Cultural Celebration",
    description:
      "A celebration of traditions, music, art, and the many ways students express their creativity and cultural identity.",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
    location: "School Auditorium",
  },
  {
    category: "Sports",
    date: "08",
    month: "MAR",
    title: "Annual Sports Meet",
    description:
      "A day of participation, teamwork, and friendly competition where students come together through sport.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85",
    location: "School Sports Ground",
  },
];

const EventsPage = () => {
  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#142C45]">
      {/* Introduction */}
      <section className="px-6 pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
                School Life & Events
              </p>

              <h1 className="mt-6 font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
                A year full of
                <br />
                <span className="italic">things to remember.</span>
              </h1>
            </div>

            <div className="max-w-lg md:pb-2">
              <p className="text-lg leading-8 text-[#5D6267]">
                From classroom discoveries to shared celebrations, school events
                give students opportunities to participate, express themselves,
                and learn alongside one another.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured event */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid bg-white md:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="min-h-[280px] md:min-h-[480px]">
              <img
                src={events[0].image}
                alt={events[0].title}
                className="h-full min-h-[280px] w-full object-cover md:min-h-[480px]"
              />
            </div>

            <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E0D7] pb-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A6A35]">
                    Featured event
                  </span>
                  <span className="font-serif text-2xl text-[#8A6A35]">
                    {events[0].date}{" "}
                    <span className="text-sm">{events[0].month}</span>
                  </span>
                </div>

                <p className="mt-9 text-xs uppercase tracking-[0.18em] text-[#8A6A35]">
                  {events[0].category}
                </p>

                <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                  {events[0].title}
                </h2>

                <p className="mt-6 leading-8 text-[#686B6D]">
                  {events[0].description}
                </p>
              </div>

              <div className="mt-10 flex items-center gap-2 border-t border-[#E5E0D7] pt-5 text-sm text-[#77766F]">
                <MapPin size={16} />
                {events[0].location}
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Event calendar */}
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 border-b border-[#E5E0D7] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
                More from the calendar
              </p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                Gatherings & activities
              </h2>
            </div>

            <p className="max-w-md leading-7 text-[#686B6D]">
              Every event brings a different opportunity to learn, participate,
              and make memories together.
            </p>
          </div>

          <div>
            {events.slice(1).map((event, index) => (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="grid gap-7 border-b border-[#E5E0D7] py-10 md:grid-cols-[110px_0.9fr_1.1fr] md:items-center md:gap-10"
              >
                <div className="flex items-center gap-3 md:block">
                  <span className="font-serif text-4xl text-[#142C45]">
                    {event.date}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#8A6A35] md:mt-1 md:block">
                    {event.month}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6A35]">
                    {event.category}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl">{event.title}</h3>
                  <div className="mt-4 flex items-center gap-2 text-sm text-[#77766F]">
                    <MapPin size={15} />
                    {event.location}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-[140px_1fr] sm:items-center">
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    className="h-32 w-full object-cover"
                  />
                  <p className="leading-7 text-[#686B6D]">
                    {event.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact invitation */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 border-t border-[#DED8CC] pt-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6A35]">
              Stay connected
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
              Be part of what happens next.
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-3 border-b border-[#A78956] pb-2 font-medium transition-colors hover:text-[#8A6A35]"
          >
            Get in touch
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};
export default EventsPage;
