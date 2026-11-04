"use client";

import { useState } from 'react';
import { Shield, Lock, Activity, File, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

export default function DataSecurityDashboard() {
  const [encryption, setEncryption] = useState(false);
  const [authentication, setAuthentication] = useState(false);
  const [compression, setCompression] = useState(false);
  const [outputResult, setOutputResult] = useState("Energy_Usage: 450kWh");
  const [isLoading, setIsLoading] = useState(false);

  // Backend API ekata request eka yawana function eka
  const handleToggle = async (enc, auth, comp) => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/part-a?encryption=${enc}&authentication=${auth}&compression=${comp}`,
        { method: 'POST' }
      );
      const data = await response.json();
      if (data.status === 'success') {
        setOutputResult(data.result);
      } else {
        setOutputResult(data.message || "Failed to process security layers");
      }
    } catch (error) {
      console.error("Backend connection error:", error);
      setOutputResult("Error connecting to Java backend!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Data Streams Security Wrapper</h1>
      <p className="text-slate-400 mb-8">Decorator Pattern Implementation (Part A - Connected with Java Backend)</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Decorator Control Panel */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-blue-400">
            <Activity size={20} /> Security Layers (Decorators)
          </h2>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 border border-slate-700 rounded-lg hover:bg-slate-800 cursor-pointer transition">
              <div className="flex items-center gap-3">
                <Lock className={encryption ? "text-green-400" : "text-slate-500"} />
                <span className={encryption ? "text-white" : "text-slate-400"}>Encryption Layer</span>
              </div>
              <input
                type="checkbox"
                checked={encryption}
                onChange={(e) => {
                  const val = e.target.checked;
                  setEncryption(val);
                  handleToggle(val, authentication, compression);
                }}
                className="w-5 h-5 accent-blue-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 border border-slate-700 rounded-lg hover:bg-slate-800 cursor-pointer transition">
              <div className="flex items-center gap-3">
                <Shield className={authentication ? "text-green-400" : "text-slate-500"} />
                <span className={authentication ? "text-white" : "text-slate-400"}>Authentication Layer</span>
              </div>
              <input
                type="checkbox"
                checked={authentication}
                onChange={(e) => {
                  const val = e.target.checked;
                  setAuthentication(val);
                  handleToggle(encryption, val, compression);
                }}
                className="w-5 h-5 accent-blue-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 border border-slate-700 rounded-lg hover:bg-slate-800 cursor-pointer transition">
              <div className="flex items-center gap-3">
                <File className={compression ? "text-green-400" : "text-slate-500"} />
                <span className={compression ? "text-white" : "text-slate-400"}>Compression Layer</span>
              </div>
              <input
                type="checkbox"
                checked={compression}
                onChange={(e) => {
                  const val = e.target.checked;
                  setCompression(val);
                  handleToggle(encryption, authentication, val);
                }}
                className="w-5 h-5 accent-blue-500"
              />
            </label>
          </div>
        </div>

        {/* Live Output Display from Java Backend */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-green-400">Live Java Backend Output</h2>
            {isLoading && <Loader2 size={18} className="animate-spin text-blue-400" />}
          </div>
          <div className="flex-1 bg-black p-4 rounded-lg font-mono text-sm border border-slate-800 flex items-center justify-center break-all">
            <p className={`${outputResult.startsWith("Error") ? "text-red-400" : "text-green-500"} text-lg text-center leading-relaxed`}>
              {outputResult}
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-4 text-center">Powered by GlassFish & Java Servlets</p>
        </div>

      </div>
    </div>
  );
}
