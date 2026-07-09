import PageTransition from "../components/animations/PageTransition";
import PageHero from "../components/common/PageHero";
import heroImage from "../assets/images/icecream/icecream.png";
import ContactSection from "../components/Contact/ContactSection";

function Contact() {
  return (
    <PageTransition>

      <PageHero
        tag="CONTACT US"
        title="Let's Build Something Great Together"
        description="Have a project, business idea or partnership in mind? We'd love to hear from you."
        buttonText="Get In Touch"
        backgroundImage={heroImage}
      />
      <ContactSection />

    </PageTransition>
  );
}

export default Contact;