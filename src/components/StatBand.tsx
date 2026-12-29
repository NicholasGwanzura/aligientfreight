import { cn } from "@/lib/utils";

interface Stat {
  value: React.ReactNode;
  label: string;
}

/** Left-aligned figures split by hairlines: 2x2 on phones, four across on desktop. */
export default function StatBand({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-y-8 lg:grid-cols-4", className)}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-0 flex-col border-l border-[#DCE6EC] pl-4 pr-3 odd:border-l-0 odd:pl-0 lg:pl-5 lg:[&:nth-child(3)]:border-l lg:[&:nth-child(3)]:pl-5"
        >
          <dt className="order-2 mt-1 text-[15px] leading-snug text-[#526c7e]">{stat.label}</dt>
          <dd className="order-1 font-heading text-3xl font-bold leading-tight tabular-nums text-foreground sm:text-4xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
