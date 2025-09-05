import React from 'react';
import { Activity } from 'lucide-react';

export default function TopHeading() {
  return (
    <div className="glass-strong border-b border-white/20 mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-center">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
              <div className="relative glass rounded-xl p-2 sm:p-3">
                <Activity className="h-6 w-6 sm:h-8 sm:w-8 text-primary animate-pulse" />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">Smart City Hub</h1>
              <p className="text-secondary text-xs sm:text-sm font-medium">Real-time Urban Intelligence</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

