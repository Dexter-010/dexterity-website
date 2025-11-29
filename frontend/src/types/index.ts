// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

// Service types
export interface Service {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  priceModel: string;
  tags: string[];
  thumbnail?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ServiceListParams {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string[];
}

// Course types
export interface CourseModule {
  id: string;
  title: string;
  description: string;
  duration: number;
  order: number;
}

export interface CourseResource {
  id: string;
  title: string;
  type: 'link' | 'file' | 'video';
  url: string;
}

export interface CourseLab {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  modules: CourseModule[];
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  resources: CourseResource[];
  labs: CourseLab[];
  progressTrackingEnabled: boolean;
  thumbnail?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseListParams {
  page?: number;
  limit?: number;
  search?: string;
  difficulty?: string;
  tags?: string[];
  duration?: string;
}

// Doc types
export interface Doc {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  relatedCourseId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocListParams {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string[];
}

// Contact types
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  category: string;
  read: boolean;
  createdAt: Date;
}

export interface CreateContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  category: string;
}

// API Response types
export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
  errors?: ApiError[];
}

export interface ApiError {
  code: string;
  message: string;
  field?: string;
}

// Pagination types
export interface PaginatedResponse<T> {
  items: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  refreshToken?: string;
}
