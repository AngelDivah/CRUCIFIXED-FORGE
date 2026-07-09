import icecream from "../../assets/images/icecream.png";

function Hero() {
  return (
    <section className="icecream-hero">
      <div className="icecream-text">
        <span>Premium Ice Cream</span>

        <h1>
          Momento <br /> Vivere
        </h1>

        <p>
          Life is sweet. Scoop. Chill. Repeat.
          Crafted with premium ingredients to give
          you the perfect creamy experience.
        </p>

        <button>Order Now</button>
      </div>

      <div className="icecream-image">
        <img src={icecream} alt="Ice Cream" />
      </div>
    </section>
  );
}

export default Hero;