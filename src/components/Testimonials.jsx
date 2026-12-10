// Publish only real comments, in parents' own words, with their permission.
const reviews = [
  {
    name: "Anita Sharma",
    role: "Parent of a Grade 4 student",
    review:
      "Evergreen Academy has created such a positive learning environment for my child. The teachers are caring, attentive, and genuinely invested in every student's growth.",
  },
  {
    name: "Rajesh Thapa",
    role: "Parent of a Grade 7 student",
    review:
      "What we appreciate most is the balance between academics and extracurricular activities. Our child has become more confident, curious, and independent.",
  },
  {
    name: "Sushma Adhikari",
    role: "Parent of a Grade 2 student",
    review:
      "The communication between teachers and parents is excellent. We always feel informed, welcomed, and involved in our child's educational journey.",
  },
  {
    name: "Prakash Karki",
    role: "Parent of a Grade 9 student",
    review:
      "The school encourages students to think independently and explore their interests. We have noticed wonderful improvements in our child's confidence.",
  },
  {
    name: "Mina Joshi",
    role: "Parent of a Grade 5 student",
    review:
      "A nurturing school with dedicated teachers and a welcoming atmosphere. Our child genuinely enjoys going to school every day.",
  },
  {
    name: "Bikash Poudel",
    role: "Parent of a Grade 8 student",
    review:
      "We value the school's commitment to discipline, values, and modern education. It has been a wonderful experience for our family.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#F7F5EF] py-16 text-[#142C45] lg:py-24">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap');`}</style>

      <div className="mx-auto max-w-[1120px] px-5 sm:px-10">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
          In parents’ words
        </h2>

        <div className="mt-12 gap-6 md:columns-2 lg:columns-3">
          {reviews.map((item) => (
            <figure
              key={item.name}
              className="mb-6 break-inside-avoid rounded-sm bg-white p-7 shadow-[0_14px_35px_-22px_rgba(20,44,69,0.35)]"
            >
              <blockquote className="text-lg leading-8 text-[#4F4A43]">
                “{item.review}”
              </blockquote>
              <figcaption className="mt-5">
                <span
                  className="block text-3xl text-[#36506A]"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  {item.name}
                </span>
                <span className="text-sm text-[#625D56]">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;