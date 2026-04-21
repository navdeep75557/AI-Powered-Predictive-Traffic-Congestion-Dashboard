import { motion } from "framer-motion";

export const StatCard = ({ label, value, accent, suffix = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45 }}
    className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-glow backdrop-blur-xl"
  >
    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{label}</p>
    <div className="mt-4 flex items-end gap-2">
      <span className={`font-display text-4xl font-bold ${accent}`}>{value}</span>
      <span className="pb-1 text-sm text-slate-400">{suffix}</span>
    </div>
  </motion.div>
);
