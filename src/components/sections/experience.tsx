import type { DataType } from "@/lib/data";
import { Section, SectionTitle } from "@/components/ui/section";

type ExperienceProps = {
  experienceData: DataType['experience'];
};

export function Experience({ experienceData }: ExperienceProps) {
  return (
    <Section>
      <SectionTitle icon={experienceData.icon}>{experienceData.title}</SectionTitle>
      <div className="relative flex flex-col gap-8 before:absolute before:left-[0.3rem] before:top-2 before:h-full before:w-[2px] before:bg-primary/20">
        {experienceData.items.map((item, index) => (
          <div key={index} className="pl-8 relative">
            <div className="absolute left-0 top-2.5 h-3 w-3 rounded-full bg-primary border-2 border-background"></div>
            <div className="flex flex-col gap-2">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="font-headline text-xl font-bold">{item.role}</h3>
                    <p className="text-sm text-muted-foreground">{item.period}</p>
                </div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <p className="font-medium text-accent">{item.company}</p>
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                </div>
                <ul className="list-disc pl-4 text-muted-foreground space-y-1 mt-2">
                {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                ))}
                </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
