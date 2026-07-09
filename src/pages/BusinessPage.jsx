import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import businesses from "../data/businesses";

import PageTransition from "../components/animations/PageTransition";
import PageHero from "../components/common/PageHero";
import CTA from "../components/CTA/CTA";
import Footer from "../components/Footer/Footer";

import "./BusinessPage.css";

function BusinessPage() {
  const { slug } = useParams();

  const business = businesses.find(
    (item) => item.slug === slug
  );

  const [selectedImage, setSelectedImage] = useState(null);

  if (!business) {
    return (
      <section className="business-not-found">
        <h1>Business Not Found</h1>
      </section>
    );
  }

  const nextImage = () => {
    setSelectedImage((current) =>
      current === business.gallery.length - 1 ? 0 : current + 1
    );
  };

  const previousImage = () => {
    setSelectedImage((current) =>
      current === 0 ? business.gallery.length - 1 : current - 1
    );
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedImage === null) return;

      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [selectedImage]);

  return (
    <PageTransition>

      <PageHero
        tag={business.category}
        title={business.heroTitle}
        description={business.heroSubtitle}
        buttonText={business.buttonText}
        backgroundImage={business.image}
      />

      {/* ================= ABOUT ================= */}

      <section className="business-about">

        <div className="container">

          <span className="section-tag">
            ABOUT US
          </span>

          <h2>
            {business.title}
          </h2>

          <p>
            {business.description}
          </p>

        </div>

      </section>

      {/* ================= FEATURES ================= */}

      <section className="business-features">

        <div className="container">

          <span className="section-tag">
            WHY CHOOSE US
          </span>

          <h2>
            What Makes Us Different
          </h2>

          <div className="feature-grid">

            {business.features.map((feature, index) => (

              <div
                className="feature-card"
                key={index}
              >

                <div className="feature-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3>
                  {feature}
                </h3>

                <p>
                  Every project is delivered with
                  professionalism, premium quality,
                  attention to detail and customer
                  satisfaction.
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* ================= GALLERY ================= */}

      <section className="business-gallery">

        <div className="container">

          <span className="section-tag">
            GALLERY
          </span>

          <h2>
            Explore Our Work
          </h2>

          <div className="gallery-grid">

            {business.gallery.map((image, index) => (

              <button
                key={index}
                type="button"
                className="gallery-card"
                onClick={() => setSelectedImage(image)}
              >

                <img
                  src={image}
                  alt={`${business.title} ${index + 1}`}
                  loading="lazy"
                />

                <div className="gallery-overlay">

                  <span>
                    Click to View
                  </span>

                </div>

              </button>

            ))}

          </div>

        </div>

      </section>

      {/* ================= LIGHTBOX ================= */}

      {selectedImage && (

        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="Gallery Preview"
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />

        </div>

      )}

      {/* ================= CTA ================= */}

      <CTA />

    </PageTransition>
  );
}

export default BusinessPage;