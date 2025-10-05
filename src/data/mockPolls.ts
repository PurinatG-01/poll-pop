import { Poll, PollStatus, PollAuthor, PollSettings } from "@/types"

// Mock authors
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

// Mock polls data
export const mockPolls: Poll[] = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description:
      "Help us understand the community's preferences for programming languages in 2024",
    totalVotes: 1247,
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
    status: PollStatus.ACTIVE,
    category: "Technology",
    tags: ["programming", "languages", "development"],
    author: mockAuthors[0],
    settings: defaultSettings,
    options: [
      {
        id: "1",
        text: "JavaScript",
        votes: 456,
        percentage: 36.6,
        createdAt: "2024-01-15T10:30:00Z",
      },
      {
        id: "2",
        text: "Python",
        votes: 389,
        percentage: 31.2,
        createdAt: "2024-01-15T10:30:00Z",
      },
      {
        id: "3",
        text: "TypeScript",
        votes: 234,
        percentage: 18.8,
        createdAt: "2024-01-15T10:30:00Z",
      },
      {
        id: "4",
        text: "Go",
        votes: 98,
        percentage: 7.9,
        createdAt: "2024-01-15T10:30:00Z",
      },
      {
        id: "5",
        text: "Rust",
        votes: 70,
        percentage: 5.6,
        createdAt: "2024-01-15T10:30:00Z",
      },
    ],
  },
  {
    id: "2",
    title: "Best framework for web development in 2024?",
    description:
      "Share your thoughts on the most popular frameworks and libraries for building modern web applications",
    totalVotes: 892,
    createdAt: "2024-01-14T14:20:00Z",
    updatedAt: "2024-01-14T14:20:00Z",
    status: PollStatus.ACTIVE,
    category: "Web Development",
    tags: ["frameworks", "web", "frontend", "react", "vue"],
    author: mockAuthors[1],
    settings: defaultSettings,
    options: [
      {
        id: "1",
        text: "React",
        votes: 312,
        percentage: 35.0,
        createdAt: "2024-01-14T14:20:00Z",
      },
      {
        id: "2",
        text: "Vue",
        votes: 267,
        percentage: 29.9,
        createdAt: "2024-01-14T14:20:00Z",
      },
      {
        id: "3",
        text: "Next.js",
        votes: 178,
        percentage: 20.0,
        createdAt: "2024-01-14T14:20:00Z",
      },
      {
        id: "4",
        text: "Angular",
        votes: 89,
        percentage: 10.0,
        createdAt: "2024-01-14T14:20:00Z",
      },
      {
        id: "5",
        text: "Svelte",
        votes: 46,
        percentage: 5.2,
        createdAt: "2024-01-14T14:20:00Z",
      },
    ],
  },
  {
    id: "3",
    title: "Remote work vs Office work preference",
    description:
      "What is your ideal work environment? Share your experience and preferences for remote, office, or hybrid work",
    totalVotes: 2156,
    createdAt: "2024-01-13T09:15:00Z",
    updatedAt: "2024-01-13T09:15:00Z",
    status: PollStatus.ACTIVE,
    category: "Work & Career",
    tags: ["remote-work", "office", "hybrid", "workplace"],
    author: mockAuthors[2],
    settings: defaultSettings,
    options: [
      {
        id: "1",
        text: "Remote",
        votes: 1078,
        percentage: 50.0,
        createdAt: "2024-01-13T09:15:00Z",
      },
      {
        id: "2",
        text: "Hybrid",
        votes: 647,
        percentage: 30.0,
        createdAt: "2024-01-13T09:15:00Z",
      },
      {
        id: "3",
        text: "Office",
        votes: 323,
        percentage: 15.0,
        createdAt: "2024-01-13T09:15:00Z",
      },
      {
        id: "4",
        text: "Flexible",
        votes: 108,
        percentage: 5.0,
        createdAt: "2024-01-13T09:15:00Z",
      },
    ],
  },
  {
    id: "4",
    title: "Favorite mobile operating system",
    description:
      "Which mobile operating system do you prefer for your daily use?",
    totalVotes: 543,
    createdAt: "2024-01-12T16:45:00Z",
    updatedAt: "2024-01-12T16:45:00Z",
    status: PollStatus.ACTIVE,
    category: "Technology",
    tags: ["mobile", "operating-system", "ios", "android"],
    author: mockAuthors[0],
    settings: defaultSettings,
    options: [
      {
        id: "1",
        text: "iOS",
        votes: 298,
        percentage: 54.9,
        createdAt: "2024-01-12T16:45:00Z",
      },
      {
        id: "2",
        text: "Android",
        votes: 245,
        percentage: 45.1,
        createdAt: "2024-01-12T16:45:00Z",
      },
    ],
  },
  {
    id: "5",
    title: "Best database for web applications",
    description:
      "What database technology do you prefer for building web applications?",
    totalVotes: 789,
    createdAt: "2024-01-11T11:30:00Z",
    updatedAt: "2024-01-11T11:30:00Z",
    status: PollStatus.CLOSED,
    category: "Technology",
    tags: ["database", "backend", "sql", "nosql"],
    author: mockAuthors[1],
    settings: { ...defaultSettings, closeDate: "2024-01-20T23:59:59Z" },
    options: [
      {
        id: "1",
        text: "PostgreSQL",
        votes: 315,
        percentage: 39.9,
        createdAt: "2024-01-11T11:30:00Z",
      },
      {
        id: "2",
        text: "MongoDB",
        votes: 236,
        percentage: 29.9,
        createdAt: "2024-01-11T11:30:00Z",
      },
      {
        id: "3",
        text: "MySQL",
        votes: 158,
        percentage: 20.0,
        createdAt: "2024-01-11T11:30:00Z",
      },
      {
        id: "4",
        text: "Redis",
        votes: 80,
        percentage: 10.1,
        createdAt: "2024-01-11T11:30:00Z",
      },
    ],
  },
]

// Mock categories
export const mockCategories = [
  "Technology",
  "Web Development",
  "Work & Career",
  "Design",
  "Business",
  "Education",
  "Entertainment",
  "Health & Fitness",
  "Travel",
  "Food & Cooking",
]

// Mock tags
export const mockTags = [
  "programming",
  "languages",
  "development",
  "frameworks",
  "web",
  "frontend",
  "react",
  "vue",
  "remote-work",
  "office",
  "hybrid",
  "workplace",
  "mobile",
  "operating-system",
  "ios",
  "android",
  "database",
  "backend",
  "sql",
  "nosql",
]
