"use client";

import { useState } from 'react';
import { Lightbulb, Database, Zap, MapPin, Cpu, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

export default function StreetLightsDashboard() {
  const [deployed, setDeployed] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [stats, setStats] = useState({ totalLights: 0, sharedConfigs: 0, memorySaved: 0 });
  const [sampleLights, setSampleLights] = useState([]);

  // Backend API එකට Request යැවීම (Flyweight Pattern)
  const deployLights = async () => {
    setIsDeploying(true);
    setErrorMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/part-d`, {
        method: 'POST',
      });
      const data = await response.json();
      if (data.status === 'success') {
        setStats({
          totalLights: data.totalLights,
          sharedConfigs: data.sharedConfigs,
          memorySaved: data.memorySaved,
        });
        setSampleLights(data.sampleLights || []);
        setDeployed(true);
      } else {
        setErrorMessage(data.message || "Failed to deploy street lights from backend.");
      }
    } catch (error) {
      console.error("Error connecting to Java backend:", error);
      setErrorMessage("Error connecting to Java backend! Make sure GlassFish server is running at " + API_BASE_URL);
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Smart Street Lights</h1>
          <p className="text-slate-400">Flyweight Pattern (Connected with Java Backend)</p>
        </div>
        <button
          onClick={deployLights}
          disabled={deployed || isDeploying}
          className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
            deployed
              ? 'bg-green-600/20 text-green-500 cursor-not-allowed'
              : isDeploying
              ? 'bg-blue-600/50 text-blue-200 cursor-wait'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isDeploying ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Deploying via Flyweight...
            </>
          ) : deployed ? (
            <>
              <CheckCircle2 size={18} /> Deployed Successfully
            </>
          ) : (
            <>
              <Zap size={18} /> Deploy 10,000 Lights
            </>
          )}
        </button>
      </div>

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3">
          <AlertCircle size={20} className="shrink-0" />
          <p className="text-sm">{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Memory Optimization Stats */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-purple-400">
              <Cpu size={20} /> Backend Memory Analysis
            </h2>

            <div className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                <p className="text-slate-400 text-sm mb-1">Total StreetLight Objects</p>
                <p className="text-2xl font-bold text-white">{stats.totalLights.toLocaleString()}</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-lg border border-blue-900/50">
                <p className="text-slate-400 text-sm mb-1 flex items-center gap-2">
                  <Database size={14} className="text-blue-400"/> Shared Config Objects
                </p>
                <p className="text-3xl font-bold text-blue-400">{stats.sharedConfigs}</p>
                {deployed && <p className="text-xs text-blue-500/70 mt-1">Flyweight Factory Output</p>}
              </div>

              {deployed && (
                <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                  <p className="text-green-400/80 text-sm mb-1">Estimated RAM Saved</p>
                  <p className="text-2xl font-bold text-green-400">{stats.memorySaved}%</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sample Lights Map/List */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col h-125">
          <h2 className="text-xl font-semibold mb-4 text-orange-400 flex items-center gap-2">
            <MapPin size={20} /> Deployed Lights (Java Backend Sample)
          </h2>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {!deployed ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500">
                <Lightbulb size={48} className="mb-4 opacity-20" />
                <p>Click "Deploy 10,000 Lights" to fetch from Java backend.</p>
              </div>
            ) : (
              <>
                {sampleLights.map((light, index) => (
                  <div key={index} className="bg-slate-950 border border-slate-800 p-4 rounded-lg flex items-start justify-between hover:border-slate-600 transition">
                    <div className="flex gap-4">
                      <div className={`p-3 rounded-full h-fit ${light.color === 'Warm White' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        <Lightbulb size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1">{light.id}</h3>
                        <p className="text-xs text-slate-400 font-mono mb-2">Lat: {light.lat} | Lon: {light.lon}</p>
                        <div className="flex gap-2">
                          <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300">{light.color}</span>
                          <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300">{light.wattage}</span>
                          <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300">{light.behavior}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider bg-slate-900 px-2 py-1 rounded border border-slate-800">
                      Shared Config Active
                    </span>
                  </div>
                ))}

                <div className="text-center p-4 border border-dashed border-slate-700 rounded-lg text-slate-500">
                  + 9,997 more StreetLight objects managed via Flyweight Factory...
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
