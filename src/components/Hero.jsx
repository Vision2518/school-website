import { Link } from "react-router-dom";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C45]";

const Hero = () => {
  return (
    <section className="overflow-hidden bg-[#F7F5EF] text-[#142C45]">
      {/* Move this font import to index.html or your global CSS if you prefer */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap');`}</style>

      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-12 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16 lg:py-24">
        <div className="lg:col-span-5">
          <h1 className="font-serif text-5xl leading-[1.1] tracking-[-0.02em] sm:text-6xl">
            Your child is more than a report card.
          </h1>

          <p className="mt-7 max-w-md text-lg leading-8 text-[#4F4A43]">
            At Evergreen Academy, we want children to ask questions, look out
            for one another and work out what they’re good at. Marks matter.
            So does the person earning them.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              to="/admissions"
              className={`rounded-full bg-[#142C45] px-7 py-3.5 font-medium text-white transition-colors hover:bg-[#244767] ${focusRing}`}
            >
              Ask us about admissions
            </Link>

            <Link
              to="/about"
              className={`underline decoration-[#A78956] decoration-2 underline-offset-8 hover:text-[#6E5530] ${focusRing}`}
            >
              Get to know our school
            </Link>
          </div>
        </div>

        {/* A photo print with a handwritten caption */}
        <figure className="rounded-sm bg-white p-3 pb-5 shadow-[0_18px_45px_-20px_rgba(20,44,69,0.35)] sm:p-4 sm:pb-6 lg:col-span-7 lg:rotate-1">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85"
            alt="Students engaged in a classroom learning activity"
            className="h-[300px] w-full object-cover sm:h-[440px] lg:h-[500px]"
          />
          <figcaption
            className="mt-4 px-2 text-2xl leading-snug text-[#36506A] sm:text-3xl"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Some of the best lessons start with “But why?”
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;