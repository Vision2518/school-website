
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";

const reviews = [
  {
    name: "Anita Sharma",
    role: "Parent of Grade 4 Student",
    review:
      "Evergreen Academy has created such a positive learning environment for my child. The teachers are caring, attentive, and genuinely invested in every student's growth.",
  },
  {
    name: "Rajesh Thapa",
    role: "Parent of Grade 7 Student",
    review:
      "What we appreciate most is the balance between academics and extracurricular activities. Our child has become more confident, curious, and independent.",
  },
  {
    name: "Sushma Adhikari",
    role: "Parent of Grade 2 Student",
    review:
      "The communication between teachers and parents is excellent. We always feel informed, welcomed, and involved in our child's educational journey.",
  },
  {
    name: "Prakash Karki",
    role: "Parent of Grade 9 Student",
    review:
      "The school encourages students to think independently and explore their interests. We have noticed wonderful improvements in our child's confidence.",
  },
  {
    name: "Mina Joshi",
    role: "Parent of Grade 5 Student",
    review:
      "A nurturing school with dedicated teachers and a welcoming atmosphere. Our child genuinely enjoys going to school every day.",
  },
  {
    name: "Bikash Poudel",
    role: "Parent of Grade 8 Student",
    review:
      "We value the school's commitment to discipline, values, and modern education. It has been a wonderful experience for our family.",
  },
];

const ITEMS_PER_PAGE = 3;

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(reviews.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentReviews = reviews.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section className="bg-[#F7F5EF] py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A78956]">
            Voices of Our Community
          </span>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#142C45] md:text-5xl">
            Trusted by families.
            <br />
            <span className="italic text-[#A78956]">
              Loved by learners.
            </span>
          </h2>

          <p className="mt-5 text-gray-600">
            Discover what parents have to say about their Evergreen Academy
            experience.
          </p>
        </div>

        {/* Review Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {currentReviews.map((review, index) => (
              <div
                key={review.name}
                className="relative flex h-full flex-col rounded-2xl border border-[#E8E2D6] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Quote
                  size={36}
                  className="mb-6 text-[#C5A46D]/50"
                />

                <div className="mb-5 flex gap-1 text-[#C5A46D]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="flex-1 text-[15px] leading-7 text-gray-600">
                  “{review.review}”
                </p>

                <div className="mt-8 border-t border-gray-100 pt-6">
                  <h3 className="font-semibold text-[#142C45]">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {review.role}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        {/* Pagination */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D2C7] text-[#142C45] transition hover:bg-[#142C45] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Previous page"
          >
            <ArrowLeft size={18} />
          </button>
          {Array.from({ length: totalPages }).map((_, index) => {
            const page = index + 1;

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-11 w-11 rounded-full text-sm font-medium transition ${
                  currentPage === page
                    ? "bg-[#142C45] text-white"
                    : "border border-[#D8D2C7] text-[#142C45] hover:bg-[#EAE5DB]"
                }`}
              >
                {page}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D2C7] text-[#142C45] transition hover:bg-[#142C45] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Next page"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <p className="mt-4 text-center text-sm text-gray-500">
          Page {currentPage} of {totalPages}
        </p>
      </div>
    </section>
  );
};
export default Testimonials;
