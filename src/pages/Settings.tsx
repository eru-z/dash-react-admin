import { PageWrapper } from '../components/PageWrapper';
import {
  User,
  Bell,
  Shield,
  Palette,
} from 'lucide-react';

export function Settings() {
  return (
    <PageWrapper>
      {/* 🌌 Header */}
      <div className="mb-12 relative">
        <div className="absolute -left-6 -top-12 h-40 w-40 bg-purple-500/20 blur-3xl rounded-full pointer-events-none" />
        <h1 className="text-4xl font-extrabold tracking-tight">
          Settings
        </h1>
        <p className="mt-3 text-gray-400">
          Manage your account, preferences, and security.
        </p>
      </div>

      {/* 🧩 Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 👤 Profile */}
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-3">
            <User className="h-5 w-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-white">
              Profile
            </h3>
          </div>

          <div className="space-y-4">
            <input
              placeholder="Display name"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-400
                         outline-none transition focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20"
            />

            <input
              placeholder="Email address"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-400
                         outline-none transition focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20"
            />

            <button className="mt-2 inline-flex items-center justify-center rounded-xl
                               bg-gradient-to-r from-purple-500 to-pink-500
                               px-5 py-2.5 text-sm font-medium text-white
                               shadow-lg shadow-purple-500/30
                               transition hover:opacity-90 active:scale-95">
              Save Changes
            </button>
          </div>
        </div>

        {/* 🎨 Appearance */}
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-3">
            <Palette className="h-5 w-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">
              Appearance
            </h3>
          </div>

          <div className="space-y-4">
            <Toggle label="Dark Mode" defaultChecked />
            <Toggle label="Glass Effects" defaultChecked />
          </div>
        </div>

        {/* 🔔 Notifications */}
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-3">
            <Bell className="h-5 w-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-white">
              Notifications
            </h3>
          </div>

          <div className="space-y-4">
            <Toggle label="Email Alerts" defaultChecked />
            <Toggle label="Push Notifications" defaultChecked />
            <Toggle label="Weekly Reports" />
          </div>
        </div>

        {/* 🔐 Security */}
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-3">
            <Shield className="h-5 w-5 text-red-400" />
            <h3 className="text-lg font-semibold text-white">
              Security
            </h3>
          </div>

          <div className="space-y-3">
            <button className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-white
                               transition hover:bg-white/10">
              Change Password
            </button>

            <button className="w-full rounded-xl bg-red-500/10 px-4 py-2.5 text-sm
                               text-red-400 transition hover:bg-red-500/20">
              Enable Two-Factor Authentication
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

/* ---------------- TOGGLE COMPONENT ---------------- */

function Toggle({
  label,
  defaultChecked = false,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center justify-between text-sm">
      <span className="text-gray-400">{label}</span>

      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="peer sr-only"
      />

      <div
        className="relative h-5 w-9 rounded-full bg-white/20
                   transition peer-checked:bg-purple-500"
      >
        <span
          className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white
                     transition peer-checked:translate-x-4"
        />
      </div>
    </label>
  );
}
