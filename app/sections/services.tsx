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
    <section id="services" className="section">
      <div className="container">
        <div className="section-inner section-rule services">
          <div className="services-intro">
            <p className="font-ui text-label">03 / SERVICES</p>
            <h2 className="h-services font-display text-title">How I can help</h2>
          </div>
          <ol className="service-list">
            {services.map((s) => (
              <li key={s.n} className="service">
                <span className="font-ui text-label">{s.n}</span>
                <div>
                  <h3 className="font-display text-subheading">{s.title}</h3>
                  <p className="service-text font-body text-body">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
