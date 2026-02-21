import Navbar          from "./components/Navbar";
import Hero            from "./components/Hero";
import AboutUs         from "./components/AboutUs";
import MissionVision   from "./components/MissionVision";
import Academics       from "./components/Academics";
import Awards          from "./components/Awards";
import Facilities      from "./components/Facilities";
import GreenCampus     from "./components/GreenCampus";
import GrandEvents     from "./components/GrandEvents";
import Affiliations    from "./components/Affiliations";
import Testimonials    from "./components/Testimonials";
import Footer          from "./components/Footer";
import FloatingElements from "./components/FloatingElements";

export default function App() {
  return (
    <div className="overflow-x-hidden bg-white text-gray-800" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <FloatingElements />
      <Navbar />
      <Hero />
      <AboutUs />
      <MissionVision />
      <Academics />
      <Awards />
      <Facilities />
      <GreenCampus />
      <GrandEvents />
      <Affiliations />
      <Testimonials />
      <Footer />
    </div>
  );
}
