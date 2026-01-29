import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BoxIcon } from 'lucide-react';
export type GradientTheme =
'blue-purple' |
'teal-green' |
'pink-orange' |
'cyan-blue';
interface KPICardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: BoxIcon;
  theme: GradientTheme;
  delay?: number;
}
const gradients: Record<
  GradientTheme,
  {
    bg: string;
    text: string;
    shadow: string;
    icon: string;
  }> =
{
  'blue-purple': {
    bg: 'from-[#667eea] to-[#764ba2]',
    text: 'text-[#a3bffa]',
    shadow: 'shadow-[0_4px_20px_-2px_rgba(118,75,162,0.5)]',
    icon: 'bg-gradient-to-br from-[#667eea] to-[#764ba2]'
  },
  'teal-green': {
    bg: 'from-[#11998e] to-[#38ef7d]',
    text: 'text-[#a7f3d0]',
    shadow: 'shadow-[0_4px_20px_-2px_rgba(56,239,125,0.4)]',
    icon: 'bg-gradient-to-br from-[#11998e] to-[#38ef7d]'
  },
  'pink-orange': {
    bg: 'from-[#f093fb] to-[#f5576c]',
    text: 'text-[#fbcfe8]',
    shadow: 'shadow-[0_4px_20px_-2px_rgba(245,87,108,0.5)]',
    icon: 'bg-gradient-to-br from-[#f093fb] to-[#f5576c]'
  },
  'cyan-blue': {
    bg: 'from-[#4facfe] to-[#00f2fe]',
    text: 'text-[#bae6fd]',
    shadow: 'shadow-[0_4px_20px_-2px_rgba(0,242,254,0.4)]',
    icon: 'bg-gradient-to-br from-[#4facfe] to-[#00f2fe]'
  }
};
export function KPICard({
  title,
  value,
  change,
  isPositive,
  icon: Icon,
  theme,
  delay = 0
}: KPICardProps) {
  const styles = gradients[theme];
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.5,
        delay
      }}
      whileHover={{
        y: -5,
        scale: 1.02
      }}
      className={`relative overflow-hidden rounded-2xl glass-panel p-6 transition-all duration-300 hover:${styles.shadow}`}>

      {/* Background Glow Element */}
      <div
        className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl bg-gradient-to-br ${styles.bg}`} />


      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-white tracking-tight">
            {value}
          </h3>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles.icon} shadow-lg`}>

          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>

      <div className="mt-4 flex items-center">
        <span
          className={`flex items-center text-sm font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>

          {isPositive ?
          <TrendingUp className="mr-1 h-4 w-4" /> :

          <TrendingDown className="mr-1 h-4 w-4" />
          }
          {change}
        </span>
        <span className="ml-2 text-xs text-gray-500">vs last month</span>
      </div>
    </motion.div>);

}