import React from 'react';
import { motion } from 'framer-motion';
import { User, ShoppingCart, Mail, Star, Settings } from 'lucide-react';
const activities = [
{
  id: 1,
  user: 'Alex Morgan',
  action: 'subscribed to',
  target: 'Pro Plan',
  time: '2 min ago',
  icon: Star,
  color: 'text-yellow-400',
  bg: 'bg-yellow-400/10'
},
{
  id: 2,
  user: 'Sarah Chen',
  action: 'purchased',
  target: 'UI Kit Bundle',
  time: '1 hour ago',
  icon: ShoppingCart,
  color: 'text-purple-400',
  bg: 'bg-purple-400/10'
},
{
  id: 3,
  user: 'Mike Wilson',
  action: 'sent a message',
  target: 'Support',
  time: '3 hours ago',
  icon: Mail,
  color: 'text-blue-400',
  bg: 'bg-blue-400/10'
},
{
  id: 4,
  user: 'System',
  action: 'updated',
  target: 'v2.4.0',
  time: '5 hours ago',
  icon: Settings,
  color: 'text-emerald-400',
  bg: 'bg-emerald-400/10'
},
{
  id: 5,
  user: 'New User',
  action: 'registered',
  target: '',
  time: '1 day ago',
  icon: User,
  color: 'text-pink-400',
  bg: 'bg-pink-400/10'
}];

export function RecentActivity() {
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
        delay: 0.4
      }}
      className="h-full w-full rounded-2xl glass-panel p-6">

      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
        <button className="text-sm text-gray-400 hover:text-white transition-colors">
          See All
        </button>
      </div>

      <div className="space-y-6">
        {activities.map((activity, index) =>
        <motion.div
          key={activity.id}
          initial={{
            opacity: 0,
            x: -20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            delay: 0.5 + index * 0.1
          }}
          className="group flex items-center gap-4">

            <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activity.bg} ${activity.color} ring-2 ring-transparent transition-all duration-300 group-hover:ring-${activity.color.split('-')[1]}-400/50`}>

              <activity.icon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-300 truncate">
                <span className="font-semibold text-white">
                  {activity.user}
                </span>{' '}
                {activity.action}{' '}
                <span className="font-medium text-white">
                  {activity.target}
                </span>
              </p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
            <div className="h-2 w-2 rounded-full bg-gray-700 group-hover:bg-white transition-colors" />
          </motion.div>
        )}
      </div>
    </motion.div>);

}