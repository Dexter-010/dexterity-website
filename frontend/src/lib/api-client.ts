import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import type {
  ApiResponse,
  Service,
  ServiceListParams,
  Course,
  CourseListParams,
  Doc,
  DocListParams,
  ContactMessage,
  CreateContactMessage,
  PaginatedResponse,
} from '@/types';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    // Request interceptor
    this.client.interceptors.request.use(
      config => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      response => response,
      async error => {
        if (error.response?.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('accessToken');
            window.location.href = '/auth/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Services
  async getServices(params?: ServiceListParams): Promise<ApiResponse<PaginatedResponse<Service>>> {
    const { data } = await this.client.get('/services', { params });
    return data;
  }

  async getService(slug: string): Promise<ApiResponse<Service>> {
    const { data } = await this.client.get(`/services/${slug}`);
    return data;
  }

  async createService(service: Partial<Service>): Promise<ApiResponse<Service>> {
    const { data } = await this.client.post('/services', service);
    return data;
  }

  async updateService(id: string, service: Partial<Service>): Promise<ApiResponse<Service>> {
    const { data } = await this.client.put(`/services/${id}`, service);
    return data;
  }

  async deleteService(id: string): Promise<ApiResponse<void>> {
    const { data } = await this.client.delete(`/services/${id}`);
    return data;
  }

  // Courses
  async getCourses(params?: CourseListParams): Promise<ApiResponse<PaginatedResponse<Course>>> {
    const { data } = await this.client.get('/courses', { params });
    return data;
  }

  async getCourse(slug: string): Promise<ApiResponse<Course>> {
    const { data } = await this.client.get(`/courses/${slug}`);
    return data;
  }

  async createCourse(course: Partial<Course>): Promise<ApiResponse<Course>> {
    const { data } = await this.client.post('/courses', course);
    return data;
  }

  async updateCourse(id: string, course: Partial<Course>): Promise<ApiResponse<Course>> {
    const { data } = await this.client.put(`/courses/${id}`, course);
    return data;
  }

  async deleteCourse(id: string): Promise<ApiResponse<void>> {
    const { data } = await this.client.delete(`/courses/${id}`);
    return data;
  }

  // Docs
  async getDocs(params?: DocListParams): Promise<ApiResponse<PaginatedResponse<Doc>>> {
    const { data } = await this.client.get('/docs', { params });
    return data;
  }

  async getDoc(slug: string): Promise<ApiResponse<Doc>> {
    const { data } = await this.client.get(`/docs/${slug}`);
    return data;
  }

  async createDoc(doc: Partial<Doc>): Promise<ApiResponse<Doc>> {
    const { data } = await this.client.post('/docs', doc);
    return data;
  }

  async updateDoc(id: string, doc: Partial<Doc>): Promise<ApiResponse<Doc>> {
    const { data } = await this.client.put(`/docs/${id}`, doc);
    return data;
  }

  async deleteDoc(id: string): Promise<ApiResponse<void>> {
    const { data} = await this.client.delete(`/docs/${id}`);
    return data;
  }

  // Contact
  async sendContactMessage(message: CreateContactMessage): Promise<ApiResponse<ContactMessage>> {
    const { data } = await this.client.post('/contact', message);
    return data;
  }

  // File upload
  async uploadFile(file: File): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await this.client.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  }
}

export const apiClient = new ApiClient();
export default apiClient;
