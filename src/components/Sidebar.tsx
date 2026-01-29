import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart2,
  FolderKanban,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  Zap,
} from 'lucide-react';

export type Page =
  | 'dashboard'
  | 'analytics'
  | 'projects'
  | 'team'
  | 'messages'
  | 'settings';

interface SidebarProps {
  activePage: Page;
  onChange: (page: Page) => void;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', page: 'dashboard' },
  { icon: BarChart2, label: 'Analytics', page: 'analytics' },
  { icon: FolderKanban, label: 'Projects', page: 'projects' },
  { icon: Users, label: 'Team', page: 'team' },
  { icon: MessageSquare, label: 'Messages', page: 'messages' },
  { icon: Settings, label: 'Settings', page: 'settings' },
] as const;

export function Sidebar({ activePage, onChange }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed left-0 top-0 h-screen w-64 bg-[#1a1a2e]"
    >
      <div className="flex h-full flex-col px-6 py-8">
        {/* Logo */}
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold">Aurora</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {navItems.map(({ icon: Icon, label, page }) => {
            const active = activePage === page;

            return (
              <button
                key={page}
                onClick={() => onChange(page)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition
                  ${
                    active
                      ? 'bg-white/10 text-white'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </motion.aside>
  );
}
