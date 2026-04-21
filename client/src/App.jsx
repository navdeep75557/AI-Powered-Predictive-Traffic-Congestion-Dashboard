import { motion } from "framer-motion";
import { Activity, AlertTriangle, BrainCircuit, RefreshCw, Route } from "lucide-react";
import { useTrafficData } from "./hooks/useTrafficData";
import { InsightList } from "./components/InsightList";
import { StatCard } from "./components/StatCard";
import { TrafficMap } from "./components/TrafficMap";

const pulseVariants = {
  initial: { opacity: 0, y: 18 },
  animate: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5 }
  })
};

function App() {
  const { data, stats, loading, error, refresh } = useTrafficData();

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-neon/10 blur-3xl" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-ember/10 blur-3xl" />

      <main className="relative mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <motion.section
          initial="initial"
          animate="animate"
          className="rounded-[36px] border border-white/10 bg-white/[0.05] p-6 shadow-glow backdrop-blur-2xl"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <motion.p custom={0.1} variants={pulseVariants} className="text-sm uppercase tracking-[0.32em] text-neon">
                Urban Intelligence Command
              </motion.p>
              <motion.h1
                custom={0.2}
                variants={pulseVariants}
                className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl"
              >
                AI-Powered Predictive Traffic Congestion Dashboard
              </motion.h1>
              <motion.p custom={0.3} variants={pulseVariants} className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                Anticipate congestion before it happens with simulated live telemetry, anomaly-aware prediction logic,
                and a visually ranked map of emerging hotspots.
              </motion.p>
            </div>

            <motion.div
              custom={0.4}
              variants={pulseVariants}
              className="flex flex-wrap items-center gap-3"
            >
              <button
                onClick={refresh}
                className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-sm font-semibold text-neon transition hover:bg-neon/20"
              >
                <RefreshCw size={16} />
                Refresh Feed
              </button>
              <div className="rounded-full border border-white/10 bg-slate-950/45 px-4 py-2 text-sm text-slate-300">
                {loading ? "Updating traffic model..." : `Updated ${new Date(data?.generatedAt || Date.now()).toLocaleTimeString()}`}
              </div>
            </motion.div>
          </div>
        </motion.section>

        {error ? (
          <div className="mt-6 rounded-3xl border border-rose-500/30 bg-rose-500/10 p-5 text-rose-100">
            {error}
          </div>
        ) : null}

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Average Speed" value={stats.averageSpeed} suffix="km/h" accent="text-neon" />
          <StatCard label="Tracked Vehicles" value={stats.totalVehicles} accent="text-white" />
          <StatCard label="Active Alerts" value={stats.activeAlerts} accent="text-danger" />
          <StatCard label="Road Segments" value={data?.totalRoads || 0} accent="text-amber-300" />
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricHighlight
                icon={Route}
                title="Road Network Coverage"
                description="Simulated arterial corridors and urban junctions update every 12 seconds."
              />
              <MetricHighlight
                icon={Activity}
                title="Live Density Analysis"
                description="Density and speed loss are fused into a corridor-level congestion score."
              />
              <MetricHighlight
                icon={BrainCircuit}
                title="AI Prediction Layer"
                description="The engine flags likely hotspots 15-30 minutes ahead with confidence scoring."
              />
            </div>

            <TrafficMap roads={data?.roads || []} />

            <PredictionStrip roads={data?.roads || []} />
          </div>

          <div className="space-y-6">
            <InsightList title="Top Congested Areas" items={data?.topCongestedAreas || []} />
            <InsightList title="Predicted Hotspots" items={data?.predictedHotspots || []} type="prediction" />
          </div>
        </section>
      </main>
    </div>
  );
}

const MetricHighlight = ({ icon: Icon, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-[28px] border border-white/10 bg-white/[0.05] p-5 shadow-glow backdrop-blur-xl"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-neon">
      <Icon size={22} />
    </div>
    <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm text-slate-400">{description}</p>
  </motion.div>
);

const statusPill = {
  smooth: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  moderate: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  heavy: "border-rose-400/25 bg-rose-400/10 text-rose-200"
};

const PredictionStrip = ({ roads }) => (
  <div className="rounded-[30px] border border-white/10 bg-white/[0.05] p-5 shadow-glow backdrop-blur-xl">
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-danger/15 text-danger">
        <AlertTriangle size={20} />
      </div>
      <div>
        <h3 className="font-display text-xl font-semibold text-white">Prediction Output</h3>
        <p className="text-sm text-slate-400">Structured AI responses for the next 15-30 minute traffic window.</p>
      </div>
    </div>

    <div className="mt-5 grid gap-4 lg:grid-cols-2">
      {roads.slice(0, 4).map((road) => (
        <div key={road.roadId} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-semibold text-white">{road.prediction.location}</p>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusPill[road.prediction.predicted_status]}`}>
              {road.prediction.predicted_status}
            </span>
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap text-xs leading-6 text-slate-300">{`{
  "location": "${road.prediction.location}",
  "current_status": "${road.prediction.current_status}",
  "predicted_status": "${road.prediction.predicted_status}",
  "confidence": "${road.prediction.confidence}",
  "reason": "${road.prediction.reason}"
}`}</pre>
        </div>
      ))}
    </div>
  </div>
);

export default App;
