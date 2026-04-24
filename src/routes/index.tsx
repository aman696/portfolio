import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero } from "@/components/portfolio/Header";
import { Desk } from "@/components/portfolio/Desk";
import { Footer } from "@/components/portfolio/Contact";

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
        <Desk />
      </main>
      <Footer />
    </div>
  );
}
