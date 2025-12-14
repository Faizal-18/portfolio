import type { DataType } from "@/lib/data";
import GlitchText from "@/components/ui/glitch-text";
import { Section, SectionTitle } from "@/components/ui/section";

type HeroProps = {
  heroData: DataType['hero'];
  profileData: DataType['profile'];
};

export function Hero({ heroData, profileData }: HeroProps) {
  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">
          <GlitchText>
            {heroData.name}
          </GlitchText>
        </h1>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted-foreground">
          {heroData.contact.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      
      <Section>
        <SectionTitle icon={profileData.icon}>{profileData.title}</SectionTitle>
        <p className="text-muted-foreground text-lg leading-relaxed">
            {profileData.description}
        </p>
      </Section>
    </section>
  );
}
