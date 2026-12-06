import portrait from "@/assets/portrait.webp";
import { Divider } from "../components/Divider";
import { LinkButton } from "../components/LinkButton";
import { PortraitCard } from "../components/PortraitCard";
import { SectionMarker } from "../components/SectionMarker";

export default function Hero() {
  return (
    <section id="hero" className="intro">
      <div className="flex flex-col gap-6 pt-10 md:pt-16">
        <div className="flex flex-col items-start justify-between gap-3 font-ui text-label md:flex-row md:items-center">
          <SectionMarker index="01">UI/UX DESIGNER</SectionMarker>
          <span className="text-ink-muted">PORTFOLIO / VOL. 2026</span>
        </div>

        <h1 className="font-display text-display-sm lg:text-display">Veronika Haran</h1>
        <Divider />

        <div className="flex flex-col justify-between gap-10 pt-2 lg:flex-row lg:gap-10 xl:gap-20">
          <div className="flex max-w-201 flex-col items-start gap-6">
            <h2 className="font-display text-heading">I design SaaS for store chains from brief to handoff</h2>
            <p className="max-w-188 font-body text-body text-ink-muted">
              I agree each task with the manager, get approval and hand designs to developers. One of the company's
              products is fully my design.
            </p>
            <div className="flex w-full flex-col gap-4 pt-2 md:w-auto md:flex-row md:flex-wrap">
              <LinkButton href="#contact" className="w-full justify-between! md:w-auto md:justify-center!">
                WRITE TO ME
              </LinkButton>
              <LinkButton
                variant="secondary"
                href="#services"
                className="w-full justify-between! md:w-auto md:justify-center!"
              >
                HOW I CAN HELP
              </LinkButton>
            </div>
          </div>

          <PortraitCard
            image={portrait}
            imageAlt="Veronika Haran"
            name="VERONIKA HARAN"
            role="UI/UX DESIGNER"
            priority
            className="max-w-none! lg:max-w-85!"
          />
        </div>
      </div>
    </section>
  );
}
