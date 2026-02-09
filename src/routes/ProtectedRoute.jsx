import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { auth } from '../services/firebase';

const ProtectedRoute = ({ children }) => {
    const { user, authChecked } = useSelector((state) => state.auth);

    if (!authChecked) return <div>Loading...</div>

    if (!user) {
        return <Navigate to="/login" />
    }
    return children;
}

export default ProtectedRoute;
