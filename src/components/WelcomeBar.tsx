import React from 'react';
import { useData } from '../context/DataContext';
import { Heart, Star, Globe, Sparkles } from 'lucide-react';

export default function WelcomeBar() {
  const { selectedCity } = useData();

  return (
    <div className="glass-strong rounded-3xl p-6 sm:p-8 text-center animate-fade-in-up mb-6 overflow-hidden w-full max-w-full">
      {/* Decorative elements */}
      <div className="relative">
        <div className="absolute -top-4 left-1/4 text-2xl opacity-30 animate-bounce hidden sm:block">
          <Star className="h-6 w-6 text-yellow-400" />
        </div>
        <div className="absolute -top-2 right-1/4 text-2xl opacity-40 animate-pulse hidden sm:block">
          <Heart className="h-5 w-5 text-pink-400" />
        </div>
        <div className="absolute top-0 left-1/3 text-2xl opacity-25 animate-ping hidden sm:block">
          <Sparkles className="h-4 w-4 text-blue-400" />
        </div>
      </div>
      
      <div className="relative z-10">
        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4 drop-shadow-lg">
          Welcome to Smart City Dashboard
        </h2>
        <p className="text-main max-w-4xl mx-auto text-base sm:text-lg leading-relaxed px-4 sm:px-0">
          Experience the future of urban living with our comprehensive Smart City platform. 
          Discover real-time insights, monitor city metrics, and explore the best of <span className="text-primary font-semibold">{selectedCity.name}</span>.
        </p>
        
        {/* Welcome stats/features */}
        <div className="mt-6 flex flex-wrap justify-center items-center gap-3 sm:gap-6 px-4 sm:px-0">
          <div className="flex items-center space-x-2 glass px-4 py-2 rounded-full backdrop-blur-sm">
            <Globe className="h-4 w-4 text-primary" />
            <span className="text-secondary text-sm font-medium">Real-time Monitoring</span>
          </div>
          <div className="flex items-center space-x-2 glass px-4 py-2 rounded-full backdrop-blur-sm">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="text-secondary text-sm font-medium">Smart Analytics</span>
          </div>
          <div className="flex items-center space-x-2 glass px-4 py-2 rounded-full backdrop-blur-sm">
            <Heart className="h-4 w-4 text-pink-400" />
            <span className="text-secondary text-sm font-medium">Community Focused</span>
          </div>
        </div>
      </div>
    </div>
  );
}

