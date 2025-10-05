import { defaultPollService } from "@/services"
import { PollCard, ClientPagination } from "@/components"

export default async function Home({
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const currentPage = parseInt(searchParams.page || "1", 10)
  const limit = 9

  // Fetch popular/trending polls
  const popularPolls = await defaultPollService.getTrendingPolls(6)

  // Fetch all polls with pagination
  const pollResponse = await defaultPollService.getPolls({
    page: currentPage,
    limit,
    sortBy: "createdAt",
    sortOrder: "desc",
  })

  const polls = pollResponse.polls
  const totalPages = Math.ceil(pollResponse.total / limit)

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-4 tracking-tight">
            Poll Pop
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover and participate in interactive polls. Share your opinions
            and see what others think!
          </p>
        </div>

        {/* Popular/Trending Polls Section */}
        {popularPolls.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white">
                🔥 Popular Polls
              </h2>
              <div className="text-sm text-gray-500 dark:text-gray-500">
                Most voted polls this week
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularPolls.map((poll) => (
                <PollCard key={poll.id} poll={poll} variant="compact" />
              ))}
            </div>
          </section>
        )}

        {/* All Polls Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white">
              📊 All Polls
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-500">
              {pollResponse.total} total polls
            </div>
          </div>

          {/* Polls Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {polls.map((poll) => (
              <PollCard key={poll.id} poll={poll} />
            ))}
          </div>

          {/* Empty state for when there are no polls */}
          {polls.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 dark:text-gray-600 text-6xl mb-4">
                📊
              </div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                No polls available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Check back later for new polls to participate in!
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <ClientPagination
              currentPage={currentPage}
              totalPages={totalPages}
              hasNext={pollResponse.hasMore}
              hasPrev={currentPage > 1}
            />
          )}
        </section>
      </div>
    </div>
  )
}
