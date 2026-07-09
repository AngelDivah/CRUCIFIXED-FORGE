import { Link } from "react-router-dom";

import PageTransition from "../components/animations/PageTransition";
import FadeUp from "../components/animations/FadeUp";

import About from "../components/About/About";
import Stats from "../components/Stats/Stats";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Process from "../components/Process/Process";
import Testimonials from "../components/Testimonials/Testimonials";
import FAQ from "../components/FAQ/FAQ";
import CTA from "../components/CTA/CTA";

import Button from "../components/common/Button";

import "./Home.css";

import heroImage from "../assets/images/icecream/icecream.png";
import businesses from "../data/businesses";

function Home() {
  return (
    <PageTransition>

      {/* ================= HERO ================= */}

      <section className="hero">

        <img
  src={heroImage}
  alt="Hero"
  className="hero-image"
  onLoad={() => console.log("IMAGE LOADED")}
  onError={() => console.log("IMAGE FAILED")}
/>

        <div className="overlay"></div>

        <FadeUp>

          <div className="hero-content">

            <span className="hero-tag">
              WELCOME TO CRUXIFIED FORGE
            </span>

            <h1>
              One Company.
              <br />
              Endless Possibilities.
            </h1>

            <p>
              Delivering excellence through premium products
              and professional services.
            </p>

            <Button
              onClick={() =>
                document
                  .getElementById("businesses")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              Explore Businesses
            </Button>

          </div>

        </FadeUp>

      </section>

      {/* ================= BUSINESSES ================= */}

      <FadeUp>

        <section
          id="businesses"
          className="businesses"
        >

          <h2>
            Explore Our Brands & Services
          </h2>

          <p>
            Everything you need, all under one trusted company.
          </p>

          <div className="business-grid">

            {businesses.map((business) => (

              <Link
                key={business.id}
                to={business.link}
                className="card"
              >

                <img
                  src={business.image}
                  alt={business.title}
                />

                <div className="card-content">

                  <span className="business-category">
                    {business.category}
                  </span>

                  <h3>
                    {business.title}
                  </h3>

                  <p>
                    {business.shortDescription}
                  </p>

                  <span className="explore">
                    Explore →
                  </span>

                </div>

              </Link>

            ))}

          </div>

        </section>

      </FadeUp>

      {/* ================= ABOUT ================= */}

      <section id="about">

        <FadeUp>

          <About />

        </FadeUp>

      </section>

      {/* ================= COMPANY STATS ================= */}

      <FadeUp>

        <Stats />

      </FadeUp>

      {/* ================= WHY CHOOSE US ================= */}

      <FadeUp>

        <WhyChooseUs />

      </FadeUp>

      {/* ================= PROCESS ================= */}

      <FadeUp>

        <Process />

      </FadeUp>

      {/* ================= TESTIMONIALS ================= */}

      <FadeUp>

        <Testimonials />

      </FadeUp>
      {/* ================= FAQ ================= */}

<FadeUp>
  <FAQ />
</FadeUp>

      {/* ================= CALL TO ACTION ================= */}

      <FadeUp>

        <CTA />

      </FadeUp>

    </PageTransition>
  );
}

export default Home;