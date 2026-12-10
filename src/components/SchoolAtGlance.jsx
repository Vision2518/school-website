// Check each figure against school records before publishing.
const facts = [
  { number: "25+", text: "years of first days, nervous hellos and proud goodbyes." },
  { number: "1,200+", text: "children, each with their own questions and their own pace." },
  { number: "85+", text: "teachers and educators getting to know them." },
  { number: "98%", text: "of parents tell us they’re satisfied with our school." },
];

const SchoolAtGlance = () => {
  return (
    <section className="bg-[#142C45] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Behind every number is someone we know.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/75">
            A school is the teacher who notices you’re quiet today, and the
            friend who saves you a seat.
          </p>
        </div>

        <ul className="lg:col-span-7">
          {facts.map((fact) => (
            <li
              key={fact.number}
              className="grid items-baseline gap-x-8 gap-y-1 border-b border-white/15 py-6 first:pt-0 last:border-b-0 sm:grid-cols-[11rem_1fr]"
            >
              <span className="font-serif text-5xl tabular-nums text-[#D9BC85]">
                {fact.number}
              </span>
              <span className="max-w-sm text-lg leading-7 text-white/90">
                {fact.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SchoolAtGlance;