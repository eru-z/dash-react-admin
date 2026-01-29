import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell } from
'recharts';
import { motion } from 'framer-motion';
const data = [
{
  name: 'Mon',
  value: 24
},
{
  name: 'Tue',
  value: 13
},
{
  name: 'Wed',
  value: 98
},
{
  name: 'Thu',
  value: 39
},
{
  name: 'Fri',
  value: 48
},
{
  name: 'Sat',
  value: 38
},
{
  name: 'Sun',
  value: 43
}];

export function ActivityChart() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      transition={{
        duration: 0.5,
        delay: 0.3
      }}
      className="h-full w-full rounded-2xl glass-panel p-6">

      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">User Activity</h3>
        <button className="text-sm text-teal-400 hover:text-teal-300 transition-colors">
          View Report
        </button>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0
            }}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false} />

            <XAxis
              dataKey="name"
              stroke="#718096"
              tick={{
                fill: '#718096',
                fontSize: 12
              }}
              tickLine={false}
              axisLine={false} />

            <YAxis
              stroke="#718096"
              tick={{
                fill: '#718096',
                fontSize: 12
              }}
              tickLine={false}
              axisLine={false} />

            <Tooltip
              cursor={{
                fill: 'rgba(255,255,255,0.05)'
              }}
              contentStyle={{
                backgroundColor: '#1a1a2e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px'
              }}
              itemStyle={{
                color: '#fff'
              }} />

            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) =>
              <Cell
                key={`cell-${index}`}
                fill={`url(#colorGradient-${index})`} />

              )}
            </Bar>
            <defs>
              {data.map((entry, index) =>
              <linearGradient
                key={`colorGradient-${index}`}
                id={`colorGradient-${index}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1">

                  <stop offset="0%" stopColor="#38ef7d" />
                  <stop offset="100%" stopColor="#11998e" />
                </linearGradient>
              )}
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>);

}