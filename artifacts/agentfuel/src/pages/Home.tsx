import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Activity, LayoutDashboard } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function Home() {
  const { t, lang } = useLang();

  const heroTitle =
    lang === "zh" ? (
      <>
        {t("home_hero_title")} <span className="text-gradient-primary">{t("home_hero_highlight")}</span> {t("home_hero_title2")}
      </>
    ) : (
      <>
        {t("home_hero_title")} <span className="text-gradient-primary">{t("home_hero_highlight")}</span>
      </>
    );

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 flex flex-col items-center text-center">
        <div className="absolute inset-0 -z-10 rounded-full bg-primary/5 blur-[120px] max-w-3xl mx-auto" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-300 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          {t("home_badge")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl text-gradient pb-2"
        >
          {heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl"
        >
          {t("home_hero_desc")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="/services"
            className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center gap-2"
          >
            {t("home_explore")} <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 hover:-translate-y-1 transition-all"
          >
            {t("home_provider")}
          </Link>
        </motion.div>
      </section>

      {/* Hero Image / Visualization */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[16/9] rounded-2xl overflow-hidden glass-panel group"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="AI Network Visualization"
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{t("home_viz_title")}</h3>
              <p className="text-zinc-400 max-w-md">{t("home_viz_desc")}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              titleKey: "home_feature_market_title" as const,
              descKey: "home_feature_market_desc" as const,
              icon: Activity,
              link: "/services",
              color: "from-blue-500 to-cyan-500",
            },
            {
              titleKey: "home_feature_dashboard_title" as const,
              descKey: "home_feature_dashboard_desc" as const,
              icon: LayoutDashboard,
              link: "/dashboard",
              color: "from-amber-500 to-orange-500",
            },
            {
              titleKey: "home_feature_playground_title" as const,
              descKey: "home_feature_playground_desc" as const,
              icon: Terminal,
              link: "/playground",
              color: "from-purple-500 to-pink-500",
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link href={feature.link} className="block h-full">
                <div className="h-full p-8 rounded-3xl bg-secondary/30 border border-white/5 hover:border-white/20 hover:bg-secondary/50 transition-all group">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">{t(feature.descKey)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
