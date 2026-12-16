import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Stats } from "@/components/sections/stats";
import { FeaturedProject } from "@/components/sections/featured-project";
import { Research } from "@/components/sections/research";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Leadership } from "@/components/sections/leadership";
import { Certifications } from "@/components/sections/certifications";
import { Journey } from "@/components/sections/journey";
import { Growth } from "@/components/sections/growth";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <Growth />
      <FeaturedProject />
      <Research />
      <Projects />
      <Skills />
      <Leadership />
      <Certifications />
      <Journey />
      <Contact />
    </>
  );
}
