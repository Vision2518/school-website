
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F5EF]">

      {/* Header */}
      <section className="bg-[#142C45] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C5A46D] uppercase tracking-[4px] text-sm">
            Let's Connect
          </p>

          <h1 className="font-serif text-5xl md:text-7xl mt-6">
            We're Here
            <span className="italic text-[#C5A46D]"> For You.</span>
          </h1>

          <p className="text-white/70 mt-7 max-w-xl leading-8">
            Whether you're exploring admissions or simply
            curious about Evergreen, we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14">

          {/* Information */}
          <div className="lg:col-span-5">
            <p className="text-[#A78956] uppercase tracking-widest text-sm">
              Contact Information
            </p>

            <h2 className="font-serif text-4xl text-[#142C45] mt-4">
              Let's Start a Conversation
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              Reach out to our school office. Our team is happy
              to assist with your questions and enquiries.
            </p>

            <div className="space-y-8 mt-12">
              {[
                {
                  icon: MapPin,
                  title: "Our Campus",
                  detail: "Evergreen Academy, Nepal",
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  detail: "+977 9800000000",
                },
                {
                  icon: Mail,
                  title: "Email",
                  detail: "info@evergreenacademy.edu.np",
                },
                {
                  icon: Clock,
                  title: "Office Hours",
                  detail: "Sunday – Friday | 9 AM – 4 PM",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-5">
                    <div className="bg-[#142C45] text-[#C5A46D] p-4 h-fit">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#142C45]">
                        {item.title}
                      </h3>

                      <p className="text-gray-500 mt-2">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 shadow-sm">
            <p className="text-[#A78956] uppercase tracking-widest text-sm">
              Send an Enquiry
            </p>

            <h2 className="font-serif text-3xl text-[#142C45] mt-4">
              How Can We Help?
            </h2>

            {submitted ? (
              <div className="mt-10 bg-green-50 border border-green-200 p-6 text-green-800">
                Thank you for your enquiry! This demo form
                currently doesn't send data to a school server.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Full Name
                    </label>

                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#A78956]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Email Address
                    </label>

                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#A78956]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Subject
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="w-full border border-gray-200 px-4 py-3 bg-white outline-none focus:border-[#A78956]"
                  >
                    <option value="" disabled>
                      Select an enquiry
                    </option>
                    <option>Admissions</option>
                    <option>Academics</option>
                    <option>School Visit</option>
                    <option>General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Your Message
                  </label>

                  <textarea
                    required
                    rows="5"
                    placeholder="Tell us how we can help..."
                    className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#A78956] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 bg-[#142C45] text-white px-8 py-4 hover:bg-[#A78956] transition"
                >
                  Send Enquiry
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto h-72 bg-[#E6E2D8] flex items-center justify-center text-center">
          <div>
            <MapPin size={36} className="mx-auto text-[#A78956]" />
            <p className="text-[#142C45] font-semibold mt-4">
              Evergreen Academy Campus
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Replace this area with the school's Google Maps embed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
export default ContactPage;
