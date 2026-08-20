import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import AuthForm from '../components/features/AuthForm.jsx';

/**
 * RegisterPage — dedicated registration page using AuthForm in register mode.
 */
function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  async function handleSubmit(data) {
    const success = await register(data);
    if (success) {
      navigate('/log-in');
    }
  }

  return (
    <div className="max-w-md w-full mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900">Create Account</h1>
            <p className="mt-2 text-sm text-gray-500">Join TaskFlow and stay organized</p>
          </div>
          <AuthForm mode="register" onSubmit={handleSubmit} />
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <a href="/log-in" className="text-primary font-semibold hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
