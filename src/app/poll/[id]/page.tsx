import Link from "next/link"
import { notFound } from "next/navigation"
import { defaultPollService } from "@/services"
import { getRelativeTime } from "@/utils/pollUtils"

interface PollPageProps {
  params: {
    id: string
  }
}

export default async function PollPage({ params }: PollPageProps) {
  let poll

  try {
    poll = await defaultPollService.getPoll(params.id)
  } catch {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-400 font-medium transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Polls
          </Link>
        </div>

        {/* Poll Header */}
        <div className="bg-white dark:bg-black rounded-2xl border-2 border-gray-200 dark:border-gray-800 p-6 md:p-8 mb-8">
          <div className="mb-4">
            <h1 className="text-2xl md:text-4xl font-bold text-black dark:text-white mb-4 tracking-tight">
              {poll.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {poll.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-gray-500 dark:text-gray-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1"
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
                {poll.totalVotes} total votes
              </span>
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Created {getRelativeTime(poll.createdAt)}
              </span>
            </div>
            <div className="text-xs">
              {poll.options.length} options available
              {poll.category && (
                <span className="ml-2 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                  {poll.category}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tags Section */}
        {poll.tags && poll.tags.length > 0 && (
          <div className="bg-white dark:bg-black rounded-2xl border-2 border-gray-200 dark:border-gray-800 p-6 mb-8">
            <h3 className="text-lg font-semibold text-black dark:text-white mb-4">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {poll.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Poll Results */}
        <div className="bg-white dark:bg-black rounded-2xl border-2 border-gray-200 dark:border-gray-800 p-6 md:p-8 mb-8">
          <h2 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-6">
            Poll Results
          </h2>

          <div className="space-y-6">
            {poll.options.map((option) => (
              <div key={option.id} className="relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-black dark:text-white">
                    {option.text}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    {option.votes} votes ({option.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-4">
                  <div
                    className="bg-black dark:bg-white h-4 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${option.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Vote Button */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
            <button className="w-full sm:w-auto bg-black dark:bg-white text-white dark:text-black font-medium py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200 flex items-center justify-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Vote on this Poll
            </button>
          </div>
        </div>

        {/* Share Section */}
        <div className="bg-white dark:bg-black rounded-2xl border-2 border-gray-200 dark:border-gray-800 p-6">
          <h3 className="text-lg font-semibold text-black dark:text-white mb-4">
            Share this Poll
          </h3>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200">
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
              Twitter
            </button>
            <button className="flex items-center px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200">
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
            <button className="flex items-center px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200">
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
