import { createContext, useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import TornaPreloader from "../pages/TornaPreloader.jsx"; // ✅ Custom loader

const API_BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:8000";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // const [currentUser, setCurrentUser] = useState(null);
  const [currentUser, setCurrentUser] = useState({
  _id: "dev-user",
  username: "developer",
  fullName: "Dev User"
});

  const [authLoading, setAuthLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshToken = useCallback(async () => {
    if (isRefreshing) return null; // Prevent multiple simultaneous refresh attempts
    
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return null;

    try {
      setIsRefreshing(true);
      console.log("🔄 Attempting token refresh...");
      
      const refreshRes = await axios.post(
        `${API_BASE_URL}/api/v1/users/refresh-token`,
        { refreshToken },
        { withCredentials: true }
      );
      
      const { accessToken, refreshToken: newRefreshToken } = refreshRes.data.data;
      if (accessToken) {
        localStorage.setItem("accessToken", accessToken);
        if (newRefreshToken) {
          localStorage.setItem("refreshToken", newRefreshToken);
        }
        console.log("✅ Token refreshed successfully");
        return accessToken;
      }
    } catch (refreshErr) {
      console.error("❌ Token refresh failed:", refreshErr?.response?.data || refreshErr.message);
      // Clear tokens if refresh fails
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    } finally {
      setIsRefreshing(false);
    }
    return null;
  }, [isRefreshing]);

  const fetchCurrentUser = useCallback(async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setAuthLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${API_BASE_URL}/api/v1/users/current-user`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      const userData = res?.data?.data;
      if (userData && userData._id) {
        setCurrentUser(userData);
        console.log("✅ Current user fetched:", userData);
      } else {
        setCurrentUser(null);
        console.warn("⚠️ Unexpected user data:", res.data);
      }
    } catch (err) {
      console.error("❌ Auth error:", err?.response?.data || err.message);
      
      if (err?.response?.status === 401) {
        // Try to refresh token before clearing
        const newToken = await refreshToken();
        if (newToken) {
          // Retry fetching user with new token
          try {
            const retryRes = await axios.get(`${API_BASE_URL}/api/v1/users/current-user`, {
              headers: { Authorization: `Bearer ${newToken}` },
              withCredentials: true,
            });
            
            const retryUserData = retryRes?.data?.data;
            if (retryUserData && retryUserData._id) {
              setCurrentUser(retryUserData);
              console.log("✅ User refreshed successfully");
              setAuthLoading(false);
              return;
            }
          } catch (retryErr) {
            console.error("❌ Retry failed:", retryErr?.response?.data || retryErr.message);
          }
        }
        
        // If refresh failed or retry failed, clear user
        setCurrentUser(null);
        console.log("🔒 Tokens cleared due to unauthorized access.");
      } else {
        // For other errors, keep user but log the error
        console.error("❌ Non-auth error during user fetch:", err);
      }
    } finally {
      setAuthLoading(false);
    }
  }, [refreshToken]);

  const refreshUser = useCallback(async () => {
    setAuthLoading(true);
    await fetchCurrentUser();
  }, [fetchCurrentUser]);

  const login = useCallback((userData, accessToken, refreshToken) => {
    if (!accessToken) {
      console.error("❌ No access token provided for login");
      return false;
    }
    
    localStorage.setItem("accessToken", accessToken);
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    }
    setCurrentUser(userData);
    return true;
  }, []);

  const logout = useCallback(async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) {
        await axios.post(
          `${API_BASE_URL}/api/v1/users/logout`,
          {},
          {
            headers: { Authorization: `Bearer ${accessToken}` },
            withCredentials: true,
          }
        );
      }
    } catch (error) {
      console.error("Logout error:", error);
      // Continue with logout even if server call fails
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      setCurrentUser(null);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        authLoading,
        refreshUser,
        login,
        logout,
        isRefreshing,
      }}
    >
      {authLoading ? <TornaPreloader loading /> : children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
