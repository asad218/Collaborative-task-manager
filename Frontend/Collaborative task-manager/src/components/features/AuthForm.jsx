import { useState, useEffect } from 'react';
import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import Button from '../ui/Button.jsx';
import Alert from '../ui/Alert.jsx';
import config from '../../config/constants.js';

/**
 * AuthForm — shared form component for login and registration.
 * Supports username/email/password/role fields with validation.
 */
function AuthForm({ mode = 'login', onSubmit }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isLogin = mode === 'login';
  const isRegister = mode === 'register';

  useEffect(() => {
    setErrors({});
    setMessage('');
    setError('');
  }, [mode]);

  function validate() {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (isRegister && !email.trim()) newErrors.email = 'Email is required';
    if (isRegister && email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!password) newErrors.password = 'Password is required';
    if (isRegister && password && password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }
    if (isRegister && !role) newErrors.role = 'Please select a role';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const payload = isLogin
        ? { username: username.trim(), password }
        : { username: username.trim(), email: email.trim(), password, role };
      await onSubmit(payload);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Alert type="success" message={message} onDismiss={() => setMessage('')} />
      <Alert type="error" message={error} onDismiss={() => setError('')} />

      <Input
        label="Username"
        placeholder="e.g. john_doe"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        error={errors.username}
        required
      />

      {isRegister && (
        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. john@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
      )}

      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        hint={isRegister ? 'Minimum 4 characters' : undefined}
        required
      />

      {isRegister && (
        <Select
          label="Role"
          placeholder="-- Choose your role --"
          options={[
            { value: config.ROLES.EMPLOYEE, label: 'Employee' },
            { value: config.ROLES.MANAGER, label: 'Manager' },
          ]}
          value={role}
          onChange={(e) => setRole(e.target.value)}
          error={errors.role}
          required
        />
      )}

      <Button type="submit" loading={loading} className="w-full" size="lg">
        {isLogin ? 'Log In' : 'Create Account'}
      </Button>
    </form>
  );
}

export default AuthForm;
