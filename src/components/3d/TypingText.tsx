"use client";

import { Typewriter } from "react-simple-typewriter";

export default function TypingText() {
  return (
    <p className="mt-5 font-mono text-sm uppercase tracking-[0.24em] text-sky-800 dark:text-cyan-200/85 md:text-base">
      <Typewriter
        words={[
          "AI and Data Science Learner",
          "Prompt Engineering Focus",
          "Building Clean Digital Work",
        ]}
        loop
        cursor
      />
    </p>
  );
}
