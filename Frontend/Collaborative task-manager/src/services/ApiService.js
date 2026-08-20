import axios from 'axios';
import config from '../config/constants.js';

/**
 * Base ApiService class.
 * Encapsulates axios instance creation, request/response interceptors,
 * and centralized error handling. All domain services extend this.
 */
class ApiService {
  #client;

  constructor() {
    this.#client = axios.create({
      baseURL: config.API.BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.#setupInterceptors();
  }

  #setupInterceptors() {
    this.#client.interceptors.request.use(
      (request) => {
        // Attach credentials to every request by default
        request.withCredentials = config.API.OPTIONS.withCredentials;
        return request;
      },
      (error) => Promise.reject(error),
    );

    this.#client.interceptors.response.use(
      (response) => response,
      (error) => {
        const normalized = this.#normalizeError(error);
        return Promise.reject(normalized);
      },
    );
  }

  #normalizeError(error) {
    if (error.response) {
      return {
        message: error.response.data?.message || config.MESSAGES.ERRORS.GENERIC,
        status: error.response.status,
        data: error.response.data,
      };
    }
    if (error.request) {
      return {
        message: config.MESSAGES.ERRORS.NETWORK,
        status: 0,
        data: null,
      };
    }
    return {
      message: error.message || config.MESSAGES.ERRORS.GENERIC,
      status: 0,
      data: null,
    };
  }

  async get(endpoint, params = {}) {
    const response = await this.#client.get(endpoint, { params });
    return response.data;
  }

  async post(endpoint, payload = {}) {
    const response = await this.#client.post(endpoint, payload);
    return response.data;
  }

  async put(endpoint, payload = {}) {
    const response = await this.#client.put(endpoint, payload);
    return response.data;
  }

  async patch(endpoint, payload = {}) {
    const response = await this.#client.patch(endpoint, payload);
    return response.data;
  }

  async delete(endpoint) {
    const response = await this.#client.delete(endpoint);
    return response.data;
  }
}

export default ApiService;
