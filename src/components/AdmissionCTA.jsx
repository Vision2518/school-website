import { Link } from "react-router-dom";

// Confirm which academic session is open before publishing.
const ADMISSION_YEAR = "2083 B.S.";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const AdmissionsCTA = () => {
  return (
    <section className="bg-[#142C45] text-white">
      <div className="mx-auto max-w-[760px] px-5 py-20 sm:px-10 lg:py-28">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
          Come and see us before you decide.
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
          Bring your child and your questions. A website can only tell you so
          much about a school.
        </p>
        <p className="mt-4 text-lg text-[#D9BC85]">
          Admissions are open for {ADMISSION_YEAR}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link
            to="/contact"
            className={`rounded-full bg-[#D9BC85] px-7 py-3.5 font-medium text-[#142C45] transition-colors hover:bg-white ${focusRing}`}
          >
            Ask about a visit
          </Link>
          <Link
            to="/admissions"
            className={`underline decoration-[#D9BC85] decoration-2 underline-offset-8 hover:text-[#D9BC85] ${focusRing}`}
          >
            How to apply
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsCTA;