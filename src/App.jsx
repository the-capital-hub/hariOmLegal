import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import PracticeAreas from "./pages/PracticeAreas/PracticeAreas";
import Approach from "./pages/Approach/Approach";
import Offices from "./pages/Offices/Offices";
import Contact from "./pages/Contact/Contact";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollEffects from "./components/ScrollAnimation/ScrollEffects";
import OurTeam from "./pages/Team/OurTeam";
import DisclaimerModal from "./components/DisclaimerModal/DisclaimerModal";
import WhatsAppFloat from "./components/WhatsAppFloat/WhatsAppFloat";

import Achievements from "./pages/Achievements/Achievements";
import BookConsultation from "./pages/BookConsultation/BookConsultation";

import FamilyLaw from "./pages/FamilyLaw/FamilyLaw";
import CivilLitigation from "./pages/CivilLitigation/CivilLitigation";
import CorporateLaw from "./pages/CorporateLaw/CorporateLaw";
import CommercialLaw from "./pages/CommercialLaw/CommercialLaw";
import CriminalLaw from "./pages/CriminalLaw/CriminalLaw";
import PropertyLaw from "./pages/PropertyLaw/PropertyLaw";

// Keep this import only if the older dynamic route is still required.

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <ScrollToTop />
      <ScrollEffects />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-practices" element={<PracticeAreas />} />

          {/* Dedicated Practice Area Pages */}
          <Route path="/services/family-law" element={<FamilyLaw />} />
          <Route
            path="/services/civil-litigation"
            element={<CivilLitigation />}
          />
          <Route path="/services/corporate-law" element={<CorporateLaw />} />
          <Route path="/services/commercial-law" element={<CommercialLaw />} />
          <Route path="/services/criminal-law" element={<CriminalLaw />} />
          <Route path="/services/property-law" element={<PropertyLaw />} />
          {/* Existing Dynamic Practice Area Route */}

          <Route path="/approach" element={<Approach />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/offices" element={<Offices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-consultation" element={<BookConsultation />} />
          <Route path="/team" element={<OurTeam />} />
        </Routes>
      </main>

      <WhatsAppFloat />
      <Footer />
      <DisclaimerModal />
    </BrowserRouter>
  );
}

export default App;
