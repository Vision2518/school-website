import { Link } from "react-router-dom";

// Replace with the questions families really ask, and check each answer.
const questions = [
  {
    question: "Will my child just be memorising the textbook?",
    answer:
      "Textbooks are where we start. We want children to explain ideas in their own words, try them out and ask why.",
  },
  {
    question: "Will anyone notice if my child is struggling?",
    answer:
      "That is our job. We want every child to have an adult who notices, listens and talks with you early.",
  },
  {
    question: "Will this prepare them for a changing world?",
    answer:
      "Nobody knows every job they will face. So we practise things that travel well: thinking clearly, making things and solving problems.",
  },
  {
    question: "What kind of person will they become here?",
    answer:
      "We work on respect, responsibility and kindness in everyday moments, such as owning a mistake or including someone new.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-16 text-[#142C45] lg:py-24">
      <div className="mx-auto max-w-[760px] px-5 sm:px-10">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
          What you might be wondering
        </h2>

        <dl className="mt-12 space-y-10">
          {questions.map((item) => (
            <div key={item.question}>
              <dt className="font-serif text-2xl leading-snug sm:text-3xl">
                {item.question}
              </dt>
              <dd className="mt-3 border-l-2 border-[#A78956] pl-5 text-lg leading-8 text-[#4F4A43]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          to="/about"
          className="mt-12 inline-block underline decoration-[#A78956] decoration-2 underline-offset-8 hover:text-[#6E5530] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C45]"
        >
          Read more about how we teach
        </Link>
      </div>
    </section>
  );
};
export default WhyChooseUs;
