import {
  Poll,
  PollOption,
  PollStatus,
  PollSearchParams,
  PollFilters,
} from "@/types"

/**
 * Calculate percentage for poll options
 */
export const calculatePercentages = (options: PollOption[]): PollOption[] => {
  const totalVotes = options.reduce((sum, option) => sum + option.votes, 0)

  if (totalVotes === 0) {
    return options.map((option) => ({ ...option, percentage: 0 }))
  }

  return options.map((option) => ({
    ...option,
    percentage: Math.round((option.votes / totalVotes) * 100 * 10) / 10, // Round to 1 decimal place
  }))
}

/**
 * Calculate total votes for a poll
 */
export const calculateTotalVotes = (options: PollOption[]): number => {
  return options.reduce((sum, option) => sum + option.votes, 0)
}

/**
 * Format date for display
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

/**
 * Format date with time for display
 */
export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export const getRelativeTime = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return "Just now"
  if (diffInSeconds < 3600)
    return `${Math.floor(diffInSeconds / 60)} minutes ago`
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)} hours ago`
  if (diffInSeconds < 2592000)
    return `${Math.floor(diffInSeconds / 86400)} days ago`
  if (diffInSeconds < 31536000)
    return `${Math.floor(diffInSeconds / 2592000)} months ago`
  return `${Math.floor(diffInSeconds / 31536000)} years ago`
}

/**
 * Filter polls based on search parameters
 */
export const filterPolls = (
  polls: Poll[],
  searchParams: PollSearchParams
): Poll[] => {
  let filteredPolls = [...polls]

  // Text search
  if (searchParams.query) {
    const query = searchParams.query.toLowerCase()
    filteredPolls = filteredPolls.filter(
      (poll) =>
        poll.title.toLowerCase().includes(query) ||
        poll.description.toLowerCase().includes(query) ||
        poll.tags?.some((tag) => tag.toLowerCase().includes(query))
    )
  }

  // Apply filters
  if (searchParams.filters) {
    const filters = searchParams.filters

    if (filters.status) {
      filteredPolls = filteredPolls.filter(
        (poll) => poll.status === filters.status
      )
    }

    if (filters.category) {
      filteredPolls = filteredPolls.filter(
        (poll) => poll.category === filters.category
      )
    }

    if (filters.author) {
      filteredPolls = filteredPolls.filter(
        (poll) => poll.author?.id === filters.author
      )
    }

    if (filters.tags && filters.tags.length > 0) {
      filteredPolls = filteredPolls.filter((poll) =>
        poll.tags?.some((tag) => filters.tags!.includes(tag))
      )
    }

    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom)
      filteredPolls = filteredPolls.filter(
        (poll) => new Date(poll.createdAt) >= fromDate
      )
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo)
      filteredPolls = filteredPolls.filter(
        (poll) => new Date(poll.createdAt) <= toDate
      )
    }
  }

  return filteredPolls
}

/**
 * Sort polls based on sort parameters
 */
export const sortPolls = (
  polls: Poll[],
  sortBy: string,
  sortOrder: "asc" | "desc"
): Poll[] => {
  return [...polls].sort((a, b) => {
    let aValue: any
    let bValue: any

    switch (sortBy) {
      case "createdAt":
        aValue = new Date(a.createdAt).getTime()
        bValue = new Date(b.createdAt).getTime()
        break
      case "totalVotes":
        aValue = a.totalVotes
        bValue = b.totalVotes
        break
      case "title":
        aValue = a.title.toLowerCase()
        bValue = b.title.toLowerCase()
        break
      default:
        aValue = new Date(a.createdAt).getTime()
        bValue = new Date(b.createdAt).getTime()
    }

    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })
}

/**
 * Paginate polls
 */
export const paginatePolls = (polls: Poll[], page: number, limit: number) => {
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit

  return {
    polls: polls.slice(startIndex, endIndex),
    total: polls.length,
    page,
    limit,
    hasMore: endIndex < polls.length,
  }
}

/**
 * Get poll statistics
 */
export const getPollStats = (polls: Poll[]) => {
  const totalPolls = polls.length
  const activePolls = polls.filter(
    (poll) => poll.status === PollStatus.ACTIVE
  ).length
  const closedPolls = polls.filter(
    (poll) => poll.status === PollStatus.CLOSED
  ).length
  const totalVotes = polls.reduce((sum, poll) => sum + poll.totalVotes, 0)

  const categoryStats = polls.reduce((acc, poll) => {
    if (poll.category) {
      acc[poll.category] = (acc[poll.category] || 0) + 1
    }
    return acc
  }, {} as Record<string, number>)

  const tagStats = polls.reduce((acc, poll) => {
    poll.tags?.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1
    })
    return acc
  }, {} as Record<string, number>)

  return {
    totalPolls,
    activePolls,
    closedPolls,
    totalVotes,
    categoryStats,
    tagStats,
  }
}

/**
 * Validate poll data
 */
export const validatePoll = (poll: Partial<Poll>): string[] => {
  const errors: string[] = []

  if (!poll.title || poll.title.trim().length === 0) {
    errors.push("Title is required")
  }

  if (!poll.description || poll.description.trim().length === 0) {
    errors.push("Description is required")
  }

  if (!poll.options || poll.options.length < 2) {
    errors.push("At least 2 options are required")
  }

  if (poll.options) {
    poll.options.forEach((option, index) => {
      if (!option.text || option.text.trim().length === 0) {
        errors.push(`Option ${index + 1} text is required`)
      }
    })
  }

  return errors
}

/**
 * Check if poll is expired
 */
export const isPollExpired = (poll: Poll): boolean => {
  if (!poll.settings?.closeDate) return false
  return new Date(poll.settings.closeDate) < new Date()
}

/**
 * Check if user can vote on poll
 */
export const canVoteOnPoll = (
  poll: Poll,
  hasVoted: boolean = false
): boolean => {
  if (poll.status !== PollStatus.ACTIVE) return false
  if (isPollExpired(poll)) return false
  if (!poll.settings?.allowMultipleVotes && hasVoted) return false
  return true
}
