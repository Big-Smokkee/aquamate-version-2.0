import React, { useState } from 'react';
import { AlertTriangle, AlertOctagon, Bell, CheckCircle, Info, ShieldCheck, RefreshCw, UserCheck } from 'lucide-react';

const AlertSection = () => {
    // --- DSS & Live Sensors State (Ready for AI/ML Backend) ---
    const [alerts, setAlerts] = useState([
        {
            id: 1,
            parameter: 'Dissolved Oxygen',
            message: 'DO levels dropped to 3.2 mg/L. Tilapia growth might slow down if sustained.',
            severity: 'critical', // critical | warning | safe
            status: 'active',     // active | resolved-manual | resolved-auto
            time: 'Just Now',
            dssRecommendation: 'DSS Action: Triggering core automated relays. Please ensure secondary aerators are functional.'
        },
        {
            id: 2,
            parameter: 'Water pH',
            message: 'pH level is hovering around 6.3. Slightly acidic for optimal Tilapia breeding.',
            severity: 'warning',
            status: 'active',
            time: '14 mins ago',
            dssRecommendation: 'DSS Action: Monitor for 30 mins. If it drops below 6.0, mild agricultural limestone buffering is advised.'
        },
        {
            id: 3,
            parameter: 'Water Temperature',
            message: 'Water temp stabilized at 28.5°C. Perfect metabolism range for Tilapia.',
            severity: 'safe',
            status: 'resolved-auto',
            time: '1 hour ago',
            dssRecommendation: 'DSS Action: System auto-regulated via shaded canopy control.'
        },
        {
            id: 4,
            parameter: 'Turbidity',
            message: 'Suspended solids exceeded 45 NTU due to excessive feeding runoff.',
            severity: 'warning',
            status: 'resolved-manual',
            time: '2 hours ago',
            dssRecommendation: 'DSS Action: Resolved manually via mechanical filter backwashing.'
        }
    ]);

    // Counters based on current states
    const criticalCount = alerts.filter(a => a.status === 'active' && a.severity === 'critical').length;
    const warningCount = alerts.filter(a => a.status === 'active' && a.severity === 'warning').length;
    const safeCount = alerts.filter(a => a.status === 'active' && a.severity === 'safe').length;

    // Manual Action Handler
    const handleManualResolve = (id) => {
        setAlerts(prev => prev.map(alert =>
            alert.id === id ? { ...alert, status: 'resolved-manual' } : alert
        ));
    };

    return (
        <div className="bg-slate-800 p-5 rounded-2xl shadow-md border border-slate-700 font-sans text-slate-100">

            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-700/60 pb-5">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-teal-500/10 rounded-xl text-teal-400">
                        <Bell size={22} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white">Smart Alert Center</h2>
                        <p className="text-xs text-slate-400">Decision Support System (DSS) Anomalies & Resolution History</p>
                    </div>
                </div>

                {/* Live Severity Trackers */}
                <div className="flex flex-wrap gap-2">
                    <span className="badge bg-rose-500/20 border border-rose-500/30 text-rose-400 font-bold px-2.5 py-3 rounded-lg text-xs flex gap-1">
                        {criticalCount} Critical
                    </span>
                    <span className="badge bg-amber-500/20 border border-amber-500/30 text-amber-400 font-bold px-2.5 py-3 rounded-lg text-xs flex gap-1">
                        {warningCount} Warning
                    </span>
                    <span className="badge bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold px-2.5 py-3 rounded-lg text-xs flex gap-1">
                        {safeCount} Stable
                    </span>
                </div>
            </div>

            {/* Alert Iteration */}
            <div className="space-y-4">
                {alerts.map((alert) => (
                    <div
                        key={alert.id}
                        className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between gap-4 transition-all ${alert.status !== 'active' ? 'bg-slate-900/30 border-slate-800 opacity-60' :
                            alert.severity === 'critical' ? 'bg-rose-950/20 border-rose-500/20' :
                                alert.severity === 'warning' ? 'bg-amber-950/10 border-amber-500/20' :
                                    'bg-slate-900/60 border-slate-700'
                            }`}
                    >
                        <div className="flex gap-3 items-start">
                            {/* Dynamic Severity Icons */}
                            <div className="mt-1 shrink-0">
                                {alert.severity === 'critical' && <AlertOctagon size={18} className="text-rose-400" />}
                                {alert.severity === 'warning' && <AlertTriangle size={18} className="text-amber-400" />}
                                {alert.severity === 'safe' && <CheckCircle size={18} className="text-emerald-400" />}
                            </div>

                            <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-sm text-white tracking-wide">{alert.parameter}</span>
                                    <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-500 font-mono">{alert.time}</span>

                                    {/* Resolution Status Badges */}
                                    {alert.status === 'resolved-auto' && (
                                        <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                                            <RefreshCw size={10} /> Auto Resolved
                                        </span>
                                    )}
                                    {alert.status === 'resolved-manual' && (
                                        <span className="text-[10px] bg-sky-950 text-sky-400 border border-sky-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                                            <UserCheck size={10} /> Manually Resolved
                                        </span>
                                    )}
                                    {alert.status === 'active' && (
                                        <span className="text-[10px] bg-rose-950 text-rose-400 border border-rose-800/40 px-2 py-0.5 rounded-full pulse">
                                            Active Threat
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">{alert.message}</p>

                                {/* Decoupled DSS Section ready for AI payload injection */}
                                {alert.dssRecommendation && (
                                    <div className="mt-2 text-[11px] bg-slate-950/50 p-2 rounded-lg border border-slate-700/40 text-slate-400 font-mono">
                                        {alert.dssRecommendation}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Control Actions */}
                        <div className="flex items-center justify-end shrink-0">
                            {alert.status === 'active' ? (
                                <button
                                    onClick={() => handleManualResolve(alert.id)}
                                    className="btn btn-xs bg-slate-700 hover:bg-emerald-600 border border-slate-600 hover:border-emerald-500 text-slate-200 hover:text-white rounded-lg px-3 py-1 normal-case transition-all"
                                >
                                    Mark Solved
                                </button>
                            ) : (
                                <span className="text-xs text-slate-600 font-medium flex items-center gap-1">
                                    <ShieldCheck size={12} /> Closed
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AlertSection;