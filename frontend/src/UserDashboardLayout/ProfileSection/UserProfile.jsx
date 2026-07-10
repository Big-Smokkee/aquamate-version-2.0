import React, { use, useState } from 'react';
import { User, Mail, Phone, MapPin, Layers, Cpu, CheckCircle2, Clock, ShieldAlert, Save } from 'lucide-react';
import { AuthContext } from '../../provider/AuthProvider';

const UserProfile = () => {
    const { user } = use(AuthContext);
    // --- 1. Maps directly to USER Entity in your ER Diagram ---
    const [userData, setUserData] = useState({
        userId: "USR-77321",
        firebaseAuthId: "fb_init_user_abc123", // Kept for Firebase Auth linking
        fullName: "MD Fardin Faraz",
        email: "fardin.faraz@example.com",
        phone: "+880 1712-XXXXXX",
        location: "Cumilla, Bangladesh",
        pondName: "Tilapia Sector Alpha-01",
    });

    // --- 2. Maps directly to DEVICE Entity in your ER Diagram ---
    const [deviceData, setDeviceData] = useState({
        deviceId: "DEV-9941",
        deviceHardwareId: "AM-NODE-882C", // The ESP32 identifier
        deviceStatus: "Pending Approval", // Options: "Active" | "Pending Approval" | "Unlinked"
        registrationDate: "2026-07-08",
        adminId: "ADM-004B" // Assigned admin foreign key from ER diagram
    });

    // Input States for Profile Updates (Form handling)
    const [isEditing, setIsEditing] = useState(false);
    const [editedPhone, setEditedPhone] = useState(userData.phone);
    const [editedLocation, setEditedLocation] = useState(userData.location);
    const [editedPond, setEditedPond] = useState(userData.pondName);
    const [newHardwareId, setNewHardwareId] = useState('');

    // Handle Profile Changes Save (Updates User Entity in MongoDB Layer 3)
    const handleSaveProfile = (e) => {
        e.preventDefault();
        setUserData(prev => ({
            ...prev,
            phone: editedPhone,
            location: editedLocation,
            pondName: editedPond
        }));
        setIsEditing(false);
        console.log("Updating USER entity in DB:", { editedPhone, editedLocation, editedPond });
    };

    // Handle New Device Linking Request from Profile
    const handleLinkDevice = (e) => {
        e.preventDefault();
        if (!newHardwareId) return;

        // Triggers the "owns" relationship pipeline to Layer 7 Admin Approval
        setDeviceData({
            deviceId: "DEV-GEN-NEW",
            deviceHardwareId: newHardwareId.trim().toUpperCase(),
            deviceStatus: "Pending Approval",
            registrationDate: new Date().toISOString().split('T')[0],
            adminId: "UNASSIGNED"
        });
        setNewHardwareId('');
        console.log("New Device registration request initialized for hardware ID:", newHardwareId);
    };

    return (
        <div className="bg-slate-900 p-4 md:p-6 text-slate-100 font-sans min-h-screen">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Upper Identity Banner */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-md flex flex-col sm:flex-row items-center gap-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />

                    {/* <img className="w-20 h-20 bg-slate-700 border-2 border-teal-500/40 rounded-full flex items-center justify-center text-teal-400 font-bold text-2xl shadow-inner uppercase">
                        {user.photURL}
                    </img> */}
                    <img className="w-20 h-20 bg-slate-700 border-2 border-teal-500/40 rounded-full flex items-center justify-center text-teal-400 font-bold text-2xl shadow-inner uppercase" src={user.photoURL} alt="abch" />

                    <div className="text-center sm:text-left space-y-1">
                        <h1 className="text-xl font-extrabold text-white">{user.displayName}</h1>
                        <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                            Registered Farmer Profile | ID: <span className="font-mono">{userData.userId}</span>
                        </p>
                    </div>
                </div>

                {/* Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Column 1 & 2: User Entity Core Data Form */}
                    <div className="bg-slate-800 p-5 md:p-6 rounded-2xl border border-slate-700 shadow-md lg:col-span-2">
                        <div className="flex items-center justify-between border-b border-slate-700/60 pb-3 mb-5">
                            <h2 className="text-base font-bold text-white flex items-center gap-2">
                                <User size={18} className="text-teal-400" /> Personal & Aquaculture Attributes
                            </h2>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-xs text-teal-400 hover:underline font-medium"
                            >
                                {isEditing ? 'Cancel Changes' : 'Edit Profile'}
                            </button>
                        </div>

                        <form onSubmit={handleSaveProfile} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Full Name (Read-Only)</label>
                                    <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-slate-300 font-medium flex items-center gap-2">
                                        <User size={14} className="text-slate-600" /> {userData.fullName}
                                    </div>
                                </div>
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Email Address (Auth ID)</label>
                                    <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-slate-400 font-mono truncate flex items-center gap-2">
                                        <Mail size={14} className="text-slate-600" /> {userData.email}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Contact Phone</label>
                                    <input
                                        type="text"
                                        className="input input-bordered bg-slate-900 disabled:bg-slate-900/40 border-slate-700 text-sm text-white rounded-xl focus:outline-teal-400"
                                        value={editedPhone}
                                        onChange={(e) => setEditedPhone(e.target.value)}
                                        disabled={!isEditing}
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Geographic Location</label>
                                    <input
                                        type="text"
                                        className="input input-bordered bg-slate-900 disabled:bg-slate-900/40 border-slate-700 text-sm text-white rounded-xl focus:outline-teal-400"
                                        value={editedLocation}
                                        onChange={(e) => setEditedLocation(e.target.value)}
                                        disabled={!isEditing}
                                    />
                                </div>
                            </div>

                            <div className="form-control border-t border-slate-700/40 pt-4 mt-2">
                                <label className="label py-1 text-xs text-slate-400 font-semibold">Target Ecosystem Identity (Pond Name)</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="input input-bordered bg-slate-900 disabled:bg-slate-900/40 border-slate-700 text-sm text-white rounded-xl focus:outline-teal-400 w-full pl-9"
                                        value={editedPond}
                                        onChange={(e) => setEditedPond(e.target.value)}
                                        disabled={!isEditing}
                                        placeholder="No aquaculture environment linked"
                                    />
                                    <Layers size={14} className="absolute left-3 top-3.5 text-slate-500" />
                                </div>
                            </div>

                            {isEditing && (
                                <button type="submit" className="btn btn-sm bg-teal-500 hover:bg-teal-600 border-none text-white rounded-xl mt-2 px-4 normal-case flex items-center gap-1.5 ml-auto">
                                    <Save size={14} /> Update Identity Schema
                                </button>
                            )}
                        </form>
                    </div>

                    {/* Column 3: Linked Device Entity Sub-panel */}
                    <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-md flex flex-col justify-between">
                        <div>
                            <div className="border-b border-slate-700/60 pb-3 mb-4">
                                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                                    <Cpu size={16} className="text-teal-400" /> Linked ESP32 Hardware
                                </h3>
                            </div>

                            {/* Conditional View based on Device Status */}
                            {deviceData.deviceStatus !== 'Unlinked' ? (
                                <div className="space-y-4">
                                    <div className="p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-bold font-mono tracking-wider text-slate-500 uppercase">Hardware ID</span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide flex items-center gap-1 ${deviceData.deviceStatus === 'Active'
                                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/30'
                                                : 'bg-amber-950 text-amber-400 border border-amber-800/30 animate-pulse'
                                                }`}>
                                                {deviceData.deviceStatus === 'Active' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                                                {deviceData.deviceStatus}
                                            </span>
                                        </div>
                                        <div className="text-md font-mono font-extrabold text-white tracking-wide">
                                            {deviceData.deviceHardwareId}
                                        </div>
                                        <div className="text-[10px] text-slate-500 flex items-center justify-between pt-2 border-t border-slate-800 font-mono">
                                            <span>Registered: {deviceData.registrationDate}</span>
                                            <span>Verifier ID: {deviceData.adminId}</span>
                                        </div>
                                    </div>

                                    {deviceData.deviceStatus === 'Pending Approval' && (
                                        <p className="text-[11px] text-amber-400/80 leading-relaxed bg-amber-950/20 p-2.5 rounded-lg border border-amber-900/30">
                                            Your core node registration is awaiting verification from the admin pool. Initial telemetry synchronization will commence automatically upon deployment.
                                        </p>
                                    )}
                                </div>
                            ) : (
                                /* Form to link a device if current schema has deviceId as null */
                                <form onSubmit={handleLinkDevice} className="space-y-3">
                                    <p className="text-xs text-slate-400 leading-relaxed">No telemetry node is currently associated with this profile account structure.</p>
                                    <div className="form-control">
                                        <input
                                            type="text"
                                            placeholder="Enter Hardware Identifier (e.g. AM-NODE-XXXX)"
                                            className="input input-bordered bg-slate-900 border-slate-700 text-xs text-white rounded-xl focus:outline-teal-400 font-mono w-full placeholder:text-slate-600"
                                            value={newHardwareId}
                                            onChange={(e) => setNewHardwareId(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="btn btn-xs bg-teal-500 hover:bg-teal-600 border-none text-white rounded-lg w-full py-2 h-auto normal-case font-medium">
                                        Request Hardware Binding
                                    </button>
                                </form>
                            )}
                        </div>

                        <div className="mt-6 p-3 bg-slate-950/40 rounded-xl border border-slate-800 text-[10px] text-slate-500 flex items-start gap-1.5 leading-relaxed">
                            <ShieldAlert size={14} className="text-slate-600 shrink-0 mt-0.5" />
                            <span>System Rule: One hardware node can be mapped to exactly one aquaculture environment schema at a time. Contact support for re-assignments.</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default UserProfile;