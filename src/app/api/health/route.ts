import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

interface HealthCheck {
  component: string
  status: "ok" | "error" | "not_found"
  message?: string
  responseTime?: number
}

export async function GET() {
  const startTime = Date.now()
  const checks: HealthCheck[] = []
  let overallStatus: "healthy" | "unhealthy" = "healthy"
  let overallMessage = "All systems operational"

  try {
    // Test Supabase connection
    const supabaseStart = Date.now()
    const supabase = await createClient()

    try {
      // Try to query a simple table or use a basic query
      const { error } = await supabase
        .from("information_schema.tables")
        .select("table_name")
        .limit(1)

      const supabaseResponseTime = Date.now() - supabaseStart

      if (error) {
        // If we can't access system tables, try a simple auth status check
        const { error: authError } = await supabase.auth.getUser()

        if (authError && authError.message.includes("Invalid JWT")) {
          // This is expected when no user is logged in - Supabase is working
          checks.push({
            component: "supabase_connection",
            status: "ok",
            message: "Connection established successfully",
            responseTime: supabaseResponseTime,
          })
        } else if (authError) {
          checks.push({
            component: "supabase_connection",
            status: "error",
            message: `Auth check failed: ${authError.message}`,
            responseTime: supabaseResponseTime,
          })
          overallStatus = "unhealthy"
        } else {
          checks.push({
            component: "supabase_connection",
            status: "ok",
            message: "Connection and auth working",
            responseTime: supabaseResponseTime,
          })
        }
      } else {
        checks.push({
          component: "supabase_connection",
          status: "ok",
          message: "Database connection successful",
          responseTime: supabaseResponseTime,
        })
      }
    } catch (dbError) {
      checks.push({
        component: "supabase_connection",
        status: "error",
        message: `Database connection failed: ${
          dbError instanceof Error ? dbError.message : "Unknown error"
        }`,
        responseTime: Date.now() - supabaseStart,
      })
      overallStatus = "unhealthy"
    }

    // Test environment variables
    const envChecks = [
      { name: "supabase_url", value: process.env.NEXT_PUBLIC_SUPABASE_URL },
      {
        name: "supabase_anon_key",
        value: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      },
    ]

    envChecks.forEach(({ name, value }) => {
      if (!value) {
        checks.push({
          component: name,
          status: "not_found",
          message: "Environment variable not set",
        })
        if (overallStatus === "healthy") {
          overallStatus = "unhealthy"
          overallMessage = "Configuration issues detected"
        }
      } else {
        checks.push({
          component: name,
          status: "ok",
          message: "Environment variable configured",
        })
      }
    })

    // Test API response time
    const totalResponseTime = Date.now() - startTime
    checks.push({
      component: "api_response_time",
      status: totalResponseTime < 5000 ? "ok" : "error",
      message: `${totalResponseTime}ms`,
      responseTime: totalResponseTime,
    })

    if (overallStatus === "unhealthy") {
      overallMessage = "Some services are experiencing issues"
    }

    const response = {
      status: overallStatus,
      service: "poll-pop",
      message: overallMessage,
      timestamp: new Date().toISOString(),
      checks: checks.reduce((acc, check) => {
        acc[check.component] =
          check.status + (check.message ? ` (${check.message})` : "")
        return acc
      }, {} as Record<string, string>),
      details: checks,
    }

    return NextResponse.json(response, {
      status: overallStatus === "healthy" ? 200 : 503,
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: "unhealthy",
        service: "poll-pop",
        message: "Health check failed",
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : "Unknown error",
        checks: {
          health_check: "error (Failed to complete health check)",
        },
      },
      { status: 503 }
    )
  }
}
