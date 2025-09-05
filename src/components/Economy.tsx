import React from 'react';
import { useData } from '../context/DataContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area, Legend } from 'recharts';
import { TrendingUp } from 'lucide-react';

export default function Economy() {
  const { economyStats } = useData();

  const growthData = economyStats.map(s => ({ sector: s.sector, growth: s.growth }));
  const gdpData = economyStats.map(s => ({ sector: s.sector, gdp: s.gdp }));
  const employmentTrend = Array.from({ length: 12 }, (_, i) => ({ month: `M${i+1}`, rate: Math.min(12, Math.max(4, 6 + Math.random()*4)) }));

  return (
    <div id="economy" className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-600" /> City Economy Overview
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sector" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="growth" stroke="#2563eb" strokeWidth={3} name="Growth %" />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gdpData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sector" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="gdp" fill="#10b981" name="GDP (M)" />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 h-64 bg-gray-50 rounded-xl p-3 border">
        <div className="text-sm font-semibold text-gray-700 mb-2">Employment Rate Trend (12 months)</div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={employmentTrend}>
            <defs>
              <linearGradient id="emp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 15]} />
            <Tooltip />
            <Area type="monotone" dataKey="rate" stroke="#22c55e" fill="url(#emp)" name="Employment %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}


