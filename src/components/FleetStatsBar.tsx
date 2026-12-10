import { t } from "@/lib/i18n";
import StatCounter from "@/components/StatCounter";
import { fleetStats } from "@/lib/company";

interface FleetStatsBarProps {
  className?: string;
}

const FleetStatsBar = ({ className = "" }: FleetStatsBarProps) => (
  <div className={`grid grid-cols-2 gap-6 rounded-xl bg-primary p-6 md:grid-cols-4 md:p-10 ${className}`.trim()}>
    {fleetStats.map((stat) => (
      <StatCounter key={stat.label} value={stat.value} suffix={t(stat.suffix)} label={t(stat.label)} />
    ))}
  </div>
);

export default FleetStatsBar;