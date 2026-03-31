"use client";

import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed w-40 h-40 pointer-events-none rounded-full blur-3xl opacity-30 bg-purple-500 z-50"
      style={{ left: pos.x - 80, top: pos.y - 80 }}
    />
  );
}