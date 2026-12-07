import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";       
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import AcademicsPage from "./pages/Academics";
import FacilitiesPage from "./pages/Facilities";
import TeachersPage from "./pages/Teachers";
import EventsPage from "./pages/Events";
import AdmissionsPage from "./pages/Admission";
import ContactPage from "./pages/Contact";
import Footer from "./components/Footer";
import AdmissionPopup from "./components/AdmissionPopup";
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <AdmissionPopup />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
