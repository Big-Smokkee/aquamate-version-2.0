import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import {
    AlertTriangle,
    AlertOctagon,
    Bell,
    CheckCircle,
    ShieldCheck,
    RefreshCw,
    UserCheck,
    Loader2,
    Filter
} from 'lucide-react';

// ⏱️ Helper Function: Real-Time Dynamic Relative Time
const getRelativeTime = (dateString) => {
    if (!dateString) return 'N/A';
    const now = new Date();
    const past = new Date(dateString);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
};

const AlertSection = () => {
    const { user } = useContext(AuthContext);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // 'all' | 'critical' | 'warning' | 'resolved'

    // ১. Fetch User Alerts from Backend API
    const fetchUserAlerts = async (isSilent = false) => {
        if (!user) return;
        try {
            if (!isSilent) setLoading(true); // প্রথমবার শুধু স্পিনার দেখাবে

            const token = await user.getIdToken();
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/alerts/my-alerts`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const result = await response.json();
            if (result.success) {
                setAlerts(result.data || []);
            }
        } catch (err) {
            console.error("Alert Fetch Error:", err);
        } finally {
            if (!isSilent) setLoading(false);
        }
    };

    useEffect(() => {
        if (!user?.uid) return;

        // A. প্রথমবার ডাটা আনা
        fetchUserAlerts(false);

        // B. প্রতি ৫ সেকেন্ড পর পর পেজ না রিফ্রেশ করেই ব্যাকগ্রাউন্ডে ডাটা আপডেট করা
        const pollInterval = setInterval(() => {
            fetchUserAlerts(true); // true মানে সাইলেন্ট আপডেট (UI-তে ফ্ল্যাশিং হবে না)
        }, 5000);

        // C. Cleanup Interval on component unmount
        return () => clearInterval(pollInterval);
    }, [user?.uid]);

    // ২. Handle Manual Solve Button Click
    const handleManualResolve = async (alertId) => {
        if (!user) return;
        try {
            const token = await user.getIdToken();
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/alerts/${alertId}/read`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            if (result.success) {
                setAlerts(prev => prev.map(a =>
                    a.alertId === alertId ? { ...a, alertStatus: 'resolved-manual' } : a
                ));
            }
        } catch (err) {
            console.error("Error updating alert status:", err);
        }
    };

    // Severity Counters
    const criticalCount = alerts.filter(a => (a.alertStatus === 'active' || a.alertStatus === 'unread') && a.alertType?.toLowerCase() === 'critical').length;
    const warningCount = alerts.filter(a => (a.alertStatus === 'active' || a.alertStatus === 'unread') && a.alertType?.toLowerCase() === 'warning').length;
    const resolvedCount = alerts.filter(a => a.alertStatus === 'resolved-manual' || a.alertStatus === 'resolved-auto').length;

    // Filter Logic for Interactive Badges
    const filteredAlerts = alerts.filter(a => {
        const status = a.alertStatus;
        const type = a.alertType?.toLowerCase();
        const isActive = status === 'active' || status === 'unread';

        if (filter === 'critical') return isActive && type === 'critical';
        if (filter === 'warning') return isActive && type === 'warning';
        if (filter === 'resolved') return status === 'resolved-manual' || status === 'resolved-auto';
        return true; // 'all'
    });

    if (loading) {
        return (
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center flex flex-col items-center justify-center min-h-75">
                <Loader2 className="animate-spin text-teal-400 mb-2" size={32} />
                <p className="text-slate-400 font-semibold text-sm">Syncing real-time system alerts...</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-800 p-5 rounded-2xl shadow-md border border-slate-700 font-sans text-slate-100">

            {/* Header Area & Interactive Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-700/60 pb-5">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-teal-500/10 rounded-xl text-teal-400">
                        <Bell size={22} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white">Smart Alert Center</h2>
                        <p className="text-xs text-slate-400">Decision Support System (DSS) Real-Time Anomalies & Auto-Resolution Engine</p>
                    </div>
                </div>

                {/* 🎯 Interactive Severity Filter Badges */}
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`badge cursor-pointer px-3 py-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${filter === 'all' ? 'bg-teal-500 text-white border border-teal-400 shadow-md' : 'bg-slate-700/60 text-slate-300 hover:bg-slate-700'
                            }`}
                    >
                        <Filter size={12} /> All ({alerts.length})
                    </button>

                    <button
                        onClick={() => setFilter('critical')}
                        className={`badge cursor-pointer px-3 py-3 rounded-lg text-xs font-bold transition-all border ${filter === 'critical' ? 'bg-rose-500 text-white border-rose-400 shadow-md' : 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20'
                            }`}
                    >
                        {criticalCount} Critical
                    </button>

                    <button
                        onClick={() => setFilter('warning')}
                        className={`badge cursor-pointer px-3 py-3 rounded-lg text-xs font-bold transition-all border ${filter === 'warning' ? 'bg-amber-500 text-white border-amber-400 shadow-md' : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                            }`}
                    >
                        {warningCount} Warning
                    </button>

                    <button
                        onClick={() => setFilter('resolved')}
                        className={`badge cursor-pointer px-3 py-3 rounded-lg text-xs font-bold transition-all border ${filter === 'resolved' ? 'bg-emerald-500 text-white border-emerald-400 shadow-md' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                            }`}
                    >
                        {resolvedCount} Resolved
                    </button>
                </div>
            </div>

            {/* Empty State */}
            {filteredAlerts.length === 0 && (
                <div className="text-center py-12 bg-slate-900/40 rounded-xl border border-slate-750">
                    <ShieldCheck size={40} className="text-teal-400 mx-auto mb-3" />
                    <h3 className="text-white font-bold text-base">No Alerts Found</h3>
                    <p className="text-xs text-slate-400 mt-1">No alerts match the selected filter or your pond environment is optimal.</p>
                </div>
            )}

            {/* Alert List */}
            <div className="space-y-4">
                {filteredAlerts.map((alert) => {
                    const severity = alert.alertType?.toLowerCase() || 'info';
                    const isActive = alert.alertStatus === 'active' || alert.alertStatus === 'unread';

                    return (
                        <div
                            key={alert._id || alert.alertId}
                            className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between gap-4 transition-all ${!isActive ? 'bg-slate-900/30 border-slate-800 opacity-70' :
                                severity === 'critical' ? 'bg-rose-950/20 border-rose-500/20' :
                                    severity === 'warning' ? 'bg-amber-950/10 border-amber-500/20' :
                                        'bg-slate-900/60 border-slate-700'
                                }`}
                        >
                            <div className="flex gap-3 items-start">
                                {/* Icons */}
                                <div className="mt-1 shrink-0">
                                    {severity === 'critical' && <AlertOctagon size={18} className="text-rose-400" />}
                                    {severity === 'warning' && <AlertTriangle size={18} className="text-amber-400" />}
                                    {severity === 'info' && <CheckCircle size={18} className="text-emerald-400" />}
                                </div>

                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-bold text-sm text-white tracking-wide">
                                            {alert.alertType} Alert
                                        </span>

                                        {/* 🎯 Real Dynamic Time Display */}
                                        <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-400 font-mono">
                                            {getRelativeTime(alert.alertTime)}
                                        </span>

                                        {/* 🎯 Dynamic Resolution Badges */}
                                        {alert.alertStatus === 'resolved-auto' && (
                                            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                <RefreshCw size={10} /> Auto Resolved
                                            </span>
                                        )}
                                        {alert.alertStatus === 'resolved-manual' && (
                                            <span className="text-[10px] bg-sky-950 text-sky-400 border border-sky-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                <UserCheck size={10} /> Manually Resolved
                                            </span>
                                        )}
                                        {isActive && (
                                            <span className="text-[10px] bg-rose-950 text-rose-400 border border-rose-800/40 px-2 py-0.5 rounded-full animate-pulse">
                                                Active Threat
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-xs text-slate-300 leading-relaxed">{alert.alertMessage}</p>

                                    {/* DSS Reference */}
                                    {alert.decisionId && (
                                        <div className="mt-2 text-[11px] bg-slate-950/50 p-2 rounded-lg border border-slate-700/40 text-slate-400 font-mono">
                                            <span className="text-teal-400 font-bold">DSS Action:</span> {alert.decisionId}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-end shrink-0">
                                {isActive ? (
                                    <button
                                        onClick={() => handleManualResolve(alert.alertId)}
                                        className="btn btn-xs bg-slate-700 hover:bg-emerald-600 border border-slate-600 hover:border-emerald-500 text-slate-200 hover:text-white rounded-lg px-3 py-1 normal-case transition-all cursor-pointer"
                                    >
                                        Mark Solved
                                    </button>
                                ) : (
                                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                                        <ShieldCheck size={14} className="text-teal-500" /> Closed
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AlertSection;