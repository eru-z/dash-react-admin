import { motion } from 'framer-motion';
import { PageWrapper } from '../components/PageWrapper';
import {
  FolderKanban,
  Calendar,
  Users,
  CheckCircle2,
  Clock,
  LucideIcon,
} from 'lucide-react';

/* ---------------- TYPES ---------------- */

type ProjectStatus = 'Active' | 'In Review' | 'Planning';

type Project = {
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  members: number;
  due: string;
};

type StatusStyle = {
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
};

/* ---------------- DATA ---------------- */

const projects: Project[] = [
  {
    name: 'Aurora Dashboard',
    description: 'Main analytics & admin platform',
    status: 'Active',
    progress: 78,
    members: 5,
    due: 'Mar 12',
  },
  {
    name: 'Mobile App',
    description: 'iOS & Android application',
    status: 'In Review',
    progress: 92,
    members: 3,
    due: 'Feb 28',
  },
  {
    name: 'Landing Page',
    description: 'Marketing website redesign',
    status: 'Planning',
    progress: 34,
    members: 2,
    due: 'Apr 5',
  },
];

/* ---------------- STATUS STYLES ---------------- */

const statusStyles: Record<ProjectStatus, StatusStyle> = {
  Active: {
    icon: CheckCircle2,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/30',
  },
  'In Review': {
    icon: Clock,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/30',
  },
  Planning: {
    icon: Clock,
    color: 'text-gray-400',
    bg: 'bg-white/10',
    border: 'border-white/20',
  },
};

/* ---------------- COMPONENT ---------------- */

export function Projects() {
  return (
    <PageWrapper>
      {/* 🌌 Ambient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
      </div>

      {/* 🧠 Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 relative"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">
          Projects
        </h1>
        <p className="mt-3 max-w-xl text-gray-400">
          High-level visibility into execution, velocity, and delivery.
        </p>
      </motion.div>

      {/* 🗂️ Project Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const StatusIcon = statusStyles[project.status].icon;

          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl"
            >
              {/* ✨ Halo */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_60%)]" />

              {/* 🧊 Content */}
              <div className="relative z-10 p-8">
                {/* Header */}
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                    <FolderKanban className="h-5 w-5 text-purple-400" />
                  </div>
                </div>

                {/* Status Pill */}
                <div
                  className={`mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium
                    ${statusStyles[project.status].bg}
                    ${statusStyles[project.status].border}
                    ${statusStyles[project.status].color}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                  {project.status}
                </div>

                {/* Progress */}
                <div className="mb-6">
                  <div className="mb-2 flex justify-between text-xs text-gray-400">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>

                  <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {project.members} members
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {project.due}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
