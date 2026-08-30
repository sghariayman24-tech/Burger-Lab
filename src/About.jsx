import "./App.css";
import aboutBurger from "./assets/about-burger.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white px-6 md:px-16 lg:px-24 py-24 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* IMAGE */}
        <div className="relative group">
          <div className="overflow-hidden rounded-3xl">
            <img
              src={aboutBurger}
              alt="Burger Lab"
              className="w-full h-[450px] md:h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Small label */}
          <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm px-5 py-3 rounded-full">
            <span className="text-sm tracking-[0.2em] uppercase">
              Crafted Daily
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gray-400 mb-4">
              About Burger Lab
            </p>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-none">
              More Than
              <br />
              <span className="italic font-light">Just A Burger.</span>
            </h2>
          </div>

          <p className="text-gray-400 text-lg leading-8 max-w-xl">
            At Burger Lab, we believe a great burger starts with great
            ingredients. Every burger is carefully crafted, freshly prepared,
            and made to deliver a taste worth coming back for.
          </p>

          <p className="text-gray-500 leading-7 max-w-xl">
            From the first bite to the last, everything we do is about
            simplicity, quality and flavor. No shortcuts. Just premium burgers,
            crafted daily.
          </p>

          {/* VALUES */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
            <div>
              <h3 className="text-2xl font-bold">01</h3>
              <p className="text-gray-500 text-sm mt-2">
                Fresh
                <br />
                Ingredients
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">02</h3>
              <p className="text-gray-500 text-sm mt-2">
                Crafted
                <br />
                Daily
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">03</h3>
              <p className="text-gray-500 text-sm mt-2">
                Premium
                <br />
                Taste
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
