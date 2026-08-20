import ApiService from './ApiService.js';
import config from '../config/constants.js';

/**
 * TaskService — handles all task-related API operations.
 * Extends ApiService to inherit HTTP methods and interceptors.
 */
class TaskService extends ApiService {
  async getAll() {
    return this.get(config.API.ENDPOINTS.TASKS.GET_ALL);
  }

  async create({ title, body, date }) {
    return this.post(config.API.ENDPOINTS.TASKS.CREATE, { title, body, date });
  }

  async update(taskId, payload) {
    return this.patch(`${config.API.ENDPOINTS.TASKS.UPDATE}/${taskId}`, payload);
  }

  async remove(taskId) {
    return this.delete(`${config.API.ENDPOINTS.TASKS.DELETE}/${taskId}`);
  }
}

const taskService = new TaskService();
export default taskService;
