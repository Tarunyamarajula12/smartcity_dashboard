import React from 'react';
import { useData } from '../context/DataContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function Crimes() {
  const { crimeStats } = useData();

  const data = crimeStats.map(s => ({
    area: s.area,
    incidents: s.incidents,
    resolved: s.resolved,
  }));

  const resolutionTrend = Array.from({ length: 7 }, (_, i) => ({ day: `D${i+1}`, rate: Math.min(100, 40 + Math.random()*60) }));
  const categoryBreakdown = [
    { name: 'Theft', value: Math.floor(Math.random()*50)+50 },
    { name: 'Assault', value: Math.floor(Math.random()*30)+20 },
    { name: 'Burglary', value: Math.floor(Math.random()*25)+15 },
    { name: 'Homicide', value: Math.floor(Math.random()*5)+1 },
  ];
  const colors = ['#f59e0b','#ef4444','#3b82f6','#10b981'];

  return (
    <div id="crimes" className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-red-500" /> City Crime Overview
        </h3>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="area" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="incidents" fill="#ef4444" name="Incidents" />
            <Bar dataKey="resolved" fill="#10b981" name="Resolved" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-56 bg-gray-50 rounded-xl p-3 border">
          <div className="text-sm font-semibold text-gray-700 mb-2">Resolution Rate (Last 7 days)</div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={resolutionTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0,100]} />
              <Tooltip />
              <Line type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="h-56 bg-gray-50 rounded-xl p-3 border">
          <div className="text-sm font-semibold text-gray-700 mb-2">Crime Category Breakdown</div>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categoryBreakdown} dataKey="value" nameKey="name" outerRadius={70} label>
                {categoryBreakdown.map((entry, index) => (
                  <Cell key={`c-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {crimeStats.map((s) => (
          <div key={s.area} className="p-4 rounded-xl border bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-gray-800">{s.area}</div>
              <div className="text-sm text-gray-500 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-green-500" /> {Math.round((s.resolved / Math.max(s.incidents,1)) * 100)}% resolved
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


