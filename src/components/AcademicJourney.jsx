import { Link } from "react-router-dom";

// Stock photos: replace with real Evergreen pictures of each age group.
const photo = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=85`;

const programs = [
  {
    grades: "Grades 1–5",
    title: "Primary school",
    description:
      "Learning to read, count, share and ask. We make room for play and plenty of questions, so school feels like a good place to be.",
    image: photo("1509062522246-3755977927d7"),
  },
  {
    grades: "Grades 6–8",
    title: "Middle school",
    description:
      "Friendships shift and opinions arrive. Children work more on their own and in groups, and start to notice what they’re good at.",
    image: photo("1427504494785-3a9ca7044f45"),
  },
  {
    grades: "Grades 9–12",
    title: "Secondary school",
    description:
      "Harder subjects and bigger choices. We help students prepare for exams, further study and life after our gate.",
    image: photo("1523050854058-8df90110c9f1"),
  },
];

const AcademicJourney = () => {
  return (
    <section className="bg-white py-16 text-[#142C45] lg:py-24">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-10">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
          Where is your child right now?
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-8 text-[#4F4A43]">
          A six-year-old and a sixteen-year-old need different things from us.
        </p>

        <div className="mt-12 space-y-12">
          {programs.map((program) => (
            <article
              key={program.title}
              className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
            >
              <img
                src={program.image}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-full rounded-sm object-cover"
              />
              <div>
                <p className="text-[#6E5530]">{program.grades}</p>
                <h3 className="mt-1 font-serif text-3xl">{program.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-8 text-[#4F4A43]">
                  {program.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <Link
          to="/academics"
          className="mt-12 inline-block underline decoration-[#A78956] decoration-2 underline-offset-8 hover:text-[#6E5530] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C45]"
        >
          See what children study in each grade
        </Link>
      </div>
    </section>
  );
};

export default AcademicJourney;