import { apiClient } from "./apiClient"
import {
  Poll,
  PollListResponse,
  PollResponse,
  PollSearchParams,
  CreatePollRequest,
  UpdatePollRequest,
  VoteRequest,
  VoteResponse,
  PaginatedResponse,
} from "@/types"

/**
 * Poll Service for API interactions
 */
export class PollService {
  private baseEndpoint = "/polls"

  /**
   * Get all polls with optional filtering and pagination
   */
  async getPolls(searchParams?: PollSearchParams): Promise<PollListResponse> {
    const params = new URLSearchParams()

    if (searchParams?.query) params.append("query", searchParams.query)
    if (searchParams?.filters?.status)
      params.append("status", searchParams.filters.status)
    if (searchParams?.filters?.category)
      params.append("category", searchParams.filters.category)
    if (searchParams?.filters?.author)
      params.append("author", searchParams.filters.author)
    if (searchParams?.filters?.tags)
      params.append("tags", searchParams.filters.tags.join(","))
    if (searchParams?.filters?.dateFrom)
      params.append("dateFrom", searchParams.filters.dateFrom)
    if (searchParams?.filters?.dateTo)
      params.append("dateTo", searchParams.filters.dateTo)
    if (searchParams?.sortBy) params.append("sortBy", searchParams.sortBy)
    if (searchParams?.sortOrder)
      params.append("sortOrder", searchParams.sortOrder)
    if (searchParams?.page) params.append("page", searchParams.page.toString())
    if (searchParams?.limit)
      params.append("limit", searchParams.limit.toString())

    const endpoint = `${this.baseEndpoint}?${params.toString()}`
    const response = await apiClient.get<PollListResponse>(endpoint)

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to fetch polls")
    }

    return response.data
  }

  /**
   * Get a single poll by ID
   */
  async getPoll(id: string): Promise<Poll> {
    const response = await apiClient.get<PollResponse>(
      `${this.baseEndpoint}/${id}`
    )

    if (!response.success || !response.data?.poll) {
      throw new Error(response.message || "Failed to fetch poll")
    }

    return response.data.poll
  }

  /**
   * Create a new poll
   */
  async createPoll(pollData: CreatePollRequest): Promise<Poll> {
    const response = await apiClient.post<PollResponse>(
      this.baseEndpoint,
      pollData
    )

    if (!response.success || !response.data?.poll) {
      throw new Error(response.message || "Failed to create poll")
    }

    return response.data.poll
  }

  /**
   * Update an existing poll
   */
  async updatePoll(id: string, pollData: UpdatePollRequest): Promise<Poll> {
    const response = await apiClient.put<PollResponse>(
      `${this.baseEndpoint}/${id}`,
      pollData
    )

    if (!response.success || !response.data?.poll) {
      throw new Error(response.message || "Failed to update poll")
    }

    return response.data.poll
  }

  /**
   * Delete a poll
   */
  async deletePoll(id: string): Promise<void> {
    const response = await apiClient.delete(`${this.baseEndpoint}/${id}`)

    if (!response.success) {
      throw new Error(response.message || "Failed to delete poll")
    }
  }

  /**
   * Vote on a poll
   */
  async voteOnPoll(voteData: VoteRequest): Promise<VoteResponse> {
    const response = await apiClient.post<VoteResponse>(
      `${this.baseEndpoint}/${voteData.pollId}/vote`,
      voteData
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to vote on poll")
    }

    return response.data
  }

  /**
   * Get polls by category
   */
  async getPollsByCategory(
    category: string,
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<Poll>> {
    const params = new URLSearchParams({
      category,
      page: page.toString(),
      limit: limit.toString(),
    })

    const response = await apiClient.get<PaginatedResponse<Poll>>(
      `${this.baseEndpoint}/category/${category}?${params.toString()}`
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to fetch polls by category")
    }

    return response.data
  }

  /**
   * Get polls by author
   */
  async getPollsByAuthor(
    authorId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<Poll>> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    })

    const response = await apiClient.get<PaginatedResponse<Poll>>(
      `${this.baseEndpoint}/author/${authorId}?${params.toString()}`
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to fetch polls by author")
    }

    return response.data
  }

  /**
   * Search polls by tags
   */
  async searchPollsByTags(
    tags: string[],
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<Poll>> {
    const params = new URLSearchParams({
      tags: tags.join(","),
      page: page.toString(),
      limit: limit.toString(),
    })

    const response = await apiClient.get<PaginatedResponse<Poll>>(
      `${this.baseEndpoint}/search/tags?${params.toString()}`
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to search polls by tags")
    }

    return response.data
  }

  /**
   * Get trending polls
   */
  async getTrendingPolls(limit: number = 10): Promise<Poll[]> {
    const response = await apiClient.get<Poll[]>(
      `${this.baseEndpoint}/trending?limit=${limit}`
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to fetch trending polls")
    }

    return response.data
  }

  /**
   * Get recent polls
   */
  async getRecentPolls(limit: number = 10): Promise<Poll[]> {
    const response = await apiClient.get<Poll[]>(
      `${this.baseEndpoint}/recent?limit=${limit}`
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || "Failed to fetch recent polls")
    }

    return response.data
  }
}

/**
 * Default poll service instance
 */
export const pollService = new PollService()
