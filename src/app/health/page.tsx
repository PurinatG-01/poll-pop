"use client"

import { useState, useEffect } from "react"

interface HealthCheckResult {
  status: "healthy" | "unhealthy"
  service: string
  message: string
  timestamp: string
  checks: Record<string, string>
  details?: Array<{
    component: string
    status: "ok" | "error" | "not_found"
    message?: string
    responseTime?: number
  }>
  error?: string
}

export default function HealthPage() {
  const [healthData, setHealthData] = useState<HealthCheckResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastChecked, setLastChecked] = useState<Date | null>(null)

  const checkHealth = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/health")
      const data = await response.json()
      setHealthData(data)
      setLastChecked(new Date())
    } catch (error) {
      setHealthData({
        status: "unhealthy",
        service: "supabase",
        message: "Failed to reach health check endpoint",
        timestamp: new Date().toISOString(),
        checks: {},
        error: error instanceof Error ? error.message : "Unknown error",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkHealth()
  }, [])

  const getStatusColor = (status: string) => {
    if (status === "healthy" || status === "ok") return "text-green-600"
    if (status === "not_found" || status.includes("not_found"))
      return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusBgColor = (status: string) => {
    if (status === "healthy" || status === "ok") return "bg-green-100"
    if (status === "not_found" || status.includes("not_found"))
      return "bg-yellow-100"
    return "bg-red-100"
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Health Check</h1>
          <button
            onClick={checkHealth}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Checking..." : "Refresh"}
          </button>
        </div>

        {lastChecked && (
          <p className="text-sm text-gray-500 mb-4">
            Last checked: {lastChecked.toLocaleString()}
          </p>
        )}

        {loading && !healthData ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">
              Checking Supabase connection...
            </span>
          </div>
        ) : healthData ? (
          <div className="space-y-4">
            {/* Overall Status */}
            <div
              className={`p-4 rounded-lg ${getStatusBgColor(
                healthData.status
              )}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Overall Status
                  </h2>
                  <p
                    className={`text-lg font-medium ${getStatusColor(
                      healthData.status
                    )}`}
                  >
                    {healthData.status.toUpperCase()}
                  </p>
                </div>
                <div
                  className={`w-4 h-4 rounded-full ${
                    healthData.status === "healthy"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                ></div>
              </div>
              <p className="text-gray-700 mt-2">{healthData.message}</p>
              {healthData.error && (
                <p className="text-red-600 mt-2 text-sm">
                  Error: {healthData.error}
                </p>
              )}
            </div>

            {/* Individual Checks */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Component Checks
              </h3>
              <div className="grid gap-3">
                {healthData.details
                  ? healthData.details.map((detail) => (
                      <div
                        key={detail.component}
                        className="flex items-center justify-between p-3 bg-white rounded border"
                      >
                        <div>
                          <span className="font-medium text-gray-900 capitalize">
                            {detail.component.replace(/_/g, " ")}
                          </span>
                          {detail.message && (
                            <p className="text-sm text-gray-600 mt-1">
                              {detail.message}
                            </p>
                          )}
                          {detail.responseTime && (
                            <p className="text-xs text-gray-500 mt-1">
                              Response time: {detail.responseTime}ms
                            </p>
                          )}
                        </div>
                        <div className="flex items-center">
                          <span
                            className={`text-sm font-medium ${getStatusColor(
                              detail.status
                            )}`}
                          >
                            {detail.status}
                          </span>
                          <div
                            className={`w-3 h-3 rounded-full ml-2 ${
                              detail.status === "ok"
                                ? "bg-green-500"
                                : detail.status === "not_found"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                          ></div>
                        </div>
                      </div>
                    ))
                  : Object.entries(healthData.checks).map(
                      ([component, status]) => (
                        <div
                          key={component}
                          className="flex items-center justify-between p-3 bg-white rounded border"
                        >
                          <div>
                            <span className="font-medium text-gray-900 capitalize">
                              {component.replace(/_/g, " ")}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <span
                              className={`text-sm font-medium ${getStatusColor(
                                status
                              )}`}
                            >
                              {status}
                            </span>
                            <div
                              className={`w-3 h-3 rounded-full ml-2 ${
                                status === "ok"
                                  ? "bg-green-500"
                                  : status.includes("not_found")
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                            ></div>
                          </div>
                        </div>
                      )
                    )}
              </div>
            </div>

            {/* Timestamp */}
            <div className="text-sm text-gray-500 text-center">
              Server timestamp:{" "}
              {new Date(healthData.timestamp).toLocaleString()}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No health data available
          </div>
        )}
      </div>
    </div>
  )
}
