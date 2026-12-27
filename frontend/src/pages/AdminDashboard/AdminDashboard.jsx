import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import Swal from 'sweetalert2';



const AdminDashboard = () => {
    // ১. AuthContext থেকে গ্লোবাল user অবজেক্টটা নিয়ে আসলাম
    const { user, logoutUser } = useContext(AuthContext);

    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    // ২. ব্যাকএন্ড থেকে সব ডিভাইসের ডাটা নিয়ে আসা
    const fetchDevices = async () => {
        // যদি ফায়ারবেজ থেকে ইউজার ডাটা লোড হতে সময় নেয় বা ইউজার না থাকে
        if (!user) return;

        try {
            setLoading(true);

            // 🔥 ফায়ারবেজ থেকে একদম লেটেস্ট সিকিউর টোকেন জেনারেট করা (যার ভেতর admin: true সিলটি আছে)
            const token = await user.getIdToken();

            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/admin/devices`, {
                headers: {
                    'Authorization': `Bearer ${token}` // ব্যাকএন্ড মিডলওয়্যারের জন্য টোকেন পাস করলাম
                }
            });
            const result = await response.json();

            if (result.success) {
                setDevices(result.data);
            }
        } catch (error) {
            console.error("Error fetching devices:", error);
        } finally {
            setLoading(false);
        }
    };

    // ইউজার অবজেক্ট এভেইলবল হলেই কেবল এপিআই কল হবে
    useEffect(() => {
        if (user) {
            fetchDevices();
        }
    }, [user]);

    // ৩. ওয়ান-ক্লিকে ডিভাইসের স্ট্যাটাস আপডেট করা (Active / Blocked)
    const handleStatusUpdate = async (deviceId, newStatus) => {
        if (!user) return;

        try {
            // প্রতিটা অ্যাকশনের জন্য লেটেস্ট টোকেন নিয়ে নেওয়া সেফ
            const token = await user.getIdToken();

            const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/admin/device-status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ deviceId, status: newStatus })
            });

            const result = await response.json();
            if (result.success) {
                // রিয়েল-টাইমে টেবিলের স্টেট আপডেট
                setDevices(prev => prev.map(dev =>
                    dev.deviceId === deviceId ? { ...dev, deviceStatus: newStatus } : dev
                ));
            }
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    // স্ট্যাটাস ফিল্টারিং লজic
    const filteredDevices = devices.filter(dev => {
        if (filter === 'all') return true;
        return dev.deviceStatus === filter;
    });

    // ফায়ারবেজ লগইন বা ডাটা ফেচিং যেকোনো একটা লোড হলে স্পিনার দেখাবে
    if (loading) return <div className="flex justify-center items-center h-screen"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    const handleLogout = () => {
        logoutUser()
            .then(() => {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Logout Successfull",
                    showConfirmButton: false,
                    timer: 1500
                });
            })
            .catch((err) => {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Something went wrong!",
                });
                console.log(err);
            })
    }

    return (
        <div className="p-6 max-w-7xl mx-auto bg-base-100 min-h-screen">

            {/* 📊 হেডার ও ফিল্টার */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 bg-base-200 p-4 rounded-xl shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold text-teal-600">AquaMate Admin Dashboard</h1>
                    <p className="text-sm text-base-content/70">
                        Welcome, {user?.displayName || 'Admin'} | Manage IoT smart devices
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="tabs tabs-boxed">
                        <button onClick={() => setFilter('all')} className={`tab ${filter === 'all' ? 'tab-active' : ''}`}>All ({devices.length})</button>
                        <button onClick={() => setFilter('pending')} className={`tab ${filter === 'pending' ? 'tab-active text-warning' : ''}`}>Pending</button>
                        <button onClick={() => setFilter('active')} className={`tab ${filter === 'active' ? 'tab-active text-success' : ''}`}>Active</button>
                        <button onClick={() => setFilter('blocked')} className={`tab ${filter === 'blocked' ? 'tab-active text-error' : ''}`}>Blocked</button>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="btn btn-error btn-sm text-white rounded-xl shadow-sm hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* 📋 মেইন টেবিল */}
            <div className="overflow-x-auto border border-base-200 rounded-xl shadow-sm bg-base-100">
                <table className="table table-zebra w-full">
                    <thead>
                        <tr className="bg-base-200 text-sm">
                            <th>Farmer Name</th>
                            <th>Email</th>
                            <th>Device ID</th>
                            <th>Pond Name</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDevices.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center py-8 text-base-content/50">No devices found in this category.</td>
                            </tr>
                        ) : (
                            filteredDevices.map((user) => (
                                <tr key={user.deviceId} className="hover">
                                    <td><span className="font-semibold">{user.fullName}</span></td>
                                    <td>{user.email}</td>
                                    <td><code className="text-xs bg-base-300 px-2 py-1 rounded">{user.deviceId}</code></td>
                                    <td>{user.pondName || 'N/A'}</td>
                                    <td>
                                        {user.deviceStatus === 'pending' && <span className="badge badge-warning gap-1 font-medium">Pending</span>}
                                        {user.deviceStatus === 'active' && <span className="badge badge-success text-white gap-1 font-medium">Active</span>}
                                        {user.deviceStatus === 'blocked' && <span className="badge badge-error text-white gap-1 font-medium">Blocked</span>}
                                    </td>
                                    <td className="text-center">
                                        <div className="flex justify-center gap-2">
                                            {user.deviceStatus !== 'active' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(user.deviceId, 'active')}
                                                    className="btn btn-success btn-xs text-white"
                                                >
                                                    Activate
                                                </button>
                                            )}
                                            {user.deviceStatus !== 'blocked' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(user.deviceId, 'blocked')}
                                                    className="btn btn-error btn-xs text-white"
                                                >
                                                    Block
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;