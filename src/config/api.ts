import { ApiEndpoints } from "@/types"

/**
 * API Configuration
 */
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api",
  timeout: 10000,
  retryAttempts: 3,
  retryDelay: 1000,
}

/**
 * API Endpoints Configuration
 */
export const API_ENDPOINTS: ApiEndpoints = {
  polls: {
    list: "/polls",
    create: "/polls",
    get: (id: string) => `/polls/${id}`,
    update: (id: string) => `/polls/${id}`,
    delete: (id: string) => `/polls/${id}`,
    vote: (id: string) => `/polls/${id}/vote`,
  },
  categories: {
    list: "/categories",
    create: "/categories",
  },
  tags: {
    list: "/tags",
    create: "/tags",
  },
}

/**
 * Environment Configuration
 */
export const ENV_CONFIG = {
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
  useMockApi: process.env.NEXT_PUBLIC_USE_MOCK_API === "true",
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
}
