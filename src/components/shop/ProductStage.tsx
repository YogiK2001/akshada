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

/** The art, whole and as large as the screen allows, in the chosen frame, standing on the stone shelf. */
export function ProductStage({ slug }: { slug: string }) {
  const { frame } = useFrameChoice();
  const { width, height } = pictureOf(slug, "plain");
  const ratio = width / height;
  return (
    <div className="stage w-full">
      <div className="hang px-5 sm:px-10">
        <Framed
          slug={slug}
          priority
          glass={frame === "classic"}
          sizes="(min-width: 1024px) 50vw, 84vw"
          className="stand mx-auto"
          // as wide as the wall allows, and never taller than the screen
          style={{ width: `min(${ratio > 1 ? 90 : 76}cqi, calc((100svh - 264px) * ${ratio.toFixed(3)}))` }}
        />
      </div>
      <div className="stage-shelf" aria-hidden="true" />
    </div>
  );
}
