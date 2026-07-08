import React, { Children, use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Navigate } from 'react-router';
import LoadingPage from '../pages/LoadingPage/LoadingPage';

const PrivateRoutes = ({ children }) => {
    const { user, loading } = use(AuthContext);
    if (loading) {
        return <LoadingPage></LoadingPage>;
    }
    if (user)
        return children
    return <Navigate to='/auth/login'></Navigate>
};

export default PrivateRoutes;