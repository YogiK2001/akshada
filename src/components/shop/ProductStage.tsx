"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { FrameId } from "@/content/shop";
import { pictureOf } from "@/content/shop";
import { Framed } from "./Framed";

/** The chosen frame, shared by the big picture and the buying panel: choosing Classic puts light on the glass. */
const FrameChoice = createContext<{ frame: FrameId; setFrame: (f: FrameId) => void }>({ frame: "classic", setFrame: () => {} });
export const useFrameChoice = () => useContext(FrameChoice);

export function FrameChoiceProvider({ children }: { children: ReactNode }) {
  const [frame, setFrame] = useState<FrameId>("classic");
  return <FrameChoice value={{ frame, setFrame }}>{children}</FrameChoice>;
}

/** The art, whole and as large as the wall allows, in the chosen frame. */
export function ProductStage({ slug }: { slug: string }) {
  const { frame } = useFrameChoice();
  const { width, height } = pictureOf(slug, "plain");
  const ratio = width / height;
  return (
    <div className="hang w-full">
      <Framed
        slug={slug}
        priority
        glass={frame === "classic"}
        sizes="(min-width: 1024px) 50vw, 84vw"
        className="mx-auto"
        // as wide as the wall allows, and never taller than the screen
        style={{ width: `min(${ratio > 1 ? 88 : 78}cqi, calc((100svh - 232px) * ${ratio.toFixed(3)}))` }}
      />
    </div>
  );
}
