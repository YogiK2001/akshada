import { kolam } from "@/lib/kolam.mjs";

const shapes = {
  /** one row of dots: under a heading */
  strand: ["#####"],
  /** the small doorstep kolam: empty states */
  step: ["..#..", ".###.", "#####", ".###.", "..#.."],
};

/** A kolam: one line looped round a set of dots, as drawn in rice flour at a doorway. Decorative. */
export function Kolam({ shape = "strand", className = "" }: { shape?: keyof typeof shapes; className?: string }) {
  const k = kolam(shapes[shape]);
  return (
    <svg viewBox={k.box.join(" ")} className={className} aria-hidden="true" focusable="false">
      <path d={k.d} fill="none" stroke="currentColor" strokeWidth={0.14} strokeLinecap="round" />
      {k.dots.map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={0.16} className="fill-kumkum" />
      ))}
    </svg>
  );
}

/** A section heading on the centre line, with its kolam. */
export function Heading({ id, children, className = "" }: { id: string; children: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <h2 id={id} className="text-title text-kumkum">
        {children}
      </h2>
      <Kolam className="mt-4 h-auto w-[104px] text-brass" />
    </div>
  );
}
