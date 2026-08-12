import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Header";
import { Desk } from "@/components/portfolio/Desk";
import { Footer } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")(
{
  head: () => ({
    meta: [
      { title: "Aman Chaturvedi — systems engineer · Rust, browser engines, image forensics" },
      {
        name: "description",
        content:
          "Aman Chaturvedi — systems engineer building Ferrum, a privacy-first browser engine in Rust, and a unified AI image detector (classical forensics + DINOv2, 0.94 ROC-AUC) live at humanorai.online. Honest accuracy, status tables, citations.",
      },
      { property: "og:title", content: "Aman Chaturvedi — systems engineer" },
      {
        property: "og:description",
        content:
          "Privacy-first Rust browser engine and a unified AI image detector fusing classical forensics with a frozen DINOv2 embedding.",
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
      <main>
        <Hero />
        <Desk />
      </main>
      <Footer />
    </div>
  );
}
