import Image from "next/image";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import ProjectGrid from "@/components/ProjectGrid";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <About />
      <Experience />
      <TechStack />
      <ProjectGrid />
    </div>
  );
}
