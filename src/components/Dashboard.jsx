import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Mock data (you'll need to define these or import from your actual source)
const monthlyData = [
  { month: "Jan", revenue: 120000, expenses: 95000, cashFlow: 25000 },
  { month: "Feb", revenue: 145000, expenses: 110000, cashFlow: 35000 },
  { month: "Mar", revenue: 180000, expenses: 135000, cashFlow: 45000 },
  { month: "Apr", revenue: 165000, expenses: 125000, cashFlow: 40000 },
  { month: "May", revenue: 195000, expenses: 140000, cashFlow: 55000 },
  { month: "Jun", revenue: 210000, expenses: 155000, cashFlow: 55000 },
];

const quarterlyData = [
  { month: "Q1", revenue: 445000, expenses: 340000, cashFlow: 105000 },
  { month: "Q2", revenue: 570000, expenses: 420000, cashFlow: 150000 },
  { month: "Q3", revenue: 520000, expenses: 380000, cashFlow: 140000 },
  { month: "Q4", revenue: 610000, expenses: 420000, cashFlow: 190000 },
];

const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const FinancialDashboard = ({
  revenueModifier = 0,
  costModifier = 0,
  onChartClick,
}) => {
  const [view, setView] = useState("monthly");

  const baseData = view === "monthly" ? monthlyData : quarterlyData;
  const data = baseData.map((d) => ({
    ...d,
    revenue: Math.round(d.revenue * (1 + revenueModifier / 100)),
    expenses: Math.round(d.expenses * (1 - costModifier / 100)),
    cashFlow: Math.round(
      d.revenue * (1 + revenueModifier / 100) -
        d.expenses * (1 - costModifier / 100)
    ),
  }));

  const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
  const totalExpenses = data.reduce((s, d) => s + d.expenses, 0);
  const totalCashFlow = data.reduce((s, d) => s + d.cashFlow, 0);
  const margin = (
    ((totalRevenue - totalExpenses) / totalRevenue) *
    100
  ).toFixed(1);

  const metrics = [
    {
      label: "Total Revenue",
      value: formatCurrency(totalRevenue),
      change: "+12.4%",
      positive: true,
    },
    {
      label: "Total Expenses",
      value: formatCurrency(totalExpenses),
      change: "+8.2%",
      positive: false,
    },
    {
      label: "Net Cash Flow",
      value: formatCurrency(totalCashFlow),
      change: "+15.8%",
      positive: true,
    },
    {
      label: "Profit Margin",
      value: `${margin}%`,
      change: "+2.7pp",
      positive: true,
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null;
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3 text-xs">
        <p className="font-medium text-gray-900 dark:text-white mb-1">
          {label}
        </p>
        {payload.map((p, index) => (
          <p key={index} className="text-gray-700 dark:text-gray-300">
            {p.name}: {formatCurrency(p.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <section id="dashboard" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Interactive{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">
              Dashboard
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Click any chart to get the bot's analysis. Toggle between monthly
            and quarterly views.
          </p>
        </motion.div>

        {/* View toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-xl bg-gray-100 dark:bg-gray-800 p-1 gap-1">
            {["monthly", "quarterly"].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  view === v
                    ? "bg-emerald-600 text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {metrics.map((m) => (
            <motion.div
              key={m.label}
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 md:p-5"
            >
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                {m.label}
              </p>
              <p className="text-xl md:text-2xl font-bold font-mono text-gray-900 dark:text-white">
                {m.value}
              </p>
              <p
                className={`text-xs font-medium mt-1 ${
                  m.positive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {m.change}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-500 transition-colors"
            onClick={() => onChartClick?.("Summarize financial performance")}
          >
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Revenue vs Expenses
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7eb"
                  strokeOpacity={0.5}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                  tickLine={false}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  fill="url(#revGrad)"
                  strokeWidth={2}
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="#ef4444"
                  fill="url(#expGrad)"
                  strokeWidth={2}
                  name="Expenses"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-500 transition-colors"
            onClick={() => onChartClick?.("Explain cash flow health")}
          >
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              Cash Flow
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7eb"
                  strokeOpacity={0.5}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  axisLine={{ stroke: "#e5e7eb" }}
                  tickLine={false}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="cashFlow"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                  name="Cash Flow"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialDashboard;
