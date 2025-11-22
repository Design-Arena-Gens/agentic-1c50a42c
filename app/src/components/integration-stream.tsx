import { integrationLogs } from "@/lib/data";
import { SectionCard } from "./section-card";

const SOURCE_LABEL: Record<string, { name: string; color: string }> = {
  github: { name: "GitHub", color: "bg-slate-900" },
  jira: { name: "Jira", color: "bg-blue-600" },
  linear: { name: "Linear", color: "bg-purple-600" },
  figma: { name: "Figma", color: "bg-pink-500" },
  slack: { name: "Slack", color: "bg-violet-500" },
};

const IMPACT_INDICATOR: Record<string, string> = {
  info: "bg-sky-100 text-sky-600 border-sky-200",
  success: "bg-emerald-100 text-emerald-600 border-emerald-200",
  warning: "bg-amber-100 text-amber-600 border-amber-200",
};

export function IntegrationStream() {
  return (
    <SectionCard
      title="Integration stream"
      description="High-signal events piped in from delivery tooling every 15 minutes."
      action={
        <button className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50">
          Configure filters
        </button>
      }
    >
      <ul className="space-y-3">
        {integrationLogs.map((log) => {
          const source = SOURCE_LABEL[log.source];
          return (
            <li
              key={log.id}
              className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white ${source.color}`}
                  >
                    {source.name.slice(0, 2)}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900">{log.title}</h3>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      {source.name} · {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-zinc-500">{log.details}</p>
              </div>
              <span
                className={`inline-flex h-min w-max items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${IMPACT_INDICATOR[log.impact]}`}
              >
                Signal {log.impact}
              </span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
}
