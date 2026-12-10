import { Link } from "react-router-dom";

// Replace with a real photo of the principal before publishing.
const portrait =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85";

const PrincipalWelcome = () => {
  return (
    <section className="bg-[#F7F5EF] py-16 text-[#142C45] lg:py-24">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap');`}</style>

      <div className="mx-auto grid max-w-[1120px] items-start gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16">
        <figure className="mx-auto w-full max-w-sm rounded-sm bg-white p-3 shadow-[0_18px_45px_-20px_rgba(20,44,69,0.35)] lg:col-span-5 lg:-rotate-1">
          <img
            src={portrait}
            alt="Dr. Jonathan Sharma, Principal of Evergreen Academy"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="px-1 pb-2 pt-4 text-[#4F4A43]">
            Dr. Jonathan Sharma, Principal
          </figcaption>
        </figure>

        <div className="max-w-xl lg:col-span-7">
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Dear parents,
          </h2>

          <div className="mt-7 space-y-5 text-lg leading-8 text-[#4F4A43]">
            <p>
              Choosing a school is a big decision. You are trusting us with
              someone you love, for a large part of every day.
            </p>
            <p>
              I want your child to feel safe enough to put a hand up, even
              when they aren’t sure of the answer. That is where learning
              starts. Good results matter to us, and so does the kind of
              person who earns them.
            </p>
            <p>
              Our teachers can’t do this alone. We need to hear what you see
              at home, and we’ll tell you honestly what we see at school.
            </p>
            <p>Come and visit. I’d be glad to meet you.</p>
          </div>

          <p className="mt-8 text-lg">With warm regards,</p>
          <p
            className="mt-1 text-4xl text-[#36506A]"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Jonathan Sharma
          </p>

          <Link
            to="/about"
            className="mt-8 inline-block underline decoration-[#A78956] decoration-2 underline-offset-8 hover:text-[#6E5530] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C45]"
          >
            Read our school’s story
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PrincipalWelcome;