import { enabled, valid } from '../services/gateway'
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');

    if (!enabled || !valid(token)) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
