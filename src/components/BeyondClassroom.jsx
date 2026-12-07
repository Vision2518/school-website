
import { ArrowUpRight, Trophy, Palette, Lightbulb, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const activities = [
  {
    title: "Sports & Athletics",
    category: "Physical Development",
    description:
      "Building teamwork, discipline and resilience through sports, games and healthy competition.",
    image:
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1000&q=85",
    icon: Trophy,
  },
  {
    title: "Arts & Creativity",
    category: "Creative Expression",
    description:
      "Giving every student the freedom to express ideas through art, music, dance and performance.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85",
    icon: Palette,
  },
  {
    title: "Technology & Innovation",
    category: "Future Skills",
    description:
      "Encouraging curiosity and problem-solving through digital learning, exploration and innovation.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85",
    icon: Lightbulb,
  },
  {
    title: "Leadership & Community",
    category: "Personal Growth",
    description:
      "Developing responsibility, empathy and confidence through teamwork and meaningful participation.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=85",
    icon: Users,
  },
];

const BeyondClassroom = () => {
  return (
    <section className="bg-[#F7F5EF] py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-[#A78956]" />
              <p className="uppercase tracking-[4px] text-xs font-semibold text-[#A78956]">
                Learning beyond lessons
              </p>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#142C45] leading-tight">
              More than
              <br />
              <span className="italic text-[#A78956]">
                books and classrooms.
              </span>
            </h2>
          </div>

          <p className="text-gray-500 leading-7 max-w-md">
            We believe the most meaningful lessons happen
            everywhere. Students explore their interests,
            discover hidden talents and develop skills
            that prepare them for life.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group relative h-[360px] sm:h-[420px] overflow-hidden"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#10283F]/95 via-[#10283F]/20 to-transparent" />

                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="bg-white/15 backdrop-blur-md p-3 text-white">
                    <Icon size={21} />
                  </span>

                  <span className="text-xs uppercase tracking-[2px] text-white/80">
                    {activity.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-white">
                  <div className="flex justify-between items-end gap-5">
                    <div>
                      <h3 className="font-serif text-3xl sm:text-4xl">
                        {activity.title}
                      </h3>

                      <p className="text-white/70 text-sm leading-6 mt-3 max-w-md">
                        {activity.description}
                      </p>
                    </div>

                    <span className="shrink-0 border border-white/40 rounded-full p-3 group-hover:bg-[#C5A46D] group-hover:border-[#C5A46D] transition">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Link */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/facilities"
            className="inline-flex items-center gap-3 text-[#142C45] border-b border-[#A78956] pb-2 hover:text-[#A78956] transition"
          >
            Discover campus life
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default BeyondClassroom;
