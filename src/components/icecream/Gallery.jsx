import icecream from "../../assets/images/icecream.png";

function Gallery() {
  return (
    <section className="gallery">

      <h2>Gallery</h2>

      <div className="gallery-grid">

        <img src={icecream} alt="Ice Cream" />
        <img src={icecream} alt="Ice Cream" />
        <img src={icecream} alt="Ice Cream" />
        <img src={icecream} alt="Ice Cream" />
        <img src={icecream} alt="Ice Cream" />
        <img src={icecream} alt="Ice Cream" />

      </div>

    </section>
  );
}

export default Gallery;