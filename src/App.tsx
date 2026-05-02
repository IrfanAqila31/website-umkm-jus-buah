import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Menu />
      <CTA />
      <Location />
      <Footer />
    </main>
  );
}

export default App;
