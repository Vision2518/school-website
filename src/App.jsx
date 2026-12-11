import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";       
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import AcademicsPage from "./pages/Academics";
import FacilitiesPage from "./pages/Facilities";
import EventsPage from "./pages/Events";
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
          <Route path="/events" element={<EventsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
