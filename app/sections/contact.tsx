import { SectionMarker } from "../components/SectionMarker";
import ContactForm from "./contact-form";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div>
          <SectionMarker index="04" tone="onAccent">
            LET’S MAKE SOMETHING GOOD
          </SectionMarker>
          <h2 className="contact-title font-display text-title">
            Your next idea.
            <br />
            Our next project.
          </h2>
          <p className="contact-lead font-body text-body">
            Have something in mind? Tell me a little about it.
            <br />
            Let’s find the right direction together.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
