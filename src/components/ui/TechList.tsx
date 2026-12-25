import { uniqueLabels } from "@/lib/projects";

type TechListProps = Readonly<{
  items: readonly string[];
  label: string;
  /** How many leading items are the core stack and get the stronger accent style. */
  coreCount?: number;
}>;

const CORE_CHIP_CLASS_NAME = "border-accent/40 bg-accent/15 text-sky-100";
const SUPPORTING_CHIP_CLASS_NAME = "border-border bg-white/[0.03] text-text-secondary";

export function TechList({ items, label, coreCount = 0 }: TechListProps) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {uniqueLabels(items).map((tech, index) => (
        <li
          key={tech}
          className={`mono rounded-full border px-3 py-1 text-xs leading-5 ${
            index < coreCount ? CORE_CHIP_CLASS_NAME : SUPPORTING_CHIP_CLASS_NAME
          }`}
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
