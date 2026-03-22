import { Link, useLocation } from "wouter";
import { useWallet } from "@/hooks/use-wallet";
import { useLang } from "@/lib/i18n";
import { cn, formatAddress } from "@/lib/utils";
import { Hexagon, Activity, LayoutDashboard, Terminal, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { address, isConnected, isConnecting, connect, disconnect } = useWallet();
  const { lang, t, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/services", labelKey: "nav_market" as const, icon: Activity },
    { href: "/dashboard", labelKey: "nav_dashboard" as const, icon: LayoutDashboard },
    { href: "/playground", labelKey: "nav_playground" as const, icon: Terminal },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      {/* Navigation */}
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-white/10 shadow-lg shadow-black/50 py-3"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
              <Hexagon className="w-5 h-5 text-background fill-background" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-primary transition-colors">
              AgentFuel
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-white/10 text-white shadow-inner"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggle}
              className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-zinc-300 hover:text-white transition-all tracking-wider"
              title={lang === "en" ? "切换为中文" : "Switch to English"}
            >
              {lang === "en" ? "中文" : "EN"}
            </button>

            {isConnected ? (
              <button
                onClick={disconnect}
                className="px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm font-medium text-zinc-300 hover:text-white hover:bg-secondary transition-all flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                {formatAddress(address!)}
              </button>
            ) : (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50"
              >
                {isConnecting ? t("connecting") : t("connect_wallet")}
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 px-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-4 rounded-xl text-lg font-medium",
                location === item.href ? "bg-white/10 text-white" : "text-zinc-400"
              )}
            >
              <item.icon className="w-5 h-5" />
              {t(item.labelKey)}
            </Link>
          ))}
          <div className="mt-2 flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-sm text-zinc-400">Language / 语言</span>
            <button
              onClick={toggle}
              className="px-4 py-1.5 rounded-full border border-white/10 bg-white/10 text-sm font-bold text-white"
            >
              {lang === "en" ? "中文" : "English"}
            </button>
          </div>
          <div className="mt-2 pt-4 border-t border-white/10">
            {isConnected ? (
              <button
                onClick={() => { disconnect(); setMobileMenuOpen(false); }}
                className="w-full py-4 rounded-xl bg-secondary text-white font-medium"
              >
                {t("disconnect")} ({formatAddress(address!)})
              </button>
            ) : (
              <button
                onClick={() => { connect(); setMobileMenuOpen(false); }}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold"
              >
                {t("connect_wallet")}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 relative z-10 pt-24 pb-12">
        {children}
      </main>
    </div>
  );
}
