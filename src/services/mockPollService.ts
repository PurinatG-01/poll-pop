import { mockPolls, mockCategories, mockTags } from "@/data/mockPolls"
import {
  Poll,
  PollListResponse,
  PollSearchParams,
  CreatePollRequest,
  UpdatePollRequest,
  VoteRequest,
  VoteResponse,
  PaginatedResponse,
  PollStatus,
  PollAuthor,
  PollSettings,
} from "@/types"
import {
  filterPolls,
  sortPolls,
  paginatePolls,
  calculatePercentages,
  calculateTotalVotes,
} from "@/utils/pollUtils"

// Mock authors for additional polls
const mockAuthors: PollAuthor[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
  },
]

// Mock poll settings
const defaultSettings: PollSettings = {
  allowMultipleVotes: false,
  showResultsBeforeVoting: true,
  allowAnonymousVoting: true,
  isPublic: true,
}

/**
 * Generate more realistic poll data
 */
function generateAdditionalPolls(): Poll[] {
  const additionalPolls: Poll[] = [
    {
      id: "6",
      title: "Which cloud provider do you prefer?",
      description:
        "Share your experience with different cloud platforms for hosting applications",
      totalVotes: 1567,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      status: PollStatus.ACTIVE,
      category: "Technology",
      tags: ["cloud", "aws", "azure", "gcp", "hosting"],
      author: mockAuthors[0],
      settings: defaultSettings,
      options: [
        {
          id: "1",
          text: "AWS",
          votes: 623,
          percentage: 39.8,
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          text: "Google Cloud",
          votes: 445,
          percentage: 28.4,
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          text: "Azure",
          votes: 389,
          percentage: 24.8,
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          text: "Other",
          votes: 110,
          percentage: 7.0,
          createdAt: new Date().toISOString(),
        },
      ],
    },
    {
      id: "7",
      title: "What's your preferred development environment?",
      description:
        "Help us understand the most popular development setups in 2024",
      totalVotes: 2341,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: PollStatus.ACTIVE,
      category: "Development",
      tags: ["ide", "editor", "development", "tools"],
      author: mockAuthors[1],
      settings: defaultSettings,
      options: [
        {
          id: "1",
          text: "VS Code",
          votes: 1287,
          percentage: 55.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          text: "IntelliJ IDEA",
          votes: 456,
          percentage: 19.5,
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          text: "Vim/Neovim",
          votes: 234,
          percentage: 10.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          text: "Sublime Text",
          votes: 189,
          percentage: 8.1,
          createdAt: new Date().toISOString(),
        },
        {
          id: "5",
          text: "Other",
          votes: 175,
          percentage: 7.5,
          createdAt: new Date().toISOString(),
        },
      ],
    },
    {
      id: "8",
      title: "How do you prefer to learn new technologies?",
      description:
        "What's your go-to method for staying updated with the latest tech trends?",
      totalVotes: 1892,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: PollStatus.ACTIVE,
      category: "Education",
      tags: ["learning", "education", "technology", "skills"],
      author: mockAuthors[2],
      settings: defaultSettings,
      options: [
        {
          id: "1",
          text: "Online courses",
          votes: 567,
          percentage: 30.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          text: "Documentation",
          votes: 445,
          percentage: 23.5,
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          text: "YouTube tutorials",
          votes: 378,
          percentage: 20.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          text: "Books",
          votes: 234,
          percentage: 12.4,
          createdAt: new Date().toISOString(),
        },
        {
          id: "5",
          text: "Hands-on projects",
          votes: 268,
          percentage: 14.2,
          createdAt: new Date().toISOString(),
        },
      ],
    },
    {
      id: "9",
      title: "What's your favorite social media platform?",
      description:
        "Which platform do you use most for professional networking and updates?",
      totalVotes: 3456,
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      status: PollStatus.ACTIVE,
      category: "Social",
      tags: ["social-media", "networking", "professional"],
      author: mockAuthors[0],
      settings: defaultSettings,
      options: [
        {
          id: "1",
          text: "LinkedIn",
          votes: 1382,
          percentage: 40.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          text: "Twitter/X",
          votes: 1037,
          percentage: 30.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          text: "GitHub",
          votes: 691,
          percentage: 20.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          text: "Reddit",
          votes: 346,
          percentage: 10.0,
          createdAt: new Date().toISOString(),
        },
      ],
    },
    {
      id: "10",
      title: "Which testing approach do you prefer?",
      description:
        "What's your preferred methodology for testing software applications?",
      totalVotes: 987,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      status: PollStatus.ACTIVE,
      category: "Development",
      tags: ["testing", "qa", "development", "methodology"],
      author: mockAuthors[1],
      settings: defaultSettings,
      options: [
        {
          id: "1",
          text: "TDD (Test-Driven Development)",
          votes: 345,
          percentage: 35.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          text: "BDD (Behavior-Driven Development)",
          votes: 234,
          percentage: 23.7,
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          text: "Manual testing",
          votes: 198,
          percentage: 20.1,
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          text: "No formal testing",
          votes: 89,
          percentage: 9.0,
          createdAt: new Date().toISOString(),
        },
        {
          id: "5",
          text: "Other",
          votes: 121,
          percentage: 12.3,
          createdAt: new Date().toISOString(),
        },
      ],
    },
  ]

  return additionalPolls
}

/**
 * Mock Poll Service for development and testing
 */
export class MockPollService {
  private polls: Poll[] = [...mockPolls, ...generateAdditionalPolls()]
  private voteHistory: Map<string, string[]> = new Map() // Track user votes

  constructor() {
    // Initialize with additional polls
    this.polls = [...mockPolls, ...generateAdditionalPolls()]
  }

  /**
   * Simulate API delay
   */
  private async delay(ms: number = 300): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  /**
   * Get all polls with optional filtering and pagination
   */
  async getPolls(searchParams?: PollSearchParams): Promise<PollListResponse> {
    await this.delay()

    let filteredPolls = this.polls

    if (searchParams) {
      filteredPolls = filterPolls(this.polls, searchParams)

      if (searchParams.sortBy) {
        filteredPolls = sortPolls(
          filteredPolls,
          searchParams.sortBy,
          searchParams.sortOrder || "desc"
        )
      }
    }

    const page = searchParams?.page || 1
    const limit = searchParams?.limit || 10
    const paginated = paginatePolls(filteredPolls, page, limit)

    return {
      polls: paginated.polls,
      total: paginated.total,
      page: paginated.page,
      limit: paginated.limit,
      hasMore: paginated.hasMore,
    }
  }

  /**
   * Get a single poll by ID
   */
  async getPoll(id: string): Promise<Poll> {
    await this.delay()

    const poll = this.polls.find((p) => p.id === id)
    if (!poll) {
      throw new Error("Poll not found")
    }

    return poll
  }

  /**
   * Create a new poll
   */
  async createPoll(pollData: CreatePollRequest): Promise<Poll> {
    await this.delay()

    const newPoll: Poll = {
      id: (this.polls.length + 1).toString(),
      title: pollData.title,
      description: pollData.description,
      totalVotes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: PollStatus.ACTIVE,
      category: pollData.category,
      tags: pollData.tags,
      author: {
        id: "1",
        name: "Current User",
        email: "user@example.com",
      },
      settings: {
        allowMultipleVotes: false,
        showResultsBeforeVoting: true,
        allowAnonymousVoting: true,
        isPublic: true,
        ...pollData.settings,
      },
      options: pollData.options.map((option, index) => ({
        id: (index + 1).toString(),
        text: option.text,
        votes: 0,
        percentage: 0,
        createdAt: new Date().toISOString(),
      })),
    }

    this.polls.unshift(newPoll)
    return newPoll
  }

  /**
   * Update an existing poll
   */
  async updatePoll(id: string, pollData: UpdatePollRequest): Promise<Poll> {
    await this.delay()

    const pollIndex = this.polls.findIndex((p) => p.id === id)
    if (pollIndex === -1) {
      throw new Error("Poll not found")
    }

    const existingPoll = this.polls[pollIndex]
    const updatedPoll: Poll = {
      ...existingPoll,
      title: pollData.title ?? existingPoll.title,
      description: pollData.description ?? existingPoll.description,
      category: pollData.category ?? existingPoll.category,
      tags: pollData.tags ?? existingPoll.tags,
      updatedAt: new Date().toISOString(),
      settings: {
        allowMultipleVotes: false,
        showResultsBeforeVoting: true,
        allowAnonymousVoting: true,
        isPublic: true,
        ...existingPoll.settings,
        ...pollData.settings,
      },
      options: pollData.options
        ? pollData.options.map((option, index) => ({
            id: (index + 1).toString(),
            text: option.text,
            votes: existingPoll.options[index]?.votes || 0,
            percentage: existingPoll.options[index]?.percentage || 0,
            createdAt:
              existingPoll.options[index]?.createdAt ||
              new Date().toISOString(),
          }))
        : existingPoll.options,
    }

    // Recalculate percentages if options changed
    if (pollData.options) {
      updatedPoll.options = calculatePercentages(updatedPoll.options)
      updatedPoll.totalVotes = calculateTotalVotes(updatedPoll.options)
    }

    this.polls[pollIndex] = updatedPoll
    return updatedPoll
  }

  /**
   * Delete a poll
   */
  async deletePoll(id: string): Promise<void> {
    await this.delay()

    const pollIndex = this.polls.findIndex((p) => p.id === id)
    if (pollIndex === -1) {
      throw new Error("Poll not found")
    }

    this.polls.splice(pollIndex, 1)
  }

  /**
   * Vote on a poll
   */
  async voteOnPoll(voteData: VoteRequest): Promise<VoteResponse> {
    await this.delay()

    const pollIndex = this.polls.findIndex((p) => p.id === voteData.pollId)
    if (pollIndex === -1) {
      throw new Error("Poll not found")
    }

    const poll = this.polls[pollIndex]
    const optionIndex = poll.options.findIndex(
      (o) => o.id === voteData.optionId
    )
    if (optionIndex === -1) {
      throw new Error("Option not found")
    }

    // Check if user has already voted (for non-anonymous votes)
    const voterId = voteData.voterId || "anonymous"
    const userVotes = this.voteHistory.get(voterId) || []

    if (!voteData.anonymous && userVotes.includes(voteData.pollId)) {
      if (!poll.settings?.allowMultipleVotes) {
        throw new Error("You have already voted on this poll")
      }
    }

    // Update vote count
    poll.options[optionIndex].votes += 1
    poll.totalVotes += 1

    // Recalculate percentages
    poll.options = calculatePercentages(poll.options)
    poll.updatedAt = new Date().toISOString()

    // Track the vote
    if (!voteData.anonymous) {
      this.voteHistory.set(voterId, [...userVotes, voteData.pollId])
    }

    this.polls[pollIndex] = poll

    return {
      success: true,
      message: "Vote recorded successfully",
      vote: {
        id: Date.now().toString(),
        pollId: voteData.pollId,
        optionId: voteData.optionId,
        createdAt: new Date().toISOString(),
      },
    }
  }

  /**
   * Get polls by category
   */
  async getPollsByCategory(
    category: string,
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<Poll>> {
    await this.delay()

    const filteredPolls = this.polls.filter(
      (poll) => poll.category === category
    )
    const paginated = paginatePolls(filteredPolls, page, limit)

    return {
      data: paginated.polls,
      pagination: {
        page: paginated.page,
        limit: paginated.limit,
        total: paginated.total,
        totalPages: Math.ceil(paginated.total / limit),
        hasNext: paginated.hasMore,
        hasPrev: page > 1,
      },
    }
  }

  /**
   * Get polls by author
   */
  async getPollsByAuthor(
    authorId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<Poll>> {
    await this.delay()

    const filteredPolls = this.polls.filter(
      (poll) => poll.author?.id === authorId
    )
    const paginated = paginatePolls(filteredPolls, page, limit)

    return {
      data: paginated.polls,
      pagination: {
        page: paginated.page,
        limit: paginated.limit,
        total: paginated.total,
        totalPages: Math.ceil(paginated.total / limit),
        hasNext: paginated.hasMore,
        hasPrev: page > 1,
      },
    }
  }

  /**
   * Search polls by tags
   */
  async searchPollsByTags(
    tags: string[],
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<Poll>> {
    await this.delay()

    const filteredPolls = this.polls.filter((poll) =>
      poll.tags?.some((tag) => tags.includes(tag))
    )
    const paginated = paginatePolls(filteredPolls, page, limit)

    return {
      data: paginated.polls,
      pagination: {
        page: paginated.page,
        limit: paginated.limit,
        total: paginated.total,
        totalPages: Math.ceil(paginated.total / limit),
        hasNext: paginated.hasMore,
        hasPrev: page > 1,
      },
    }
  }

  /**
   * Get trending polls (most votes in last 7 days with engagement boost)
   */
  async getTrendingPolls(limit: number = 10): Promise<Poll[]> {
    await this.delay()

    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const recentPolls = this.polls.filter(
      (poll) =>
        new Date(poll.createdAt) >= sevenDaysAgo &&
        poll.status === PollStatus.ACTIVE
    )

    // Calculate trending score based on votes per day since creation
    const pollsWithTrendingScore = recentPolls.map((poll) => {
      const daysSinceCreation = Math.max(
        1,
        (Date.now() - new Date(poll.createdAt).getTime()) /
          (1000 * 60 * 60 * 24)
      )
      const votesPerDay = poll.totalVotes / daysSinceCreation
      const engagementScore = votesPerDay * Math.log(poll.totalVotes + 1) // Boost for higher vote counts

      return {
        ...poll,
        trendingScore: engagementScore,
      }
    })

    return (
      pollsWithTrendingScore
        .sort((a, b) => b.trendingScore - a.trendingScore)
        .slice(0, limit)
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        .map(({ trendingScore, ...poll }) => poll)
    ) // Remove trendingScore from final result
  }

  /**
   * Get recent polls
   */
  async getRecentPolls(limit: number = 10): Promise<Poll[]> {
    await this.delay()

    return this.polls
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit)
  }

  /**
   * Get available categories
   */
  async getCategories(): Promise<string[]> {
    await this.delay(200)
    return mockCategories
  }

  /**
   * Get available tags
   */
  async getTags(): Promise<string[]> {
    await this.delay(200)
    return mockTags
  }

  /**
   * Get poll statistics
   */
  async getPollStats(): Promise<{
    totalPolls: number
    activePolls: number
    closedPolls: number
    totalVotes: number
    averageVotesPerPoll: number
    mostPopularCategory: string
    mostUsedTag: string
  }> {
    await this.delay(200)

    const totalPolls = this.polls.length
    const activePolls = this.polls.filter(
      (poll) => poll.status === PollStatus.ACTIVE
    ).length
    const closedPolls = this.polls.filter(
      (poll) => poll.status === PollStatus.CLOSED
    ).length
    const totalVotes = this.polls.reduce(
      (sum, poll) => sum + poll.totalVotes,
      0
    )
    const averageVotesPerPoll =
      totalPolls > 0 ? Math.round(totalVotes / totalPolls) : 0

    // Find most popular category
    const categoryCounts = this.polls.reduce((acc, poll) => {
      if (poll.category) {
        acc[poll.category] = (acc[poll.category] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)
    const mostPopularCategory =
      Object.entries(categoryCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ||
      "Technology"

    // Find most used tag
    const tagCounts = this.polls.reduce((acc, poll) => {
      poll.tags?.forEach((tag) => {
        acc[tag] = (acc[tag] || 0) + 1
      })
      return acc
    }, {} as Record<string, number>)
    const mostUsedTag =
      Object.entries(tagCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ||
      "programming"

    return {
      totalPolls,
      activePolls,
      closedPolls,
      totalVotes,
      averageVotesPerPoll,
      mostPopularCategory,
      mostUsedTag,
    }
  }

  /**
   * Simulate random vote activity (for demo purposes)
   */
  async simulateVoteActivity(): Promise<void> {
    // Randomly add votes to polls to simulate activity
    const activePolls = this.polls.filter(
      (poll) => poll.status === PollStatus.ACTIVE
    )

    if (activePolls.length > 0) {
      const randomPoll =
        activePolls[Math.floor(Math.random() * activePolls.length)]
      const randomOption =
        randomPoll.options[
          Math.floor(Math.random() * randomPoll.options.length)
        ]

      const voteData: VoteRequest = {
        pollId: randomPoll.id,
        optionId: randomOption.id,
        anonymous: true,
      }

      try {
        await this.voteOnPoll(voteData)
      } catch {
        // Ignore errors in simulation
      }
    }
  }
}

/**
 * Default mock poll service instance
 */
export const mockPollService = new MockPollService()

// Simulate some vote activity every 30 seconds (for demo purposes)
if (typeof window !== "undefined") {
  setInterval(() => {
    mockPollService.simulateVoteActivity()
  }, 30000)
}
