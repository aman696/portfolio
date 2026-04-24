import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero } from "@/components/portfolio/Header";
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
      { title: "Aman Chaturvedi — systems software, Rust, signal processing" },
      {
        name: "description",
        content:
          "Aman Chaturvedi — CS engineer building Ferrum (a privacy-first browser engine in Rust) and a rule-based AI image detector. Systems work, no fluff.",
      },
      { property: "og:title", content: "Aman Chaturvedi — systems software" },
      {
        property: "og:description",
        content:
          "Building a privacy-first browser engine in Rust and a rule-based AI image detector that avoids deep learning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Aman Chaturvedi" },
      {
        name: "twitter:description",
        content: "Systems software, Rust, classical signal processing. github.com/aman696",
      },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <main>
        <Section id="about" index="01" title="about">
          <About />
        </Section>
        <Section id="experience" index="02" title="experience">
          <Experience />
        </Section>
        <Section id="projects" index="03" title="projects">
          <Projects />
        </Section>
        <Section id="skills" index="04" title="skills">
          <Skills />
        </Section>
        <Section id="blog" index="05" title="blog">
          <Blog />
        </Section>
        <Section id="contact" index="06" title="contact">
          <Contact />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
