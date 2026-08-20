import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useTasks from '../hooks/useTasks.js';
import TaskCard from '../components/features/TaskCard.jsx';
import TaskForm from '../components/features/TaskForm.jsx';
import Input from '../components/ui/Input.jsx';
import Select from '../components/ui/Select.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Alert from '../components/ui/Alert.jsx';
import { ConfirmDialog } from '../components/ui/Modal.jsx';
import Modal from '../components/ui/Modal.jsx';

/**
 * TasksPage — main task listing with search, filter, sort, inline create,
 * edit modal, and delete confirmation.
 */
function TasksPage() {
  const navigate = useNavigate();
  const {
    tasks,
    allTasks,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const [editTask, setEditTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [inlineCreate, setInlineCreate] = useState(false);

  // Stats
  const stats = {
    total: allTasks.length,
    pending: allTasks.filter((t) => (t.status || 'pending') === 'pending').length,
    inProgress: allTasks.filter((t) => t.status === 'in_progress').length,
    completed: allTasks.filter((t) => t.status === 'completed').length,
  };

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deleteTask(deleteTarget);
      setDeleteTarget(null);
    } catch {
      // Error is surfaced by the hook
    } finally {
      setDeleteLoading(false);
    }
  }

  async function handleStatusChange(taskId, newStatus) {
    try {
      await updateTask(taskId, { status: newStatus });
    } catch {
      // Error surfaced by hook
    }
  }

  async function handleEditSubmit(data) {
    if (!editTask) return;
    await updateTask(editTask._id || editTask.id, data);
    setEditTask(null);
  }

  return (
    <div className="max-w-6xl w-full mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-gray-200/60">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Your Tasks
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Collaborate and track progress in real-time
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button variant="primary" onClick={() => setInlineCreate(!inlineCreate)}>
            {inlineCreate ? '✕ Close' : '+ New Task'}
          </Button>
        </div>
      </div>

      {/* Stats Bar */}
      {allTasks.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Total', value: stats.total, color: 'bg-gray-100 text-gray-700' },
            { label: 'Pending', value: stats.pending, color: 'bg-amber-50 text-amber-700' },
            { label: 'In Progress', value: stats.inProgress, color: 'bg-blue-50 text-blue-700' },
            { label: 'Completed', value: stats.completed, color: 'bg-emerald-50 text-emerald-700' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-xl px-4 py-3 ${stat.color} flex items-center justify-between`}
            >
              <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
                {stat.label}
              </span>
              <span className="text-xl font-extrabold">{stat.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Inline Create Form */}
      {inlineCreate && (
        <div className="mb-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-slide-down">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Create</h3>
          <TaskForm
            onSubmit={async (data) => {
              await createTask(data);
              setInlineCreate(false);
            }}
            submitLabel="Create Task"
          />
        </div>
      )}

      <Alert type="error" message={error} />

      {/* Filters & Search */}
      {allTasks.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              }
            />
          </div>
          <div className="flex gap-3">
            <Select
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'pending', label: 'Pending' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
              ]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="!py-2.5 min-w-[130px]"
            />
            <Select
              options={[
                { value: 'newest', label: 'Newest' },
                { value: 'oldest', label: 'Oldest' },
                { value: 'title', label: 'A → Z' },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="!py-2.5 min-w-[120px]"
            />
          </div>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="py-20">
          {/* Skeleton Loading */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 animate-pulse">
                <div className="flex justify-between mb-4">
                  <div className="h-5 w-16 bg-gray-200 rounded-full" />
                  <div className="h-4 w-20 bg-gray-100 rounded" />
                </div>
                <div className="h-6 w-3/4 bg-gray-200 rounded mb-3" />
                <div className="space-y-2">
                  <div className="h-3 w-full bg-gray-100 rounded" />
                  <div className="h-3 w-2/3 bg-gray-100 rounded" />
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between">
                  <div className="h-3 w-16 bg-gray-100 rounded" />
                  <div className="h-3 w-3 bg-gray-200 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task._id || task.id}
              task={task}
              onEdit={setEditTask}
              onDelete={setDeleteTarget}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : allTasks.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No tasks yet"
          description="Create your first task to get started. Organize your work and collaborate with your team."
          actionLabel="+ Create Task"
          onAction={() => navigate('/create-task')}
        />
      ) : (
        <EmptyState
          icon="🔍"
          title="No matching tasks"
          description="Try adjusting your search or filter to find what you're looking for."
        />
      )}

      {/* Edit Modal */}
      <Modal
        isOpen={!!editTask}
        onClose={() => setEditTask(null)}
        title="Edit Task"
        size="md"
      >
        {editTask && (
          <TaskForm
            initialData={editTask}
            onSubmit={handleEditSubmit}
            submitLabel="Save Changes"
            onSuccess={() => setEditTask(null)}
          />
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
}

export default TasksPage;
