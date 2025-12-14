"use client";

import React, { useEffect, useState } from 'react';
import { FileCode, FlaskRound, GitMerge, Database, Code, BrainCircuit, BarChart } from "lucide-react";

const logos = [
  { icon: FileCode, style: { top: '15%', left: '10%' } },
  { icon: FlaskRound, style: { top: '30%', left: '85%' } },
  { icon: GitMerge, style: { top: '50%', left: '25%' } },
  { icon: Database, style: { top: '70%', left: '70%' } },
  { icon: Code, style: { top: '85%', left: '15%' } },
  { icon: BrainCircuit, style: { top: '5%', left: '50%' } },
  { icon: BarChart, style: { top: '60%', left: '90%' } },
  { icon: Code, style: { top: '40%', left: '5%' } },
  { icon: Database, style: { top: '90%', left: '50%' } },
  { icon: FileCode, style: { top: '25%', left: '30%' } },
];

export function BackgroundLogos() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
      {logos.map((logo, index) => {
        const Icon = logo.icon;
        return (
          <div
            key={index}
            className="absolute tech-logo"
            style={logo.style}
          >
            <Icon className="w-12 h-12 text-primary/10" />
          </div>
        );
      })}
    </div>
  );
}
