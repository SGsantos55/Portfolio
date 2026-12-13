import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/data/site";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import { About } from "@/components/sections/about";
import { Certificates } from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

const homeTitle = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: site.description,
    path: "/",
  }),
  title: { absolute: homeTitle },
};

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certificates />
      <Contact />
    </>
  );
}
