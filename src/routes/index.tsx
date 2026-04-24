import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero } from "@/components/portfolio/Header";
import { Marquee } from "@/components/portfolio/Marquee";
import { Section } from "@/components/portfolio/Section";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Blog } from "@/components/portfolio/Blog";
import { Contact, Footer } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aman Chaturvedi — Engineer · Signals, Systems & Privacy" },
      {
        name: "description",
        content:
          "Aman Chaturvedi — engineer building Ferrum (a privacy-first browser engine in Rust) and a rule-based AI image detector. Signal processing, systems work, no fluff.",
      },
      { property: "og:title", content: "Aman Chaturvedi — Engineer" },
      {
        property: "og:description",
        content:
          "Building a privacy-first browser engine in Rust and a rule-based AI image detector that avoids deep learning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Aman Chaturvedi — Engineer" },
      {
        name: "twitter:description",
        content: "Signal processing, Rust systems, and privacy-respecting software. github.com/aman696",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Marquee />
      <main>
        <Section id="about" index="01" kicker="About" title="A short field guide.">
          <About />
        </Section>
        <Section id="experience" index="02" kicker="Experience" title="Where I've been useful.">
          <Experience />
        </Section>
        <Section id="projects" index="03" kicker="Selected Work" title="Two main features. A few smaller ones.">
          <Projects />
        </Section>
        <Section id="skills" index="04" kicker="Stack" title="The tools I actually reach for.">
          <Skills />
        </Section>
        <Section id="blog" index="05" kicker="Field Notes" title="Writing about the work.">
          <Blog />
        </Section>
        <Section id="contact" index="06" kicker="Contact" title="Send a real message.">
          <Contact />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
