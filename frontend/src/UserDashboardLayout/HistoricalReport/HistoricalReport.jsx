import React, { useState } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Calendar, Brain, Droplets, Eye, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

const HistoricalReport = () => {
    // --- ১. ব্যাকএন্ডের সাথে সহজে কানেক্ট করার জন্য স্টেট তৈরি করে নিলাম ---
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // চার্টের বিগত ৭ দিনের ডেটা (সেন্সর ডেটা আসলে জাস্ট setChartData দিয়ে আপডেট করবেন)
    const [chartData, setChartData] = useState([
        { time: '01 July', pH: 7.2, turb: 45, temp: 28.5, level: 85, humidity: 78 },
        { time: '02 July', pH: 7.5, turb: 40, temp: 29.0, level: 83, humidity: 80 },
        { time: '03 July', pH: 6.8, turb: 55, temp: 27.2, level: 90, humidity: 85 },
        { time: '04 July', pH: 7.4, turb: 38, temp: 28.8, level: 84, humidity: 79 },
        { time: '05 July', pH: 8.1, turb: 62, temp: 30.1, level: 80, humidity: 75 },
        { time: '06 July', pH: 7.6, turb: 42, temp: 29.3, level: 82, humidity: 77 },
        { time: '07 July', pH: 7.3, turb: 48, temp: 28.9, level: 85, humidity: 81 },
    ]);

    // আজকের প্যারামিটারের কন্ডিশন (লাইভ সেন্সর ডেটা রিড করার জন্য রেডি স্টেট)
    const [todayData, setTodayData] = useState([
        { id: 1, name: 'pH Level', value: '7.3', range: '6.5 - 8.5', status: 'Optimal', color: 'badge-success' },
        { id: 2, name: 'Turbidity (পানির ঘোলাত্ব)', value: '48 NTU', range: '< 50 NTU', status: 'Optimal', color: 'badge-success' },
        { id: 3, name: 'Temperature', value: '28.9 °C', range: '25°C - 32°C', status: 'Optimal', color: 'badge-success' },
        { id: 4, name: 'Water Level', value: '85 cm', range: '70cm - 100cm', status: 'Optimal', color: 'badge-success' },
        { id: 5, name: 'Air Humidity', value: '81%', range: '60% - 90%', status: 'Warning', color: 'badge-warning' },
    ]);

    // Random Forest AI এর প্রেডিকশন অবজেক্ট
    const [aiPrediction, setAiPrediction] = useState({
        status: 'Optimal (নিরাপদ)',
        confidence: '94%',
        textColor: 'text-teal-400',
        suggestion: 'The water parameters are likely to remain stable over the next 24 hours.However, due to increased humidity, oxygen levels might drop slightly around noon.The aerator may need to be kept running.'
    });

    // ডেট দিয়ে ডেটা ফিল্টার করার হ্যান্ডলার
    const handleFilterSubmit = (e) => {
        e.preventDefault();
        console.log("Fetching data from DB between:", startDate, endDate);
        // এখানে ফরোয়ার্ড করা ডেট দিয়ে axios/fetch কল করে setChartData(apiResponse) করে দিবেন।
    };

    return (
        <div className="p-4 md:p-6 space-y-6 bg-slate-900 text-slate-100 min-h-screen raleway rounded-2xl">

            {/* --- Top Header & Date Filter --- */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-800 p-5 rounded-2xl shadow-md border border-slate-700">
                <div>
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Activity className="text-teal-400" /> Historical Analysis & Insights
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">বিগত দিনের পানির গুণগত মান পর্যবেক্ষণ এবং আগামীদিনের পূর্বাভাস</p>
                </div>

                {/* Date Picker Form */}
                <form onSubmit={handleFilterSubmit} className="flex flex-wrap items-center gap-3">
                    <div className="form-control">
                        <label className="label py-1 text-xs font-semibold text-slate-400">From</label>
                        <input
                            type="date"
                            className="input input-bordered input-sm bg-slate-700 border-slate-600 text-white rounded-xl focus:outline-teal-400"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                    <div className="form-control">
                        <label className="label py-1 text-xs font-semibold text-slate-400">To</label>
                        <input
                            type="date"
                            className="input input-bordered input-sm bg-slate-700 border-slate-600 text-white rounded-xl focus:outline-teal-400"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn bg-teal-500 hover:bg-teal-600 border-none btn-sm text-white rounded-xl mt-6 shadow-sm flex items-center gap-1">
                        <Calendar size={14} /> Filter Report
                    </button>
                </form>
            </div>

            {/* --- Middle Section: Recharts Graph Card --- */}
            <div className="bg-slate-800 p-4 md:p-6 rounded-2xl shadow-md border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Droplets className="text-blue-400" /> Parameter Trends Matrix
                    </h2>
                    <span className="badge badge-sm bg-slate-700 border-none text-slate-300 p-3 font-medium rounded-lg">Last 7 Days Data</span>
                </div>

                {/* Graph Container (ডার্ক থিম কাস্টমাইজড) */}
                <div className="w-full h-87.5">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            {/* ডার্ক মোডের জন্য গ্রিড এবং টেক্সট কালার পরিবর্তন করা হয়েছে */}
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                            <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />

                            {/* ডার্ক থিম সাপোর্টেড টুলটিপ */}
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #475569', color: '#f8fafc' }}
                            />
                            <Legend iconType="circle" wrapperStyle={{ paddingTop: '15px', fontSize: '13px', color: '#94a3b8' }} />

                            <Line type="monotone" dataKey="pH" stroke="#2dd4bf" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="pH Level" />
                            <Line type="monotone" dataKey="turb" stroke="#22d3ee" strokeWidth={2} name="Turbidity (NTU)" />
                            <Line type="monotone" dataKey="temp" stroke="#f43f5e" strokeWidth={2} name="Temp (°C)" />
                            <Line type="monotone" dataKey="level" stroke="#3b82f6" strokeWidth={2} name="Water Level (cm)" />
                            <Line type="monotone" dataKey="humidity" stroke="#c084fc" strokeWidth={2} name="Humidity (%)" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* --- Bottom Section: Today's Table & AI Prediction --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Side: Today's Data Table */}
                <div className="bg-slate-800 p-5 rounded-2xl shadow-md border border-slate-700 lg:col-span-2 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Eye className="text-indigo-400" /> Today's Real-time Parameters
                            </h2>
                            <div className="badge badge-success text-white font-medium p-3 rounded-xl gap-1">
                                <CheckCircle size={12} /> Overall: Excellent
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="table w-full text-left">
                                <thead>
                                    <tr className="bg-slate-900/60 text-slate-300 border-b border-slate-700 text-xs uppercase tracking-wider">
                                        <th className="rounded-l-xl p-3">Parameter Name</th>
                                        <th className="p-3">Current Value</th>
                                        <th className="p-3">Optimal Range</th>
                                        <th className="rounded-r-xl p-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm font-medium">
                                    {todayData.map((param) => (
                                        <tr key={param.id} className="hover:bg-slate-700/40 transition-colors border-b border-slate-700/50">
                                            <td className="text-slate-200 font-semibold p-3">{param.name}</td>
                                            <td className="text-white text-md font-bold p-3">{param.value}</td>
                                            <td className="text-slate-400 font-mono text-xs p-3">{param.range}</td>
                                            <td className="p-3">
                                                <span className={`badge ${param.color} border-none badge-sm rounded-lg p-2.5 text-white font-semibold`}>
                                                    {param.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Side: AI Prediction Card */}
                <div className="bg-linear-to-br from-teal-950 to-slate-950 text-white p-6 rounded-2xl shadow-xl border border-slate-800 flex flex-col justify-between relative overflow-hidden">
                    <Brain className="absolute -right-6 -bottom-6 w-32 h-32 text-teal-500/10 pointer-events-none" />

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <span className="flex items-center gap-2 bg-teal-900/50 px-3 py-1.5 rounded-xl text-xs font-bold text-teal-300 border border-teal-800/60 uppercase tracking-widest">
                                <Brain size={14} /> AI Predictive Engine
                            </span>
                            <span className="text-xs text-slate-400 font-medium">Model: Random Forest</span>
                        </div>

                        <p className="text-sm text-slate-300 font-medium">Next Day Water Condition Forecast:</p>
                        <div className="mt-2 flex items-baseline gap-2">
                            <h3 className={`text-2xl font-extrabold tracking-tight ${aiPrediction.textColor}`}>
                                {aiPrediction.status}
                            </h3>
                            <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded-md text-slate-300">
                                Acc: {aiPrediction.confidence}
                            </span>
                        </div>

                        <div className="mt-5 p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 text-xs leading-relaxed text-slate-300">
                            <span className="font-bold block text-teal-400 mb-1 flex items-center gap-1">
                                <AlertTriangle size={12} /> Model Insight & Recommendations:
                            </span>
                            {aiPrediction.suggestion}
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono relative z-10">
                        <span>Last Evaluated: Today, 07:00 PM</span>
                        <span>v1.2-stable</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HistoricalReport;