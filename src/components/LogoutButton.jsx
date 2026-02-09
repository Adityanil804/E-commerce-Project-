import React from 'react';
import { logoutUser } from '../features/auth/authThunk';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const LogoutButton = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap();
            toast.success("Logged out successfully");
            navigate("/login");
        } catch (error) {
            toast.error("logout Failed")

        }
    };
    return (
        <button
            className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
            onClick={handleLogout}>
            Logout
        </button>
    
    )
}

export default LogoutButton;
