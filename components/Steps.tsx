// Steps — an ordered sequence (a legal route, a process), with numbers or a compact timeline.
// Usage: <Steps items={[{ title: "…", text: "…" }]} />
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";

export type StepItem = { title: string; text: string };

export function Steps({
  items,
  variant = "numbered",
}: {
  items: StepItem[];
  variant?: "numbered" | "timeline";
}) {
  const timeline = variant === "timeline";
  return (
    <ol role={timeline ? "list" : undefined} className="max-w-reading">
      {items.map((item, index) => (
        <li key={item.title} className="group flex gap-4">
          <div aria-hidden="true" className={cn("flex flex-col items-center", timeline && "w-6 shrink-0 pt-2")}>
            <span
              className={cn(
                "shrink-0 rounded-full",
                timeline
                  ? "size-3 bg-primary"
                  : "flex size-10 items-center justify-center border border-primary bg-surface text-lg font-bold text-primary-ink",
              )}
            >
              {!timeline && toPersianDigits(index + 1)}
            </span>
            <span className={cn("w-px flex-1 bg-primary-line group-last:hidden", timeline && "-mb-2")} />
          </div>
          <div className={cn("min-w-0 group-last:pb-0", timeline ? "pb-4" : "pb-8")}>
            <h3 className={cn("font-bold text-ink", timeline ? "text-base leading-snug" : "pt-1 text-lg")}>
              {item.title}
            </h3>
            <p className={cn("text-ink", timeline ? "mt-0.5 leading-relaxed" : "mt-1")}>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
