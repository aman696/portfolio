import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero } from "@/components/portfolio/Header";
import { Section } from "@/components/portfolio/Section";
import { About, AboutSide } from "@/components/portfolio/About";
import { Experience, ExperienceSide } from "@/components/portfolio/Experience";
import { Projects, ProjectsSide } from "@/components/portfolio/Projects";
import { Skills, SkillsSide } from "@/components/portfolio/Skills";
import { Blog, BlogSide } from "@/components/portfolio/Blog";
import { Contact, ContactSide, Footer } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aman Chaturvedi — systems engineer · Rust, browser engines, image forensics" },
      {
        name: "description",
        content:
          "Aman Chaturvedi — systems engineer building Ferrum, a privacy-first browser engine in Rust, and a 79-feature rule-based AI image detector. Honest accuracy, status tables, citations.",
      },
      { property: "og:title", content: "Aman Chaturvedi — systems engineer" },
      {
        property: "og:description",
        content:
          "Privacy-first Rust browser engine and a rule-based AI image detector with no deep-learning backbone.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Aman Chaturvedi — systems engineer" },
      {
        name: "twitter:description",
        content:
          "Rust systems work, classical signal processing, honest changelogs. github.com/aman696",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Section id="about" num="01" slug="about" title="A short field guide." side={<AboutSide />}>
          <About />
        </Section>
        <Section id="work" num="02" slug="work" title="Where I've been useful." side={<ExperienceSide />}>
          <Experience />
        </Section>
        <Section id="projects" num="03" slug="projects" title="Two main systems. One smaller tool." side={<ProjectsSide />}>
          <Projects />
        </Section>
        <Section id="stack" num="04" slug="stack" title="The tools I actually reach for." side={<SkillsSide />}>
          <Skills />
        </Section>
        <Section id="writing" num="05" slug="writing" title="Build journals, not announcements." side={<BlogSide />}>
          <Blog />
        </Section>
        <Section id="contact" num="06" slug="contact" title="Send a real message." side={<ContactSide />}>
          <Contact />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
