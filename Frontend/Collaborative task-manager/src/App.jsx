import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import TasksPage from './pages/TasksPage.jsx';
import CreateTaskPage from './pages/CreateTaskPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import LogoutPage from './pages/LogoutPage.jsx';

/**
 * App — root component.
 * Delegates layout to Navbar/Footer and routing to React Router.
 * Clean, flat structure with no business logic.
 */
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#F8F7F4] text-neutral-dark flex flex-col font-sans">
        <Navbar />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center">
          <Routes>
            <Route path="/" element={<Navigate to="/get-tasks" replace />} />
            <Route path="/get-tasks" element={<TasksPage />} />
            <Route path="/create-task" element={<CreateTaskPage />} />
            <Route path="/log-in" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/log-out" element={<LogoutPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
