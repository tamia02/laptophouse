import Hero from "@/components/Hero";
import About from "@/components/About";
import Categories from "@/components/Categories";
import WhyChooseUs from "@/components/WhyChooseUs";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import ClosingCTA from "@/components/ClosingCTA";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Categories />
      <WhyChooseUs />
      <Reviews />
      <Location />
      <ClosingCTA />
      <Contact />
    </>
  );
}
