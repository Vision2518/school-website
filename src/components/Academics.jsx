import { BookOpen, Microscope, GraduationCap, ArrowUpRight } from "lucide-react";

const programs = [
  {
    icon: BookOpen,
    level: "01",
    title: "Primary Education",
    grades: "Grade 1 – 5",
    description:
      "Building strong foundations through creativity, exploration, and joyful learning.",
    color: "bg-blue-100 text-blue-900",
  },
  {
    icon: Microscope,
    level: "02",
    title: "Middle School",
    grades: "Grade 6 – 8",
    description:
      "Developing critical thinking, curiosity, and confidence through discovery.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: GraduationCap,
    level: "03",
    title: "Secondary Education",
    grades: "Grade 9 – 12",
    description:
      "Preparing future leaders with academic excellence and real-world skills.",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const Academics = () => {
  return (
    <section id="academics" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-blue-700 font-bold uppercase tracking-widest text-sm">
            Academic Excellence
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
            Learning For Every
            <span className="text-blue-900"> Stage</span>
          </h2>

          <p className="text-gray-500 mt-5 leading-relaxed">
            Discover an inspiring educational journey designed
            to unlock potential and prepare students for tomorrow.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.level}
                className="group bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <div className="flex justify-between items-center">
                  <div className={`p-4 rounded-2xl ${program.color}`}>
                    <Icon size={30} />
                  </div>

                  <span className="text-5xl font-bold text-gray-100">
                    {program.level}
                  </span>
                </div>

                <p className="text-blue-700 font-semibold text-sm mt-8">
                  {program.grades}
                </p>

                <h3 className="text-2xl font-bold text-slate-900 mt-2">
                  {program.title}
                </h3>

                <p className="text-gray-500 mt-4 leading-relaxed">
                  {program.description}
                </p>

                <a
                  href="#admission"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-900"
                >
                  Explore Program
                  <ArrowUpRight
                    size={20}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                  />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Academics;