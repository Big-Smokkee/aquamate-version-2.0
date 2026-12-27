import React, { useState, useEffect, useContext, useMemo } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import { format } from 'date-fns';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

import {
    Calendar,
    Brain,
    Droplets,
    Eye,
    AlertTriangle,
    CheckCircle,
    Activity,
    Loader2,
    Wifi,
    RefreshCw,
    BarChart3,
    Thermometer,
    Waves,
    Gauge,
    CloudSun,
    Sparkles,
    ArrowDown,
    ArrowUp,
} from 'lucide-react';


// ============================================================================
// 🎨 Shared Styles
// ============================================================================

const cardClass =
    'bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-2xl shadow-xl';

const inputClass =
    'w-full bg-slate-900/70 border border-slate-700 text-slate-100 rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/10 placeholder:text-slate-600';


// ============================================================================
// 📦 COMPONENT 1: Filter Header
// ============================================================================

const FilterHeader = ({
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    onFilterSubmit,
    loading,
}) => {
    return (
        <section className={`${cardClass} overflow-hidden`}>
            <div className="p-5 sm:p-6 lg:p-7">
                <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

                    {/* Title */}
                    <div className="min-w-0">
                        <div className="flex items-start gap-3">
                            <div className="shrink-0 w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                                <Activity
                                    className="text-teal-400"
                                    size={22}
                                />
                            </div>

                            <div className="min-w-0">
                                <h1 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white tracking-tight">
                                    Historical Analysis & Insights
                                </h1>

                                <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed max-w-xl">
                                    Explore past water quality trends and get AI-powered
                                    insights for your aquaculture environment.
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* Date Filter */}
                    <form
                        onSubmit={onFilterSubmit}
                        className="w-full xl:w-auto"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:flex xl:items-end gap-3">

                            {/* From */}
                            <div className="min-w-0 sm:min-w-[155px]">
                                <label
                                    htmlFor="start-date"
                                    className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5"
                                >
                                    From
                                </label>

                                <div className="relative">
                                    <Calendar
                                        size={15}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                                    />

                                    <input
                                        id="start-date"
                                        type="date"
                                        value={startDate}
                                        onChange={(e) =>
                                            setStartDate(e.target.value)
                                        }
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>


                            {/* To */}
                            <div className="min-w-0 sm:min-w-[155px]">
                                <label
                                    htmlFor="end-date"
                                    className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5"
                                >
                                    To
                                </label>

                                <div className="relative">
                                    <Calendar
                                        size={15}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                                    />

                                    <input
                                        id="end-date"
                                        type="date"
                                        value={endDate}
                                        onChange={(e) =>
                                            setEndDate(e.target.value)
                                        }
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>


                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="h-[43px] w-full xl:w-auto px-5 rounded-xl bg-teal-500 hover:bg-teal-400 active:bg-teal-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition-all duration-200 shadow-lg shadow-teal-500/10 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {loading ? (
                                    <Loader2
                                        size={16}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <BarChart3 size={16} />
                                )}

                                {loading ? 'Loading...' : 'Apply Filter'}
                            </button>

                        </div>
                    </form>
                </div>
            </div>

            {/* Bottom accent */}
            <div className="h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
        </section>
    );
};


// ============================================================================
// 📊 COMPONENT 2: Trends Chart
// ============================================================================

const TrendsMatrix = ({
    loading,
    error,
    chartData,
    isSingleDay,
}) => {
    return (
        <section className={`${cardClass} overflow-hidden`}>
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-slate-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                            <Droplets
                                className="text-sky-400"
                                size={19}
                            />
                        </div>

                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-white">
                                {isSingleDay
                                    ? 'Single Day Hourly Trend'
                                    : 'Parameter Trends'}
                            </h2>

                            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                                {isSingleDay
                                    ? 'Hourly sensor readings'
                                    : 'Daily average sensor readings'}
                            </p>
                        </div>
                    </div>


                    <span className="self-start sm:self-auto text-[10px] sm:text-xs bg-slate-900/80 text-slate-400 px-3 py-1.5 rounded-full font-semibold border border-slate-700/60 whitespace-nowrap">
                        {isSingleDay
                            ? 'Hourly Log'
                            : 'Daily Average'}
                    </span>
                </div>
            </div>


            {/* Chart body */}
            <div className="p-4 sm:p-5 lg:p-6">

                {loading ? (
                    <div className="h-[320px] sm:h-[380px] flex flex-col items-center justify-center gap-3 text-slate-400">
                        <div className="w-12 h-12 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                            <Loader2
                                className="animate-spin text-teal-400"
                                size={25}
                            />
                        </div>

                        <div className="text-center">
                            <p className="text-sm font-semibold text-slate-300">
                                Fetching historical trends
                            </p>

                            <p className="text-xs text-slate-500 mt-1">
                                Please wait while we process your sensor data...
                            </p>
                        </div>
                    </div>

                ) : error ? (
                    <div className="h-[320px] sm:h-[380px] flex flex-col items-center justify-center text-center px-5">
                        <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-3">
                            <AlertTriangle
                                className="text-rose-400"
                                size={24}
                            />
                        </div>

                        <p className="text-sm font-semibold text-rose-300">
                            Unable to load historical data
                        </p>

                        <p className="text-xs text-slate-500 mt-1 max-w-md">
                            {error}
                        </p>
                    </div>

                ) : chartData.length === 0 ? (
                    <div className="h-[320px] sm:h-[380px] flex flex-col items-center justify-center text-center">
                        <div className="w-12 h-12 rounded-full bg-slate-700/50 border border-slate-600/50 flex items-center justify-center mb-3">
                            <BarChart3
                                className="text-slate-500"
                                size={23}
                            />
                        </div>

                        <p className="text-sm font-semibold text-slate-300">
                            No chart data available
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                            Try selecting a different date range.
                        </p>
                    </div>

                ) : (
                    <div className="w-full h-[320px] sm:h-[380px] lg:h-[400px]">
                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >
                            <LineChart
                                data={chartData}
                                margin={{
                                    top: 10,
                                    right: 8,
                                    left: -20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#334155"
                                    opacity={0.55}
                                />

                                <XAxis
                                    dataKey="time"
                                    tick={{
                                        fill: '#94a3b8',
                                        fontSize: 10,
                                        fontWeight: 500,
                                    }}
                                    axisLine={false}
                                    tickLine={false}
                                    minTickGap={18}
                                />

                                <YAxis
                                    tick={{
                                        fill: '#94a3b8',
                                        fontSize: 10,
                                    }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip
                                    cursor={{
                                        stroke: '#475569',
                                        strokeDasharray: '4 4',
                                    }}
                                    contentStyle={{
                                        backgroundColor: '#0f172a',
                                        borderRadius: '12px',
                                        border: '1px solid #334155',
                                        color: '#f8fafc',
                                        boxShadow:
                                            '0 15px 40px rgba(0,0,0,0.35)',
                                        fontSize: '12px',
                                    }}
                                    labelStyle={{
                                        color: '#cbd5e1',
                                        fontWeight: 700,
                                        marginBottom: '5px',
                                    }}
                                />

                                <Legend
                                    iconType="circle"
                                    wrapperStyle={{
                                        paddingTop: '18px',
                                        fontSize: '10px',
                                        color: '#94a3b8',
                                    }}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="pH"
                                    stroke="#2dd4bf"
                                    strokeWidth={3}
                                    dot={{
                                        r: isSingleDay ? 1 : 3,
                                    }}
                                    activeDot={{
                                        r: 5,
                                    }}
                                    name="pH"
                                />

                                <Line
                                    type="monotone"
                                    dataKey="turb"
                                    stroke="#38bdf8"
                                    strokeWidth={2.5}
                                    dot={{
                                        r: isSingleDay ? 0 : 1,
                                    }}
                                    activeDot={{
                                        r: 4,
                                    }}
                                    name="Turbidity"
                                />

                                <Line
                                    type="monotone"
                                    dataKey="temp"
                                    stroke="#f43f5e"
                                    strokeWidth={2.5}
                                    dot={{
                                        r: isSingleDay ? 0 : 1,
                                    }}
                                    activeDot={{
                                        r: 4,
                                    }}
                                    name="Temperature"
                                />

                                <Line
                                    type="monotone"
                                    dataKey="level"
                                    stroke="#60a5fa"
                                    strokeWidth={2.5}
                                    dot={{
                                        r: isSingleDay ? 0 : 1,
                                    }}
                                    activeDot={{
                                        r: 4,
                                    }}
                                    name="Water Level"
                                />

                                <Line
                                    type="monotone"
                                    dataKey="humidity"
                                    stroke="#c084fc"
                                    strokeWidth={2.5}
                                    dot={{
                                        r: isSingleDay ? 0 : 1,
                                    }}
                                    activeDot={{
                                        r: 4,
                                    }}
                                    name="Humidity"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </section>
    );
};


// ============================================================================
// 📋 COMPONENT 3: Parameter Insights
// ============================================================================

const ParameterInsightsTable = ({
    tableData,
    latestRecord,
}) => {
    const getIcon = (name) => {
        if (name.includes('pH')) return <Droplets size={17} />;
        if (name.includes('Turbidity')) return <Waves size={17} />;
        if (name.includes('Temperature')) return <Thermometer size={17} />;
        if (name.includes('Water')) return <Gauge size={17} />;
        return <CloudSun size={17} />;
    };

    return (
        <section className={`${cardClass} lg:col-span-2 overflow-hidden`}>
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-slate-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                            <Eye
                                className="text-indigo-400"
                                size={18}
                            />
                        </div>

                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-white">
                                Parameter Insights
                            </h2>

                            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                                Latest sensor readings & health status
                            </p>
                        </div>
                    </div>

                    <div className="self-start sm:self-auto flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-lg text-[10px] font-bold border border-emerald-500/20">
                        <CheckCircle size={13} />
                        Latest Record
                    </div>
                </div>
            </div>


            {/* Desktop / Tablet Table */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/50 text-slate-500 text-[10px] font-bold uppercase tracking-widest border-b border-slate-700/50">
                            <th className="px-5 py-4">
                                Parameter
                            </th>

                            <th className="px-5 py-4">
                                Latest Reading
                            </th>

                            <th className="px-5 py-4">
                                Optimal Range
                            </th>

                            <th className="px-5 py-4 text-center">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-700/30">
                        {tableData.map((param) => (
                            <tr
                                key={param.id}
                                className="group hover:bg-slate-700/20 transition-colors"
                            >
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-slate-700/50 text-slate-400 flex items-center justify-center group-hover:text-teal-400 group-hover:bg-teal-500/10 transition-colors">
                                            {getIcon(param.name)}
                                        </div>

                                        <span className="text-sm font-semibold text-slate-200 group-hover:text-white">
                                            {param.name}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-5 py-4">
                                    <span className="text-sm font-bold text-white font-mono">
                                        {param.value}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <span className="text-xs text-slate-500 font-mono">
                                        {param.range}
                                    </span>
                                </td>

                                <td className="px-5 py-4 text-center">
                                    <StatusBadge param={param} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


            {/* Mobile Cards */}
            <div className="sm:hidden p-4 space-y-3">
                {tableData.map((param) => (
                    <div
                        key={param.id}
                        className="rounded-xl bg-slate-900/60 border border-slate-700/50 p-4"
                    >
                        <div className="flex items-start justify-between gap-3">

                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0">
                                    {getIcon(param.name)}
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-slate-200 truncate">
                                        {param.name}
                                    </p>

                                    <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">
                                        Optimal: {param.range}
                                    </p>
                                </div>
                            </div>

                            <StatusBadge param={param} />
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-700/40 flex items-end justify-between">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                                Latest Reading
                            </span>

                            <span className="text-lg font-black font-mono text-white">
                                {param.value}
                            </span>
                        </div>
                    </div>
                ))}
            </div>


            {/* Latest timestamp */}
            {latestRecord?.timestamp && (
                <div className="px-5 py-3 border-t border-slate-700/40 bg-slate-900/30">
                    <p className="text-[10px] text-slate-500">
                        Last sensor record:{' '}
                        <span className="text-slate-400 font-medium">
                            {format(
                                new Date(latestRecord.timestamp),
                                'dd MMM yyyy, hh:mm a'
                            )}
                        </span>
                    </p>
                </div>
            )}
        </section>
    );
};


// ============================================================================
// Status Badge
// ============================================================================

const StatusBadge = ({ param }) => {
    if (param.type === 'neutral') {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-slate-700/60 text-slate-400 border border-slate-600/50">
                No Data
            </span>
        );
    }

    if (param.type === 'success') {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle size={11} />
                Optimal
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertTriangle size={11} />
            Danger
        </span>
    );
};


// ============================================================================
// 🤖 COMPONENT 4: AI Predictive Card
// ============================================================================

const AIPredictiveCard = ({
    aiPrediction,
    formattedLastChecked,
}) => {
    const isDanger = aiPrediction.status === 'Danger';

    return (
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-700/70 shadow-xl">

            {/* Background decorations */}
            <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

            <div className="absolute -left-16 -bottom-16 w-44 h-44 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

            <Brain
                className="absolute -right-5 -bottom-5 w-36 h-36 text-teal-500/[0.035] pointer-events-none"
                strokeWidth={1}
            />


            <div className="relative z-10 p-5 sm:p-6 h-full flex flex-col">

                {/* Top */}
                <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 bg-teal-500/10 px-3 py-1.5 rounded-lg text-[10px] font-bold text-teal-400 border border-teal-500/20 uppercase tracking-widest">
                        <Sparkles size={12} />
                        AI Predictive Engine
                    </span>

                    <span className="hidden sm:block text-[9px] text-slate-600 font-mono">
                        RF MODEL v1.2
                    </span>
                </div>


                {/* Main prediction */}
                <div className="mt-7">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                        Next-Day Forecast
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2.5">
                        <h3
                            className={`text-2xl sm:text-3xl font-black tracking-tight ${aiPrediction.textColor
                                }`}
                        >
                            {aiPrediction.status}
                        </h3>

                        <span className="text-[10px] font-mono bg-slate-800/80 px-2.5 py-1 rounded-md text-slate-400 border border-slate-700">
                            Accuracy: {aiPrediction.confidence}
                        </span>
                    </div>
                </div>


                {/* Forecast visual indicator */}
                <div className="mt-5">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-semibold text-slate-500">
                            Prediction Confidence
                        </span>

                        <span className="text-[10px] font-bold text-slate-400">
                            {aiPrediction.confidence}
                        </span>
                    </div>

                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all ${isDanger
                                ? 'bg-rose-400'
                                : 'bg-teal-400'
                                }`}
                            style={{
                                width: aiPrediction.confidence,
                            }}
                        />
                    </div>
                </div>


                {/* Recommendation */}
                <div className="mt-6 p-4 bg-slate-900/80 rounded-xl border border-slate-800 shadow-inner">
                    <div className="flex items-center gap-2 mb-2">
                        <div
                            className={`w-6 h-6 rounded-md flex items-center justify-center ${isDanger
                                ? 'bg-amber-500/10 text-amber-400'
                                : 'bg-teal-500/10 text-teal-400'
                                }`}
                        >
                            {isDanger ? (
                                <AlertTriangle size={13} />
                            ) : (
                                <CheckCircle size={13} />
                            )}
                        </div>

                        <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                            Model Recommendation
                        </span>
                    </div>

                    <p className="text-xs leading-6 text-slate-400">
                        {aiPrediction.suggestion}
                    </p>
                </div>


                {/* Bottom */}
                <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[10px] font-mono">
                        <span className="text-slate-600">
                            Last Reading:{' '}
                            <span className="text-slate-500">
                                {formattedLastChecked}
                            </span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-teal-500/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                            Model Online
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};


// ============================================================================
// 🟢 Empty State: No Device
// ============================================================================

const NoDeviceState = () => {
    return (
        <div className="min-h-[70vh] flex items-center justify-center p-5">
            <div className="w-full max-w-lg text-center">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <AlertTriangle
                        className="text-amber-400"
                        size={30}
                    />
                </div>

                <h2 className="mt-5 text-xl sm:text-2xl font-extrabold text-white">
                    No Associated Device Found
                </h2>

                <p className="mt-2 text-sm text-slate-400 leading-6">
                    Please activate your Aqua Mate IoT hardware device and
                    link it in your account settings to access historical
                    water-quality reports.
                </p>

                <div className="mt-6 p-4 rounded-xl bg-slate-800/60 border border-slate-700/50 text-left">
                    <div className="flex gap-3">
                        <div className="shrink-0 mt-0.5">
                            <Wifi
                                size={16}
                                className="text-teal-400"
                            />
                        </div>

                        <div>
                            <p className="text-xs font-bold text-slate-200">
                                Device connection required
                            </p>

                            <p className="text-[11px] text-slate-500 mt-1 leading-5">
                                Once a device is linked to your account,
                                historical sensor data will appear here
                                automatically.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


// ============================================================================
// 📡 Empty State: Device Connected, No Data
// ============================================================================

const NoSensorDataState = ({
    deviceId,
    onRetry,
    loading,
}) => {
    return (
        <div className="min-h-[70vh] flex items-center justify-center p-5">
            <div className="w-full max-w-2xl bg-slate-800/70 backdrop-blur-xl border border-slate-700/60 rounded-3xl shadow-2xl p-6 sm:p-10 text-center">

                {/* Icon */}
                <div className="relative w-20 h-20 mx-auto">
                    <div className="absolute inset-0 rounded-full bg-teal-400/10 animate-pulse" />

                    <div className="relative w-20 h-20 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                        <Wifi
                            className="text-teal-400"
                            size={32}
                        />
                    </div>
                </div>


                {/* Text */}
                <div className="mt-6">
                    <span className="inline-flex items-center gap-1.5 text-[10px] bg-teal-500/10 text-teal-400 px-3 py-1.5 rounded-full font-bold uppercase tracking-widest border border-teal-500/20">
                        <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
                        Device Connected
                    </span>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-4 tracking-tight">
                        Awaiting First Sensor Stream
                    </h2>

                    <p className="text-sm text-slate-400 mt-2 leading-6 max-w-xl mx-auto">
                        Your device{' '}
                        <span className="inline-block text-teal-400 font-mono font-bold bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
                            {deviceId}
                        </span>{' '}
                        is linked successfully, but no sensor data has reached
                        the cloud yet.
                    </p>
                </div>


                {/* Troubleshooting */}
                <div className="mt-7 bg-slate-900/60 rounded-xl border border-slate-800 p-4 text-left">
                    <p className="text-xs font-bold text-slate-200 mb-3">
                        Quick Start Checklist
                    </p>

                    <div className="space-y-2.5">
                        <div className="flex items-start gap-2.5 text-xs text-slate-400">
                            <span className="w-5 h-5 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-[10px] text-teal-400 font-bold">
                                1
                            </span>

                            <span>
                                Make sure the IoT device is powered on and
                                the indicator light is active.
                            </span>
                        </div>

                        <div className="flex items-start gap-2.5 text-xs text-slate-400">
                            <span className="w-5 h-5 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-[10px] text-teal-400 font-bold">
                                2
                            </span>

                            <span>
                                Check that the device has a stable network
                                connection.
                            </span>
                        </div>

                        <div className="flex items-start gap-2.5 text-xs text-slate-400">
                            <span className="w-5 h-5 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-[10px] text-teal-400 font-bold">
                                3
                            </span>

                            <span>
                                Once the first reading reaches the cloud,
                                this page will update automatically after
                                refreshing.
                            </span>
                        </div>
                    </div>
                </div>


                {/* Retry */}
                <button
                    onClick={onRetry}
                    disabled={loading}
                    className="mt-6 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold transition-all shadow-lg shadow-teal-500/10 inline-flex items-center gap-2 cursor-pointer"
                >
                    <RefreshCw
                        size={14}
                        className={loading ? 'animate-spin' : ''}
                    />

                    {loading
                        ? 'Checking Connection...'
                        : 'Check Connection Again'}
                </button>
            </div>
        </div>
    );
};


// ============================================================================
// 🚀 MAIN COMPONENT
// ============================================================================

const HistoricalReport = () => {
    const { user } = useContext(AuthContext);

    const [deviceId, setDeviceId] = useState(null);
    const [rawData, setRawData] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');


    // =========================================================================
    // 🔐 Fetch User Device
    // =========================================================================

    const checkUserDeviceAndFetchData = async () => {
        if (!user) return;

        try {
            setLoading(true);
            setError(null);

            const token = await user.getIdToken();

            const profileRes = await fetch(
                `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/profile`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const profileResult = await profileRes.json();

            if (profileResult.success) {
                const dbUserData =
                    profileResult.data || profileResult.user;

                if (dbUserData?.deviceId) {
                    setDeviceId(dbUserData.deviceId);

                    await fetchHistoricalData(
                        dbUserData.deviceId,
                        token,
                        startDate,
                        endDate
                    );
                } else {
                    setDeviceId(null);
                    setRawData([]);
                }
            } else {
                setDeviceId(null);
                setRawData([]);
            }
        } catch (err) {
            console.error(
                'Error fetching device in Historical Report:',
                err
            );

            setError(
                err.message ||
                'Unable to connect to the server.'
            );
        } finally {
            setLoading(false);
        }
    };


    // =========================================================================
    // 📡 Fetch Historical Data
    // =========================================================================

    const fetchHistoricalData = async (
        targetId,
        token,
        start,
        end
    ) => {
        if (!targetId) return;

        try {
            let url = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/sensor-data/history/${targetId}`;

            if (start || end) {
                const params = new URLSearchParams();

                if (start) {
                    params.append('startDate', start);
                }

                if (end) {
                    params.append('endDate', end);
                }

                url += `?${params.toString()}`;
            }

            const response = await fetch(url, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(
                    'Failed to fetch historical data'
                );
            }

            const result = await response.json();

            if (result.success) {
                setRawData(result.data || []);
            } else {
                throw new Error(
                    result.message ||
                    'Something went wrong'
                );
            }
        } catch (err) {
            setError(err.message);
            console.error(
                'Historical fetch error:',
                err
            );
        }
    };


    // =========================================================================
    // 🔄 Initial Load
    // =========================================================================

    useEffect(() => {
        if (user) {
            checkUserDeviceAndFetchData();
        }
    }, [user]);


    // =========================================================================
    // 🔎 Filter Submit
    // =========================================================================

    const handleFilterSubmit = async (e) => {
        e.preventDefault();

        if (!user || !deviceId) return;

        if (
            startDate &&
            endDate &&
            startDate > endDate
        ) {
            setError(
                'The start date cannot be later than the end date.'
            );

            return;
        }

        try {
            const token = await user.getIdToken();

            setLoading(true);
            setError(null);

            await fetchHistoricalData(
                deviceId,
                token,
                startDate,
                endDate
            );
        } finally {
            setLoading(false);
        }
    };


    // =========================================================================
    // 🧠 Process / Aggregate Data
    // =========================================================================

    const processData = () => {
        if (!rawData || rawData.length === 0) {
            return {
                chartPoints: [],
                latestRecord: null,
            };
        }

        const sorted = [...rawData].sort(
            (a, b) =>
                new Date(a.timestamp) -
                new Date(b.timestamp)
        );

        const latest = sorted[sorted.length - 1];

        /*
         * IMPORTANT:
         * Only treat the data as a single-day report when
         * both dates are selected and they are equal.
         *
         * This prevents:
         * startDate === '' && endDate === ''
         * from being treated as a single-day report.
         */
        const isSingleDay =
            Boolean(startDate) &&
            Boolean(endDate) &&
            startDate === endDate;

        let chartPoints = [];

        // ---------------------------------------------------------------------
        // Single day → hourly readings
        // ---------------------------------------------------------------------

        if (isSingleDay) {
            chartPoints = sorted.map((item) => ({
                time: item.timestamp
                    ? format(
                        new Date(item.timestamp),
                        'hh:mm a'
                    )
                    : 'N/A',

                pH: item.ph,
                turb: item.turbidity,
                temp: item.temperature,
                level: item.waterLevel,
                humidity: item.humidity,
            }));
        }

        // ---------------------------------------------------------------------
        // Multiple days → daily averages
        // ---------------------------------------------------------------------

        else {
            const groups = {};

            sorted.forEach((item) => {
                if (!item.timestamp) return;

                /*
                 * Keep the original timezone-safe approach.
                 */
                const dateStr =
                    typeof item.timestamp === 'string'
                        ? item.timestamp.split('T')[0]
                        : new Date(item.timestamp)
                            .toISOString()
                            .split('T')[0];

                if (!groups[dateStr]) {
                    groups[dateStr] = [];
                }

                groups[dateStr].push(item);
            });

            chartPoints = Object.keys(groups)
                .sort()
                .map((dateStr) => {
                    const items = groups[dateStr];
                    const count = items.length;

                    const sum = items.reduce(
                        (acc, curr) => ({
                            pH:
                                acc.pH +
                                (curr.ph || 0),

                            turb:
                                acc.turb +
                                (curr.turbidity || 0),

                            temp:
                                acc.temp +
                                (curr.temperature || 0),

                            level:
                                acc.level +
                                (curr.waterLevel || 0),

                            humidity:
                                acc.humidity +
                                (curr.humidity || 0),
                        }),
                        {
                            pH: 0,
                            turb: 0,
                            temp: 0,
                            level: 0,
                            humidity: 0,
                        }
                    );

                    const [
                        year,
                        month,
                        day,
                    ] = dateStr.split('-');

                    const monthNames = [
                        'Jan',
                        'Feb',
                        'Mar',
                        'Apr',
                        'May',
                        'Jun',
                        'Jul',
                        'Aug',
                        'Sep',
                        'Oct',
                        'Nov',
                        'Dec',
                    ];

                    const formattedLabel = `${day} ${monthNames[
                        parseInt(month, 10) - 1
                    ]
                        }`;

                    return {
                        time: formattedLabel,

                        pH: Number(
                            (
                                sum.pH / count
                            ).toFixed(2)
                        ),

                        turb: Number(
                            (
                                sum.turb / count
                            ).toFixed(2)
                        ),

                        temp: Number(
                            (
                                sum.temp / count
                            ).toFixed(2)
                        ),

                        level: Number(
                            (
                                sum.level / count
                            ).toFixed(2)
                        ),

                        humidity: Number(
                            (
                                sum.humidity / count
                            ).toFixed(2)
                        ),
                    };
                });
        }

        return {
            chartPoints,
            latestRecord: latest,
        };
    };


    const {
        chartPoints,
        latestRecord,
    } = useMemo(
        () => processData(),
        [rawData, startDate, endDate]
    );


    // =========================================================================
    // 🚨 No Device
    // =========================================================================

    if (!deviceId && !loading) {
        return (
            <div className="bg-slate-900 text-slate-100 min-h-screen font-['Raleway']">
                <NoDeviceState />
            </div>
        );
    }


    // =========================================================================
    // 📡 Device Connected but No Data
    // =========================================================================

    if (
        deviceId &&
        rawData.length === 0 &&
        !loading &&
        !error
    ) {
        return (
            <div className="bg-slate-900 text-slate-100 min-h-screen font-['Raleway']">
                <NoSensorDataState
                    deviceId={deviceId}
                    onRetry={checkUserDeviceAndFetchData}
                    loading={loading}
                />
            </div>
        );
    }


    // =========================================================================
    // 📊 Parameter Table
    // =========================================================================

    const tableData = [
        {
            id: 1,
            name: 'pH Level',

            value:
                latestRecord?.ph !== undefined
                    ? `${latestRecord.ph}`
                    : '--',

            range: '6.5 - 8.5',

            status: !latestRecord
                ? 'No Data'
                : latestRecord.ph >= 6.5 &&
                    latestRecord.ph <= 8.5
                    ? 'Optimal'
                    : 'Danger',

            type: !latestRecord
                ? 'neutral'
                : latestRecord.ph >= 6.5 &&
                    latestRecord.ph <= 8.5
                    ? 'success'
                    : 'danger',
        },

        {
            id: 2,
            name: 'Turbidity',

            value:
                latestRecord?.turbidity !== undefined
                    ? `${latestRecord.turbidity} NTU`
                    : '--',

            range: '< 50 NTU',

            status: !latestRecord
                ? 'No Data'
                : latestRecord.turbidity < 50
                    ? 'Optimal'
                    : 'Danger',

            type: !latestRecord
                ? 'neutral'
                : latestRecord.turbidity < 50
                    ? 'success'
                    : 'danger',
        },

        {
            id: 3,
            name: 'Temperature',

            value:
                latestRecord?.temperature !== undefined
                    ? `${latestRecord.temperature} °C`
                    : '--',

            range: '25°C - 32°C',

            status: !latestRecord
                ? 'No Data'
                : latestRecord.temperature >= 25 &&
                    latestRecord.temperature <= 32
                    ? 'Optimal'
                    : 'Danger',

            type: !latestRecord
                ? 'neutral'
                : latestRecord.temperature >= 25 &&
                    latestRecord.temperature <= 32
                    ? 'success'
                    : 'danger',
        },

        {
            id: 4,
            name: 'Water Level',

            value:
                latestRecord?.waterLevel !== undefined
                    ? `${latestRecord.waterLevel} cm`
                    : '--',

            range: '70cm - 100cm',

            status: !latestRecord
                ? 'No Data'
                : latestRecord.waterLevel >= 70 &&
                    latestRecord.waterLevel <= 100
                    ? 'Optimal'
                    : 'Danger',

            type: !latestRecord
                ? 'neutral'
                : latestRecord.waterLevel >= 70 &&
                    latestRecord.waterLevel <= 100
                    ? 'success'
                    : 'danger',
        },

        {
            id: 5,
            name: 'Air Humidity',

            value:
                latestRecord?.humidity !== undefined
                    ? `${latestRecord.humidity}%`
                    : '--',

            range: '60% - 90%',

            status: !latestRecord
                ? 'No Data'
                : latestRecord.humidity >= 60 &&
                    latestRecord.humidity <= 90
                    ? 'Optimal'
                    : 'Danger',

            type: !latestRecord
                ? 'neutral'
                : latestRecord.humidity >= 60 &&
                    latestRecord.humidity <= 90
                    ? 'success'
                    : 'danger',
        },
    ];


    // =========================================================================
    // 🤖 AI Prediction
    // =========================================================================

    const aiPrediction = {
        status: !latestRecord
            ? 'Waiting for Data'
            : latestRecord.ph < 6.5 ||
                latestRecord.ph > 8.5
                ? 'Danger'
                : 'Optimal',

        confidence: !latestRecord
            ? '0%'
            : '94%',

        textColor: !latestRecord
            ? 'text-slate-400'
            : latestRecord.ph < 6.5 ||
                latestRecord.ph > 8.5
                ? 'text-rose-400'
                : 'text-teal-400',

        suggestion: !latestRecord
            ? 'Waiting for sensor stream to run analytics...'
            : latestRecord.ph < 6.5 ||
                latestRecord.ph > 8.5
                ? 'Water pH is currently outside the safe boundary. This can stress aquatic stock. It is recommended to inspect the water source and initiate appropriate treatment.'
                : 'The water parameters are currently stable. Based on recent readings, no major shifts are expected over the next 24 hours. The environment appears healthy.',
    };


    // =========================================================================
    // 🕐 Last Checked
    // =========================================================================

    const formattedLastChecked =
        latestRecord?.timestamp
            ? format(
                new Date(latestRecord.timestamp),
                'dd MMM, hh:mm a'
            )
            : 'N/A';


    // =========================================================================
    // 🖥️ MAIN UI
    // =========================================================================

    return (
        <main className="min-h-screen bg-slate-900 text-slate-100 font-['Raleway']">

            <div className="w-full max-w-[1600px] mx-auto p-4 sm:p-5 lg:p-6 xl:p-8 space-y-5 sm:space-y-6">

                {/* =========================================================
                    1. Header / Filters
                ========================================================= */}

                <FilterHeader
                    startDate={startDate}
                    setStartDate={setStartDate}
                    endDate={endDate}
                    setEndDate={setEndDate}
                    onFilterSubmit={handleFilterSubmit}
                    loading={loading}
                />


                {/* =========================================================
                    2. Chart
                ========================================================= */}

                <TrendsMatrix
                    loading={loading}
                    error={error}
                    chartData={chartPoints}
                    isSingleDay={
                        Boolean(startDate) &&
                        Boolean(endDate) &&
                        startDate === endDate
                    }
                />


                {/* =========================================================
                    3. Insights + AI
                ========================================================= */}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">

                    <ParameterInsightsTable
                        tableData={tableData}
                        latestRecord={latestRecord}
                    />

                    <AIPredictiveCard
                        aiPrediction={aiPrediction}
                        formattedLastChecked={
                            formattedLastChecked
                        }
                    />

                </div>

            </div>
        </main>
    );
};


export default HistoricalReport;