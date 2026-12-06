import { contactHref } from "../contact";
import { LinkButton } from "../components/LinkButton";
import { Navigation } from "../components/Navigation";
import { Signature } from "../components/Signature";

const navItems = [
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "CONTACT", href: "#contact" },
];

export default function Nav() {
  return (
    <header id="nav" className="nav-bar">
      <div className="container flex h-16 items-center justify-between">
        <Signature href="#hero" />
        <Navigation
          items={navItems}
          action={
            <LinkButton variant="secondary" href={contactHref}>
              WRITE TO ME
            </LinkButton>
          }
        />
      </div>
    </header>
  );
}
