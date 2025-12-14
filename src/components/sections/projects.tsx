import type { DataType } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionTitle } from "@/components/ui/section";

type ProjectsProps = {
  projectsData: DataType['projects'];
};

export function Projects({ projectsData }: ProjectsProps) {
  return (
    <Section>
      <SectionTitle icon={projectsData.icon}>{projectsData.title}</SectionTitle>
      <Accordion type="single" collapsible className="w-full">
        {projectsData.items.map((project, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-lg font-headline font-medium hover:text-accent">
              {project.title}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="flex flex-col gap-2 pl-4 list-disc text-muted-foreground">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
