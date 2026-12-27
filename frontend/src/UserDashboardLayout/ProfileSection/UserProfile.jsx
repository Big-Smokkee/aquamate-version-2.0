import React, { useState, useEffect, useContext } from 'react';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Layers,
    Cpu,
    CheckCircle2,
    Clock,
    ShieldAlert,
    Save,
    Loader2,
    AlertCircle,
    Calendar
} from 'lucide-react';
import { AuthContext } from '../../provider/AuthProvider';

const UserProfile = () => {
    const { user } = useContext(AuthContext);

    // Profile Data State
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

    // Editable Inputs
    const [isEditing, setIsEditing] = useState(false);
    const [editedPhone, setEditedPhone] = useState('');
    const [editedLocation, setEditedLocation] = useState('');
    const [editedPond, setEditedPond] = useState('');
    const [newHardwareId, setNewHardwareId] = useState('');

    // Fetch Profile from MongoDB Backend
    const fetchProfile = async () => {
        if (!user) return;
        try {
            setLoading(true);
            const token = await user.getIdToken();
            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/profile`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const result = await response.json();

            if (result.success && result.data) {
                const data = result.data;
                setProfile(data);
                setEditedPhone(data.phone || '');
                setEditedLocation(data.location || '');
                setEditedPond(data.pondName || '');
            }
        } catch (err) {
            console.error("Profile Fetch Error:", err);
            setStatusMsg({ type: 'error', text: 'Failed to load profile data.' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchProfile();
        }
    }, [user]);

    // Handle Profile Save
    const handleSaveProfile = async (e) => {
        e.preventDefault();
        if (!user) return;

        try {
            setSaving(true);
            setStatusMsg({ type: '', text: '' });
            const token = await user.getIdToken();

            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/profile`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    phone: editedPhone,
                    location: editedLocation,
                    pondName: editedPond
                })
            });

            const result = await response.json();

            if (result.success) {
                setProfile(result.data);
                setIsEditing(false);
                setStatusMsg({ type: 'success', text: 'Profile updated successfully!' });
            } else {
                throw new Error(result.message || 'Update failed');
            }
        } catch (err) {
            console.error("Save Profile Error:", err);
            setStatusMsg({ type: 'error', text: err.message || 'Failed to update profile.' });
        } finally {
            setSaving(false);
        }
    };

    // Handle New Hardware Binding Request
    const handleLinkDevice = async (e) => {
        e.preventDefault();
        if (!newHardwareId || !user) return;

        try {
            setSaving(true);
            setStatusMsg({ type: '', text: '' });
            const token = await user.getIdToken();

            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/profile`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    newDeviceId: newHardwareId.trim().toUpperCase()
                })
            });

            const result = await response.json();

            if (result.success) {
                setProfile(result.data);
                setNewHardwareId('');
                setStatusMsg({ type: 'success', text: 'Hardware binding request submitted for admin approval!' });
            } else {
                throw new Error(result.message || 'Binding failed');
            }
        } catch (err) {
            console.error("Link Device Error:", err);
            setStatusMsg({ type: 'error', text: err.message || 'Failed to link hardware.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-center p-6 text-slate-100">
                <Loader2 className="animate-spin text-teal-400 mb-3" size={36} />
                <p className="text-slate-400 font-semibold text-sm">Loading identity attributes...</p>
            </div>
        );
    }

    const deviceStatus = profile?.deviceStatus || (profile?.deviceId ? 'active' : 'unlinked');

    return (
        <div className="bg-slate-900 p-4 md:p-6 text-slate-100 font-sans min-h-screen">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Status Feedback Toast */}
                {statusMsg.text && (
                    <div className={`p-3.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${statusMsg.type === 'success' ? 'bg-emerald-950/80 border border-emerald-500/30 text-emerald-300' : 'bg-rose-950/80 border border-rose-500/30 text-rose-300'
                        }`}>
                        <span className="flex items-center gap-2">
                            {statusMsg.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                            {statusMsg.text}
                        </span>
                        <button onClick={() => setStatusMsg({ type: '', text: '' })} className="text-slate-400 hover:text-white">✕</button>
                    </div>
                )}

                {/* Upper Identity Banner */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-md flex flex-col sm:flex-row items-center gap-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />

                    {/* Dynamic Avatar with Initial Fallback */}
                    {user?.photoURL ? (
                        <img
                            className="w-20 h-20 bg-slate-700 border-2 border-teal-500/40 rounded-full object-cover shadow-inner"
                            src={user.photoURL}
                            alt={profile?.fullName || 'User'}
                        />
                    ) : (
                        <div className="w-20 h-20 bg-teal-950 border-2 border-teal-500/40 rounded-full flex items-center justify-center text-teal-400 font-extrabold text-2xl uppercase shadow-inner">
                            {profile?.fullName ? profile.fullName.charAt(0) : 'U'}
                        </div>
                    )}

                    <div className="text-center sm:text-left space-y-1">
                        <h1 className="text-xl font-extrabold text-white">{profile?.fullName || user?.displayName || 'Registered Farmer'}</h1>
                        <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                            Registered Farmer Profile | ID: <span className="font-mono text-slate-300">{profile?._id || 'N/A'}</span>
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
                                onClick={() => {
                                    setIsEditing(!isEditing);
                                    if (isEditing) {
                                        setEditedPhone(profile?.phone || '');
                                        setEditedLocation(profile?.location || '');
                                        setEditedPond(profile?.pondName || '');
                                    }
                                }}
                                className="text-xs text-teal-400 hover:underline font-medium cursor-pointer"
                            >
                                {isEditing ? 'Cancel Changes' : 'Edit Profile'}
                            </button>
                        </div>

                        <form onSubmit={handleSaveProfile} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Full Name (Read-Only)</label>
                                    <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-slate-300 font-medium flex items-center gap-2">
                                        <User size={14} className="text-slate-600" /> {profile?.fullName || user?.displayName || 'N/A'}
                                    </div>
                                </div>
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Email Address (Auth ID)</label>
                                    <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-slate-400 font-mono truncate flex items-center gap-2">
                                        <Mail size={14} className="text-slate-600" /> {profile?.email || user?.email || 'N/A'}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Contact Phone</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            className="input input-bordered bg-slate-900 disabled:bg-slate-900/40 border-slate-700 text-sm text-white rounded-xl focus:outline-teal-400 w-full pl-9"
                                            value={editedPhone}
                                            onChange={(e) => setEditedPhone(e.target.value)}
                                            disabled={!isEditing}
                                            placeholder="+880 1700-000000"
                                        />
                                        <Phone size={14} className="absolute left-3 top-3.5 text-slate-500" />
                                    </div>
                                </div>
                                <div className="form-control">
                                    <label className="label py-1 text-xs text-slate-400 font-semibold">Geographic Location</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            className="input input-bordered bg-slate-900 disabled:bg-slate-900/40 border-slate-700 text-sm text-white rounded-xl focus:outline-teal-400 w-full pl-9"
                                            value={editedLocation}
                                            onChange={(e) => setEditedLocation(e.target.value)}
                                            disabled={!isEditing}
                                            placeholder="e.g. Cumilla, Bangladesh"
                                        />
                                        <MapPin size={14} className="absolute left-3 top-3.5 text-slate-500" />
                                    </div>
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
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="btn btn-sm bg-teal-500 hover:bg-teal-600 border-none text-white rounded-xl mt-2 px-4 normal-case flex items-center gap-1.5 ml-auto cursor-pointer"
                                >
                                    {saving ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />}
                                    Update Identity Schema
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
                            {profile?.deviceId ? (
                                <div className="space-y-4">
                                    <div className="p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-bold font-mono tracking-wider text-slate-500 uppercase">Hardware ID</span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide flex items-center gap-1 ${deviceStatus === 'active'
                                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/30'
                                                : 'bg-amber-950 text-amber-400 border border-amber-800/30 animate-pulse'
                                                }`}>
                                                {deviceStatus === 'active' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                                                {deviceStatus === 'active' ? 'Active Node' : 'Pending Approval'}
                                            </span>
                                        </div>
                                        <div className="text-md font-mono font-extrabold text-white tracking-wide">
                                            {profile.deviceId}
                                        </div>
                                        <div className="text-[10px] text-slate-500 flex items-center justify-between pt-2 border-t border-slate-800 font-mono">
                                            <span className="flex items-center gap-1">
                                                <Calendar size={10} /> {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'}
                                            </span>
                                            <span>Telemetry Sync: Auto</span>
                                        </div>
                                    </div>

                                    {deviceStatus !== 'active' && (
                                        <p className="text-[11px] text-amber-400/80 leading-relaxed bg-amber-950/20 p-2.5 rounded-lg border border-amber-900/30">
                                            Your core node registration is awaiting verification from the admin pool. Telemetry synchronization will commence automatically upon activation.
                                        </p>
                                    )}
                                </div>
                            ) : (
                                /* Form to link a device if deviceId is null */
                                <form onSubmit={handleLinkDevice} className="space-y-3">
                                    <p className="text-xs text-slate-400 leading-relaxed">No telemetry node is currently associated with this profile account structure.</p>
                                    <div className="form-control">
                                        <input
                                            type="text"
                                            placeholder="Hardware ID (e.g. AQM-device-003-2026)"
                                            className="input input-bordered bg-slate-900 border-slate-700 text-xs text-white rounded-xl focus:outline-teal-400 font-mono w-full placeholder:text-slate-600"
                                            value={newHardwareId}
                                            onChange={(e) => setNewHardwareId(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="btn btn-xs bg-teal-500 hover:bg-teal-600 border-none text-white rounded-lg w-full py-2 h-auto normal-case font-medium cursor-pointer"
                                    >
                                        {saving ? <Loader2 className="animate-spin" size={12} /> : 'Request Hardware Binding'}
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