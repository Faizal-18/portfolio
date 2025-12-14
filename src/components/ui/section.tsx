import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

type SectionProps = {
  className?: string;
  children: React.ReactNode;
};

export function Section({ className, children }: SectionProps) {
  return (
    <section className={cn("flex flex-col gap-8", className)}>
      {children}
    </section>
  );
}

type SectionTitleProps = {
  className?: string;
  children: React.ReactNode;
  icon: LucideIcon;
};

export function SectionTitle({ className, children, icon: Icon }: SectionTitleProps) {
    return (
        <div className="flex items-center gap-3">
            <Icon className="w-8 h-8 text-primary" />
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-foreground">
                {children}
            </h2>
        </div>
    );
}
