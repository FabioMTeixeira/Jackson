import { BUSINESS } from "@/lib/business-data";

export function Footer() {
  return (
    <footer className="bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-semibold text-foreground">{BUSINESS.name}</span>
          <span className="mx-2 text-border">|</span>
          <span>{BUSINESS.address.full}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono">
          <span>{BUSINESS.hoursShort}</span>
          <span className="text-primary tabular-nums">
            {BUSINESS.phoneDisplay}
          </span>
        </div>
      </div>
    </footer>
  );
}
