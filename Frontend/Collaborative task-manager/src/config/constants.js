/**
 * Application configuration constants.
 * Single source of truth for API endpoints, error messages, and app settings.
 */
const config = Object.freeze({
  API: {
    BASE_URL: 'http://localhost:3000/api',
    ENDPOINTS: {
      AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
      },
      TASKS: {
        GET_ALL: '/tasks/get-tasks',
        CREATE: '/tasks/create-post',
        UPDATE: '/tasks/update-task',
        DELETE: '/tasks/delete-task',
      },
    },
    OPTIONS: {
      withCredentials: true,
    },
  },

  MESSAGES: {
    ERRORS: {
      GENERIC: 'Something went wrong. Please try again.',
      NETWORK: 'Network error. Check if the backend server is running.',
      TASK_FETCH: 'Failed to fetch tasks.',
      TASK_CREATE: 'Failed to create task.',
      TASK_UPDATE: 'Failed to update task.',
      TASK_DELETE: 'Failed to delete task.',
      LOGIN: 'Login failed. Please check your credentials.',
      REGISTER: 'Registration failed. Please try again.',
    },
    SUCCESS: {
      TASK_CREATED: 'Task created successfully!',
      TASK_UPDATED: 'Task updated successfully!',
      TASK_DELETED: 'Task deleted successfully!',
      LOGIN: 'Login successful!',
      REGISTER: 'Registration successful! You can now log in.',
    },
  },

  TASK_STATUSES: {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
  },

  ROLES: {
    EMPLOYEE: 'employee',
    MANAGER: 'Manager',
  },
});

export default config;
