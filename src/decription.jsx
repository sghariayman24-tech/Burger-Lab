import "./App.css";
import description from "./assets/description.png";

export default function Description() {
  return (
    <section className="description">

      <img
        src={description}
        alt="Burger"
        className="hero-image"
      />

    </section>
  );
}