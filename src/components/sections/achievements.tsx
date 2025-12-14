import type { DataType } from "@/lib/data";
import { Section, SectionTitle } from "@/components/ui/section";
import { Star } from "lucide-react";

type AchievementsProps = {
  achievementsData: DataType['achievements'];
};

export function Achievements({ achievementsData }: AchievementsProps) {
  return (
    <Section>
      <SectionTitle icon={achievementsData.icon}>{achievementsData.title}</SectionTitle>
      <ul className="flex flex-col gap-4">
        {achievementsData.items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <Star className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
            <span className="text-muted-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
