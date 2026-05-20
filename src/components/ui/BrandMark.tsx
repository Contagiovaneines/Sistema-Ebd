import { GraduationCap } from "lucide-react";
import clsx from "clsx";
import { appConfig } from "../../lib/config";

export function BrandMark({ className, iconSize = 19 }: { className?: string; iconSize?: number }) {
  if (appConfig.churchLogoUrl) {
    return (
      <img
        src={appConfig.churchLogoUrl}
        alt={appConfig.churchName}
        className={clsx("shrink-0 rounded-lg object-cover", className)}
      />
    );
  }

  return (
    <div className={clsx("grid shrink-0 place-items-center rounded-lg bg-[var(--primary)] text-[#07090f]", className)}>
      <GraduationCap size={iconSize} />
    </div>
  );
}
