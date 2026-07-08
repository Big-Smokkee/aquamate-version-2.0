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
            }
        ]
    }
]);