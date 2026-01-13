import { useState, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useGetMarketDataQuery } from "../store/apiSlice";
import { useWatchlist } from "../store/useWatchlist";
import { Star, RefreshCcw, Search, Zap, ChevronRight } from "lucide-react";
import type { Coin } from "../types/crypto";

export const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const {
    data: coins = [],
    isLoading,
    isFetching,
    refetch,
  } = useGetMarketDataQuery("usd", { pollingInterval: 60000 });
  const { favorites, toggleFavorite } = useWatchlist();

  const filteredCoins = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return !term
      ? coins
      : coins.filter(
          (c) =>
            c.name.toLowerCase().includes(term) ||
            c.symbol.toLowerCase().includes(term)
        );
  }, [coins, searchTerm]);

  if (isLoading)
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#020617]">
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl animate-pulse" />
          <RefreshCcw
            className="animate-spin text-blue-500 relative"
            size={40}
          />
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 font-sans pb-20">
      {/* Premium Header */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Zap size={22} className="text-white fill-current" />
            </div>
            <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              CRYPTO<span className="text-blue-500">FLOW</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={16}
              />
              <input
                type="text"
                placeholder="Search markets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-72 bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all text-sm"
              />
            </div>
            <button
              onClick={() => refetch()}
              className={`p-2.5 rounded-2xl border border-white/10 hover:bg-white/5 transition-all ${
                isFetching ? "text-blue-500 ring-2 ring-blue-500/20" : ""
              }`}
            >
              <RefreshCcw
                size={20}
                className={isFetching ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        {/* Welcome Section */}
        <section className="mb-12">
          <h2 className="text-blue-500 font-bold tracking-[0.2em] text-xs uppercase mb-3">
            Market Intelligence
          </h2>
          <div className="flex justify-between items-end">
            <h1 className="text-5xl font-bold tracking-tight text-white leading-tight">
              Global Digital <br />{" "}
              <span className="text-slate-500 italic">Assets Dashboard</span>
            </h1>
            <div className="hidden lg:flex gap-8 text-sm">
              <div>
                <p className="text-slate-500">Active Assets</p>
                <p className="text-xl font-bold font-mono">{coins.length}</p>
              </div>
              <div>
                <p className="text-slate-500">24h Volume</p>
                <p className="text-xl font-bold font-mono text-emerald-400">
                  High
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid */}
        <LayoutGroup>
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredCoins.map((coin: Coin, idx) => (
                <motion.div
                  key={coin.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`relative overflow-hidden group rounded-[2rem] p-6 border border-white/10 bg-gradient-to-b from-white/5 to-transparent hover:border-blue-500/40 transition-all duration-500 ${
                    idx === 0 && !searchTerm
                      ? "md:col-span-2 md:row-span-1 border-blue-500/30 bg-blue-500/5"
                      : ""
                  }`}
                >
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <button
                      onClick={() => toggleFavorite(coin.id)}
                      className="p-2 rounded-full hover:bg-white/10 transition-colors"
                    >
                      <Star
                        size={20}
                        className={
                          favorites.includes(coin.id)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-600"
                        }
                      />
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {coin.name}
                      </h3>
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-white/10 text-slate-400 uppercase">
                        {coin.symbol}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-black font-mono tracking-tighter">
                        $
                        {coin.current_price.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                      <div
                        className={`flex items-center text-sm font-bold ${
                          coin.price_change_percentage_24h >= 0
                            ? "text-emerald-400"
                            : "text-rose-400"
                        }`}
                      >
                        {coin.price_change_percentage_24h >= 0 ? "↑" : "↓"}
                        {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                      </div>
                    </div>
                  </div>

                  {/* Glassy Overlay for First Item */}
                  {idx === 0 && !searchTerm && (
                    <div className="mt-8 flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                      <span className="text-xs text-slate-400 font-medium">
                        Market Dominance Indicator
                      </span>
                      <ChevronRight className="text-blue-500" size={16} />
                    </div>
                  )}

                  {/* Background Glow */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/10 blur-[50px] group-hover:bg-blue-500/20 transition-all" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filteredCoins.length === 0 && (
          <div className="text-center py-40 bg-white/[0.02] border border-dashed border-white/10 rounded-[3rem]">
            <p className="text-slate-500 text-lg">
              No assets found for{" "}
              <span className="text-white italic">"{searchTerm}"</span>
            </p>
          </div>
        )}
      </main>
    </div>
  );
};
