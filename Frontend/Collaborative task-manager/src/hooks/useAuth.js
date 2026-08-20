import { useState, useCallback } from 'react';
import authService from '../services/AuthService.js';
import config from '../config/constants.js';

/**
 * useAuth — custom hook encapsulating login, register, and auth state.
 */
export default function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const clearMessages = useCallback(() => {
    setError('');
    setMessage('');
  }, []);

  const login = useCallback(async ({ username, password }) => {
    try {
      setLoading(true);
      clearMessages();
      await authService.login({ username, email: username, password });
      setMessage(config.MESSAGES.SUCCESS.LOGIN);
      return true;
    } catch (err) {
      setError(err.message || config.MESSAGES.ERRORS.LOGIN);
      return false;
    } finally {
      setLoading(false);
    }
  }, [clearMessages]);

  const register = useCallback(async ({ username, email, password, role }) => {
    try {
      setLoading(true);
      clearMessages();
      await authService.register({ username, email, password, role });
      setMessage(config.MESSAGES.SUCCESS.REGISTER);
      return true;
    } catch (err) {
      setError(err.message || config.MESSAGES.ERRORS.REGISTER);
      return false;
    } finally {
      setLoading(false);
    }
  }, [clearMessages]);

  return {
    loading,
    error,
    message,
    login,
    register,
    clearMessages,
  };
}
