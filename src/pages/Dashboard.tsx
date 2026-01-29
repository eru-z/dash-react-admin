import { motion } from 'framer-motion';
import { KPICard } from '../components/KPICard';
import { RevenueChart } from '../components/RevenueChart';
import { ActivityChart } from '../components/ActivityChart';
import { RecentActivity } from '../components/RecentActivity';
import { PageWrapper } from '../components/PageWrapper';
import {
  DollarSign,
  Users,
  MousePointer,
  TrendingUp,
  Sparkles,
} from 'lucide-react';

export function Dashboard() {
  return (
    <PageWrapper>
      {/* 🌌 Ambient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      </div>

      {/* 👋 Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10 relative"
      >
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Welcome back,{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Erudita
            </span>
          </h1>

          <span className="flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <Sparkles className="h-3 w-3" />
            Live
          </span>
        </div>

        <p className="mt-3 max-w-xl text-gray-400">
          Real-time insights, performance trends, and project momentum — all in
          one place.
        </p>
      </motion.div>

      {/* 📊 KPI Grid */}
      <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Revenue"
          value="$54,239"
          change="+12.5%"
          isPositive
          icon={DollarSign}
          theme="blue-purple"
          delay={0.1}
        />

        <KPICard
          title="Active Users"
          value="8,549"
          change="+25.2%"
          isPositive
          icon={Users}
          theme="teal-green"
          delay={0.2}
        />

        <KPICard
          title="Conversion Rate"
          value="2.45%"
          change="-4.3%"
          isPositive={false}
          icon={MousePointer}
          theme="pink-orange"
          delay={0.3}
        />

        <KPICard
          title="Growth Velocity"
          value="+18.2%"
          change="+8.1%"
          isPositive
          icon={TrendingUp}
          theme="cyan-blue"
          delay={0.4}
        />
      </div>

      {/* 📈 Charts */}
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="lg:col-span-2 h-[420px] rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl"
        >
          <RevenueChart />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.01 }}
          className="h-[420px] rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl"
        >
          <ActivityChart />
        </motion.div>
      </div>

      {/* 🔽 Bottom Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <RecentActivity />
        </motion.div>

        {/* 🚀 Pro Card */}
        <motion.div
          whileHover={{ y: -6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-8 text-center backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_60%)]" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl shadow-purple-500/40">
              <TrendingUp className="h-9 w-9 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white">
              Go Pro 🚀
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              Advanced analytics, AI insights, and unlimited projects.
            </p>

            <button className="mt-7 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/40 transition-all hover:scale-105 active:scale-95">
              Upgrade Now
            </button>

            <span className="mt-3 text-xs text-gray-400">
              Cancel anytime • No hidden fees
            </span>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
