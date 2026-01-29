import { motion } from 'framer-motion';
import { KPICard } from '../components/KPICard';
import { RevenueChart } from '../components/RevenueChart';
import { ActivityChart } from '../components/ActivityChart';
import { PageWrapper } from '../components/PageWrapper';
import {
  BarChart2,
  TrendingUp,
  Users,
  MousePointer,
  Sparkles,
} from 'lucide-react';

export function Analytics() {
  return (
    <PageWrapper>
      {/* 🌌 Global Ambient Layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
      </div>

      {/* 🧠 Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 relative"
      >
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Analytics
          </h1>

          <span className="flex items-center gap-1 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-300">
            <Sparkles className="h-3 w-3" />
            Live insights
          </span>
        </div>

        <p className="mt-3 max-w-xl text-gray-400">
          Deep performance intelligence across traffic, engagement,
          and growth signals — updated in real time.
        </p>
      </motion.div>

      {/* 📊 KPI SYSTEM */}
      <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Page Views"
          value="1.24M"
          change="+9.2%"
          isPositive
          icon={BarChart2}
          theme="cyan-blue"
          delay={0.1}
        />

        <KPICard
          title="Active Sessions"
          value="84,912"
          change="+14.7%"
          isPositive
          icon={Users}
          theme="teal-green"
          delay={0.2}
        />

        <KPICard
          title="Click-Through Rate"
          value="3.8%"
          change="-1.1%"
          isPositive={false}
          icon={MousePointer}
          theme="pink-orange"
          delay={0.3}
        />

        <KPICard
          title="Growth Momentum"
          value="+21.4%"
          change="+6.9%"
          isPositive
          icon={TrendingUp}
          theme="blue-purple"
          delay={0.4}
        />
      </div>

      {/* 📈 ANALYTICS CORE */}
      <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="relative lg:col-span-2 h-[440px] rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
          <RevenueChart />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.01 }}
          className="relative h-[440px] rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
          <ActivityChart />
        </motion.div>
      </div>

      {/* 🧬 INSIGHT + HIGHLIGHT */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Executive Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-8 backdrop-blur-xl"
        >
          <h3 className="text-2xl font-semibold">
            Executive Performance Summary
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Your platform shows sustained upward momentum over the past
            30 days. Traffic growth is primarily organic, while engagement
            depth has improved across mobile sessions. Conversion softness
            appears isolated to paid channels and may benefit from creative
            optimization.
          </p>

          <div className="mt-6 flex gap-6 text-sm">
            <div>
              <p className="text-gray-500">Mobile Share</p>
              <p className="text-xl font-semibold text-white">62%</p>
            </div>
            <div>
              <p className="text-gray-500">Returning Users</p>
              <p className="text-xl font-semibold text-white">41%</p>
            </div>
            <div>
              <p className="text-gray-500">Bounce Rate</p>
              <p className="text-xl font-semibold text-white">27.3%</p>
            </div>
          </div>
        </motion.div>

        {/* Highlight Card */}
        <motion.div
          whileHover={{ y: -6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-8 text-center backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_60%)]" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-2xl shadow-blue-500/40">
              <TrendingUp className="h-9 w-9 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white">
              Momentum Detected 🚀
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              Your analytics are outperforming the previous period across
              multiple growth indicators.
            </p>

            <span className="mt-4 rounded-full bg-white/10 px-4 py-1 text-xs text-gray-300">
              AI-derived insight
            </span>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
