import type { DataType } from "@/lib/data";
import { Section, SectionTitle } from "@/components/ui/section";
import { Check } from "lucide-react";

type CertificationsProps = {
  certificationsData: DataType['certifications'];
};

export function Certifications({ certificationsData }: CertificationsProps) {
  return (
    <Section>
      <SectionTitle icon={certificationsData.icon}>{certificationsData.title}</SectionTitle>
      <ul className="flex flex-col gap-4">
        {certificationsData.items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
            <span className="text-muted-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
