
import { CalendarDays, ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const events = [
  {
    category: "Academic",
    date: "15",
    month: "JAN",
    title: "Annual Science Exhibition",
    description:
      "Discover innovation, creativity and scientific exploration through student-led projects.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    location: "School Science Block",
  },
  {
    category: "Cultural",
    date: "22",
    month: "FEB",
    title: "Cultural Celebration",
    description:
      "A vibrant celebration of Nepal's traditions, music, art and diversity.",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
    location: "School Auditorium",
  },
  {
    category: "Sports",
    date: "08",
    month: "MAR",
    title: "Annual Sports Meet",
    description:
      "Celebrating teamwork, determination and the spirit of healthy competition.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
    location: "School Sports Ground",
  },
];

const EventsPage = () => {
  return (
    <div className="bg-[#F7F5EF] min-h-screen">

      {/* Page Header */}
      <section className="bg-[#142C45] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C5A46D] uppercase tracking-[4px] text-sm">
            Life Beyond Classrooms
          </p>

          <h1 className="font-serif text-5xl md:text-7xl mt-6">
            Moments That
            <br />
            <span className="italic text-[#C5A46D]">Bring Us Together.</span>
          </h1>

          <p className="text-white/65 max-w-xl mt-7 leading-8">
            Explore the experiences, celebrations and discoveries
            that make every school year memorable.
          </p>
        </div>
      </section>

      {/* Events */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-[#A78956] uppercase tracking-widest text-sm">
                School Calendar
              </p>
              <h2 className="font-serif text-4xl text-[#142C45] mt-3">
                Upcoming Experiences
              </h2>
            </div>

            <CalendarDays className="hidden sm:block text-[#A78956]" size={35} />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-64 w-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute top-5 left-5 bg-white p-4 text-center min-w-16">
                    <p className="text-2xl font-serif text-[#142C45]">
                      {event.date}
                    </p>
                    <p className="text-xs tracking-widest text-[#A78956]">
                      {event.month}
                    </p>
                  </div>
                </div>

                <div className="p-7">
                  <p className="text-xs uppercase tracking-widest text-[#A78956]">
                    {event.category}
                  </p>

                  <h3 className="font-serif text-2xl text-[#142C45] mt-3">
                    {event.title}
                  </h3>

                  <p className="text-gray-500 leading-7 mt-4">
                    {event.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-400 mt-5">
                    <MapPin size={16} />
                    {event.location}
                  </div>

                  <div className="border-t mt-6 pt-5">
                    <span className="inline-flex items-center gap-2 text-[#142C45] font-semibold text-sm">
                      School Experience
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default EventsPage;
