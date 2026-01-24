import clsx from "clsx";

const styles: Record<string, string> = {
  green: "bg-emerald-100 text-emerald-700",
  yellow: "bg-amber-100 text-amber-700",
  red: "bg-rose-100 text-rose-700",
  blue: "bg-sky-100 text-sky-700",
};

export function StatusPill({
  label,
  tone = "blue",
}: {
  label: string;
  tone?: "green" | "yellow" | "red" | "blue";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        styles[tone]
      )}
    >
      {label}
    </span>
  );
}
