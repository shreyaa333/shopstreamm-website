import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as authApi from '../api/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('shopstream_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('shopstream_user', JSON.stringify(user));
    else localStorage.removeItem('shopstream_user');
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { user, token } = await authApi.loginUser({ email, password });
      localStorage.setItem('shopstream_token', token);
      setUser(user);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data) => {
    setLoading(true);
    try {
      const { user, token } = await authApi.registerUser(data);
      localStorage.setItem('shopstream_token', token);
      setUser(user);
      toast.success('Account created — welcome to ShopStream!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('shopstream_token');
    setUser(null);
    toast.success('Logged out');
  };

  const updateProfile = async (data) => {
    try {
      const { user: updated } = await authApi.updateMe(data);
      setUser(updated);
      toast.success('Profile updated');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateProfile, isAdmin: user?.role === 'admin' }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
