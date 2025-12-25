import React, { createContext, useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const accessToken = localStorage.getItem("token");
        console.log("Access token on load:", accessToken);

        if (!accessToken) {
            setLoading(false);
            return;
        }

        const fetchUser = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
            console.log("User fetched:", response.data);
            setUser(response.data);
        } catch (error) {
            console.error("Profile fetch failed:", error.message);
            clearUser(); // Clear everything if token is invalid
            navigate("/login"); // Redirect
        } finally {
            setLoading(false);
        }
        };

        fetchUser();
    }, []);

    const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem("token", userData.token);
        setLoading(false);
    };

    const clearUser = () => {
        setUser(null);
        localStorage.removeItem("token");
    };

    return (
        <UserContext.Provider value={{ user, loading, updateUser, clearUser }}>
        {children}
        </UserContext.Provider>
    );
};

export default UserProvider;
