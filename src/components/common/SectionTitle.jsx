import "./SectionTitle.css";

function SectionTitle({ tag, title, description, center = true }) {
  return (
    <div
      className={`section-title ${
        center ? "center" : "left"
      }`}
    >
      <span>{tag}</span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionTitle;