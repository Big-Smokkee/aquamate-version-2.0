import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import LandingPage from "../pages/LandingPage/LandingPage";
import AuthPage from "../pages/AuthPage/AuthPage";
import Root from "../components/Root/Root";
export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            { index: true, Component: LandingPage },
            {

            },
            {
                path: '/auth',
                Component: AuthPage
            }
        ],
    },
]);