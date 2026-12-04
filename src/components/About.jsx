import { ArrowRight, Target, Eye } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Image Side */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80"
            alt="Students learning together"
            className="w-full h-[500px] object-cover rounded-3xl"
          />

          <div className="absolute -bottom-8 -right-5 md:right-8 bg-blue-900 text-white p-7 rounded-2xl shadow-xl">
            <h3 className="text-4xl font-bold">25+</h3>
            <p className="mt-2 text-blue-100 text-sm">
              Years of Academic<br />Excellence
            </p>
          </div>
        </div>

        {/* Content Side */}
        <div>
          <span className="text-blue-700 font-bold uppercase tracking-widest text-sm">
            About Evergreen
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 leading-tight">
            Where Learning
            <span className="text-blue-900"> Meets </span>
            Inspiration
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            At Evergreen Academy, we believe every child has the potential
            to achieve greatness. Our nurturing environment, dedicated
            educators, and innovative teaching methods empower students
            to become confident, compassionate, and lifelong learners.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed">
            We go beyond textbooks to encourage curiosity, creativity,
            critical thinking, and character development in every student.
          </p>

          {/* Mission & Vision */}
          <div className="grid sm:grid-cols-2 gap-6 mt-8">

            <div className="flex gap-4">
              <div className="bg-blue-100 text-blue-900 p-3 rounded-xl h-fit">
                <Target size={25} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-lg">
                  Our Mission
                </h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  To nurture curious minds and inspire excellence
                  through meaningful education.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-blue-100 text-blue-900 p-3 rounded-xl h-fit">
                <Eye size={25} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-lg">
                  Our Vision
                </h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  To shape responsible leaders who create a
                  brighter future for everyone.
                </p>
              </div>
            </div>

          </div>

          <a
            href="#academics"
            className="inline-flex items-center gap-3 mt-9 bg-blue-900 text-white px-7 py-4 rounded-full font-semibold hover:bg-blue-800 transition"
          >
            Discover Our Programs
            <ArrowRight size={20} />
          </a>
        </div>

      </div>
    </section>
  );
};
export default About;