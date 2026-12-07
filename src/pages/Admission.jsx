
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Submit an Enquiry",
    description: "Connect with our admissions team and learn about available programs.",
  },
  {
    number: "02",
    title: "Visit Our Campus",
    description: "Explore our learning environment and meet our educators.",
  },
  {
    number: "03",
    title: "Complete Application",
    description: "Submit the application form and required documents.",
  },
  {
    number: "04",
    title: "Welcome to Evergreen",
    description: "Complete enrollment and prepare for your learning journey.",
  },
];

const AdmissionsPage = () => {
  return (
    <div className="bg-[#F7F5EF]">

      {/* Hero */}
      <section className="bg-[#142C45] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-[#C5A46D] uppercase tracking-[4px] text-sm">
              Admissions Open
            </p>

            <h1 className="font-serif text-5xl md:text-7xl mt-6 leading-tight">
              Begin a
              <span className="italic text-[#C5A46D]"> Brighter </span>
              Tomorrow.
            </h1>

            <p className="text-white/70 mt-7 leading-8 max-w-lg">
              Every great journey begins with a first step.
              Discover an education that inspires curiosity,
              builds character and creates opportunities.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#C5A46D] text-[#142C45] px-7 py-4 mt-9 font-semibold hover:bg-white transition"
            >
              Enquire About Admission
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=90"
              alt="Students learning together"
              className="w-full h-[480px] object-cover"
            />

            <div className="absolute bottom-0 left-0 bg-[#C5A46D] text-[#142C45] p-6">
              <p className="font-serif text-2xl">Your Future Starts Here</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[#A78956] uppercase tracking-widest text-sm">
              Simple & Welcoming
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-[#142C45] mt-4">
              Your Admission Journey
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              We've designed our admissions process to help
              families make informed and confident decisions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white p-8 border-t-2 border-[#C5A46D] hover:-translate-y-2 transition duration-300"
              >
                <p className="font-serif text-5xl text-[#C5A46D]/50">
                  {step.number}
                </p>

                <h3 className="text-xl font-semibold text-[#142C45] mt-7">
                  {step.title}
                </h3>

                <p className="text-gray-500 mt-4 leading-7 text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14">

          <div>
            <p className="text-[#A78956] uppercase tracking-widest text-sm">
              Get Prepared
            </p>

            <h2 className="font-serif text-4xl text-[#142C45] mt-4">
              Documents to Prepare
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              Families may be asked to provide the following
              documents during enrollment.
            </p>
          </div>

          <div className="space-y-5">
            {[
              "Completed admission application",
              "Previous academic records, if applicable",
              "Birth certificate copy",
              "Recent passport-sized photographs",
              "Transfer certificate, where applicable",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="text-[#A78956] shrink-0" />
                <p className="text-[#142C45]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="font-serif text-4xl text-[#142C45]">
          Have Questions About Admission?
        </h2>

        <p className="text-gray-500 mt-5">
          Our team would love to help your family.
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-[#142C45] text-white px-8 py-4 mt-8 hover:bg-[#A78956] transition"
        >
          Talk to Admissions
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
};
export default AdmissionsPage;
