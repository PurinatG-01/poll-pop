import Link from "next/link"
import { Poll } from "@/types"
import { formatDate } from "@/utils/pollUtils"

interface PollCardProps {
  poll: Poll
  variant?: "default" | "compact"
}

export default function PollCard({ poll, variant = "default" }: PollCardProps) {
  if (variant === "compact") {
    return (
      <Link
        href={`/poll/${poll.id}`}
        className="block bg-white dark:bg-black rounded-xl border border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-all duration-300 p-4 group"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-black dark:text-white mb-1 line-clamp-2 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
              {poll.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-1 mb-2">
              {poll.description}
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
              <span>{poll.totalVotes} votes</span>
              <span>{formatDate(poll.createdAt)}</span>
              {poll.category && (
                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                  {poll.category}
                </span>
              )}
            </div>
          </div>
          <div className="ml-4 flex-shrink-0">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-gray-400 dark:text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <div className="bg-white dark:bg-black rounded-2xl border-2 border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-all duration-300 p-6 group">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-black dark:text-white mb-2 line-clamp-2 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
          {poll.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
          {poll.description}
        </p>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-2">
          <span>{poll.totalVotes} votes</span>
          <span>{formatDate(poll.createdAt)}</span>
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-500">
          {poll.options.length} options
          {poll.category && (
            <span className="ml-2 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
              {poll.category}
            </span>
          )}
        </div>
      </div>

      <Link
        href={`/poll/${poll.id}`}
        className="block w-full bg-black dark:bg-white text-white dark:text-black font-medium py-3 px-4 rounded-lg text-center transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200"
      >
        View Poll
      </Link>
    </div>
  )
}
