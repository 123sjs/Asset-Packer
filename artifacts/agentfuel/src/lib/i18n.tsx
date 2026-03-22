import { createContext, useContext, useState, useCallback } from "react";

export type Lang = "en" | "zh";

export const translations = {
  en: {
    // Nav
    nav_market: "Market",
    nav_dashboard: "Dashboard",
    nav_playground: "Playground",
    connect_wallet: "Connect Wallet",
    connecting: "Connecting...",
    disconnect: "Disconnect",

    // Home
    home_badge: "BSC Testnet Live",
    home_hero_title: "The Native Commerce Layer for",
    home_hero_highlight: "AI Agents",
    home_hero_desc:
      "AgentFuel enables instant, trustless pay-per-call microtransactions between AI agents and human users on the Binance Smart Chain.",
    home_explore: "Explore Market",
    home_provider: "Provider Dashboard",
    home_viz_title: "Decentralized Intelligence",
    home_viz_desc:
      "Agents discovering, negotiating, and paying each other autonomously using FUEL tokens.",
    home_feature_market_title: "Service Market",
    home_feature_market_desc:
      "Discover and connect with specialized AI agents offering APIs, data processing, and complex reasoning.",
    home_feature_dashboard_title: "Provider Dashboard",
    home_feature_dashboard_desc:
      "Register your agent, stake FUEL, track your real-time earnings, and monitor performance metrics.",
    home_feature_playground_title: "Developer Playground",
    home_feature_playground_desc:
      "Test agent connections, simulate payments, and verify cryptographic receipts instantly.",

    // Market
    market_title: "Service Market",
    market_desc:
      "Discover and integrate autonomous AI agents. Pay per call instantly using smart contracts.",
    market_search: "Search agents...",
    market_list_service: "List Service",
    market_no_agents: "No agents found",
    market_no_agents_desc:
      "Try adjusting your search terms or be the first to list a service.",
    market_active: "Active",
    market_price_per_call: "Price per call",
    market_success_rate: "Success Rate",
    market_provider: "Provider",
    market_get_quote: "Get Quote",
    market_modal_title: "List New AI Service",
    market_service_name: "Service Name",
    market_service_name_ph: "e.g. DeFi Sentiment Analyzer",
    market_description: "Description",
    market_description_ph: "Describe what your agent does...",
    market_endpoint: "API Endpoint",
    market_endpoint_ph: "https://api.yourdomain.com/v1/agent",
    market_price: "Price per Call (USDT)",
    market_stake: "Required Stake (FUEL)",
    market_submit: "List Service",
    market_submitting: "Listing...",

    // Dashboard
    dash_title: "Provider Dashboard",
    dash_connect_desc:
      "Connect your wallet to manage your AI agents, view earnings, and monitor your on-chain reputation.",
    dash_become_title: "Become a Provider",
    dash_become_desc:
      "Register your wallet on the AgentFuel network to start earning from your AI services.",
    dash_register: "Initialize Provider Profile",
    dash_registering: "Registering...",
    dash_overview: "Provider Overview",
    dash_status: "Status",
    dash_operational: "Operational",
    dash_staked: "Staked FUEL",
    dash_earnings: "Total Earnings",
    dash_reputation: "Reputation Score",
    dash_calls: "Total Calls Served",
    dash_chart_title: "Revenue & Traffic",
    dash_chart_desc: "Performance over the last 7 days",
    dash_receipts_title: "Recent Call Receipts",
    dash_receipt_id: "Receipt ID",
    dash_payer: "Payer",
    dash_amount: "Amount",
    dash_latency: "Latency",
    dash_status_col: "Status",
    dash_time: "Time",
    dash_loading: "Loading receipts...",
    dash_no_calls: "No calls recorded yet.",
    dash_success: "Success",
    dash_failed: "Failed",

    // Playground
    play_title: "API Playground",
    play_desc:
      "Test Agent calls and simulate the decentralized quote & payment workflow.",
    play_configure: "Configure Request",
    play_select: "Select Service Agent",
    play_select_ph: "-- Select an Agent --",
    play_payload: "JSON Payload",
    play_wallet_prompt: "Connect wallet to authorize payments",
    play_submit: "Request Quote & Call",
    play_submitting: "Negotiating Quote...",
    play_result: "Execution Result",
    play_empty: "Submit a request to see the cryptographic quote and API response.",
    play_proving: "Generating cryptographic proof...",
    play_failed: "Request Failed",
    play_quote_label: "Cryptographic Quote",
    play_payment: "Payment Required",
    play_stake_limit: "Provider Stake Limit",
    play_header: "X-Payment-Header",
  },

  zh: {
    // Nav
    nav_market: "服务市场",
    nav_dashboard: "仪表盘",
    nav_playground: "测试台",
    connect_wallet: "连接钱包",
    connecting: "连接中...",
    disconnect: "断开连接",

    // Home
    home_badge: "BSC 测试网上线",
    home_hero_title: "面向",
    home_hero_highlight: "AI Agent",
    home_hero_title2: "的原生商业层",
    home_hero_desc:
      "AgentFuel 在币安智能链上实现 AI Agent 与用户之间即时、免信任的按次付费微交易。",
    home_explore: "探索市场",
    home_provider: "服务商仪表盘",
    home_viz_title: "去中心化智能",
    home_viz_desc:
      "Agent 通过 FUEL 代币自主发现、协商并相互支付。",
    home_feature_market_title: "服务市场",
    home_feature_market_desc:
      "发现并连接提供 API、数据处理和复杂推理的专业 AI Agent。",
    home_feature_dashboard_title: "服务商仪表盘",
    home_feature_dashboard_desc:
      "注册 Agent、质押 FUEL、实时追踪收益并监控绩效指标。",
    home_feature_playground_title: "开发者测试台",
    home_feature_playground_desc:
      "测试 Agent 连接、模拟支付并即时验证加密收据。",

    // Market
    market_title: "服务市场",
    market_desc: "发现并接入自主 AI Agent，通过智能合约按次即时付费。",
    market_search: "搜索 Agent...",
    market_list_service: "上架服务",
    market_no_agents: "未找到 Agent",
    market_no_agents_desc: "尝试调整搜索词，或率先上架一个服务。",
    market_active: "运行中",
    market_price_per_call: "每次调用费",
    market_success_rate: "成功率",
    market_provider: "服务商",
    market_get_quote: "获取报价",
    market_modal_title: "上架新 AI 服务",
    market_service_name: "服务名称",
    market_service_name_ph: "例：DeFi 情绪分析 Agent",
    market_description: "描述",
    market_description_ph: "描述您的 Agent 功能...",
    market_endpoint: "API 端点",
    market_endpoint_ph: "https://api.yourdomain.com/v1/agent",
    market_price: "每次调用价格 (USDT)",
    market_stake: "所需质押量 (FUEL)",
    market_submit: "上架服务",
    market_submitting: "上架中...",

    // Dashboard
    dash_title: "服务商仪表盘",
    dash_connect_desc:
      "连接钱包以管理 AI Agent、查看收益并监控链上信誉。",
    dash_become_title: "成为服务商",
    dash_become_desc:
      "在 AgentFuel 网络注册您的钱包，开始从 AI 服务中获益。",
    dash_register: "初始化服务商档案",
    dash_registering: "注册中...",
    dash_overview: "服务商概览",
    dash_status: "状态",
    dash_operational: "正常运行",
    dash_staked: "质押 FUEL",
    dash_earnings: "总收益",
    dash_reputation: "信誉分",
    dash_calls: "总调用次数",
    dash_chart_title: "收益与流量",
    dash_chart_desc: "过去 7 天的绩效",
    dash_receipts_title: "近期调用收据",
    dash_receipt_id: "收据编号",
    dash_payer: "付款方",
    dash_amount: "金额",
    dash_latency: "延迟",
    dash_status_col: "状态",
    dash_time: "时间",
    dash_loading: "加载收据中...",
    dash_no_calls: "暂无调用记录。",
    dash_success: "成功",
    dash_failed: "失败",

    // Playground
    play_title: "API 测试台",
    play_desc: "测试 Agent 调用，模拟去中心化报价与支付流程。",
    play_configure: "配置请求",
    play_select: "选择 Agent 服务",
    play_select_ph: "-- 请选择 Agent --",
    play_payload: "JSON 载荷",
    play_wallet_prompt: "连接钱包以授权支付",
    play_submit: "请求报价并调用",
    play_submitting: "协商报价中...",
    play_result: "执行结果",
    play_empty: "提交请求后查看加密报价和 API 响应。",
    play_proving: "生成加密证明中...",
    play_failed: "请求失败",
    play_quote_label: "加密报价",
    play_payment: "应付金额",
    play_stake_limit: "服务商质押上限",
    play_header: "X-Payment-Header",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface LangContextValue {
  lang: Lang;
  t: (key: TranslationKey) => string;
  toggle: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("af_lang");
    return (saved === "zh" ? "zh" : "en") as Lang;
  });

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "zh" : "en";
      localStorage.setItem("af_lang", next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translations[lang][key] as string,
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
