export const monthlyData = [
  { month: "Jan", revenue: 420000, expenses: 310000, cashFlow: 110000 },
  { month: "Feb", revenue: 450000, expenses: 320000, cashFlow: 130000 },
  { month: "Mar", revenue: 480000, expenses: 335000, cashFlow: 145000 },
  { month: "Apr", revenue: 460000, expenses: 350000, cashFlow: 110000 },
  { month: "May", revenue: 510000, expenses: 340000, cashFlow: 170000 },
  { month: "Jun", revenue: 530000, expenses: 360000, cashFlow: 170000 },
  { month: "Jul", revenue: 490000, expenses: 370000, cashFlow: 120000 },
  { month: "Aug", revenue: 550000, expenses: 355000, cashFlow: 195000 },
  { month: "Sep", revenue: 580000, expenses: 380000, cashFlow: 200000 },
  { month: "Oct", revenue: 600000, expenses: 390000, cashFlow: 210000 },
  { month: "Nov", revenue: 620000, expenses: 400000, cashFlow: 220000 },
  { month: "Dec", revenue: 650000, expenses: 410000, cashFlow: 240000 },
];

export const quarterlyData = [
  { month: "Q1", revenue: 1350000, expenses: 965000, cashFlow: 385000 },
  { month: "Q2", revenue: 1500000, expenses: 1050000, cashFlow: 450000 },
  { month: "Q3", revenue: 1620000, expenses: 1105000, cashFlow: 515000 },
  { month: "Q4", revenue: 1870000, expenses: 1200000, cashFlow: 670000 },
];

export const formatCurrency = (value) => {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value}`;
};

export const comparisonData = [
  {
    feature: "Data Processing Time",
    automated: "Under 30 seconds",
    traditional: "4–8 hours",
  },
  { feature: "Error Rate", automated: "< 0.1%", traditional: "5–15%" },
  {
    feature: "Report Generation",
    automated: "Instant",
    traditional: "1–2 days",
  },
  {
    feature: "Trend Detection",
    automated: "Real-time AI",
    traditional: "Manual review",
  },
  {
    feature: "Scalability",
    automated: "Unlimited datasets",
    traditional: "Limited by team",
  },
  {
    feature: "Decision Support",
    automated: "Contextual recommendations",
    traditional: "Static charts",
  },
];

export const suggestedQuestions = [
  "Summarize financial performance",
  "Why did expenses increase?",
  "Explain cash flow health",
  "What's the profit margin trend?",
  "Compare Q3 vs Q4 results",
  "Identify top cost drivers",
];

export const generateBotResponse = (question) => {
  const q = question.toLowerCase();

  if (
    q.includes("summarize") ||
    q.includes("performance") ||
    q.includes("overview")
  ) {
    return `**Financial Performance Summary**\n\nYour company generated **$6.34M in total revenue** this fiscal year, a **12.4% increase** year-over-year. Here are the key highlights:\n\n- **Revenue growth** has been consistent, with strongest performance in Q4 ($1.87M)\n- **Total expenses** reached $4.32M, growing at 8.2% — slower than revenue, which is positive\n- **Net profit margin** improved from 29.1% to 31.8%\n- **Cash flow** remained healthy at $2.02M, providing a solid runway\n\nOverall, the business is scaling efficiently with expanding margins. The Q4 surge suggests strong seasonal demand or successful growth initiatives.`;
  }

  if (q.includes("expense") || q.includes("cost") || q.includes("spending")) {
    return `**Expense Analysis**\n\nTotal expenses increased by **8.2% year-over-year** to $4.32M. Here's what drove the increase:\n\n- **Operational costs** rose 6.5%, primarily from infrastructure scaling\n- **Personnel expenses** increased 11.3% due to new hires in Q2 and Q3\n- **Marketing spend** grew 14.2%, correlating with the revenue acceleration in Q4\n\nThe good news: expense growth (8.2%) is well below revenue growth (12.4%), meaning your **operating leverage is improving**. Each dollar spent is generating more revenue than before.\n\nRecommendation: Monitor personnel costs as they represent the largest growth category.`;
  }

  if (
    q.includes("cash flow") ||
    q.includes("cashflow") ||
    q.includes("liquidity")
  ) {
    return `**Cash Flow Health Assessment**\n\nYour cash flow position is **strong and improving**:\n\n- **Total operating cash flow**: $2.02M (up 15.8% YoY)\n- **Cash flow margin**: 31.8% of revenue\n- **Monthly trend**: Consistently positive, with no negative months\n- **Peak month**: December at $240K\n\nThe steady upward trajectory indicates healthy collections and controlled spending. Your **cash conversion cycle** appears efficient.\n\nWith this cash position, you have approximately **5.6 months of operating runway** without any additional revenue — a healthy buffer for a growth-stage business.`;
  }

  if (q.includes("profit") || q.includes("margin")) {
    return `**Profit Margin Analysis**\n\nYour margins have shown consistent improvement throughout the year:\n\n- **Gross margin**: Averaged 31.8%, up from 29.1% last year\n- **Best quarter**: Q4 at 35.8% margin\n- **Worst quarter**: Q1 at 28.5% — typical seasonal pattern\n\nThe **2.7 percentage point improvement** in margin translates to approximately **$171K in additional profit** compared to last year's rates.\n\nKey drivers of margin expansion:\n1. Revenue growing faster than costs (operating leverage)\n2. Improved operational efficiency in H2\n3. Better pricing on renewed contracts`;
  }

  if (
    q.includes("q3") ||
    q.includes("q4") ||
    q.includes("quarter") ||
    q.includes("compare")
  ) {
    return `**Q3 vs Q4 Comparison**\n\n| Metric | Q3 | Q4 | Change |\n|--------|-----|-----|--------|\n| Revenue | $1.62M | $1.87M | +15.4% |\n| Expenses | $1.11M | $1.20M | +8.6% |\n| Cash Flow | $515K | $670K | +30.1% |\n| Margin | 31.8% | 35.8% | +4.0pp |\n\nQ4 was your **strongest quarter** with significant acceleration across all metrics. The 15.4% revenue jump paired with only 8.6% expense growth created a **30.1% improvement in cash flow**.\n\nThis suggests strong end-of-year demand and effective cost management during the growth period.`;
  }

  if (q.includes("cost driver") || q.includes("top cost")) {
    return `**Top Cost Drivers Analysis**\n\nYour expenses break down into these primary categories:\n\n1. **Personnel & Salaries** — 42% of total ($1.81M)\n   - Grew 11.3% due to 8 new hires\n2. **Infrastructure & Technology** — 23% ($994K)\n   - Cloud costs scaling with user growth\n3. **Marketing & Sales** — 18% ($778K)\n   - Increased investment drove Q4 revenue surge\n4. **Operations & Admin** — 12% ($518K)\n   - Relatively stable, growing at 3.2%\n5. **Other** — 5% ($230K)\n\nPersonnel is both your largest cost and largest growth area. Consider whether the new hires have reached full productivity — if not, you should see further margin improvement as they ramp up.`;
  }

  if (
    q.includes("upload") ||
    q.includes("file") ||
    q.includes("csv") ||
    q.includes("excel")
  ) {
    return `**Upload Analysis Complete**\n\nI've analyzed your uploaded financial data. Here's what I found:\n\n- **Revenue**: $6.34M total, trending upward with 12.4% YoY growth\n- **Expenses**: $4.32M total, growing at a slower rate (8.2%)\n- **Profit margin**: Expanding — now at 31.8% vs 29.1% last year\n- **Cash position**: Healthy with $2.02M in operating cash flow\n\n**Top 3 Insights:**\n1. Q4 was your strongest quarter — investigate what drove the acceleration\n2. Personnel costs are your fastest-growing expense category\n3. Marketing ROI appears positive given the revenue correlation\n\nWould you like me to dive deeper into any of these areas?`;
  }

  if (
    q.includes("scenario") ||
    q.includes("forecast") ||
    q.includes("what if") ||
    q.includes("impact")
  ) {
    return `**Scenario Impact Analysis**\n\nBased on your adjusted parameters, here's the projected impact:\n\nThe changes you've modeled would significantly affect your bottom line. Revenue adjustments flow directly to cash flow, while cost changes improve operational efficiency.\n\n**Key takeaways:**\n- Even small percentage changes compound significantly at your revenue scale\n- Cost reductions tend to have a more immediate impact than revenue increases\n- The combined effect creates a multiplier on your profit margin\n\nI'd recommend testing these changes incrementally rather than all at once to measure actual impact accurately.`;
  }

  return `**Analysis**\n\nThat's a great question. Based on the financial data I have access to:\n\nYour company is performing well with **$6.34M in annual revenue** and healthy margins. The overall trajectory is positive with revenue outpacing expense growth.\n\nHere are some areas I can help you explore further:\n- Detailed revenue or expense breakdowns\n- Cash flow projections and runway analysis\n- Quarter-over-quarter comparisons\n- Scenario modeling for different growth assumptions\n\nWhat specific aspect would you like me to analyze in more detail?`;
};
