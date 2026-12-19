import Hero from "../sections/hero";
import Work from "../sections/work";
import About from "../sections/about";
import Services from "../sections/services";
import Contact from "../sections/contact";
import { getPublishedCases } from "../lib/cases";

export default async function Home() {
  // Кейси читаються під час збірки: новий опублікований кейс з'являється на головній після деплою.
  const cases = await getPublishedCases();
  return (
    <main>
      <Hero />
      <Work cases={cases} />
      <About />
      <Services />
      <Contact />
    </main>
  );
}
