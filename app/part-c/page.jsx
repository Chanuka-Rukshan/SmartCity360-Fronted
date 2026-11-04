"use client";

import { useState } from 'react';
import { AlertTriangle, Send, User, ArrowUpRight, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

export default function ComplaintsDashboard() {
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('LOW');
  const [logs, setLogs] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Backend API එකට Request යැවීම
  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanDesc = description.trim();
    if (!cleanDesc || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/part-c?description=${encodeURIComponent(cleanDesc)}&severity=${severity}`,
        { method: 'POST' }
      );
      const data = await response.json();
      if (data.status === 'success') {
        // Backend එකෙන් ආපු logs ටික උඩින්ම එකතු කිරීම
        setLogs(prevLogs => [...data.logs, ...prevLogs]);
        setDescription('');
      } else {
        setLogs(prev => [`[Backend Error] ${data.message || 'Operation failed'}`, ...prev]);
      }
    } catch (error) {
      console.error("Error connecting to Java backend:", error);
      setLogs(prev => ["[Error] Failed to connect to Java backend! Make sure server is running.", ...prev]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Citizen Complaints Escalation</h1>
      <p className="text-slate-400 mb-8">Chain of Responsibility (Connected with Java Backend)</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Complaint Submission Form */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl h-fit">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-orange-400">
            <AlertTriangle size={20} /> Submit New Complaint
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Issue Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isSubmitting}
                placeholder="E.g., Broken traffic light at 5th junction..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Severity Level</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                disabled={isSubmitting}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 transition"
              >
                <option value="LOW">Low (Can be fixed by Local Staff)</option>
                <option value="MEDIUM">Medium (Requires Supervisor)</option>
                <option value="HIGH">High (Requires City Manager)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !description.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition mt-4"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Submitting to Chain...
                </>
              ) : (
                <>
                  <Send size={18} /> Submit Complaint
                </>
              )}
            </button>
          </form>

          <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <h3 className="text-sm font-semibold text-slate-300 mb-2">Escalation Chain:</h3>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="bg-slate-950 px-2 py-1 rounded">Local Staff</span>
              <ArrowUpRight size={14} className="text-blue-500"/>
              <span className="bg-slate-950 px-2 py-1 rounded">Supervisor</span>
              <ArrowUpRight size={14} className="text-red-500"/>
              <span className="bg-slate-950 px-2 py-1 rounded text-red-400">City Manager</span>
            </div>
          </div>
        </div>

        {/* Action Logs (Activity Feed from Backend) */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col h-125">
          <h2 className="text-xl font-semibold mb-4 text-blue-400 flex items-center gap-2">
            <User size={20} /> Backend Escalation Logs
          </h2>

          <div className="flex-1 overflow-y-auto bg-black p-4 rounded-lg font-mono text-sm border border-slate-800 space-y-2">
            {logs.length === 0 ? (
              <p className="text-slate-600 italic">No complaints submitted yet...</p>
            ) : (
              logs.map((log, index) => (
                <div
                  key={index}
                  className={`pb-2 border-b border-slate-800/50 ${
                    log.includes('✅')
                      ? 'text-green-400'
                      : log.includes('⚠️') || log.includes('🚨')
                      ? 'text-orange-400'
                      : log.includes('[Error]') || log.includes('Failed')
                      ? 'text-red-400'
                      : 'text-slate-300'
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
