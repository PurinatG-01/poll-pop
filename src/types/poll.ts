// Base types for Poll data structure
export interface PollOption {
  id: string
  text: string
  votes: number
  percentage: number
  createdAt?: string
  updatedAt?: string
}

export interface Poll {
  id: string
  title: string
  description: string
  totalVotes: number
  createdAt: string
  updatedAt?: string
  options: PollOption[]
  status: PollStatus
  category?: string
  tags?: string[]
  author?: PollAuthor
  settings?: PollSettings
}

export interface PollAuthor {
  id: string
  name: string
  email?: string
  avatar?: string
}

export interface PollSettings {
  allowMultipleVotes: boolean
  showResultsBeforeVoting: boolean
  allowAnonymousVoting: boolean
  closeDate?: string
  isPublic: boolean
}

export enum PollStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  CLOSED = "closed",
  ARCHIVED = "archived",
}

// API Response types
export interface PollListResponse {
  polls: Poll[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface PollResponse {
  poll: Poll
  success: boolean
  message?: string
}

export interface VoteRequest {
  pollId: string
  optionId: string
  voterId?: string
  anonymous: boolean
}

export interface VoteResponse {
  success: boolean
  message?: string
  vote?: {
    id: string
    pollId: string
    optionId: string
    createdAt: string
  }
}

// Filter and search types
export interface PollFilters {
  status?: PollStatus
  category?: string
  author?: string
  tags?: string[]
  dateFrom?: string
  dateTo?: string
}

export interface PollSearchParams {
  query?: string
  filters?: PollFilters
  sortBy?: "createdAt" | "totalVotes" | "title"
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

// Form types for creating/editing polls
export interface CreatePollRequest {
  title: string
  description: string
  options: Omit<PollOption, "id" | "votes" | "percentage">[]
  category?: string
  tags?: string[]
  settings?: Partial<PollSettings>
}

export interface UpdatePollRequest {
  title?: string
  description?: string
  options?: Omit<PollOption, "id" | "votes" | "percentage">[]
  category?: string
  tags?: string[]
  settings?: Partial<PollSettings>
  status?: PollStatus
}
