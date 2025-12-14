"use client";

import { useState, useEffect } from 'react';

const CursorFollower = () => {
  const [point, setPoint] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handlePointerMove = ({ clientX, clientY }: MouseEvent) => {
      setPoint({ x: clientX, y: clientY });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition duration-300"
      style={{
        background: `radial-gradient(600px at ${point.x}px ${point.y}px, hsla(var(--accent) / 0.15), transparent 80%)`,
      }}
    />
  );
};

export default CursorFollower;
