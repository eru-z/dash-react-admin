import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
export function Header() {
  return (
    <motion.header
      initial={{
        y: -20,
        opacity: 0
      }}
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        duration: 0.5
      }}
      className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-white/5 bg-[#1a1a2e]/80 px-8 backdrop-blur-xl">

      {/* Search */}
      <div className="flex w-96 items-center gap-3 rounded-xl bg-white/5 px-4 py-2.5 ring-1 ring-white/10 focus-within:ring-purple-500/50 transition-all">
        <Search className="h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search analytics, projects..."
          className="w-full bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none" />

      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <button className="relative rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-[#1a1a2e]" />
        </button>

        <div className="h-8 w-[1px] bg-white/10" />

        <button className="flex items-center gap-3 rounded-lg p-1 hover:bg-white/5 transition-colors">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="User avatar"
            className="h-9 w-9 rounded-full border border-white/10 object-cover" />

          <div className="hidden text-left md:block">
            <p className="text-sm font-medium text-white">Isabella V.</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </button>
      </div>
    </motion.header>);

}