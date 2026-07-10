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
import { NavLink, Outlet, useNavigate } from 'react-router';
import { useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import { FaUser } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import LoadingPage from '../../pages/LoadingPage/LoadingPage'

const Drawer = () => {
    const { user, logoutUser, setUser, loading } = useContext(AuthContext);
    console.log(user);
    const navigate = useNavigate();
    const navItems = [
        { name: 'Dashboard', path: '/user/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Water Reports', path: '/user/reports', icon: <LineChart size={20} /> },
        { name: 'Alerts', path: '/user/alerts', icon: <BellRing size={20} /> },
        { name: 'Profile', path: '/user/profile', icon: <User size={20} /> },
    ];

    const handleLogout = () => {
        logoutUser()
            .then(() => {
                toast.success("Logout Successful");
                setUser(null);
            })
            .catch((err) => {
                toast.error("There was a problem logging out");
                console.log(err);
            });
    };

    // যদি user state এখনো load না হয় → LoadingPage দেখাও
    if (loading) {
        return <LoadingPage></LoadingPage>
    }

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

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    <Outlet />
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
                                        `flex items-center gap-3 py-3 rounded-xl transition-all ${isActive
                                            ? 'bg-teal-500 text-white shadow-md'
                                            : 'hover:bg-base-200 text-base-content/70'
                                        }`
                                    }
                                >
                                    {item.icon}
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}

                        {/* Logout Button */}
                        {
                            user ? (<li>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 py-3 rounded-xl transition-all text-gray-400 font-medium hover:bg-base-200 "
                                >
                                    <LogOut size={20} />
                                    Logout
                                </button>
                            </li>) :
                                (<li>
                                    <button
                                        onClick={() => navigate(-1)}
                                        className="flex items-center gap-3 py-3 rounded-xl transition-all text-gray-400 font-medium hover:bg-base-200 "
                                    >
                                        <LogOut size={20} />
                                        Go Back
                                    </button>
                                </li>)
                        }

                    </ul>

                    {/* Bottom Profile */}
                    <div className="p-3 border-t border-base-200 bg-base-200 rounded-xl flex items-center gap-3 group">
                        <div className="relative">
                            {
                                loading ? (
                                    // ফায়ারবেস যখন ইউজার খুঁজছে, তখন এই ছোট ডেইজিইউআই স্পিনারটা দেখাবে (কোনো ফ্লিকারিং হবে না)
                                    <div className="w-12 flex justify-center items-center">
                                        <span className="loading loading-spinner text-teal-600 loading-md"></span>
                                    </div>
                                ) :
                                    user?.photoURL ? (
                                        <img
                                            src={user.photoURL}
                                            alt="User"
                                            className="w-10 h-10 rounded-full border border-emerald-500"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral text-neutral-content">
                                            <FaUser className="text-emerald-500 text-lg" />
                                        </div>
                                    )}
                            <span className="absolute left-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black text-white text-xs px-2 py-1 rounded">
                                {
                                    loading ? <div className="w-12 flex justify-center items-center">
                                        <span className="loading loading-spinner text-teal-600 loading-md"></span>
                                    </div> :

                                        user?.displayName || "User"}
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-sm font-semibold text-base-content">{user.displayName}</p>
                            <p className="text-xs text-base-content/60">Pond 1 Active</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Drawer;
