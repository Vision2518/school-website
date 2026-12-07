import Hero from "../components/Hero";
import Footer from "../components/Footer"
import SchoolAtGlance from "../components/SchoolAtGlance";
import PrincipalWelcome from "../components/PrincipalWelcome";
import AcademicJourney from "../components/AcademicJourney";
import BeyondClassroom from "../components/BeyondClassroom";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import AdmissionCTA from "../components/AdmissionCTA"
const Home = () => {
  return (
    <>
      <Hero />
      <SchoolAtGlance />
      <PrincipalWelcome />
      <AcademicJourney />
      <BeyondClassroom />
      <WhyChooseUs />
      <Testimonials />
      <AdmissionCTA />
    </>
  );
};

export default Home;