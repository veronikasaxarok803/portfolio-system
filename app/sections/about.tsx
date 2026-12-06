import { SectionMarker } from "../components/SectionMarker";

export default function About() {
  return (
    <section id="about" className="bg-ink text-canvas">
      <div className="container flex flex-col gap-8 py-section">
        <div className="flex flex-col gap-8">
          <SectionMarker index="02" className="text-canvas!">
            ABOUT
          </SectionMarker>
          <h2 className="font-display text-title">A bit about me</h2>
        </div>
        <p className="max-w-170 font-body text-body text-line">
          I'm a UI/UX designer. For the past year I've worked with Modisoft on SaaS products for store and fuel station
          chains. Managers use them to check supplier stock and process orders. There are 3 designers on our team.
          Before that, I freelanced on apps for gym trainers and for AI language learning. I work in Figma and Jira,
          and I also use Claude and ChatGPT. Mobile interfaces are what I enjoy most. I'm looking for a remote middle
          designer role at a product company.
        </p>
      </div>
    </section>
  );
}
