import Link from "next/link"

// Mock data for polls - in a real app, this would come from an API
const mockPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description: "Help us understand the community's preferences",
    totalVotes: 1247,
    createdAt: "2024-01-15",
    options: ["JavaScript", "Python", "TypeScript", "Go", "Rust"],
  },
  {
    id: "2",
    title: "Best framework for web development in 2024?",
    description: "Share your thoughts on the most popular frameworks",
    totalVotes: 892,
    createdAt: "2024-01-14",
    options: ["React", "Vue", "Angular", "Svelte", "Next.js"],
  },
  {
    id: "3",
    title: "Remote work vs Office work preference",
    description: "What's your ideal work environment?",
    totalVotes: 2156,
    createdAt: "2024-01-13",
    options: ["Remote", "Office", "Hybrid", "Flexible"],
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Poll Pop
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover and participate in interactive polls. Share your opinions
            and see what others think!
          </p>
        </div>

        {/* Polls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {mockPolls.map((poll) => (
            <div
              key={poll.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {poll.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                  {poll.description}
                </p>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
                  <span>{poll.totalVotes} votes</span>
                  <span>{poll.createdAt}</span>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {poll.options.length} options
                </div>
              </div>

              <Link
                href={`/poll/${poll.id}`}
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg text-center transition-colors duration-200"
              >
                View Poll
              </Link>
            </div>
          ))}
        </div>

        {/* Empty state for when there are no polls */}
        {mockPolls.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">
              📊
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No polls available
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Check back later for new polls to participate in!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
