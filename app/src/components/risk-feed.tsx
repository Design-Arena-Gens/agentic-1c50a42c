import { riskAlerts } from "@/lib/data";
import { SectionCard } from "./section-card";

const SEVERITY_STYLES: Record<string, string> = {
  high: "border-rose-200 bg-rose-50 text-rose-700",
  medium: "border-amber-200 bg-amber-50 text-amber-700",
  low: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export function RiskFeed() {
  return (
    <SectionCard
      title="Risk console"
      description="Signals escalated from integrations, curated with mitigation guidance."
    >
      <ul className="space-y-3">
        {riskAlerts.map((alert) => (
          <li
            key={alert.id}
            className="rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-sm font-semibold text-zinc-900">{alert.title}</h3>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${SEVERITY_STYLES[alert.severity]}`}
              >
                {alert.severity} severity
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-500">{alert.description}</p>
            <div className="mt-3 flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
              <p>
                Recommendation ·{" "}
                <span className="font-medium text-zinc-700">{alert.recommendation}</span>
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-medium text-zinc-600">
                Owner · {alert.owner}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
