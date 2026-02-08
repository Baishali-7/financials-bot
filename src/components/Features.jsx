import { motion } from "framer-motion";
import {
  Bot,
  BarChart3,
  Upload,
  SlidersHorizontal,
  ShieldCheck,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Financial Assistant",
    description:
      "Ask questions in plain language and get instant, clear explanations of your financial data.",
  },
  {
    icon: Upload,
    title: "Smart Data Ingestion",
    description:
      "Upload CSV or Excel files and receive automated analysis with key insights in seconds.",
  },
  {
    icon: BarChart3,
    title: "Dynamic Dashboards",
    description:
      "Interactive charts for revenue, expenses, and cash flow with drill-down capabilities.",
  },
  {
    icon: SlidersHorizontal,
    title: "Scenario Modeling",
    description:
      "Adjust revenue and cost assumptions with sliders to see real-time impact on projections.",
  },
  {
    icon: ShieldCheck,
    title: "Audit-Ready Reports",
    description:
      "Generate compliance-ready financial reports with full data lineage and traceability.",
  },
  {
    icon: Zap,
    title: "Real-Time Alerts",
    description:
      "Get notified instantly when key metrics cross thresholds or anomalies are detected.",
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950"
    >
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3 block">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-lime-600 dark:from-emerald-400 dark:to-lime-400 bg-clip-text text-transparent">
              decode your finances
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            A unified toolkit that turns raw financial data into actionable
            intelligence—no spreadsheet wrangling required.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group hover:border-emerald-500/30 dark:hover:border-emerald-400/30"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4 group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800/30 transition-colors">
                <f.icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
