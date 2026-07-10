import React, { useState } from 'react';
import GaugeComponent from 'react-gauge-component';
import { Power, Droplets, Thermometer, Wind, Beaker, Waves } from 'lucide-react';
import { GiWaterDrop } from 'react-icons/gi';

const Dashboard = () => {
    const [motorStatus, setMotorStatus] = useState(true);

    const MetricCard = ({ title, value, unit, icon, minValue, maxValue, safeMin, safeMax }) => (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-700 flex flex-col items-center hover:shadow-lg transition-all">
            {/* Title */}
            <div className="flex items-center gap-2 w-full text-gray-300 mb-4 font-semibold">
                {icon}
                <span>{title}</span>
            </div>

            {/* Gauge */}
            <div className="w-full max-w-62.5">
                <GaugeComponent
                    type="semicircle"
                    arc={{
                        width: 0.2,
                        padding: 0.02,
                        cornerRadius: 1,
                        subArcs: [
                            { limit: safeMin, color: '#EF4444', showTick: true }, // Danger Low
                            { limit: safeMax, color: '#10B981', showTick: true }, // Safe Zone
                            { limit: maxValue, color: '#EF4444', showTick: true }, // Danger High
                        ]
                    }}
                    pointer={{
                        type: "blob",
                        animationDelay: 0,
                        color: '#F3F4F6'
                    }}
                    value={value}
                    minValue={minValue}
                    maxValue={maxValue}
                    labels={{
                        valueLabel: {
                            formatTextValue: val => `${val} ${unit}`,
                            style: { fontSize: '26px', fill: '#F3F4F6', fontWeight: 'bold' }
                        },
                        tickLabels: {
                            type: 'outer',
                            ticks: [
                                { value: minValue },
                                { value: safeMin },
                                { value: safeMax },
                                { value: maxValue }
                            ]
                        }
                    }}
                />
            </div>
        </div>
    );

    return (
        <div className="space-y-10 bg-slate-900 p-4 md:p-6 rounded-2xl raleway">
            {/* Page Header */}
            <div>
                <h1 className='flex items-center gap-2'>
                    <span className='text-3xl text-blue-400'><GiWaterDrop></GiWaterDrop></span>
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 text-3xl font-extrabold">Pond Overview</span>
                </h1>
                <p className="text-gray-400 mt-1">Live data from ESP32 Sensors</p>
            </div>

            {/* Gauges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <MetricCard
                    title="Water pH Level"
                    value={4.2}
                    unit="pH"
                    icon={<Beaker size={20} className="text-purple-400" />}
                    minValue={0} maxValue={14} safeMin={6.5} safeMax={8.5}
                />

                <MetricCard
                    title="Temperature"
                    value={28}
                    unit="°C"
                    icon={<Thermometer size={20} className="text-orange-400" />}
                    minValue={0} maxValue={50} safeMin={25} safeMax={32}
                />

                <MetricCard
                    title="Turbidity (Clarity)"
                    value={30}
                    unit="NTU"
                    icon={<Waves size={20} className="text-blue-400" />}
                    minValue={0} maxValue={100} safeMin={0} safeMax={50}
                />

                <MetricCard
                    title="Water Level"
                    value={85}
                    unit="%"
                    icon={<Droplets size={20} className="text-cyan-400" />}
                    minValue={0} maxValue={100} safeMin={60} safeMax={95}
                />

                <MetricCard
                    title="Environment Humidity"
                    value={65}
                    unit="%"
                    icon={<Wind size={20} className="text-teal-400" />}
                    minValue={0} maxValue={100} safeMin={40} safeMax={80}
                />

                {/* Motor Controller */}
                <div className="bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-700 flex flex-col justify-between hover:shadow-lg transition-all">
                    <div className="flex items-center gap-2 text-gray-300 font-semibold mb-4">
                        <Power size={20} className={motorStatus ? "text-emerald-400" : "text-red-400"} />
                        <span>Water Motor Status</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center gap-6">
                        <div className={`text-xl font-bold px-6 py-2 rounded-full border-2 ${motorStatus ? 'bg-emerald-900/30 text-emerald-400 border-emerald-500/30' : 'bg-red-900/30 text-red-400 border-red-500/30'}`}>
                            {motorStatus ? 'RUNNING' : 'OFFLINE'}
                        </div>

                        <button
                            onClick={() => setMotorStatus(!motorStatus)}
                            className={`btn btn-lg rounded-xl w-full text-white shadow-md transition-all ${motorStatus ? 'bg-red-600 hover:bg-red-500 shadow-red-500/30' : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/30'}`}
                        >
                            {motorStatus ? 'Turn Motor OFF' : 'Turn Motor ON'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
