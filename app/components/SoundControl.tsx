"use client";

import { useState } from "react";

export default function SoundControl() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className="cursor-pointer flex items-center justify-center p-2 rounded-md transition-opacity"
      onClick={() => setIsPlaying(!isPlaying)}
    >
      <div className="flex gap-[3px] h-6 items-end">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`w-[3px] rounded-sm bg-[red] ${
              isPlaying ? "animate-pulse" : ""
            }`}
            style={{
              animationDelay: `${i * 0.55}s`,
              height: isPlaying ? "100%" : "60%",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
