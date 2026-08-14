'use client';

import React, { useEffect, useState } from 'react';
import { Shield, Activity, Server, Database, Cpu, CheckCircle2, AlertTriangle, Terminal, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import type { SystemHealthResponse } from '@cybersentinel/shared-types';

export default function CyberSentinelLanding() {
  const [health, setHealth] = useState<SystemHealthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/api/v1/health`, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data: SystemHealthResponse = await res.json();
      setHealth(data);
    } catch (err: any) {
      setError(err.message || 'Failed to connect to FastAPI backend');
      setHealth({
        status: 'unhealthy',
        database: 'unhealthy',
        redis: 'unhealthy',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-blue-600/30 selection:text-blue-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090d16]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide text-white flex items-center gap-2">
              CYBERSENTINEL
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Phase 1 Active
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">Threat Detection & Security Monitoring</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
          <a href="#overview" className="hover:text-blue-400 transition-colors">Overview</a>
          <a href="#architecture" className="hover:text-blue-400 transition-colors">Architecture</a>
          <a href="#pipeline" className="hover:text-blue-400 transition-colors">Pipeline</a>
          <a href="#roadmap" className="hover:text-blue-400 transition-colors">Roadmap</a>
        </nav>

        <div className="flex items-center space-x-3">
          <button
            onClick={fetchHealth}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800/60 hover:bg-slate-700/60 text-xs text-slate-300 transition-colors font-mono"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-400' : ''}`} />
            Sync Status
          </button>
          <div className="h-4 w-px bg-slate-800" />
          <span className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            SOC Gateway Online
          </span>
        </div>
      </header>

      {/* Hero Header Banner */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-10">
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0b1329] to-[#090d16] p-8 md:p-12">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
              <Zap className="w-3.5 h-3.5" /> Hybrid Threat Detection Engine
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Explainable Threat Detection & Incident Monitoring
            </h2>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              Rules explain known threat behavior. Machine learning highlights baseline anomalies.
              CyberSentinel fuses both telemetry channels to present transparent risk scoring and actionable triage alerts.
            </p>
          </div>
        </div>

        {/* Live Infrastructure Health Monitor */}
        <section id="health" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" /> System Infrastructure Health
            </h3>
            <span className="text-xs text-slate-400 font-mono">
              Endpoint: <code className="text-blue-300">GET /api/v1/health</code>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* FastAPI Service */}
            <div className="glass-panel p-6 rounded-xl space-y-4 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-200">FastAPI Engine</h4>
                    <p className="text-xs text-slate-400 font-mono">REST Endpoint / Python</p>
                  </div>
                </div>
                {health?.status === 'healthy' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                )}
              </div>
              <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800">
                <span className="text-slate-400">Status</span>
                <span className={`px-2 py-0.5 rounded font-semibold uppercase ${health?.status === 'healthy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                  {loading ? 'Checking...' : health?.status || 'Unknown'}
                </span>
              </div>
            </div>

            {/* PostgreSQL Database */}
            <div className="glass-panel p-6 rounded-xl space-y-4 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-200">PostgreSQL Store</h4>
                    <p className="text-xs text-slate-400 font-mono">Events & Relational Schema</p>
                  </div>
                </div>
                {health?.database === 'healthy' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                )}
              </div>
              <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800">
                <span className="text-slate-400">Connection</span>
                <span className={`px-2 py-0.5 rounded font-semibold uppercase ${health?.database === 'healthy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                  {loading ? 'Checking...' : health?.database || 'Pending'}
                </span>
              </div>
            </div>

            {/* Redis Cache */}
            <div className="glass-panel p-6 rounded-xl space-y-4 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-200">Redis In-Memory</h4>
                    <p className="text-xs text-slate-400 font-mono">Cache & Aggregation Windows</p>
                  </div>
                </div>
                {health?.redis === 'healthy' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                )}
              </div>
              <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800">
                <span className="text-slate-400">Connection</span>
                <span className={`px-2 py-0.5 rounded font-semibold uppercase ${health?.redis === 'healthy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                  {loading ? 'Checking...' : health?.redis || 'Pending'}
                </span>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span><strong>API Connectivity Notice:</strong> {error}</span>
              </div>
              <span className="text-xs font-mono text-slate-400">Ensure backend container is running on port 8000</span>
            </div>
          )}
        </section>

        {/* Security Processing Pipeline Visualizer */}
        <section id="pipeline" className="space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" /> Security Event Telemetry Pipeline
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { step: '01', title: 'Raw Ingestion', desc: 'REST / CSV / Synthetic' },
              { step: '02', title: 'Normalization', desc: 'Standard JSON Schema' },
              { step: '03', title: 'Rule Detection', desc: 'Deterministic Logic' },
              { step: '04', title: 'ML Anomalies', desc: 'Isolation Forest' },
              { step: '05', title: 'Risk Scoring', desc: 'Bounded 0–100 Score' },
              { step: '06', title: 'Alert Triage', desc: 'SOC Dashboard' },
            ].map((item, idx) => (
              <div key={idx} className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    STEP {item.step}
                  </span>
                  {idx < 5 && <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden lg:block" />}
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-slate-200">{item.title}</h5>
                  <p className="text-[11px] text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Phase Progress Roadmap */}
        <section id="roadmap" className="glass-panel p-8 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Engineering Roadmap Status</h3>
              <p className="text-sm text-slate-400">Strict phase-based development workflow</p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Phase 1 Completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-slate-200">Phase 0: Project Definition</h4>
                <p className="text-xs text-slate-400">Master Specification, AGENTS.md, README, System Architecture, Data Flow, Security Model & 7 ADRs.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-blue-200">Phase 1: Foundation (Current)</h4>
                <p className="text-xs text-blue-300/80">Monorepo setup, Next.js UI, FastAPI API, PostgreSQL & Redis Docker Compose, Health Checks.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-start gap-3 opacity-60">
              <div className="w-5 h-5 rounded-full border border-slate-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-slate-400">Phase 2: Database Schema</h4>
                <p className="text-xs text-slate-500">SQLAlchemy models & Alembic migrations for Users, SecurityEvents, Alerts, Rules, AuditLogs.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-start gap-3 opacity-60">
              <div className="w-5 h-5 rounded-full border border-slate-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-slate-400">Phase 3: Authentication & RBAC</h4>
                <p className="text-xs text-slate-500">JWT login, token expiration, password hashing, and server-side RBAC guards (ADMIN, ANALYST, VIEWER).</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070a11] px-6 py-6 text-center text-xs text-slate-500 font-mono">
        <p>CyberSentinel — Portfolio & Educational Security Operations Platform</p>
      </footer>
    </div>
  );
}
