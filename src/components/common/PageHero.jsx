import "./PageHero.css";
import Button from "./Button";

function PageHero({
  tag,
  title,
  description,
  buttonText,
  backgroundImage,
}) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(${backgroundImage})`,
      }}
    >
      <div className="page-hero-content">
        <span>{tag}</span>

        <h1>{title}</h1>

        <p>{description}</p>

        <Button text={buttonText} />
      </div>
    </section>
  );
}

export default PageHero;