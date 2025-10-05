// Generic API response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
  code?: number
}

export class ApiError extends Error {
  public code: number
  public details?: unknown

  constructor(message: string, code: number, details?: unknown) {
    super(message)
    this.name = "ApiError"
    this.code = code
    this.details = details
  }
}

// Pagination types
export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// HTTP methods
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

// API endpoints
export interface ApiEndpoints {
  polls: {
    list: string
    create: string
    get: (id: string) => string
    update: (id: string) => string
    delete: (id: string) => string
    vote: (id: string) => string
  }
  categories: {
    list: string
    create: string
  }
  tags: {
    list: string
    create: string
  }
}

// Request configuration
export interface RequestConfig {
  method: HttpMethod
  headers?: Record<string, string>
  body?: unknown
  timeout?: number
}

// API client configuration
export interface ApiClientConfig {
  baseUrl: string
  timeout?: number
  defaultHeaders?: Record<string, string>
  retryAttempts?: number
  retryDelay?: number
}
