import { data } from "@/lib/data";
import CursorFollower from "@/components/ui/cursor-follower";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Achievements } from "@/components/sections/achievements";
import { BackgroundLogos } from "@/components/ui/background-logos";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <BackgroundLogos />
      <CursorFollower />
      <div className="container mx-auto p-4 md:p-8 max-w-4xl relative z-10">
        <div className="flex flex-col gap-16 md:gap-24 py-12 md:py-20">
          <Hero heroData={data.hero} profileData={data.profile} />
          <Skills skillsData={data.skills} />
          <Projects projectsData={data.projects} />
          <Experience experienceData={data.experience} />
          <Education educationData={data.education} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
            <Certifications certificationsData={data.certifications} />
            <Achievements achievementsData={data.achievements} />
          </div>
        </div>
      </div>
    </main>
  );
}
