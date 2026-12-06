import Nav from "./sections/nav";
import Hero from "./sections/hero";
import About from "./sections/about";
import Services from "./sections/services";
import Contact from "./sections/contact";
import Footer from "./sections/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
