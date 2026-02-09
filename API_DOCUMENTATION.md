# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [] // Optional validation errors
}
```

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "reader" // optional: reader, editor
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "reader"
  }
}
```

### Articles

#### Get All Articles
```http
GET /articles?page=1&limit=10&category=Technology&sort=views
```

Query Parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `category`: Filter by category
- `sort`: views, likes, oldest, latest (default: latest)

#### Get Single Article
```http
GET /articles/:id
```

#### Create Article (Auth Required - Editor/Admin)
```http
POST /articles
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Article Title",
  "content": "Article content...",
  "tags": ["tag1", "tag2"],
  "featuredImage": <file>
}
```

#### Update Article (Auth Required - Editor/Admin)
```http
PUT /articles/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Updated Title",
  "content": "Updated content...",
  "summary": "Custom summary",
  "categories": ["Technology", "Science"]
}
```

#### Delete Article (Auth Required - Editor/Admin)
```http
DELETE /articles/:id
Authorization: Bearer <token>
```

#### Like Article (Auth Required)
```http
POST /articles/:id/like
Authorization: Bearer <token>
```

#### Add Comment (Auth Required)
```http
POST /articles/:id/comment
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Great article!"
}
```

#### Search Articles
```http
GET /articles/search?q=technology&category=Technology&page=1&limit=10
```

### Categories

#### Get All Categories
```http
GET /categories
```

#### Get Category Articles
```http
GET /categories/:slug/articles?page=1&limit=10
```

### Analytics (Auth Required - Editor/Admin)

#### Get Dashboard Stats
```http
GET /analytics/dashboard
Authorization: Bearer <token>
```

#### Get Top Articles
```http
GET /analytics/articles/top?metric=views&period=week&limit=10
Authorization: Bearer <token>
```

Parameters:
- `metric`: views, likes, comments
- `period`: all, week, month
- `limit`: Number of results

#### Get Category Distribution
```http
GET /analytics/categories/distribution
Authorization: Bearer <token>
```

## Rate Limiting

API endpoints are rate limited to 100 requests per 15 minutes per IP address.

## Error Codes

- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

