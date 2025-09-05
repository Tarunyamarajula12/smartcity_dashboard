import React from 'react';
import MetricsGrid from './MetricsGrid';
import TrafficMonitor from './TrafficMonitor';
import PollutionTracker from './PollutionTracker';
import EventsFeed from './EventsFeed';
import CityMap from './CityMap';
import RealTimeCharts from './RealTimeCharts';
import { useData } from '../context/DataContext';
import { Activity, Zap, Cloud, MapPin } from 'lucide-react';

export default function Dashboard() {
  const { selectedCity, trafficData, pollutionData, cityEvents, crimeCategories, goldRates } = useData();
  
  return (
    <div className="min-h-screen">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard content starts here */}
        <div id="dashboard" className="space-y-8">
          {/* City AI Summary */}
          <div className="glass-strong rounded-2xl p-6 animate-fade-in-up">
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 flex items-center gap-2"><Activity className="h-5 w-5 text-primary"/> City AI Summary</h3>
            <p className="text-main text-sm sm:text-base">
              In {selectedCity.name}, traffic is currently {Math.round(
                (trafficData.reduce((s, a) => s + a.congestionLevel, 0) / Math.max(trafficData.length, 1))
              )}% with average speeds around {Math.round(
                (trafficData.reduce((s, a) => s + a.averageSpeed, 0) / Math.max(trafficData.length, 1))
              )} mph. Air quality is trending at an average AQI of {Math.round(
                (pollutionData.reduce((s, a) => s + a.aqi, 0) / Math.max(pollutionData.length, 1))
              )}, with PM2.5 near {Math.round(
                (pollutionData.reduce((s, a) => s + a.pm25, 0) / Math.max(pollutionData.length, 1))
              )} μg/m³ and CO₂ around {Math.round(
                (pollutionData.reduce((s, a) => s + a.co2, 0) / Math.max(pollutionData.length, 1))
              )} ppm. There are {cityEvents.length} active events across the city.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-secondary">
              <span className="flex items-center gap-1"><Zap className="h-3 w-3"/> Energy & Charts</span>
              <span className="flex items-center gap-1"><Cloud className="h-3 w-3"/> Weather & AQI</span>
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3"/> Map & Events</span>
            </div>
            {/* Personal AI Suggestions */}
            <div className="mt-4 glass rounded-xl p-4">
              <h4 className="text-white font-semibold mb-2">Personal AI Suggestions</h4>
              <ul className="list-disc list-inside text-main text-sm space-y-1">
                <li>Plan travel during low congestion hours based on live traffic trends.</li>
                <li>Consider indoor activities when AQI exceeds 100; carry masks if sensitive.</li>
                <li>Leverage public events near you; expect delays in high-priority zones.</li>
                <li>Track gold rate dips this week if planning jewelry purchases.</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="glass rounded-xl p-4">
              <div className="font-semibold text-white mb-2">Crimes (Today / Week)</div>
              <div className="grid grid-cols-2 gap-2 text-main">
                {crimeCategories.map((c) => (
                  <div key={c.category} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                    <span>{c.category}</span>
                    <span className="text-white font-semibold">{c.today} / {c.week}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="font-semibold text-white mb-2">Economy (Gold Rates)</div>
              <div className="space-y-2 text-main">
                {goldRates.map((g) => (
                  <div key={g.metal} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                    <span>{g.metal}</span>
                    <span className="text-white font-semibold">₹{g.today}/g · 7d avg ₹{g.weekAvg}/g</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Metrics Overview */}
          <div>
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-slide-in-left">
              <h3 className="text-2xl font-semibold text-primary mb-2">Key Performance Indicators</h3>
              <p className="text-main text-sm">Real-time overview of critical city metrics</p>
            </div>
            <MetricsGrid />
          </div>
          
          {/* Weather & Energy moved to dedicated pages */}
          
          {/* Charts and Map Section */}
          <div>
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-fade-in-up">
              <h3 className="text-2xl font-semibold text-primary mb-2">Analytics & Visualization</h3>
              <p className="text-main text-sm">Interactive charts and city overview</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <RealTimeCharts />
              <CityMap />
            </div>
          </div>

          {/* Tourism & Food moved to dedicated pages */}
          
          {/* Monitoring Section */}
          <div id="monitoring">
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-fade-in-up">
              <h3 className="text-2xl font-semibold text-primary mb-2">Real-Time Monitoring</h3>
              <p className="text-main text-sm">Live tracking of traffic, pollution, and city events</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              <TrafficMonitor />
              <PollutionTracker />
              <EventsFeed />
            </div>
          </div>



          {/* Footer Info */}
          <div className="mt-16 pt-8">
            <div className="glass-strong rounded-2xl p-8 text-center animate-fade-in-up">
              <div className="text-main text-sm">
                <p className="text-lg font-medium mb-2">Smart City Hub • Powered by Real-Time Data • Last updated every 5 seconds</p>
                <p className="mb-2">Comprehensive urban intelligence platform for modern cities</p>
                <p>Built with React, TypeScript, and Tailwind CSS</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}