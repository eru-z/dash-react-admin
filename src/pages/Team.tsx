import { motion } from 'framer-motion';
import { PageWrapper } from '../components/PageWrapper';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Crown,
  LucideIcon,
} from 'lucide-react';

/* ---------------- TYPES ---------------- */

type MemberStatus = 'Online' | 'Away' | 'Offline';

type TeamMember = {
  name: string;
  role: string;
  status: MemberStatus;
  badge: LucideIcon;
  color: string;
  power?: boolean;
};

/* ---------------- DATA ---------------- */

const teamMembers: TeamMember[] = [
  {
    name: 'Isabella Stone',
    role: 'Product Manager',
    status: 'Online',
    badge: Crown,
    color: 'from-purple-500 to-pink-500',
    power: true,
  },
  {
    name: 'Michael Chen',
    role: 'Frontend Engineer',
    status: 'Online',
    badge: ShieldCheck,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Sofia Alvarez',
    role: 'UX Designer',
    status: 'Away',
    badge: Users,
    color: 'from-green-500 to-teal-500',
  },
  {
    name: 'David Kim',
    role: 'Backend Engineer',
    status: 'Offline',
    badge: Users,
    color: 'from-orange-500 to-pink-500',
  },
];

/* ---------------- STATUS CONFIG ---------------- */

const statusConfig: Record<MemberStatus, string> = {
  Online: 'bg-emerald-400 shadow-emerald-400/40',
  Away: 'bg-yellow-400 shadow-yellow-400/40',
  Offline: 'bg-gray-500 shadow-gray-500/40',
};

/* ---------------- COMPONENT ---------------- */

export function Team() {
  return (
    <PageWrapper>
      {/* 🌌 Ambient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-[420px] w-[420px] rounded-full bg-teal-600/20 blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
      </div>

      {/* 🧠 Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">
          Team
        </h1>
        <p className="mt-3 max-w-xl text-gray-400">
          People, roles, and presence across your workspace.
        </p>
      </motion.div>

      {/* 📊 Stats */}
      <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          {
            label: 'Total Members',
            value: 12,
            icon: Users,
            color: 'text-purple-400',
          },
          {
            label: 'Admins',
            value: 3,
            icon: ShieldCheck,
            color: 'text-blue-400',
          },
          {
            label: 'Pending Invites',
            value: 2,
            icon: UserPlus,
            color: 'text-emerald-400',
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
              <div>
                <p className="text-sm text-gray-400">
                  {stat.label}
                </p>
                <p className="text-3xl font-semibold text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 👥 Members */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member, index) => {
          const Badge = member.badge;

          return (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl
                ${member.power ? 'ring-1 ring-purple-500/40' : ''}`}
            >
              {/* ✨ Halo */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_60%)]" />

              <div className="relative z-10 p-8">
                {/* Avatar */}
                <div
                  className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${member.color} shadow-xl`}
                >
                  <Badge className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-gray-400">
                  {member.role}
                </p>

                {/* Status */}
                <div className="mt-5 flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${statusConfig[member.status]}`}
                  />
                  <span className="text-xs text-gray-400">
                    {member.status}
                  </span>
                </div>

                {member.power && (
                  <span className="mt-4 inline-block rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                    Workspace Lead
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
