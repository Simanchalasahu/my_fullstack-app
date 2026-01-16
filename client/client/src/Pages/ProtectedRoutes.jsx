import React from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate()
    // localStorage.setItem("token", "jhsdgfsdkj")
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            toast.error("To know more plsese Do Login")
            return navigate("/login");
        }
    }, [navigate]);

    return children;
};

export default ProtectedRoute;
