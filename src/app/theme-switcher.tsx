"use client";

import { useState, useEffect, createContext, useContext, useCallback } from "react";

const presets = [
  { name: "Coral", color: "#F56C57" },
  { name: "Sage", color: "#8FBC8F" },
  { name: "Sky", color: "#87CEEB" },
  { name: "Lavender", color: "#B8A9E8" },
  { name: "Peach", color: "#FFCBA4" },
  { name: "Rose", color: "#E8A0BF" },
  { name: "Mint", color: "#A8E6CF" },
  { name: "Sand", color: "#E8D5B7" },
];

const BgContext = createContext<{
  bg: string;
  setBg: (c: string) => void;
}>({ bg: presets[0].color, setBg: () => {} });

export function useBackground() {
  return useContext(BgContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [bg, setBgRaw] = useState(presets[0].color);

  const setBg = useCallback((c: string) => {
    setBgRaw(c);
    document.documentElement.style.setProperty("--nb-coral", c);
    document.body.style.background = c;
    try {
      localStorage.setItem("nb-bg", c);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nb-bg");
      if (saved) setBg(saved);
    } catch {}
  }, [setBg]);

  return (
    <BgContext.Provider value={{ bg, setBg }}>{children}</BgContext.Provider>
  );
}

export default function ThemeSwitcher() {
  const { bg, setBg } = useBackground();

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {presets.map((p) => {
        const selected = bg === p.color;
        return (
          <button
            key={p.name}
            onClick={() => setBg(p.color)}
            className="flex flex-col items-center gap-1 group"
          >
            <span
              className="w-12 h-12 rounded-[14px] border-ink flex items-center justify-center transition-all duration-200"
              style={{
                background: p.color,
                borderWidth: selected ? 4 : 3,
                borderStyle: "solid",
                borderColor: "#111111",
                boxShadow: selected ? "3px 3px 0 #111111" : "none",
              }}
            >
              {selected && (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
            <span
              className="text-[11px] transition-all duration-200"
              style={{
                fontWeight: selected ? 800 : 600,
                color: selected
                  ? "#111111"
                  : "rgba(17, 17, 17, 0.55)",
              }}
            >
              {p.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
