import "../components/Hero"
import Hero from "../components/Hero";
import ProjectSection from "@/components/Projects";
import ExperienceSection from "@/components/Exeperience";
import SkillSection from "@/components/Skills";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero/>
      <ProjectSection/>
       <Testimonials/>
      <ExperienceSection/>
      <SkillSection/>
     
    </>
  );
}
