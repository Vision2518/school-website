
import { Link } from "react-router-dom";

const AboutPage = () => {
  return (
    <main className="bg-[#FBFAF6] text-[#1F2A36]">

      {/* Opening */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-10 lg:px-16 lg:pb-20 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[#8A6A35]">
              A little about us
            </p>

            <h1 className="max-w-4xl font-serif text-5xl leading-[1.1] tracking-tight text-[#142C45] sm:text-6xl lg:text-7xl">
              A school should feel like a place where you{" "}
              <span className="italic text-[#8A6A35]">belong.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-base leading-8 text-[#625D56] sm:text-lg">
              We want to know each child here: what makes them laugh,
              what they find hard, and what they could talk about all day.
            </p>
          </div>
        </div>

        {/* Main photograph */}
        <div className="mt-12 sm:mt-16">
          <img
            src="https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=2000&q=85"
            alt="Students learning together"
            className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[620px]"
          />
          <div className="mt-3 flex justify-between gap-4 text-xs text-[#81796D]">
            <span>Everyday life at school</span>
            <span>Learning, growing, finding your way</span>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="border-t border-[#E5DED2]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-10 lg:grid-cols-12 lg:gap-20 lg:px-16 lg:py-24">

          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8A6A35]">
              What matters to us
            </p>

            <h2 className="mt-5 max-w-sm font-serif text-3xl leading-snug text-[#142C45] sm:text-4xl">
              There isn't just one way to learn.
            </h2>
          </div>

          <div className="max-w-2xl text-base leading-8 text-[#514D47] lg:col-span-7 lg:col-start-6 sm:text-lg">
            <p>
              Some children leap straight in. Others watch for a while first.
              Both are fine. We want them to try things, get stuck, ask for
              help and have another go.
            </p>

            <p className="mt-7">
              Exams are part of school, and we take them seriously.
              They are also only part of a life. There is room here for
              questions that don't have an immediate answer, for ideas
              that need time, and for learning that happens beyond a page.
            </p>

            <div className="my-12 border-l-2 border-[#A78956] pl-6 sm:pl-8">
              <p className="font-serif text-2xl leading-relaxed text-[#142C45] sm:text-3xl">
                We hope children leave with more than the answers.
                We hope they know how to keep asking.
              </p>
            </div>

            <p>
              A child who keeps asking “why?” at dinner. One who mentions
              the classmate who was sitting alone, and says they went over.
              One who can tell you about a mistake without hiding it.
            </p>

            <p className="mt-7">
              We can't build that on our own. It takes parents and teachers
              talking, in good weeks and hard ones.
            </p>
          </div>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="bg-[#142C45] text-[#FBFAF6]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 px-5 py-14 sm:px-10 lg:flex-row lg:items-end lg:px-16 lg:py-20">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
              Come and see for yourself
            </p>

            <h2 className="mt-5 max-w-2xl font-serif text-3xl leading-snug sm:text-4xl lg:text-5xl">
              The best way to understand a school is to spend a little time in it.
            </h2>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-5">
            <Link
              to="/contact"
              className="border-b border-[#C6A66B] pb-2 text-sm transition-colors hover:text-[#C6A66B]"
            >
              Ask about a visit →
            </Link>

            <Link
              to="/admissions"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Find out about admissions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
