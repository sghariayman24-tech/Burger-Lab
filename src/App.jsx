import "./App.css";
import Navbar from "./navbar";
import Hero from "./hero";
import ViewMenu from "./ViewMenu";
import Description from "./decription";
import Gallery from "./gallery";
import Menu from "./menu";
import About from "./About";  


function App() {
  return (
    <>
      <Navbar></Navbar>
      <div id="home" className="relative">
        <Hero />
        <ViewMenu />
      </div>
      <Description />
      <About />
      <section id="gallery">
        <Gallery />
      </section>

      <section id="menu">
        <Menu />
      </section>

     
    </>
  );
}

export default App;
