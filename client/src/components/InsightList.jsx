import { motion } from "framer-motion";

const statusStyles = {
  smooth: "bg-emerald-400/15 text-emerald-300",
  moderate: "bg-amber-400/15 text-amber-200",
  heavy: "bg-rose-400/15 text-rose-200"
};

export const InsightList = ({ title, items, type = "congestion" }) => (
  <motion.div
    initial={{ opacity: 0, x: 16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-glow backdrop-blur-xl"
  >
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
        {items.length} tracked
      </span>
    </div>

    <div className="space-y-3">
      {items.map((item, index) => {
        const state = type === "prediction" ? item.predicted_status : item.congestionLevel;
        const label = item.roadName || item.location;

        return (
          <div
            key={label}
            className="rounded-2xl border border-white/8 bg-slate-950/35 p-4 transition hover:border-neon/30 hover:bg-slate-950/55"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Rank {index + 1}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{label}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[state]}`}>
                {state}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-300">
              {type === "prediction"
                ? `${Math.round(item.confidence * 100)}% confidence`
                : `${item.vehicleCount} vehicles • ${item.averageSpeed} km/h`}
            </p>
            <p className="mt-2 text-sm text-slate-400">{item.reason || item.corridor}</p>
          </div>
        );
      })}
    </div>
  </motion.div>
);
