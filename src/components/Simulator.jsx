import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Target,
  Calculator,
} from "lucide-react";
import { useState, useEffect } from "react";

const ScenarioSimulator = ({ onExplain }) => {
  // State for sliders
  const [revenueModifier, setRevenueModifier] = useState(0);
  const [costModifier, setCostModifier] = useState(0);

  // Constants
  const baseRevenue = 6340000;
  const baseExpenses = 4320000;

  // Calculate values
  const calculateValues = () => {
    const revenueChange = revenueModifier / 100;
    const costChange = costModifier / 100;

    const newRevenue = baseRevenue * (1 + revenueChange);
    const newExpenses = baseExpenses * (1 - costChange);
    const newProfit = newRevenue - newExpenses;
    const baseProfit = baseRevenue - baseExpenses;

    let profitChange = 0;
    if (baseProfit !== 0) {
      profitChange = ((newProfit - baseProfit) / baseProfit) * 100;
    }

    return {
      newRevenue,
      newExpenses,
      newProfit,
      profitChange: profitChange.toFixed(1),
    };
  };

  const { newRevenue, newExpenses, newProfit, profitChange } =
    calculateValues();

  const format = (v) => {
    if (isNaN(v)) return "$0.00M";
    return `$${(v / 1000000).toFixed(2)}M`;
  };

  const handleRevenueChange = (value) => {
    setRevenueModifier(parseInt(value));
  };

  const handleCostChange = (value) => {
    setCostModifier(parseInt(value));
  };

  return (
    <section id="simulator" className="py-20 bg-white dark:bg-gray-900">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Financial Scenario Simulator
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Model Financial Scenarios
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Adjust revenue and cost projections to evaluate their impact on
            profitability in real-time.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 md:p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left Column - Controls */}
              <div className="space-y-8">
                {/* Revenue Control */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Revenue Adjustment
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Projected annual revenue change
                        </p>
                      </div>
                    </div>
                    <div
                      className={`text-lg font-bold ${
                        revenueModifier >= 0
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {revenueModifier > 0 ? "+" : ""}
                      {revenueModifier}%
                    </div>
                  </div>

                  <input
                    type="range"
                    min={-20}
                    max={30}
                    step={1}
                    value={revenueModifier}
                    onChange={(e) => handleRevenueChange(e.target.value)}
                    className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-600"
                  />

                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                    <span>-20%</span>
                    <span>0%</span>
                    <span>+30%</span>
                  </div>
                </div>

                {/* Cost Control */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-lime-50 dark:bg-lime-900/30 flex items-center justify-center">
                        <TrendingDown className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Cost Optimization
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Operational cost reduction target
                        </p>
                      </div>
                    </div>
                    <div
                      className={`text-lg font-bold ${
                        costModifier >= 0
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {costModifier > 0 ? "+" : ""}
                      {costModifier}%
                    </div>
                  </div>

                  <input
                    type="range"
                    min={-10}
                    max={25}
                    step={1}
                    value={costModifier}
                    onChange={(e) => handleCostChange(e.target.value)}
                    className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-lime-600"
                  />

                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                    <span>-10%</span>
                    <span>0%</span>
                    <span>+25%</span>
                  </div>
                </div>

                {/* Reset Button */}
                <button
                  onClick={() => {
                    setRevenueModifier(0);
                    setCostModifier(0);
                  }}
                  className="w-full py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
                >
                  Reset to Baseline
                </button>
              </div>

              {/* Right Column - Results */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-gray-500" />
                    Financial Impact Analysis
                  </h3>

                  <div className="space-y-4">
                    {/* Revenue Card */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Projected Revenue
                        </span>
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                          {revenueModifier > 0
                            ? `+${revenueModifier}%`
                            : `${revenueModifier}%`}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {format(newRevenue)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Base: {format(baseRevenue)}
                      </p>
                    </div>

                    {/* Expenses Card */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Projected Expenses
                        </span>
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-lime-50 dark:bg-lime-900/30 text-lime-600 dark:text-lime-400">
                          {costModifier > 0
                            ? `-${costModifier}%`
                            : `${costModifier}%`}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {format(newExpenses)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Base: {format(baseExpenses)}
                      </p>
                    </div>

                    {/* Profit Impact Card */}
                    <div
                      className={`rounded-xl border p-4 ${
                        parseFloat(profitChange) > 0
                          ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                          : parseFloat(profitChange) < 0
                          ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                          : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Net Profit Impact
                        </span>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-gray-500" />
                          <span
                            className={`text-sm font-bold ${
                              parseFloat(profitChange) > 0
                                ? "text-green-600 dark:text-green-400"
                                : parseFloat(profitChange) < 0
                                ? "text-red-600 dark:text-red-400"
                                : "text-gray-600 dark:text-gray-400"
                            }`}
                          >
                            {parseFloat(profitChange) > 0 ? "+" : ""}
                            {profitChange}%
                          </span>
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {format(newProfit)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {parseFloat(profitChange) > 0
                          ? "Positive impact on profitability"
                          : parseFloat(profitChange) < 0
                          ? "Negative impact on profitability"
                          : "No change in profitability"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI Analysis Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    onExplain({
                      revenueModifier,
                      costModifier,
                      profitChange: parseFloat(profitChange),
                    })
                  }
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-medium shadow-md hover:shadow-lg transition-all"
                >
                  Get AI Analysis of This Scenario
                </motion.button>

                {/* Legend */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-center gap-6 text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span>Revenue Change</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-lime-500"></div>
                      <span>Cost Change</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Profit Impact</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              All calculations are performed locally. Your data never leaves
              your browser.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScenarioSimulator;
