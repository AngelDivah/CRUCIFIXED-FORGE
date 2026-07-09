import PageHero from "../common/PageHero";
import heroImage from "../../assets/images/shoes/shoe.jpg";

function Hero() {
  return (
    <PageHero
      tag="CRUXIFIED FORGE FOOTWEAR"
      title="Handmade Luxury Shoes"
      description="Crafted with premium materials for gentlemen who appreciate timeless elegance and unmatched comfort."
      buttonText="Explore Collection"
      backgroundImage={heroImage}
    />
  );
}

export default Hero;