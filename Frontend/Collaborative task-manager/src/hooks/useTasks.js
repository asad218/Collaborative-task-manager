import { useState, useEffect, useCallback } from 'react';
import taskService from '../services/TaskService.js';
import config from '../config/constants.js';

/**
 * useTasks — custom hook encapsulating task fetching, creation, updating, deletion,
 * filtering, and search. Clean separation of business logic from presentation.
 */
export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await taskService.getAll();
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message || config.MESSAGES.ERRORS.TASK_FETCH);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async ({ title, body, date }) => {
    await taskService.create({ title, body, date });
    await fetchTasks();
  }, [fetchTasks]);

  const updateTask = useCallback(async (taskId, payload) => {
    await taskService.update(taskId, payload);
    await fetchTasks();
  }, [fetchTasks]);

  const deleteTask = useCallback(async (taskId) => {
    await taskService.remove(taskId);
    await fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Derived/filtered tasks — computed on render, never stored
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch =
        !searchQuery ||
        (task.taskTitle || task.title || '')
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (task.taskBody || task.body || '')
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const taskStatus = task.status || 'pending';
      const matchesStatus = statusFilter === 'all' || taskStatus === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.taskDate || 0) - new Date(a.taskDate || 0);
      if (sortBy === 'oldest') return new Date(a.taskDate || 0) - new Date(b.taskDate || 0);
      if (sortBy === 'title') return (a.taskTitle || a.title || '').localeCompare(b.taskTitle || b.title || '');
      return 0;
    });

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
}
