"use client";

import { cn } from "@/lib/utils";

type GlitchTextProps = {
  children: React.ReactNode;
  className?: string;
};

const GlitchText = ({ children, className }: GlitchTextProps) => {
  const text = children?.toString() || '';
  return (
    <span className={cn("glitch-text", className)} data-text={text}>
      {children}
    </span>
  );
};

export default GlitchText;
