import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import LandingPage from "../pages/LandingPage/LandingPage";
import Root from "../Root/Root";
import Login from "../pages/AuthPage/Login";
import Register from "../pages/AuthPage/Register";
export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            { index: true, Component: LandingPage },
            {
                path: 'auth/login',
                Component: Login
            },
            {
                path: 'auth/register',
                Component: Register
            }
        ]
    }
]);