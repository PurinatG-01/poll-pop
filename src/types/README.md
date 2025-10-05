# Data Models Documentation

This directory contains all TypeScript interfaces and types used throughout the Poll Pop application.

## Structure

### `/types/poll.ts`

Contains all poll-related data models:

- **Poll**: Main poll entity with all properties
- **PollOption**: Individual poll option with vote counts
- **PollAuthor**: Author information
- **PollSettings**: Poll configuration options
- **PollStatus**: Enum for poll states (draft, active, closed, archived)
- **API Response Types**: For poll-related API responses
- **Form Types**: For creating and updating polls
- **Filter Types**: For searching and filtering polls

### `/types/api.ts`

Contains generic API-related types:

- **ApiResponse**: Generic API response wrapper
- **ApiError**: Error response structure
- **Pagination Types**: For paginated responses
- **HTTP Methods**: Type definitions for HTTP methods
- **API Endpoints**: Endpoint configuration interface
- **Request Configuration**: For API client configuration

## Usage

```typescript
import { Poll, PollStatus, CreatePollRequest } from "@/types"
import { ApiResponse, PaginatedResponse } from "@/types"

// Use in components
const poll: Poll = {
  id: "1",
  title: "Sample Poll",
  // ... other properties
}

// Use in API calls
const response: ApiResponse<Poll> = await apiClient.get("/polls/1")
```

## Backend Integration

When integrating with a real backend, ensure your API responses match these TypeScript interfaces. The service layer (`/services/`) handles the conversion between API responses and these types.

### Key Points for Backend Integration:

1. **Poll IDs**: Should be strings, typically UUIDs
2. **Dates**: All dates should be ISO 8601 strings
3. **Percentages**: Calculated on the frontend from vote counts
4. **Status**: Use the PollStatus enum values
5. **Pagination**: Follow the PaginatedResponse structure

### Example Backend Response:

```json
{
  "success": true,
  "data": {
    "polls": [
      {
        "id": "uuid-here",
        "title": "Poll Title",
        "description": "Poll Description",
        "totalVotes": 100,
        "createdAt": "2024-01-15T10:30:00Z",
        "status": "active",
        "options": [
          {
            "id": "option-1",
            "text": "Option 1",
            "votes": 60,
            "percentage": 60.0
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1,
      "hasNext": false,
      "hasPrev": false
    }
  }
}
```
