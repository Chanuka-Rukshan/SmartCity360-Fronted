"use client";

import { useState, useEffect } from 'react';
import { Sliders, Volume2, Car, CheckCircle2, XCircle, Code, Loader2, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

export default function CityPoliciesDashboard() {
  const [noiseLevel, setNoiseLevel] = useState(40);
  const [isParkingTime, setIsParkingTime] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const [evaluation, setEvaluation] = useState({
    expr1Pass: true,
    expr2Pass: true,
    finalPolicyPass: true,
  });

  // Debounced Policy Evaluation with Java Backend (prevents race conditions)
  useEffect(() => {
    let isCancelled = false;
    const timeoutId = setTimeout(async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/part-e?noise=${noiseLevel}&parking=${isParkingTime}`,
          { method: 'POST' }
        );
        const data = await response.json();
        if (!isCancelled && data.status === 'success') {
          setEvaluation({
            expr1Pass: data.expr1Pass,
            expr2Pass: data.expr2Pass,
            finalPolicyPass: data.finalPolicyPass,
          });
        }
      } catch (error) {
        if (!isCancelled) {
          console.error("Error connecting to Java backend:", error);
          setErrorMessage("Error connecting to Java backend! Make sure GlassFish is running at " + API_BASE_URL);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }, 250);

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [noiseLevel, isParkingTime]);

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">City Policies Interpreter</h1>
      <p className="text-slate-400 mb-8">Interpreter Pattern (Connected with Java Backend)</p>

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3">
          <AlertCircle size={20} className="shrink-0" />
          <p className="text-sm">{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* City Context Setup (Inputs) */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold flex items-center gap-2 text-blue-400">
              <Sliders size={20} /> City Context (Live Environment)
            </h2>
            {isLoading && <Loader2 size={18} className="animate-spin text-blue-400" />}
          </div>

          <div className="space-y-8">
            {/* Noise Level Slider */}
            <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
              <div className="flex justify-between items-center mb-4">
                <label className="font-medium text-slate-300 flex items-center gap-2">
                  <Volume2 size={18} className="text-slate-400"/> Current Noise Level
                </label>
                <span className={`font-mono text-lg font-bold ${evaluation.expr1Pass ? 'text-green-400' : 'text-red-400'}`}>
                  {noiseLevel} dB
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={noiseLevel}
                onChange={(e) => setNoiseLevel(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>Quiet (0 dB)</span>
                <span>Limit (50 dB)</span>
                <span>Loud (100 dB)</span>
              </div>
            </div>

            {/* Parking Time Toggle */}
            <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
              <div className="flex justify-between items-center">
                <label className="font-medium text-slate-300 flex items-center gap-2">
                  <Car size={18} className="text-slate-400"/> Is it Parking Time?
                </label>

                <button
                  type="button"
                  onClick={() => setIsParkingTime(prev => !prev)}
                  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none ${isParkingTime ? 'bg-blue-600' : 'bg-slate-600'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${isParkingTime ? 'translate-x-8' : 'translate-x-1'}`} />
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-3">Toggle to evaluate parking policy via Java backend.</p>
            </div>
          </div>
        </div>

        {/* Interpreter Engine Output from Backend */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col">
          <h2 className="text-xl font-semibold mb-4 text-orange-400 flex items-center gap-2">
            <Code size={20} /> Java Backend Interpreter Evaluation
          </h2>

          <div className="bg-black p-5 rounded-lg border border-slate-800 mb-6">
            <p className="text-xs text-slate-500 mb-1">Defined Policy (DSL):</p>
            <p className="font-mono text-white text-sm">
              <span className="text-purple-400">PolicyExpression</span> rule = <br/>
              &nbsp;&nbsp;<span className="text-blue-400">AND</span>(<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;NOISE_LIMIT &lt;= 50,<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;PARKING_ALLOWED == TRUE<br/>
              &nbsp;&nbsp;)
            </p>
          </div>

          <div className="flex-1 space-y-4">
            <h3 className="text-sm font-semibold text-slate-300 border-b border-slate-800 pb-2">Execution Trace:</h3>

            <div className="flex justify-between items-center font-mono text-sm">
              <span className="text-slate-400">1. NoiseLimitExpression(50):</span>
              {evaluation.expr1Pass ? (
                <span className="text-green-400 flex items-center gap-1"><CheckCircle2 size={16}/> PASS</span>
              ) : (
                <span className="text-red-400 flex items-center gap-1"><XCircle size={16}/> FAIL</span>
              )}
            </div>

            <div className="flex justify-between items-center font-mono text-sm">
              <span className="text-slate-400">2. ParkingExpression(true):</span>
              {evaluation.expr2Pass ? (
                <span className="text-green-400 flex items-center gap-1"><CheckCircle2 size={16}/> PASS</span>
              ) : (
                <span className="text-red-400 flex items-center gap-1"><XCircle size={16}/> FAIL</span>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="font-bold text-slate-200">AndExpression Result:</span>
              <div className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 ${evaluation.finalPolicyPass ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {evaluation.finalPolicyPass ? <><CheckCircle2 size={20}/> POLICY COMPLIANT</> : <><XCircle size={20}/> POLICY VIOLATION</>}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
