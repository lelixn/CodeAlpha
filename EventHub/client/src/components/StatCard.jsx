import { motion } from "framer-motion";

const StatCard = ({ title, value, icon: Icon, color = "indigo" }) => {
  const colorMap = {
    indigo: {
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
      text: "text-indigo-400",
      glow: "from-indigo-500/5 to-transparent"
    },
    violet: {
      bg: "bg-violet-500/10",
      border: "border-violet-500/20",
      text: "text-violet-400",
      glow: "from-violet-500/5 to-transparent"
    },
    emerald: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      text: "text-emerald-400",
      glow: "from-emerald-500/5 to-transparent"
    },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative bg-[#131B2E] border ${c.border} rounded-2xl p-6 overflow-hidden`}
    >
      {/* Background gradient glow */}
      <div className={`absolute inset-0 bg-gradient-to-br ${c.glow} pointer-events-none`} />

      <div className="relative">
        {Icon && (
          <div className={`inline-flex p-2.5 rounded-xl ${c.bg} mb-4`}>
            <Icon size={22} className={c.text} />
          </div>
        )}
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          {title}
        </p>
        <p className={`text-5xl font-black mt-2 ${c.text}`}>
          {value ?? "—"}
        </p>
      </div>
    </motion.div>
  );
};

export default StatCard;