import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl md:text-8xl text-gray-400 dark:text-gray-600 mb-6">
          📊
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4 tracking-tight">
          Poll Not Found
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          The poll you&apos;re looking for doesn&apos;t exist or may have been
          removed.
        </p>
        <Link
          href="/"
          className="inline-flex items-center bg-black dark:bg-white text-white dark:text-black font-medium py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200"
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
          Back to All Polls
        </Link>
      </div>
    </div>
  )
}
