import { pollService } from "./pollService"
import { mockPollService } from "./mockPollService"

// Service factory to switch between mock and real API
export const createPollService = () => {
  // Use mock service in development, real service in production
  const useMockService =
    process.env.NODE_ENV === "development" ||
    process.env.NEXT_PUBLIC_USE_MOCK_API === "true"

  return useMockService ? mockPollService : pollService
}

// Export the default service instance
export const defaultPollService = createPollService()

// Export individual services for direct use
export { pollService, mockPollService }
export { apiClient } from "./apiClient"
