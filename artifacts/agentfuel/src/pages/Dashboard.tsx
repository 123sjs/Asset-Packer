import { useWallet } from "@/hooks/use-wallet";
import { useListProviders, useCreateProvider, useListReceipts } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { ShieldCheck, Coins, Zap, CheckCircle2, AlertCircle, TrendingUp, Wallet } from "lucide-react";
import { formatAddress } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

const chartData = [
  { name: "Mon", revenue: 4000, calls: 2400 },
  { name: "Tue", revenue: 3000, calls: 1398 },
  { name: "Wed", revenue: 2000, calls: 9800 },
  { name: "Thu", revenue: 2780, calls: 3908 },
  { name: "Fri", revenue: 1890, calls: 4800 },
  { name: "Sat", revenue: 2390, calls: 3800 },
  { name: "Sun", revenue: 3490, calls: 4300 },
];

export default function Dashboard() {
  const { address, isConnected, connect } = useWallet();
  const { t } = useLang();
  const { data: providers, isLoading: providersLoading } = useListProviders();
  const { data: receipts, isLoading: receiptsLoading } = useListReceipts(
    address ? { provider: address } : undefined
  );
  const queryClient = useQueryClient();

  const createMutation = useCreateProvider({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/providers"] });
      },
    },
  });

  const myProvider = providers?.find((p) => p.address.toLowerCase() === address?.toLowerCase());
  const needsRegistration = isConnected && !providersLoading && !myProvider;

  const handleRegister = () => {
    if (address) {
      createMutation.mutate({ data: { address } });
    }
  };

  if (!isConnected) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 mx-auto bg-secondary/50 rounded-full flex items-center justify-center mb-8 border border-border">
          <Wallet className="w-10 h-10 text-zinc-400" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">{t("dash_title")}</h1>
        <p className="text-xl text-zinc-400 mb-8 max-w-lg mx-auto">{t("dash_connect_desc")}</p>
        <button
          onClick={connect}
          className="px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all"
        >
          {t("connect_wallet")}
        </button>
      </div>
    );
  }

  if (needsRegistration) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="glass-panel p-12 rounded-3xl">
          <ShieldCheck className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">{t("dash_become_title")}</h2>
          <p className="text-lg text-zinc-400 mb-8">
            {t("dash_become_desc").replace("{address}", formatAddress(address!))}
          </p>
          <button
            onClick={handleRegister}
            disabled={createMutation.isPending}
            className="px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 disabled:opacity-50 transition-all w-full md:w-auto"
          >
            {createMutation.isPending ? t("dash_registering") : t("dash_register")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{t("dash_overview")}</h1>
          <p className="text-zinc-400 flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            {address}
          </p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-secondary/50 border border-border flex items-center gap-3">
          <span className="text-sm text-zinc-400">{t("dash_status")}</span>
          <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wider">
            {t("dash_operational")}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { labelKey: "dash_staked" as const, value: myProvider?.stakedFuel || "0", icon: Coins, color: "text-amber-400" },
          { labelKey: "dash_earnings" as const, value: `$${myProvider?.totalEarnings || "0.00"}`, icon: TrendingUp, color: "text-green-400" },
          { labelKey: "dash_reputation" as const, value: myProvider?.reputationScore || "100", icon: ShieldCheck, color: "text-blue-400" },
          { labelKey: "dash_calls" as const, value: receipts?.length.toString() || "0", icon: Zap, color: "text-purple-400" },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-2xl relative overflow-hidden"
          >
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full bg-current opacity-[0.03] ${stat.color}`} />
            <div className="flex justify-between items-start mb-4">
              <p className="text-sm font-medium text-zinc-400">{t(stat.labelKey)}</p>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <h3 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Chart Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-panel p-6 rounded-3xl"
      >
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white">{t("dash_chart_title")}</h3>
          <p className="text-sm text-zinc-400">{t("dash_chart_desc")}</p>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
              <Tooltip
                contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "12px", color: "#fff" }}
                itemStyle={{ color: "#fff" }}
              />
              <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recent Receipts Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-panel rounded-3xl overflow-hidden"
      >
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-bold text-white">{t("dash_receipts_title")}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-black/20 text-zinc-400 font-medium">
              <tr>
                <th className="px-6 py-4">{t("dash_receipt_id")}</th>
                <th className="px-6 py-4">{t("dash_payer")}</th>
                <th className="px-6 py-4">{t("dash_amount")}</th>
                <th className="px-6 py-4">{t("dash_latency")}</th>
                <th className="px-6 py-4">{t("dash_status_col")}</th>
                <th className="px-6 py-4">{t("dash_time")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {receiptsLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500 animate-pulse">
                    {t("dash_loading")}
                  </td>
                </tr>
              ) : !receipts || receipts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500">
                    {t("dash_no_calls")}
                  </td>
                </tr>
              ) : (
                receipts.map((receipt) => (
                  <tr key={receipt.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-mono text-zinc-300">#{receipt.id}</td>
                    <td className="px-6 py-4 font-mono text-zinc-300">{formatAddress(receipt.payer)}</td>
                    <td className="px-6 py-4 text-white font-medium">
                      {receipt.amount} {receipt.token}
                    </td>
                    <td className="px-6 py-4 text-zinc-300">{receipt.latencyMs}ms</td>
                    <td className="px-6 py-4">
                      {receipt.success ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {t("dash_success")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
                          <AlertCircle className="w-3.5 h-3.5" /> {t("dash_failed")}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {new Date(receipt.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
