import StatCard, { type StatCardProps } from './StatCard';

interface KpiRowProps {
  stats: StatCardProps[];
}

const MAX_STATS = 4;

/**
 * Enforces the KPI-density rule structurally: a workspace page header
 * should orient the user with a handful of numbers, not a wall of them.
 * If a page passes more than 4, we cap it here and warn in dev — better
 * to catch "just one more stat card" creep at review time than have it
 * silently reintroduce the overwhelming-dashboard problem.
 */
export default function KpiRow({ stats }: KpiRowProps) {
  if (import.meta.env.DEV && stats.length > MAX_STATS) {
    // eslint-disable-next-line no-console
    console.warn(
      `[KpiRow] Received ${stats.length} stats; only showing the first ${MAX_STATS}. ` +
        `Keep the top-level KPI row focused — move extra metrics into a detail view or the Analytics dashboard.`
    );
  }

  const visibleStats = stats.slice(0, MAX_STATS);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {visibleStats.map((stat, i) => (
        <StatCard key={`${stat.label}-${i}`} {...stat} />
      ))}
    </div>
  );
}
