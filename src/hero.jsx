import "./App.css";
import burgerImage from "./assets/new-burger.png";

export default function Hero() {
  return (
    <section className="hero">

      <img
        src={burgerImage}
        alt="Burger"
        className="hero-image"
      />

    </section>
  );
}