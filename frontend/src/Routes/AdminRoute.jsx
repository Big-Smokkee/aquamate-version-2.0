import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import LoadingPage from "../pages/LoadingPage/LoadingPage";

const AdminRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const [isAdmin, setIsAdmin] = useState(false);
    const [checkingAdmin, setCheckingAdmin] = useState(true);

    useEffect(() => {
        const verifyAdminClaim = async () => {
            if (user) {
                try {
                    // 🔥 ফায়ারবেস থেকে কাস্টম ক্লেইমস (admin: true) সহ টোকেন রেজাল্ট রিড করা
                    const tokenResult = await user.getIdTokenResult();
                    if (tokenResult.claims.admin === true) {
                        setIsAdmin(true);
                    } else {
                        setIsAdmin(false);
                    }
                } catch (error) {
                    console.error("Error verifying admin status:", error);
                    setIsAdmin(false);
                }
            } else {
                setIsAdmin(false);
            }
            setCheckingAdmin(false);
        };

        if (!loading) {
            verifyAdminClaim();
        }
    }, [user, loading]);

    // ফায়ারবেস অথ বা এডমিন ক্লেইম চেক হওয়া পর্যন্ত লোডিং স্পিনার দেখাবে
    if (loading || checkingAdmin) {
        return <LoadingPage></LoadingPage>;
    }

    // ইউজার যদি লগইনড থাকে এবং সে যদি এডমিন হয়, তবেই পেজ দেখতে পারবে
    if (user && isAdmin) {
        return children;
    }

    // এডমিন না হলে সরাসরি ল্যান্ডিং পেজে বা লগইন পেজে রিডাইরেক্ট করে দেবে
    return <Navigate to="/" replace></Navigate>;
};

export default AdminRoute;