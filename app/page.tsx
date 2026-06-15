import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="mx-auto min-h-full max-w-5xl bg-white">
      <Navbar />
      <Hero />
      <Experience />
      <About />
      <Projects />
      <Testimonials />
      <Education />
      <Footer />
    </div>
  );
}
