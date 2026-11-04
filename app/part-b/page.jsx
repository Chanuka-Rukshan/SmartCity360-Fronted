"use client";

import { useState } from 'react';
import { ZapOff, Building, MapPin, RefreshCw, Terminal, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

export default function SmartZonesDashboard() {
  const [powerStatus, setPowerStatus] = useState({
    'bldg-a': true,
    'bldg-b': true,
    'bldg-c': true,
  });
  const [backendLogs, setBackendLogs] = useState("Waiting for backend command...");
  const [isLoading, setIsLoading] = useState(false);

  // Backend API එකට Request යැවීම
  const triggerBackendShutdown = async (actionType, targetBuildings) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/part-b?action=${actionType}`, {
        method: 'POST',
      });
      const data = await response.json();
      if (data.status === 'success') {
        setBackendLogs(data.logs);
        setPowerStatus(prev => ({ ...prev, ...targetBuildings }));
      } else {
        setBackendLogs(data.logs || "Error: Backend returned failure status.");
      }
    } catch (error) {
      console.error("Error connecting to Java backend:", error);
      setBackendLogs("Error connecting to Java backend! Make sure GlassFish/backend server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const shutdownDistrict = () => {
    triggerBackendShutdown('district', { 'bldg-a': false, 'bldg-b': false, 'bldg-c': false });
  };

  const shutdownStreet1 = () => {
    triggerBackendShutdown('street1', { 'bldg-a': false, 'bldg-b': false });
  };

  const turnOnAll = () => {
    setPowerStatus({ 'bldg-a': true, 'bldg-b': true, 'bldg-c': true });
    setBackendLogs("Power restored to all zones.");
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Smart Zones Management</h1>
          <p className="text-slate-400">Composite Pattern (Connected with Java Backend)</p>
        </div>
        <button
          onClick={turnOnAll}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg text-white font-medium transition flex items-center gap-2"
        >
          <RefreshCw size={16} /> Reset Power
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tree UI Panel */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-blue-400">City: SmartCity360</h2>
            {isLoading && <Loader2 size={16} className="animate-spin text-blue-400" />}
          </div>

          <div className="ml-4 pl-4 border-l-2 border-slate-700 space-y-4">
            <div className="flex items-center justify-between bg-slate-800 p-3 rounded-lg border border-slate-700">
              <h3 className="text-sm font-semibold flex items-center gap-2 text-purple-400">
                <MapPin size={16}/> District: Colombo Central
              </h3>
              <button
                onClick={shutdownDistrict}
                disabled={isLoading}
                className="px-2.5 py-1 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white disabled:opacity-50 rounded transition text-xs flex items-center gap-1"
              >
                <ZapOff size={14}/> Shutdown District
              </button>
            </div>

            <div className="ml-4 pl-4 border-l-2 border-slate-700 space-y-3">
              <div className="flex items-center justify-between bg-slate-800/50 p-2 rounded-lg">
                <h4 className="text-xs font-medium text-orange-400">Street: Main Street</h4>
                <button
                  onClick={shutdownStreet1}
                  disabled={isLoading}
                  className="px-2 py-0.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white disabled:opacity-50 rounded transition text-[10px] flex items-center gap-1"
                >
                  <ZapOff size={10}/> Shutdown
                </button>
              </div>

              <div className="ml-4 space-y-2">
                <div className="flex items-center justify-between p-2 bg-slate-950 border border-slate-800 rounded text-xs">
                  <span className="flex items-center gap-2"><Building size={14}/> Hospital (Bldg A)</span>
                  <span className={powerStatus['bldg-a'] ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                    {powerStatus['bldg-a'] ? 'ON' : 'OFF'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-950 border border-slate-800 rounded text-xs">
                  <span className="flex items-center gap-2"><Building size={14}/> Supermarket (Bldg B)</span>
                  <span className={powerStatus['bldg-b'] ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                    {powerStatus['bldg-b'] ? 'ON' : 'OFF'}
                  </span>
                </div>
              </div>
            </div>

            <div className="ml-4 pl-4 border-l-2 border-slate-700 space-y-3">
              <div className="flex items-center justify-between bg-slate-800/50 p-2 rounded-lg">
                <h4 className="text-xs font-medium text-orange-400">Street: Park Avenue</h4>
              </div>
              <div className="ml-4 space-y-2">
                <div className="flex items-center justify-between p-2 bg-slate-950 border border-slate-800 rounded text-xs">
                  <span className="flex items-center gap-2"><Building size={14}/> Apartment (Bldg C)</span>
                  <span className={powerStatus['bldg-c'] ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                    {powerStatus['bldg-c'] ? 'ON' : 'OFF'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Backend Execution Logs */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col h-[500px]">
          <h2 className="text-xl font-semibold mb-4 text-green-400 flex items-center gap-2">
            <Terminal size={20} /> Backend Composite Logs
          </h2>
          <div className="flex-1 bg-black p-4 rounded-lg font-mono text-xs border border-slate-800 whitespace-pre-wrap text-green-400 overflow-y-auto">
            {backendLogs}
          </div>
          <p className="text-[10px] text-slate-500 mt-3 text-center">Powered by GlassFish Java Backend & Composite Pattern</p>
        </div>
      </div>
    </div>
  );
}
