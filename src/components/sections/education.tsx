import type { DataType } from "@/lib/data";
import { Section, SectionTitle } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type EducationProps = {
  educationData: DataType['education'];
};

export function Education({ educationData }: EducationProps) {
  return (
    <Section>
      <SectionTitle icon={educationData.icon}>{educationData.title}</SectionTitle>
      <div>
        {educationData.items.map((item, index) => (
          <Card key={index} className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:justify-between gap-2">
                <CardTitle className="text-xl font-headline font-bold">{item.institution}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.period}</p>
              </div>
              <div className="flex flex-col md:flex-row md:justify-between gap-2">
                <CardDescription className="text-base text-accent">{item.degree}</CardDescription>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
