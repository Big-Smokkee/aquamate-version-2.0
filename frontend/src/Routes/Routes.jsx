import { createBrowserRouter } from "react-router";
import LandingPage from "../pages/LandingPage/LandingPage";
import Root from "../Root/Root";
import Login from "../components/AuthComponents/Login";
import Register from "../components/AuthComponents/Register";
import AuthPage from "../pages/AuthPage/AuthPage";
import Features from "../HomeLayout/Features/Features";
import HowItWorks from "../HomeLayout/HowItWorks/HowItWorks";
import SDGAlignments from "../HomeLayout/SDGAlignments/SDGAlignments";
import LoadingPage from "../pages/LoadingPage/LoadingPage";
import UserDashboardPage from "../pages/UserDashboardPage/UserDashboardPage";
import Dashboard from "../UserDashboardLayout/Dashboard/Dashboard";
import PrivateRoutes from "./PrivateRoutes";
import HistoricalReport from "../UserDashboardLayout/HistoricalReport/HistoricalReport";
import AlertSection from "../UserDashboardLayout/AlertSection/AlertSection";
import UserProfile from "../UserDashboardLayout/ProfileSection/UserProfile";
import AdminRoute from "./AdminRoute";
import AdminDashboard from "../pages/AdminDashboard/AdminDashboard";
export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            { index: true, Component: LandingPage },
            {
                path: "/features",
                Component: Features,
                loader: () => fetch('/featureData.json'),
                hydrateFallbackElement: <LoadingPage></LoadingPage>
            },
            {
                path: "/working-procedure",
                Component: HowItWorks,
                loader: () => fetch('/workingProcedure.json'),
                hydrateFallbackElement: <LoadingPage></LoadingPage>
            },
            {
                path: "/impact",
                Component: SDGAlignments,
                loader: () => fetch('/SDG.json'),
                hydrateFallbackElement: <LoadingPage></LoadingPage>
            }

        ]
    },
    {
        path: "/auth",
        Component: AuthPage,
        children: [
            {
                path: '/auth/login',
                element: <Login></Login>
            },
            {
                path: '/auth/register',
                element: <Register></Register>
            }
        ]
    },
    {
        path: "/user",
        Component: UserDashboardPage,
        children: [
            {
                path: "/user/dashboard",
                element: <PrivateRoutes>
                    <Dashboard></Dashboard>
                </PrivateRoutes>
            },
            {
                path: "/user/reports",
                element: <PrivateRoutes>
                    <HistoricalReport></HistoricalReport>
                </PrivateRoutes>
            },
            {
                path: "/user/alerts",
                element: <PrivateRoutes>
                    <AlertSection></AlertSection>
                </PrivateRoutes>
            },
            {
                path: "/user/profile",
                element: <PrivateRoutes>
                    <UserProfile></UserProfile>
                </PrivateRoutes>
            }

        ]
    },
    {
        path: "/admin/dashboard",
        element: (
            <AdminRoute>
                <AdminDashboard />
            </AdminRoute>
        )
    }
]);