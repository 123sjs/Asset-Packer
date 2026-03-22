import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Database, Shield, Zap, Layers, BookOpen } from "lucide-react";
import { useLang } from "@/lib/i18n";

/* ─── Request→Payment→Receipt flow panel ─────────────────────── */
function FlowPanel() {
  const { t } = useLang();
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-950/80 overflow-hidden text-sm font-mono shadow-2xl shadow-black/60">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/8 bg-white/3">
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <span className="ml-3 text-xs text-zinc-500 tracking-wide">agent-request</span>
      </div>

      {/* Step 1 — Request */}
      <div className="px-5 py-4 border-b border-white/5">
        <p className="text-zinc-500 text-xs mb-2 uppercase tracking-widest">{t("home2_panel_req")}</p>
        <p className="text-zinc-300">
          <span className="text-primary font-semibold">POST</span>
          {" "}/api/quote
        </p>
        <p className="text-zinc-600 text-xs mt-1.5">serviceId: <span className="text-zinc-400">"defi-sentiment-v1"</span></p>
        <p className="text-zinc-600 text-xs">input: <span className="text-zinc-400">{"{ prompt: \"Analyze BTC\" }"}</span></p>
      </div>

      {/* Step 2 — Payment */}
      <div className="px-5 py-4 border-b border-white/5">
        <p className="text-zinc-500 text-xs mb-2 uppercase tracking-widest">{t("home2_panel_pay")}</p>
        <div className="flex items-center gap-2">
          <span className="text-green-400 text-xs font-semibold px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20">200 OK</span>
        </div>
        <p className="text-zinc-600 text-xs mt-2">price: <span className="text-zinc-300">0.05 USDT</span></p>
        <p className="text-zinc-600 text-xs">stakeRequired: <span className="text-zinc-300">1000 FUEL</span></p>
        <p className="text-zinc-600 text-xs">X-Payment-Header: <span className="text-primary truncate">0x7f3a...d9c1</span></p>
      </div>

      {/* Step 3 — Receipt */}
      <div className="px-5 py-4">
        <p className="text-zinc-500 text-xs mb-2 uppercase tracking-widest">{t("home2_panel_receipt")}</p>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
          <span className="text-zinc-200">{t("home2_panel_receipt_ok")}</span>
        </div>
        <p className="text-zinc-600 text-xs mt-1.5">{t("home2_panel_receipt_sub")}</p>
      </div>
    </div>
  );
}

/* ─── Capability tags ─────────────────────────────────────────── */
function CapabilityTags() {
  const { t } = useLang();
  const tags = [
    t("home2_tag_bsc"),
    t("home2_tag_ppc"),
    t("home2_tag_staking"),
    t("home2_tag_receipts"),
  ];
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-3 py-1 rounded-full border border-white/10 bg-white/4 text-xs font-medium text-zinc-400 tracking-wide"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/* ─── How it works ────────────────────────────────────────────── */
function HowItWorks() {
  const { t } = useLang();
  const steps = [
    { icon: Database, titleKey: "home2_step1_title" as const, descKey: "home2_step1_desc" as const, num: "01" },
    { icon: Shield, titleKey: "home2_step2_title" as const, descKey: "home2_step2_desc" as const, num: "02" },
    { icon: Zap, titleKey: "home2_step3_title" as const, descKey: "home2_step3_desc" as const, num: "03" },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <h2 className="text-2xl font-bold text-white mb-12 tracking-tight">
        {t("home2_how_title")}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/8">
        {steps.map(({ icon: Icon, titleKey, descKey, num }, idx) => (
          <motion.div
            key={num}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-zinc-950 p-8 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-mono text-zinc-700">{num}</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-1.5">{t(titleKey)}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{t(descKey)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── Why AgentFuel ───────────────────────────────────────────── */
function WhySection() {
  const { t } = useLang();
  const cards = [
    {
      icon: Layers,
      titleKey: "home2_why1_title" as const,
      descKey: "home2_why1_desc" as const,
    },
    {
      icon: Shield,
      titleKey: "home2_why2_title" as const,
      descKey: "home2_why2_desc" as const,
    },
    {
      icon: BookOpen,
      titleKey: "home2_why3_title" as const,
      descKey: "home2_why3_desc" as const,
    },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      <h2 className="text-2xl font-bold text-white mb-12 tracking-tight">
        {t("home2_why_title")}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map(({ icon: Icon, titleKey, descKey }, idx) => (
          <motion.div
            key={titleKey}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="rounded-2xl border border-white/8 bg-zinc-950/60 p-7 flex flex-col gap-4"
          >
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Icon className="w-4.5 h-4.5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">{t(titleKey)}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{t(descKey)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA block ───────────────────────────────────────────────── */
function CTABlock() {
  const { t } = useLang();
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <div className="rounded-2xl border border-white/8 bg-zinc-950/60 px-8 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <p className="text-xl md:text-2xl font-bold text-white max-w-xl leading-snug tracking-tight">
          {t("home2_cta_title")}
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/services"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            {t("home2_cta_launch")} <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/4 text-zinc-300 font-medium text-sm hover:bg-white/8 hover:text-white transition-colors"
          >
            {t("home2_cta_dashboard")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Home page ───────────────────────────────────────────────── */
export default function Home() {
  const { t } = useLang();

  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/4 text-xs font-medium text-zinc-400 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              BSC Testnet
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-5">
              {t("home2_hero_title")}
            </h1>

            <p className="text-base text-zinc-400 leading-relaxed max-w-lg mb-8">
              {t("home2_hero_sub")}
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="/services"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                {t("home2_cta_launch")} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/playground"
                className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/4 text-zinc-300 font-medium text-sm hover:bg-white/8 hover:text-white transition-colors"
              >
                {t("nav_developers")}
              </Link>
            </div>
          </motion.div>

          {/* Right — flow panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <FlowPanel />
          </motion.div>
        </div>

        {/* Capability tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14"
        >
          <CapabilityTags />
        </motion.div>
      </section>

      {/* Divider */}
      <div className="w-full border-t border-white/5" />

      {/* How it works */}
      <HowItWorks />

      {/* Divider */}
      <div className="w-full border-t border-white/5" />

      {/* Why AgentFuel */}
      <WhySection />

      {/* CTA */}
      <CTABlock />
    </div>
  );
}
