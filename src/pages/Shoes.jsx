import "./Shoes.css";
import PageTransition from "../components/animations/PageTransition";
import Hero from "../components/shoes/Hero";
import Collection from "../components/shoes/Collection";
import Craftsmanship from "../components/shoes/Craftsmanship";
import Testimonials from "../components/shoes/Testimonials";
import Gallery from "../components/shoes/Gallery";
import CTA from "../components/shoes/CTA";

function Shoes() {
  return (
    <PageTransition>
      <Hero />
      <Collection />
      <Craftsmanship />
      <Testimonials />
      <Gallery />
      <CTA />
    </PageTransition>
  );
}

export default Shoes;