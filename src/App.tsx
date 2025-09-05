import React from 'react';
import Dashboard from './components/Dashboard';
import { DataProvider } from './context/DataContext';
import CityBannerWrapper from './components/CityBannerWrapper';
import AppWrapper from './components/AppWrapper';
import SmartCityBar from './components/SmartCityBar';
import WelcomeBar from './components/WelcomeBar';
import TopHeading from './components/TopHeading';
import { HashRouter, Routes, Route } from 'react-router-dom';
import RealTimeCharts from './components/RealTimeCharts';
import CityMap from './components/CityMap';
import WeatherEnvironment from './components/WeatherEnvironment';
import EnergyConsumption from './components/EnergyConsumption';
import TrafficMonitor from './components/TrafficMonitor';
import PollutionTracker from './components/PollutionTracker';
import EventsFeed from './components/EventsFeed';
import FamousFood from './components/FamousFood';
import TouristPlaces from './components/TouristPlaces';
import Crimes from './components/Crimes';
import Economy from './components/Economy';

function App() {
  return (
    <DataProvider>
      <AppWrapper>
        {/* Animated glass background */}
        <div className="glass-background"></div>
        
        {/* Main content with glass container */}
        <div className="min-h-screen relative w-full overflow-x-hidden">
          <div className="glass-container min-h-screen w-full overflow-hidden">
            <HashRouter>
              {/* Top Heading: Smart City Hub */}
              <TopHeading />
              
              {/* 1st Bar: Smart City Bar - navigation and controls */}
              <SmartCityBar />
              
              {/* 2nd Bar: Welcome to Smart City Bar - below the first bar */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <WelcomeBar />
              </div>
              
              {/* 3rd Bar: City Banner - at third place */}
              <CityBannerWrapper />
              
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/charts" element={<RealTimeCharts />} />
                <Route path="/map" element={<CityMap />} />
                <Route path="/weather" element={<WeatherEnvironment />} />
                <Route path="/energy" element={<EnergyConsumption />} />
                <Route path="/food" element={<FamousFood />} />
                <Route path="/tourism" element={<TouristPlaces />} />
                <Route path="/traffic" element={<TrafficMonitor />} />
                <Route path="/pollution" element={<PollutionTracker />} />
                <Route path="/events" element={<EventsFeed />} />
                <Route path="/crimes" element={<Crimes />} />
                <Route path="/economy" element={<Economy />} />
                <Route path="*" element={<Dashboard />} />
              </Routes>
            </HashRouter>
          </div>
        </div>
      </AppWrapper>
    </DataProvider>
  );
}

export default App;