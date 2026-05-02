import React, { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

  // Check initial load
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          logout();
        } else {
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          } else {
            setUser({ id: decoded.user_id });
          }
        }
      } catch (err) {
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Create a dedicated axios instance or regular axios call here
      // (avoiding interceptor if not needed, but regular axios is fine)
      const res = await axios.post(`${API_URL}/token/`, {
        // TokenObtainPairView expects username and password. 
        // In Django, we map email to username if we replaced the Auth model, but default models use username.
        // Wait! We didn't replace the User model. Django default User uses 'username'. 
        // We probably need to login with username, or if they enter email, pass it as username.
        username: email, 
        password
      });
      const { access, refresh } = res.data;
      localStorage.setItem('authToken', access);
      localStorage.setItem('refreshToken', refresh);
      const decoded = jwtDecode(access);
      setUser({ id: decoded.user_id }); // Or save user profile
      return true;
    } catch (err) {
      console.error('Login error', err.response?.data);
      throw err;
    }
  };

  const register = async (userData) => {
    try {
      const res = await axios.post(`${API_URL}/register/`, userData);
      const { access, refresh, user: newUser } = res.data;
      localStorage.setItem('authToken', access);
      localStorage.setItem('refreshToken', refresh);
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (err) {
      console.error('Register error', err.response?.data);
      throw err;
    }
  };

  const googleLogin = async (token) => {
    try {
      const res = await axios.post(`${API_URL}/google-login/`, { token });
      const { access, refresh, user: newUser } = res.data;
      localStorage.setItem('authToken', access);
      localStorage.setItem('refreshToken', refresh);
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (err) {
      console.error('Google login error', err.response?.data);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
