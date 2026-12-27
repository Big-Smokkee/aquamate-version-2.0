import {
    LayoutDashboard,
    LineChart,
    BellRing,
    User,
    Settings,
    Menu,
    LogOut
} from 'lucide-react';
import logoImg from '../../assets/Aqua_Mate_Logo.png';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import { FaUser } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import LoadingPage from '../../pages/LoadingPage/LoadingPage';
import { showError, showSuccess } from '../../utilities/swal';

const Drawer = () => {
    const { user, logoutUser, setUser, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation(); // 🆕 বর্তমান রাউট ট্র্যাক করার জন্য
    useEffect(() => {
        if (!loading && !user) {
            navigate('/auth/login');
        }
    }, [user, loading, navigate]);
    const [dbUser, setDbUser] = useState(null);
    const [dbLoading, setDbLoading] = useState(true);
    const [activeAlertsCount, setActiveAlertsCount] = useState(0); // 🆕 রিয়েল-টাইম অ্যালার্ট নোটিফিকেশন কাউন্ট

    // ব্যাকএন্ড থেকে ইউজারের প্রফাইল ও ডিভাইস স্ট্যাটাস আনা
    useEffect(() => {
        const fetchUserProfile = async () => {
            if (!user) return;
            try {
                const token = await user.getIdToken();
                const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/profile`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();

                if (data.success) {
                    setDbUser(data.user || data.data || data);
                } else {
                    console.error("Backend returned success false:", data.message);
                }
            } catch (error) {
                console.error("Error fetching user device status:", error);
            } finally {
                setDbLoading(false);
            }
        };

        if (!loading && user) {
            fetchUserProfile();
        }
    }, [user, loading]);

    // 🆕 রিয়েল-টাইম অ্যালার্ট কাউন্ট ফেচ করার জন্য পোলিং (প্রতি 2 সেকেন্ড পর পর)
    useEffect(() => {
        const fetchAlertsBadgeCount = async () => {
            if (!user) return;
            try {
                const token = await user.getIdToken();
                const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/alerts/my-alerts`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const result = await response.json();
                if (result.success && result.data) {
                    // শুধুমাত্র অ্যাক্টিভ বা আনরিড অ্যালার্টগুলোর সংখ্যা গণনা করা
                    const unreadCount = result.data.filter(
                        a => a.alertStatus === 'active' || a.alertStatus === 'unread'
                    ).length;
                    setActiveAlertsCount(unreadCount);
                }
            } catch (err) {
                console.error("Error fetching alert badge count:", err);
            }
        };

        if (user) {
            fetchAlertsBadgeCount();
            const interval = setInterval(fetchAlertsBadgeCount, 2000); // 2 সেকেন্ড পর পর আপডেট হবে
            return () => clearInterval(interval);
        }
    }, [user]);

    const navItems = [
        { name: 'Dashboard', path: '/user/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Water Reports', path: '/user/reports', icon: <LineChart size={20} /> },
        { name: 'Alerts', path: '/user/alerts', icon: <BellRing size={20} /> },
        { name: 'Profile', path: '/user/profile', icon: <User size={20} /> },
    ];

    const handleLogout = () => {
        logoutUser()
            .then(() => {
                showSuccess("Successfully logged out")
                setUser(null);
            })
            .catch((err) => {
                showError("There was a problem logging out");
                console.log(err);
            });
    };

    if (loading || dbLoading) {
        return <LoadingPage />;
    }

    // 🎯 প্রোফাইল পেজ সবসময় খোলা থাকবে, বাকি পেজগুলোর জন্য ডিভাইস অ্যাক্টিভেশন জরুরি
    const isProfilePage = location.pathname.includes('/user/profile');
    const isDeviceActive = dbUser?.deviceStatus === "active" || isProfilePage;

    return (
        <div className="drawer lg:drawer-open font-inter min-h-screen">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            {/* Main Content */}
            <div className="drawer-content flex flex-col h-screen overflow-hidden">
                {/* Mobile Navbar */}
                <div className="w-full navbar bg-base-100 lg:hidden shadow-sm shrink-0">
                    <div className="flex-none">
                        <label htmlFor="dashboard-drawer" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            <Menu size={24} />
                        </label>
                    </div>
                    <div className="flex-1 px-2 mx-2 font-bold text-xl flex items-center gap-2 text-primary">
                        <img src={logoImg} alt="Aqua Mate" className='w-32 md:w-44 object-cover' />
                    </div>
                </div>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-base-100">
                    {isDeviceActive ? (
                        <Outlet />
                    ) : (
                        <div className="flex items-center justify-center min-h-[70vh]">
                            <div className="card w-full max-w-xl bg-base-200 border border-warning/20 shadow-xl p-8 text-center rounded-2xl">
                                <div className="text-6xl mb-4 animate-bounce">⏳</div>

                                <h2 className="text-2xl font-black text-warning tracking-wide uppercase">
                                    Account Pending Activation
                                </h2>

                                <div className="my-6 p-4 bg-base-300 rounded-xl font-mono text-sm inline-block border border-base-300">
                                    <p className="text-base-content/70">
                                        User: <span className="font-bold text-teal-600">{dbUser?.fullName || user?.displayName}</span>
                                    </p>
                                    <p className="text-base-content/70 mt-1">
                                        Device ID: <span className="font-bold text-secondary">{dbUser?.deviceId || "Not Assigned"}</span>
                                    </p>
                                </div>

                                <p className="text-base-content/80 text-base leading-relaxed max-w-md mx-auto">
                                    Your account isn't active yet. Please contact or email to
                                    <span className="block mt-2 font-bold text-teal-500 text-lg selection:bg-teal-500 selection:text-white">
                                        aquamate.admin.bd@gmail.com
                                    </span>
                                    for activating your device.
                                </p>

                                <div className="mt-8 text-xs text-base-content/30">
                                    AquaMate IoT Platform • 2026
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {/* Sidebar */}
            <div className="drawer-side z-50 shadow-xl">
                <label htmlFor="dashboard-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="w-72 min-h-full bg-base-100 flex flex-col border-r border-base-200">

                    {/* Logo */}
                    <div className="p-6 flex items-center gap-3 text-2xl font-extrabold text-primary border-b border-base-200">
                        <img src={logoImg} alt="Aqua Mate" className='w-44' />
                    </div>

                    {/* Navigation */}
                    <ul className="menu w-full text-base-content font-medium gap-2 flex-1 p-4">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <NavLink
                                    to={item.path}
                                    end={item.path === '/user/dashboard'}
                                    className={({ isActive }) =>
                                        `flex items-center justify-between py-3 rounded-xl transition-all ${isActive
                                            ? 'bg-teal-500 text-white shadow-md'
                                            : 'hover:bg-base-200 text-base-content/70'
                                        }`
                                    }
                                >
                                    <div className="flex items-center gap-3">
                                        {item.icon}
                                        <span>{item.name}</span>
                                    </div>

                                    {/* 🆕 Alerts মেনুর পাশে লাইভ নোটিফিকেশন ব্যাজ */}
                                    {item.name === 'Alerts' && activeAlertsCount > 0 && (
                                        <span className="bg-rose-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-md animate-pulse">
                                            {activeAlertsCount}
                                        </span>
                                    )}
                                </NavLink>
                            </li>
                        ))}

                        {/* Logout Button */}
                        {user ? (
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 py-3 rounded-xl transition-all text-gray-400 font-medium hover:bg-base-200"
                                >
                                    <LogOut size={20} />
                                    Logout
                                </button>
                            </li>
                        ) : (
                            <li>
                                <button
                                    onClick={() => navigate(-1)}
                                    className="flex items-center gap-3 py-3 rounded-xl transition-all text-gray-400 font-medium hover:bg-base-200"
                                >
                                    <LogOut size={20} />
                                    Go Back
                                </button>
                            </li>
                        )}
                    </ul>

                    {/* Bottom Profile */}
                    <div className="p-3 border-t border-base-200 bg-base-200 rounded-xl flex items-center gap-3 group">
                        <div className="relative">
                            {loading ? (
                                <div className="w-12 flex justify-center items-center">
                                    <span className="loading loading-spinner text-teal-600 loading-md"></span>
                                </div>
                            ) : user?.photoURL ? (
                                <img
                                    src={user.photoURL}
                                    alt="User"
                                    className="w-10 h-10 rounded-full border border-emerald-500 object-cover"
                                />
                            ) : (
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral text-neutral-content">
                                    <FaUser className="text-emerald-500 text-lg" />
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col overflow-hidden">
                            <p className="text-sm font-semibold text-base-content truncate">{user?.displayName || "Farmer"}</p>
                            <p className="text-xs text-base-content/60">
                                {dbUser?.deviceStatus === "active" ? "Pond Active" : "Status: Pending"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Drawer;