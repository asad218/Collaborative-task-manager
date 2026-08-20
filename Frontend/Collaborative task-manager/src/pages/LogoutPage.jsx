import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';

/**
 * LogoutPage — shows a confirmation dialog before logging out.
 * Provides proper UX instead of a blank page.
 */
function LogoutPage() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    // Simulate logout delay (clear cookies/session)
    await new Promise((r) => setTimeout(r, 800));
    navigate('/log-in');
  }

  return (
    <div className="max-w-sm w-full mx-auto text-center">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center text-2xl mx-auto mb-4">
          👋
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Sign Out</h1>
        <p className="text-sm text-gray-500 mb-6">
          Are you sure you want to sign out? You&apos;ll need to log in again to access your tasks.
        </p>
        <div className="flex gap-3 justify-center">
          <Button variant="ghost" onClick={() => navigate(-1)} disabled={loggingOut}>
            Go Back
          </Button>
          <Button variant="danger" onClick={handleLogout} loading={loggingOut}>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}

export default LogoutPage;
