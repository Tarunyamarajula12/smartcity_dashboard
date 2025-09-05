import React from 'react';
import { Clock, AlertTriangle, MapPin, Users, Zap, Activity, X } from 'lucide-react';
import { useData } from '../context/DataContext';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationDropdown({ isOpen, onClose }: NotificationDropdownProps) {
  const { selectedCity } = useData();

  // Mock live events data - in a real app, this would come from an API
  const liveEvents = [
    {
      id: 1,
      type: 'alert',
      icon: AlertTriangle,
      title: 'Traffic Alert',
      message: `Heavy congestion on Main Street near ${selectedCity.name} downtown`,
      time: '2 minutes ago',
      severity: 'high',
      color: 'text-red-400'
    },
    {
      id: 2,
      type: 'info',
      icon: Users,
      title: 'Event Update',
      message: 'City Festival attendance reached 5,000 people at Central Park',
      time: '5 minutes ago',
      severity: 'medium',
      color: 'text-blue-400'
    },
    {
      id: 3,
      type: 'warning',
      icon: Zap,
      title: 'Energy Alert',
      message: 'Peak energy consumption detected in Sector 7',
      time: '8 minutes ago',
      severity: 'medium',
      color: 'text-yellow-400'
    },
    {
      id: 4,
      type: 'success',
      icon: Activity,
      title: 'Air Quality Update',
      message: 'Air quality improved to "Good" level citywide',
      time: '12 minutes ago',
      severity: 'low',
      color: 'text-green-400'
    },
    {
      id: 5,
      type: 'info',
      icon: MapPin,
      title: 'New POI Added',
      message: 'Smart bus stop installed at Tech District',
      time: '15 minutes ago',
      severity: 'low',
      color: 'text-blue-400'
    }
  ];

  if (!isOpen) return null;

  const getSeverityBadge = (severity: string) => {
    const badges = {
      high: 'bg-red-500/20 text-red-400 border-red-500/30',
      medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      low: 'bg-green-500/20 text-green-400 border-green-500/30'
    };
    return badges[severity as keyof typeof badges] || badges.low;
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Notification Dropdown */}
      <div className="fixed left-1/2 -translate-x-1/2 top-24 sm:absolute sm:top-full sm:right-0 sm:left-auto sm:translate-x-0 mt-2 w-[92vw] sm:w-80 md:w-96 max-w-[92vw] sm:max-w-none glass-strong rounded-2xl shadow-2xl border border-white/20 z-[9999] animate-in slide-in-from-top-2 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/20">
          <div>
            <h3 className="text-lg font-semibold text-white">Live Events Feed</h3>
            <p className="text-sm text-main">{selectedCity.name} • {liveEvents.length} active notifications</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 glass-dark rounded-lg hover:bg-white/20 transition-colors duration-200 text-main hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Events List */}
        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
          {liveEvents.map((event, index) => (
            <div 
              key={event.id}
              className={`p-4 hover:bg-white/5 transition-colors duration-200 ${
                index !== liveEvents.length - 1 ? 'border-b border-white/10' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                {/* Event Icon */}
                <div className={`p-2 rounded-lg glass-dark ${event.color}`}>
                  <event.icon className="h-4 w-4" />
                </div>
                
                {/* Event Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-white truncate">{event.title}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full border ${getSeverityBadge(event.severity)}`}>
                      {event.severity}
                    </span>
                  </div>
                  <p className="text-sm text-main leading-relaxed mb-2">{event.message}</p>
                  <div className="flex items-center space-x-2 text-xs text-secondary">
                    <Clock className="h-3 w-3" />
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/20 bg-black/10">
          <div className="flex items-center justify-between">
            <div className="text-xs text-secondary">
              <span className="flex items-center space-x-1">
                <Activity className="h-3 w-3" />
                <span>Auto-refreshing every 30s</span>
              </span>
            </div>
            <button className="text-xs text-primary hover:text-white transition-colors duration-200 font-medium">
              View All Events
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

