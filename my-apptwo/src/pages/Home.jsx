import AiBenfits from "../components/AiBenfits";
import AiTypes from "../components/AiTypes";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <AiTypes />
        <AiBenfits />
        <HeroSection />
        <Footer />
      </main>
      <Footer/>
    </>
  );
}

export default Home;
