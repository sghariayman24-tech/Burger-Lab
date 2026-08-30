import "./Gallery.css";

const images = [
  {
    id: 1,
    src: "/gallery/burger1.jpg",
    title: "Classic Burger",
    desc: "100% Fresh Beef",
  },
  {
    id: 2,
    src: "/gallery/burger2.jpg",
    title: "Double Cheese",
    desc: "Extra Cheddar",
  },
  {
    id: 3,
    src: "/gallery/fries.jpg",
    title: "Crispy Fries",
    desc: "Golden & Crunchy",
  },
  {
    id: 4,
    src: "/gallery/drink.jpg",
    title: "Cold Drinks",
    desc: "Refreshing Taste",
  },
  {
    id: 5,
    src: "/gallery/burger3.jpg",
    title: "BBQ Burger",
    desc: "Smoky Flavor",
  },
  {
    id: 6,
    src: "/gallery/burger4.jpg",
    title: "Burger Lab Special",
    desc: "Chef's Choice",
  },
];

export default function Gallery() {
  return (
    <section className="gallery-section">
      <div className="gallery-header">
        <h3>OUR GALLERY</h3>

        <h1>Discover Burger Lab</h1>

        <p>
          Every burger tells a story. Fresh ingredients, premium beef and
          unforgettable taste.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img src={item.src} alt={item.title} />

            <div className="overlay">
              <h2>{item.title}</h2>

              <span>{item.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
