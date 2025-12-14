import type { DataType } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section, SectionTitle } from "@/components/ui/section";

type SkillsProps = {
  skillsData: DataType['skills'];
};

export function Skills({ skillsData }: SkillsProps) {
  return (
    <Section>
      <SectionTitle icon={skillsData.icon}>{skillsData.title}</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillsData.categories.map((category) => (
          <Card key={category.name} className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-accent">{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <Badge key={item} variant="secondary" className="text-sm font-normal">{item}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
