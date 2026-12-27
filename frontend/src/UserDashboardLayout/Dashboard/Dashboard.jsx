import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import amImg from '../../assets/Aqua_Mate_Logo.png';
import GaugeComponent from 'react-gauge-component';
import { Power, Droplets, Thermometer, Wind, Beaker, Waves, RefreshCw } from 'lucide-react';
import { GiWaterDrop } from 'react-icons/gi';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [associatedDevice, setAssociatedDevice] = useState(null);
    const [sensorData, setSensorData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false); // রিলোড ইফেক্টের জন্য
    const [inputDeviceId, setInputDeviceId] = useState('');
    const [motorStatus, setMotorStatus] = useState(false); // মোটরের লোকাল স্টেট

    // ১. ইউজারের প্রোফাইল/ডিভাইস ইনফো ব্যাকএন্ড থেকে চেক করা
    const checkUserDevice = async () => {
        if (!user) return;
        try {
            setLoading(true);
            const token = await user.getIdToken();

            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/profile`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const result = await response.json();

            console.log("Dashboard Profile Fetched:", result);

            if (result.success) {
                const dbUserData = result.data || result.user;

                if (dbUserData && dbUserData.deviceId) {
                    setAssociatedDevice(dbUserData.deviceId);
                    // ডিভাইস থাকলে লাইভ ডাটা আনা শুরু করব
                    await fetchRealTimeData(dbUserData.deviceId, token);
                } else {
                    setAssociatedDevice(null);
                }
            } else {
                setAssociatedDevice(null);
            }
        } catch (error) {
            console.error("Error checking device:", error);
        } finally {
            setLoading(false);
        }
    };

    // ২. নির্দিষ্ট ডিভাইসের রিয়েল-টাইম ওয়াটার ডেটা আনা (স্মার্ট অ্যারে হ্যান্ডলিং সহ)
    // ২. নির্দিষ্ট ডিভাইসের রিয়েল-টাইম ওয়াটার ডেটা আনা (সঠিক রাউট সহ)
    const fetchRealTimeData = async (deviceId, token) => {
        try {
            setIsSyncing(true);

            // ভুল রাউট পরিবর্তন করে সঠিক ব্যাকএন্ড রাউট `/api/sensor-data/latest/:deviceId` দেওয়া হলো
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/sensor-data/latest/${deviceId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const result = await response.json();

            console.log("Sensor Live Data Fetched:", result);

            if (result.success && result.data) {
                // তোমার ব্যাকএন্ড কন্ট্রোলার সরাসরি একটি অবজেক্ট পাঠায়, তাই সরাসরি সেট করা হলো
                setSensorData(result.data);
            } else {
                setSensorData(null);
            }
        } catch (error) {
            console.error("Error fetching sensor data:", error);
            setSensorData(null);
        } finally {
            setIsSyncing(false);
        }
    };

    useEffect(() => {
        if (!user || !associatedDevice) return;
        const id = setInterval(async () => {
            fetchRealTimeData(associatedDevice, await user.getIdToken());
        }, 10000);
        return () => clearInterval(id);
    }, [user, associatedDevice]);

    // ৩. নতুন ইউজারের জন্য ডিভাইস লিঙ্ক করার ফাংশন
    const handleLinkDevice = async (e) => {
        e.preventDefault();
        if (!inputDeviceId.trim() || !user) return;

        try {
            setLoading(true);
            const token = await user.getIdToken();
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/link-device`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ deviceId: inputDeviceId })
            });
            const result = await response.json();

            if (result.success) {
                setAssociatedDevice(inputDeviceId);
                await fetchRealTimeData(inputDeviceId, token);
            } else {
                alert(result.message || "Invalid Device ID");
            }
        } catch (error) {
            console.error("Error linking device:", error);
        } finally {
            setLoading(false);
        }
    };

    // ৪. ম্যানুয়াল রিফ্রেশ বা সিঙ্ক বাটন ফাংশন
    const handleManualSync = async () => {
        if (!user || !associatedDevice) return;
        const token = await user.getIdToken();
        await fetchRealTimeData(associatedDevice, token);
    };

    useEffect(() => {
        if (user) {
            checkUserDevice();
        }
    }, [user]);

    // টাইমস্ট্যাম্প ফরম্যাট করার হেল্পার ফাংশন
    const formatTimestamp = (isoString) => {
        if (!isoString) return "No telemetry data pushed yet.";
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: true,
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    // লোডিং স্পিনার (ডার্ক থিম ম্যাচিং)
    if (loading) {
        return (
            <div className="min-h-[80vh] flex flex-col justify-center items-center bg-slate-900 text-teal-400">
                <span className="loading loading-spinner loading-lg mb-4"></span>
                <p className="text-gray-400 font-semibold raleway animate-pulse">Syncing with Aqua Mate Core Server...</p>
            </div>
        );
    }

    // 🛑 কন্ডিশনাল রেন্ডারিং: নতুন ইউজার যার কোনো ডিভাইস লিঙ্ক নাই (ডার্ক থিমে সাজানো)
    if (!associatedDevice) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-slate-900 p-4 md:p-6 raleway">
                <div className="bg-gray-800/50 border border-gray-700/80 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center backdrop-blur-md">
                    <div className="flex justify-center mb-6">
                        <img src={amImg} alt="Aqua Mate" className="w-24 h-24 object-contain animate-bounce" />
                    </div>
                    <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                        Welcome to AquaMate, {user?.displayName || 'Farmer'}!
                    </h1>
                    <p className="py-4 text-sm text-gray-400 leading-relaxed">
                        Your account has been synced successfully! To start monitoring your pond's water quality in real-time, please enter the Device ID provided with your AquaMate IoT kit.
                    </p>
                    <form onSubmit={handleLinkDevice} className="form-control gap-4 mt-2">
                        <input
                            type="text"
                            placeholder="e.g., AQM-device-003-2026"
                            className="input input-bordered bg-gray-900 border-gray-600 focus:border-teal-500 w-full text-center font-mono text-gray-200 tracking-wider placeholder:text-gray-600 focus:outline-none"
                            value={inputDeviceId}
                            onChange={(e) => setInputDeviceId(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border-none w-full text-white font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-teal-900/30">
                            Activate & Link Device
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // 📊 রিইউজেবল মেট্রি কার্ড কম্পোনেন্ট (০ বা ০.০ ফলব্যাক সহ)
    const MetricCard = ({ title, value, unit, icon, minValue, maxValue, safeMin, safeMax }) => {
        // ডাটাবেজে যদি ডেটা না থাকে (undefined/null), তবে ফলব্যাক হবে ০
        const displayValue = value !== undefined && value !== null ? Number(value) : 0;

        return (
            <div className="bg-gray-800/90 p-6 rounded-2xl shadow-md border border-gray-700 flex flex-col items-center hover:shadow-xl hover:border-gray-600/80 transition-all duration-300">
                {/* Title */}
                <div className="flex items-center gap-2 w-full text-gray-300 mb-4 font-semibold raleway">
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
                        value={displayValue}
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
    };

    // ✅ ওল্ড/একটিভ ইউজার: যার ডিভাইস অলরেডি একটিভ এবং ডার্ক থিমে ডিজাইন করা
    return (
        <div className="space-y-8 bg-slate-900 p-4 md:p-6 rounded-3xl raleway min-h-screen text-gray-100">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 bg-gray-800/40 p-6 rounded-2xl border border-gray-700/60">
                <div>
                    <h1 className="flex items-center gap-2">
                        <span className="text-3xl text-blue-400"><GiWaterDrop /></span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 text-3xl font-extrabold">Pond Overview</span>
                    </h1>
                    <p className="text-gray-400 mt-1 text-sm">Real-time telemetries synced from ESP32 System</p>
                </div>

                {/* ডিভাইস স্ট্যাটাস এবং রিমোট রিফ্রেশার */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-gray-900/80 px-4 py-2 rounded-xl border border-gray-700/50">
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Active Device ID</p>
                        <code className="text-teal-400 font-mono text-sm">{associatedDevice}</code>
                    </div>
                    <button
                        onClick={handleManualSync}
                        disabled={isSyncing}
                        className="btn btn-square bg-gray-800 hover:bg-gray-700 border-gray-700 text-teal-400 disabled:bg-gray-800"
                        title="Force Sync Now"
                    >
                        <RefreshCw size={18} className={isSyncing ? "animate-spin" : ""} />
                    </button>
                    <div className="badge bg-emerald-950/80 text-emerald-400 border-emerald-500/30 gap-1.5 py-3 font-semibold">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span> Live
                    </div>
                </div>
            </div>

            {/* টাইমস্ট্যাম্প অ্যান্ড লাস্ট পুল ইনফো */}
            <div className="bg-gray-800/30 px-6 py-3 rounded-xl border border-gray-750 flex items-center gap-2.5 text-xs md:text-sm">
                <div className="h-2 w-2 rounded-full bg-teal-400"></div>
                <span className="text-gray-400 font-semibold">Last Data Received:</span>
                <span className="text-emerald-400 font-mono bg-gray-900/60 px-3 py-1 rounded-md border border-gray-800">
                    {formatTimestamp(sensorData?.timestamp)}
                </span>
            </div>

            {/* Gauges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                {/* pH Level Gauge (ডাটা না থাকলে ০.০ ফলব্যাক) */}
                <MetricCard
                    title="Water pH Level"
                    value={sensorData?.ph}
                    unit="pH"
                    icon={<Beaker size={20} className="text-purple-400" />}
                    minValue={0}
                    maxValue={14}
                    safeMin={6.5}
                    safeMax={8.5}
                />

                {/* Temperature Gauge */}
                <MetricCard
                    title="Water Temperature"
                    value={sensorData?.temperature}
                    unit="°C"
                    icon={<Thermometer size={20} className="text-orange-400" />}
                    minValue={0}
                    maxValue={50}
                    safeMin={25}
                    safeMax={32}
                />

                {/* Turbidity Gauge */}
                <MetricCard
                    title="Turbidity (Clarity)"
                    value={sensorData?.turbidity}
                    unit="NTU"
                    icon={<Waves size={20} className="text-blue-400" />}
                    minValue={0}
                    maxValue={100}
                    safeMin={0}
                    safeMax={50}
                />

                {/* Water Level Gauge */}
                <MetricCard
                    title="Pond Water Level"
                    value={sensorData?.waterLevel}
                    unit="%"
                    icon={<Droplets size={20} className="text-cyan-400" />}
                    minValue={0}
                    maxValue={100}
                    safeMin={60}
                    safeMax={95}
                />

                {/* Humidity Gauge */}
                <MetricCard
                    title="Environment Humidity"
                    value={sensorData?.humidity}
                    unit="%"
                    icon={<Wind size={20} className="text-teal-400" />}
                    minValue={0}
                    maxValue={100}
                    safeMin={40}
                    safeMax={80}
                />

                {/* Motor Controller (ফিউচার-প্রুফ ইন্টিগ্রেশন) */}
                <div className="bg-gray-800/90 p-6 rounded-2xl shadow-md border border-gray-700 flex flex-col justify-between hover:shadow-xl hover:border-gray-600/80 transition-all duration-300">
                    <div className="flex items-center gap-2 text-gray-300 font-semibold mb-4">
                        <Power size={20} className={motorStatus ? "text-emerald-400 animate-pulse" : "text-red-400"} />
                        <span>Water Motor Aerator</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center gap-6 py-2">
                        <div className={`text-sm tracking-wider font-bold px-6 py-1.5 rounded-full border ${motorStatus ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30' : 'bg-red-950/40 text-red-400 border-red-500/30'}`}>
                            {motorStatus ? 'AERATOR: RUNNING' : 'AERATOR: OFFLINE'}
                        </div>

                        <button
                            onClick={() => setMotorStatus(!motorStatus)}
                            className={`btn rounded-xl w-full text-white shadow-md font-bold transition-all duration-300 ${motorStatus ? 'bg-red-600 hover:bg-red-500 shadow-red-500/20' : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20'}`}
                        >
                            {motorStatus ? 'Turn Aerator OFF' : 'Turn Aerator ON'}
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;