import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CloudSun, Droplets, Wind, Thermometer } from 'lucide-react';

const WEATHER_DATA = [
  { temp: 32, condition: 'Sunny', humidity: 45, wind: 12, icon: '☀️', bg: 'from-amber-400 to-orange-500' },
  { temp: 28, condition: 'Partly Cloudy', humidity: 60, wind: 8, icon: '⛅', bg: 'from-blue-400 to-sky-500' },
  { temp: 30, condition: 'Hot & Humid', humidity: 75, wind: 5, icon: '🌤️', bg: 'from-yellow-400 to-amber-500' },
  { temp: 26, condition: 'Pleasant', humidity: 55, wind: 15, icon: '🌥️', bg: 'from-teal-400 to-emerald-500' },
];

export default function WeatherCard({ city }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const idx = Math.abs(city?.charCodeAt(0) || 0) % WEATHER_DATA.length;
    setTimeout(() => setWeather(WEATHER_DATA[idx]), 600);
  }, [city]);

  if (!weather) {
    return (
      <div className="rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 p-5 animate-pulse h-36" />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl bg-gradient-to-r ${weather.bg} p-5 text-white shadow-xl overflow-hidden relative`}
    >
      <div className="absolute top-2 right-2 text-6xl opacity-30">{weather.icon}</div>
      <div className="relative z-10">
        <p className="font-nunito font-bold text-white/80 text-sm">📍 {city || 'Your City'}</p>
        <div className="flex items-end gap-2 mt-1">
          <span className="text-5xl font-nunito font-extrabold">{weather.temp}°</span>
          <span className="text-lg font-nunito font-semibold mb-1">{weather.condition}</span>
        </div>
        <div className="flex gap-4 mt-3">
          <div className="flex items-center gap-1 text-white/90 text-xs font-nunito">
            <Droplets className="w-3.5 h-3.5" /> {weather.humidity}%
          </div>
          <div className="flex items-center gap-1 text-white/90 text-xs font-nunito">
            <Wind className="w-3.5 h-3.5" /> {weather.wind} km/h
          </div>
        </div>
      </div>
    </motion.div>
  );
}