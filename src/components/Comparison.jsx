import { motion } from "framer-motion";
import {
  Check,
  X,
  Zap,
  Clock,
  BarChart3,
  TrendingUp,
  Shield,
  Users,
} from "lucide-react";
import { comparisonData } from "./ComparisonData";

const ComparisonSection = () => {
  const featureIcons = {
    "Data Processing Time": <Clock className="w-4 h-4" />,
    "Error Rate": <Shield className="w-4 h-4" />,
    "Report Generation": <BarChart3 className="w-4 h-4" />,
    "Trend Detection": <TrendingUp className="w-4 h-4" />,
    Scalability: <Users className="w-4 h-4" />,
    "Decision Support": <Zap className="w-4 h-4" />,
  };

  return (
    <section
      id="comparison"
      className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-lime-50 dark:from-emerald-900/20 dark:to-lime-900/20 px-4 py-2 rounded-full mb-4">
            <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
              AI-Powered Analytics
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Transform Your Financial Analysis with{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-lime-600 to-lime-600 bg-clip-text text-transparent">
              AI Automation
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Experience the future of financial analysis. See how our AI-powered
            platform outperforms traditional spreadsheet methods.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Header Card */}
          <div className="bg-gradient-to-r from-emerald-600 to-lime-700 rounded-2xl p-6 md:p-8 text-white mb-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold mb-2">Traditional Methods</h3>
                <p className="text-emerald-100 opacity-90">
                  Manual, time-consuming processes prone to human error
                </p>
              </div>
              <div className="text-center">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-sm font-semibold">VS</span>
                </div>
              </div>
              <div className="text-center md:text-right">
                <h3 className="text-xl font-bold mb-2">AI-Powered Platform</h3>
                <p className="text-emerald-100 opacity-90">
                  Automated, accurate insights in real-time
                </p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-3 text-sm font-semibold bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-b border-gray-200 dark:border-gray-700">
              <div className="p-6 text-gray-700 dark:text-gray-300 flex items-center gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <Zap className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                Feature / Capability
              </div>
              <div className="p-6 text-center bg-gradient-to-b from-green-50 to-white dark:from-green-900/10 dark:to-gray-800 border-l border-r border-gray-200 dark:border-gray-700">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full">
                  <Check className="w-4 h-4" />
                  <span>AI Platform</span>
                </div>
              </div>
              <div className="p-6 text-center bg-gradient-to-b from-red-50 to-white dark:from-red-900/10 dark:to-gray-800">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-400 to-gray-600 text-white px-4 py-2 rounded-full">
                  <X className="w-4 h-4" />
                  <span>Spreadsheet-Based</span>
                </div>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {comparisonData.map((row, i) => (
                <motion.div
                  key={row.feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="grid grid-cols-3 hover:bg-gray-450 dark:hover:bg-gray-750 transition-colors duration-200"
                >
                  {/* Feature */}
                  <div className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-emerald-50 to-lime-50 dark:from-emerald-900/20 dark:to-lime-900/20 rounded-xl">
                      <div className="text-emerald-600 dark:text-emerald-400">
                        {featureIcons[row.feature]}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {row.feature}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {getFeatureDescription(row.feature)}
                      </p>
                    </div>
                  </div>

                  {/* AI Platform */}
                  <div className="p-6 text-center flex flex-col items-center justify-center border-l border-r border-gray-100 dark:border-gray-700 bg-gradient-to-b from-green-50/50 to-transparent dark:from-green-900/5">
                    <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 px-3 py-1.5 rounded-full mb-2">
                      <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {row.automated}
                    </span>
                    <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-2">
                      {getBenefitText(row.feature)}
                    </p>
                  </div>

                  {/* Traditional */}
                  <div className="p-6 text-center flex flex-col items-center justify-center bg-gradient-to-b from-red-50/50 to-transparent dark:from-red-900/5">
                    <div className="inline-flex items-center gap-2 bg-red-100 dark:bg-red-900/30 px-3 py-1.5 rounded-full mb-2">
                      <X className="w-4 h-4 text-red-600 dark:text-red-400" />
                    </div>
                    <span className="font-medium text-gray-600 dark:text-gray-400">
                      {row.traditional}
                    </span>
                    <p className="text-xs text-red-600 dark:text-red-400 font-medium mt-2">
                      {getLimitationText(row.feature)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-t border-gray-200 dark:border-gray-700 p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    Total Time Saved per Month
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Based on average financial team analysis
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      40+ hours
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Traditional Methods
                    </div>
                  </div>
                  <div className="text-2xl text-gray-400">→</div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      Under 1 hour
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      AI Platform
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper functions
const getFeatureDescription = (feature) => {
  const descriptions = {
    "Data Processing Time":
      "Time required to process and analyze financial data",
    "Error Rate": "Frequency of errors in financial calculations and reporting",
    "Report Generation": "Time to create comprehensive financial reports",
    "Trend Detection": "Ability to identify patterns and anomalies in data",
    Scalability: "Capacity to handle growing data volumes and complexity",
    "Decision Support": "Quality of insights for strategic decision-making",
  };
  return descriptions[feature] || "";
};

const getBenefitText = (feature) => {
  const benefits = {
    "Data Processing Time": "Instant analysis",
    "Error Rate": "Near-perfect accuracy",
    "Report Generation": "Real-time reports",
    "Trend Detection": "Proactive alerts",
    Scalability: "Unlimited growth",
    "Decision Support": "Actionable insights",
  };
  return benefits[feature] || "Superior performance";
};

const getLimitationText = (feature) => {
  const limitations = {
    "Data Processing Time": "Manual bottlenecks",
    "Error Rate": "Human error prone",
    "Report Generation": "Time-consuming",
    "Trend Detection": "Reactive only",
    Scalability: "Limited capacity",
    "Decision Support": "Static data only",
  };
  return limitations[feature] || "Traditional limitations";
};

export default ComparisonSection;
