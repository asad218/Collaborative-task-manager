import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import AuthForm from '../components/features/AuthForm.jsx';

/**
 * LoginPage — dedicated login page using AuthForm in login mode.
 */
function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(data) {
    const success = await login(data);
    if (success) {
      navigate('/get-tasks');
    }
  }

  return (
    <div className="max-w-md w-full mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900">Welcome Back</h1>
            <p className="mt-2 text-sm text-gray-500">Sign in to manage your tasks</p>
          </div>
          <AuthForm mode="login" onSubmit={handleSubmit} />
          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{' '}
            <a href="/register" className="text-primary font-semibold hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
