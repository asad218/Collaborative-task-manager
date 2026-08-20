import { useNavigate } from 'react-router-dom';
import useTasks from '../hooks/useTasks.js';
import TaskForm from '../components/features/TaskForm.jsx';

/**
 * CreateTaskPage — dedicated page for creating a new task.
 */
function CreateTaskPage() {
  const navigate = useNavigate();
  const { createTask } = useTasks();

  async function handleSubmit(data) {
    await createTask(data);
    navigate('/get-tasks');
  }

  return (
    <div className="max-w-xl w-full mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900">Create New Task</h1>
            <p className="mt-2 text-sm text-gray-500">Plan out your next milestone</p>
          </div>
          <TaskForm onSubmit={handleSubmit} submitLabel="Create Task" />
        </div>
      </div>
    </div>
  );
}

export default CreateTaskPage;
