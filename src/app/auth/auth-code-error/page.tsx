import Link from "next/link"

export default function AuthCodeError() {
  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <svg
            className="mx-auto h-12 w-12 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-black dark:text-white mb-4">
          Authentication Error
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          There was an error during the authentication process. This could be
          due to an expired link or an invalid authentication code.
        </p>

        <div className="space-y-4">
          <Link
            href="/login"
            className="block w-full bg-black dark:bg-white text-white dark:text-black font-medium py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200"
          >
            Try Signing In Again
          </Link>

          <Link
            href="/"
            className="block w-full border border-gray-300 dark:border-gray-700 text-black dark:text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-900"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
