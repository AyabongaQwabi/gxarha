import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  title,
  subtitle,
  className,
  action,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", className)}>
      <div className="flex items-center justify-center gap-4">
        <span className="hidden h-px flex-1 bg-gxarha-red/40 sm:block" />
        <Crown className="h-5 w-5 text-gxarha-red" aria-hidden />
        <h2 className="section-title text-center text-2xl tracking-[0.15em] text-white md:text-3xl">
          {title}
        </h2>
        <Crown className="h-5 w-5 text-gxarha-red" aria-hidden />
        <span className="hidden h-px flex-1 bg-gxarha-red/40 sm:block" />
      </div>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-gxarha-muted">
          {subtitle}
        </p>
      )}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

interface MediaSectionHeaderProps {
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export function MediaSectionHeader({
  title,
  viewAllHref,
  viewAllLabel = "View All",
}: MediaSectionHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <h2 className="section-title text-lg tracking-widest text-gxarha-red md:text-xl">
        {title}
      </h2>
      {viewAllHref && (
        <a
          href={viewAllHref}
          className="cursor-pointer text-xs font-bold uppercase tracking-widest text-gxarha-red transition-colors duration-200 hover:text-white"
        >
          {viewAllLabel} →
        </a>
      )}
    </div>
  );
}
