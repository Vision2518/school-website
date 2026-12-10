import { Link } from "react-router-dom";

// Stock photos: replace with real moments from Evergreen.
const photo = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=85`;

const activities = [
  {
    title: "On the field",
    description:
      "Sports and games, where children learn to pass the ball, lose a close one and turn up again.",
    image: photo("1526676037777-05a232554f77"),
    tilt: "md:-rotate-1",
  },
  {
    title: "With paint and music",
    description:
      "Art, music, dance and performance, for the child who has plenty to say without writing an essay.",
    image: photo("1513364776144-60967b0f800f"),
    tilt: "md:rotate-1",
  },
  {
    title: "Figuring things out",
    description:
      "Computers and technology projects, where a first try that doesn’t work is part of the fun.",
    image: photo("1581091226825-a6a2a5aee158"),
    tilt: "md:rotate-1",
  },
  {
    title: "Looking after each other",
    description:
      "Teamwork and community activities that give children real jobs and people who count on them.",
    image: photo("1529390079861-591de354faf5"),
    tilt: "md:-rotate-1",
  },
];

const BeyondClassroom = () => {
  return (
    <section className="overflow-hidden bg-[#F7F5EF] py-16 text-[#142C45] lg:py-24">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap');`}</style>

      <div className="mx-auto max-w-[1040px] px-5 sm:px-10">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
          “What did you do today?”
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-8 text-[#4F4A43]">
          We hope the answer is more than “nothing”. Here is some of what can
          fill a day outside lessons.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
          {activities.map((activity) => (
            <figure
              key={activity.title}
              className={`rounded-sm bg-white p-3 pb-6 shadow-[0_18px_45px_-20px_rgba(20,44,69,0.35)] sm:p-4 sm:pb-7 ${activity.tilt}`}
            >
              <img
                src={activity.image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-2">
                <h3
                  className="mt-4 text-3xl text-[#36506A]"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  {activity.title}
                </h3>
                <p className="mt-2 leading-7 text-[#4F4A43]">
                  {activity.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <Link
          to="/facilities"
          className="mt-12 inline-block underline decoration-[#A78956] decoration-2 underline-offset-8 hover:text-[#6E5530] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C45]"
        >
          Look around our campus
        </Link>
      </div>
    </section>
  );
};

export default BeyondClassroom;