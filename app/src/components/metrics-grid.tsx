type Metric = {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaType: "up" | "down" | "steady";
  context: string;
};

const METRICS: Metric[] = [
  {
    id: "velocity",
    label: "Avg build velocity",
    value: "23.4 pts",
    delta: "+2.1",
    deltaType: "up",
    context: " vs trailing 3 sprint trend",
  },
  {
    id: "nps",
    label: "Design partner NPS",
    value: "47",
    delta: "+6",
    deltaType: "up",
    context: " after mobile beta refresh",
  },
  {
    id: "ai",
    label: "Agentic coverage",
    value: "36%",
    delta: "+12",
    deltaType: "up",
    context: " workflows automated across ops",
  },
  {
    id: "ops",
    label: "Operational drag",
    value: "18 hrs",
    delta: "−5",
    deltaType: "down",
    context: " manual rework shaved this week",
  },
];

const DELTA_STYLES: Record<Metric["deltaType"], string> = {
  up: "text-emerald-600",
  down: "text-rose-600",
  steady: "text-zinc-500",
};

const DELTA_ICON: Record<Metric["deltaType"], string> = {
  up: "▲",
  down: "▼",
  steady: "■",
};

export function MetricsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {METRICS.map((metric) => (
        <div
          key={metric.id}
          className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-[0_20px_50px_rgba(17,24,39,0.05)]"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
            {metric.label}
          </p>
          <p className="mt-4 text-3xl font-semibold text-zinc-900">{metric.value}</p>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <span className={DELTA_STYLES[metric.deltaType]}>
              {DELTA_ICON[metric.deltaType]} {metric.delta}
            </span>
            <span className="text-zinc-500">{metric.context}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
