import { Hero } from "../components/home/Hero";
import { About } from "../components/home/About";
import { ServicesGrid } from "../components/home/ServicesGrid";
import { Expertise } from "../components/home/Expertise";
import { Testimonials } from "../components/home/Testimonials";
import { ContactSection } from "../components/home/ContactSection";

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesGrid />
      <Expertise />
      <Testimonials />
      <ContactSection />
    </>
  );
}
