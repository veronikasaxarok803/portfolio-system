import { Card } from "../components/Card";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";

const services = [
  {
    n: "01",
    title: "Desktop and mobile SaaS interfaces",
    text: "I design desktop screens for SaaS products and adapt them for mobile. I was the first to start the foldable iPhone adaptation.",
  },
  {
    n: "02",
    title: "Figma components",
    text: "I introduced slots where our system needed them. Designers now reorder elements and add data without making new variants.",
  },
  {
    n: "03",
    title: "From task to handoff",
    text: "I discuss each task with the manager and hand designs to developers once it's approved. One of the company's products is fully my design.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-canvas text-ink">
      <div className="container">
        <Divider />
        <div className="flex flex-col gap-8 py-section">
          <div className="flex flex-col gap-8">
            <SectionMarker index="03">SERVICES</SectionMarker>
            <h2 className="font-display text-title">How I can help</h2>
          </div>
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.n}>
                <Card index={s.n} title={s.title}>
                  {s.text}
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
