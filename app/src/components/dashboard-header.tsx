import { initiatives } from "@/lib/data";

const STATUS_COLORS: Record<string, string> = {
  "on-track": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "at-risk": "bg-amber-100 text-amber-700 border-amber-200",
  "off-track": "bg-rose-100 text-rose-700 border-rose-200",
};

export function DashboardHeader() {
  const activeCount = initiatives.filter((item) => item.status !== "off-track");

  return (
    <header className="flex flex-col gap-8 rounded-4xl border border-zinc-200 bg-white p-8 shadow-[0_30px_120px_rgba(17,14,48,0.08)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">
            Venture Ops · Control Tower
          </p>
          <h1 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
            Multi-track launch orchestration
          </h1>
          <p className="max-w-2xl text-sm text-zinc-500 sm:text-base">
            Align strategy, execution, and insights across product, design, and revenue teams.
            This workspace surfaces the operative narrative for the Q3 launch wave.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-white lg:self-end">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          Live sync enabled
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Focus</p>
          <h3 className="mt-3 text-2xl font-semibold text-zinc-900">Q3 Launch Readiness</h3>
          <p className="mt-2 text-sm text-zinc-500">
            4 execution streams, 2 enablement tracks, 1 shared runway.
          </p>
        </div>
        <div className="rounded-3xl border border-zinc-200 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Initiatives</p>
          <h3 className="mt-3 flex items-baseline gap-2 text-2xl font-semibold text-zinc-900">
            {initiatives.length}
            <span className="text-xs font-medium uppercase text-zinc-400">
              active · {activeCount.length} synchronized
            </span>
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {initiatives.map((initiative) => (
              <span
                key={initiative.id}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium ${STATUS_COLORS[initiative.status]}`}
              >
                <span className="h-2 w-2 rounded-full bg-current opacity-70" />
                {initiative.name}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-zinc-200 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Decision window</p>
          <h3 className="mt-3 text-2xl font-semibold text-zinc-900">7 days</h3>
          <p className="mt-2 text-sm text-zinc-500">
            Next exec sync scheduled for Aug 14 · Prep deck auto-curated nightly.
          </p>
        </div>
        <div className="rounded-3xl border border-zinc-200 bg-white p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Ops guardrail</p>
          <h3 className="mt-3 text-2xl font-semibold text-zinc-900">82% healthy</h3>
          <p className="mt-2 text-sm text-zinc-500">
            Risk posture recalculated 45 minutes ago based on latest integrations.
          </p>
        </div>
      </div>
    </header>
  );
}
