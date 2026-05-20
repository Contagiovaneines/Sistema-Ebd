import clsx from "clsx";

export function Avatar({ name, color, className, src }: { name: string; color?: string; className?: string; src?: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx("size-10 shrink-0 rounded-lg object-cover", className)}
      />
    );
  }

  return (
    <div
      className={clsx("grid size-10 shrink-0 place-items-center rounded-lg text-sm font-extrabold text-[#07090f]", className)}
      style={{ backgroundColor: color || "var(--primary)" }}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
