import {
  LibraryBig,
  FlaskConical,
  Trophy,
  Monitor,
  ArrowUpRight,
} from "lucide-react";

const facilities = [
  {
    title: "Modern Library",
    description: "A peaceful space filled with books, resources and opportunities to explore.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    icon: LibraryBig,
  },
  {
    title: "Science Laboratory",
    description: "Hands-on experiments that turn curiosity into discovery.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    icon: FlaskConical,
  },
  {
    title: "Sports & Recreation",
    description: "Encouraging teamwork, fitness and a healthy competitive spirit.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
    icon: Trophy,
  },
  {
    title: "Computer Laboratory",
    description: "Equipping students with technology skills for the digital future.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    icon: Monitor,
  },
];

const Facilities = () => {
  return (
    <section id="facilities" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-blue-700 font-bold uppercase tracking-widest text-sm">
              Campus Life
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
              Facilities That
              <span className="text-blue-900"> Inspire</span>
            </h2>
          </div>

          <p className="text-gray-500 max-w-md leading-relaxed">
            We provide a supportive and modern environment where
            students can learn, create, explore and grow.
          </p>
        </div>

        {/* Facility Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {facilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl overflow-hidden bg-slate-50 hover:shadow-xl transition duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute top-4 left-4 bg-white p-3 rounded-xl text-blue-900 shadow">
                    <Icon size={23} />
                  </div>

                  <span className="absolute bottom-4 right-4 text-white font-bold text-4xl opacity-80">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mt-3">
                    {item.description}
                  </p>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-blue-900 font-semibold mt-5 text-sm"
                  >
                    Learn More
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default Facilities;