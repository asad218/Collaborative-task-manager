import ApiService from './ApiService.js';
import config from '../config/constants.js';

/**
 * AuthService — handles authentication-related API operations.
 * Extends ApiService to inherit HTTP methods and interceptors.
 */
class AuthService extends ApiService {
  async login({ username, email, password }) {
    return this.post(config.API.ENDPOINTS.AUTH.LOGIN, { username, email, password });
  }

  async register({ username, email, password, role }) {
    return this.post(config.API.ENDPOINTS.AUTH.REGISTER, { username, email, password, post: role });
  }
}

const authService = new AuthService();
export default authService;
