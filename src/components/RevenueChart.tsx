import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer } from
'recharts';
import { motion } from 'framer-motion';
const data = [
{
  name: 'Jan',
  value: 4000
},
{
  name: 'Feb',
  value: 3000
},
{
  name: 'Mar',
  value: 2000
},
{
  name: 'Apr',
  value: 2780
},
{
  name: 'May',
  value: 1890
},
{
  name: 'Jun',
  value: 2390
},
{
  name: 'Jul',
  value: 3490
},
{
  name: 'Aug',
  value: 4200
},
{
  name: 'Sep',
  value: 5100
},
{
  name: 'Oct',
  value: 4800
},
{
  name: 'Nov',
  value: 5600
},
{
  name: 'Dec',
  value: 6200
}];

export function RevenueChart() {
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
        delay: 0.2
      }}
      className="h-full w-full rounded-2xl glass-panel p-6">

      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Revenue Overview</h3>
        <select className="glass-input rounded-lg px-3 py-1 text-sm text-gray-300">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0
            }}>

            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#764ba2" stopOpacity={0} />
              </linearGradient>
            </defs>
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
              axisLine={false}
              tickFormatter={(value) => `$${value / 1000}k`} />

            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a2e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              itemStyle={{
                color: '#fff'
              }} />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#667eea"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorValue)" />

          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>);

}