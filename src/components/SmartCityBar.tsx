import React, { useState } from 'react';
import { Activity, Settings, Bell, Play, Pause, Wifi, Signal, Menu, X, Home, Map, Zap, Cloud, Utensils, Users } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatDistanceToNow } from 'date-fns';
import CitySelector from './CitySelector';
import NotificationDropdown from './NotificationDropdown';

export default function SmartCityBar() {
  const { selectedCity, setSelectedCity, lastUpdate, isLive, toggleLiveUpdates } = useData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const navigationItems = [
    { name: 'Dashboard', icon: Home, href: '#dashboard' },
    { name: 'Weather', icon: Cloud, href: '#weather' },
    { name: 'Energy', icon: Zap, href: '#energy' },
    { name: 'Tourism', icon: Map, href: '#tourism' },
    { name: 'Food', icon: Utensils, href: '#food' },
    { name: 'Community', icon: Users, href: '#community' },
    { name: 'Crimes', icon: Activity, href: '#crimes' },
    { name: 'Economy', icon: Signal, href: '#economy' },
  ];

  const scrollToSection = (href: string) => {
    const routes: Record<string, string> = {
      '#dashboard': '/#/',
      '#weather': '/#/weather',
      '#energy': '/#/energy',
      '#tourism': '/#/tourism',
      '#food': '/#/food',
      '#community': '/#/events',
      '#crimes': '/#/crimes',
      '#economy': '/#/economy'
    };
    const path = routes[href];
    if (path) {
      // Navigate to page, then scroll to anchor id if present
      const afterNav = () => {
        const targetId = href.replace('#', '');
        if (targetId) {
          // Small timeout to ensure the page content is mounted
          const tryScroll = (retries: number) => {
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (retries > 0) {
              setTimeout(() => tryScroll(retries - 1), 80);
            }
          };
          tryScroll(5);
        }
      };
      window.location.hash = path.replace('/#', '');
      afterNav();
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="relative glass-strong shadow-2xl overflow-visible border-b border-white/20 mb-6">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 bg-black/10">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-4 left-4 w-2 h-2 bg-white/20 rounded-full animate-ping"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-white/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-6 left-1/4 w-1.5 h-1.5 bg-white/25 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-white/20 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full overflow-visible">
        {/* City Selector - Top Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 py-4 border-b border-white/20">
          <div className="hidden sm:block sm:flex-1"></div>
          <CitySelector 
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
          />
          <div className="sm:flex-1 flex justify-end w-full sm:w-auto">
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Live Status Button */}
              <div className="flex items-center space-x-3 glass rounded-xl px-4 py-2">
                <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
                <span className="text-sm text-white font-medium">
                  {isLive ? 'LIVE' : 'PAUSED'}
                </span>
                <span className="text-xs text-main">
                  {formatDistanceToNow(lastUpdate, { addSuffix: true })}
                </span>
              </div>
              
              {/* Pause/Play Button */}
              <button
                onClick={toggleLiveUpdates}
                className={`btn-cta p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  isLive 
                    ? 'opacity-100' 
                    : 'opacity-60 hover:opacity-100'
                }`}
                title={isLive ? 'Pause Updates' : 'Resume Updates'}
              >
                {isLive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex justify-between items-center h-16 sm:h-20 gap-3 flex-wrap">
          {/* Left spacer for layout balance */}
          <div className="hidden"></div>

          {/* Navigation - Wrapped buttons (no horizontal scrolling) */}
          <div className="hidden lg:flex items-center flex-1 justify-start">
            <div className="flex flex-wrap items-center justify-start gap-2">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="nav-button group"
                >
                  <div className="flex items-center space-x-2">
                    <item.icon className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
            <div className="relative">
              <button 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className={`p-3 glass-dark rounded-xl transition-all duration-300 transform hover:scale-105 relative group text-main hover:text-primary ${
                  isNotificationOpen ? 'bg-white/20 text-primary' : ''
                }`}
              >
                <Bell className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </button>
              
              {/* Notification Dropdown */}
              <NotificationDropdown 
                isOpen={isNotificationOpen}
                onClose={() => setIsNotificationOpen(false)}
              />
            </div>

            <button className="p-3 glass-dark rounded-xl transition-all duration-300 transform hover:scale-105 text-main hover:text-primary">
              <Settings className="h-5 w-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 glass-dark rounded-xl transition-all duration-300 text-main hover:text-primary"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden glass-container rounded-b-2xl overflow-hidden animate-in slide-in-from-top-2 duration-300">
            <nav className="p-4">
              <div className="grid grid-cols-2 gap-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center space-x-3 p-3 glass-dark rounded-xl transition-all duration-300 text-main hover:text-primary"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
