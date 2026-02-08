import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

const suggestedQuestions = [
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

const ChatBot = ({ externalMessage, onExternalMessageHandled }) => {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "bot",
      content:
        "Hello! I'm your financial analyst. I can analyze your data, explain trends, and answer questions in plain language. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (externalMessage) {
      handleSend(externalMessage);
      onExternalMessageHandled?.();
    }
  }, [externalMessage]);

  const handleSend = (text) => {
    const msg = text || input.trim();
    if (!msg) return;

    const userMsg = {
      id: Date.now().toString(),
      role: "user",
      content: msg,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateBotResponse(msg);
      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <section id="chat" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Ask your{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">
              financial assistant
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Type a question or click a suggestion below. Get instant analysis
            with no jargon.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Suggested questions */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="px-4 py-2 text-sm rounded-full border border-gray-300 dark:border-gray-600 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat area */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6 relative overflow-hidden">
            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-lime-500/5 pointer-events-none"></div>

            <div className="h-[450px] overflow-y-auto space-y-4 mb-4 pr-2 scrollbar-thin">
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${
                      msg.role === "user" ? "justify-end" : ""
                    }`}
                  >
                    {msg.role === "bot" && (
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 ${
                        msg.role === "user"
                          ? "bg-emerald-600 text-white rounded-br-none"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none"
                      }`}
                    >
                      <div className="prose prose-sm max-w-none text-sm leading-relaxed">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-lg bg-gray-800 dark:bg-gray-700 flex items-center justify-center shrink-0 mt-1">
                        <User className="w-4 h-4 text-white dark:text-gray-300" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3 items-start"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-2xl rounded-bl-none p-4 flex items-center gap-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                      Analyzing...
                    </span>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about revenue, expenses, cash flow..."
                className="flex-1 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className={`bg-emerald-600 text-white rounded-xl px-4 py-3 flex items-center justify-center hover:bg-emerald-700 transition-colors ${
                  !input.trim() ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatBot;
