"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import type { Poll } from "@/types"

interface VotingComponentProps {
  poll: Poll
}

export default function VotingComponent({ poll }: VotingComponentProps) {
  const { user } = useAuth()
  const router = useRouter()
  const [selectedOption, setSelectedOption] = useState<string>("")
  const [hasVoted, setHasVoted] = useState(false)
  const [voting, setVoting] = useState(false)

  const handleVote = async () => {
    if (!user) {
      router.push("/login")
      return
    }

    if (!selectedOption) {
      alert("Please select an option to vote")
      return
    }

    setVoting(true)
    try {
      // Here you would implement the actual voting logic
      // For now, we'll just simulate a vote
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setHasVoted(true)
      alert("Vote recorded successfully!")
    } catch {
      alert("Failed to record vote. Please try again.")
    } finally {
      setVoting(false)
    }
  }

  if (hasVoted) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
        <div className="flex items-center">
          <svg
            className="w-6 h-6 text-green-600 dark:text-green-400 mr-3"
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
          <span className="text-green-700 dark:text-green-400 font-medium">
            Thank you for voting! Your vote has been recorded.
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-black dark:text-white">
        Cast Your Vote
      </h3>

      <div className="space-y-3">
        {poll.options.map((option) => (
          <label
            key={option.id}
            className="flex items-center p-4 border border-gray-200 dark:border-gray-800 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <input
              type="radio"
              name="poll-option"
              value={option.id}
              checked={selectedOption === option.id}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="w-4 h-4 text-black dark:text-white border-gray-300 dark:border-gray-700 focus:ring-black dark:focus:ring-white"
            />
            <span className="ml-3 text-black dark:text-white font-medium">
              {option.text}
            </span>
          </label>
        ))}
      </div>

      {!user ? (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2"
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
            <span className="text-yellow-700 dark:text-yellow-400 text-sm">
              You need to sign in to vote on this poll.
            </span>
          </div>
        </div>
      ) : null}

      <button
        onClick={handleVote}
        disabled={voting || !selectedOption || !user}
        className="w-full bg-black dark:bg-white text-white dark:text-black font-medium py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-800 dark:hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {voting ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Submitting Vote...
          </>
        ) : (
          <>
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
            {!user ? "Sign in to Vote" : "Cast Your Vote"}
          </>
        )}
      </button>
    </div>
  )
}
