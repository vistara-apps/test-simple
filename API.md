# API Documentation

This document provides comprehensive documentation for all API endpoints in the Test Simple application.

## Base URL

- **Development**: `http://localhost:3000`
- **Production**: `https://test-simple.vercel.app`

## Authentication

Currently, all API endpoints are public and do not require authentication. In a production environment, you may want to implement API key authentication or other security measures.

## Rate Limiting

Basic rate limiting is implemented via middleware. In production, consider implementing more robust rate limiting using Redis or a similar solution.

## Error Handling

All API endpoints return consistent error responses:

```json
{
  "error": "Error message",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/endpoint",
  "method": "GET"
}
```

## Endpoints

### Health Check

#### GET /api/health

Returns the health status of the application.

**Request:**
```bash
curl -X GET "https://test-simple.vercel.app/api/health"
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 12345.67,
  "version": "1.0.0",
  "environment": "production",
  "memory": {
    "used": 45.2,
    "total": 128.0,
    "percentage": 35.3
  },
  "system": {
    "platform": "linux",
    "arch": "x64",
    "nodeVersion": "18.17.0"
  }
}
```

**Status Codes:**
- `200 OK` - Service is healthy
- `503 Service Unavailable` - Service is unhealthy

#### HEAD /api/health

Performs a lightweight health check without returning a response body.

**Request:**
```bash
curl -I "https://test-simple.vercel.app/api/health"
```

**Response:**
- Headers only, no body
- `200 OK` - Service is healthy
- `503 Service Unavailable` - Service is unhealthy

---

### Hello World

#### GET /api/hello

Returns a personalized hello message.

**Parameters:**
- `name` (query, optional): Name to include in the greeting. Defaults to "World".

**Request:**
```bash
curl -X GET "https://test-simple.vercel.app/api/hello?name=Developer"
```

**Response:**
```json
{
  "message": "Hello, Developer!",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "userAgent": "curl/7.68.0",
  "ip": "192.168.1.1",
  "method": "GET",
  "path": "/api/hello"
}
```

**Status Codes:**
- `200 OK` - Success

#### POST /api/hello

Returns a personalized hello message from JSON body.

**Request Body:**
```json
{
  "name": "Developer"
}
```

**Request:**
```bash
curl -X POST "https://test-simple.vercel.app/api/hello" \
  -H "Content-Type: application/json" \
  -d '{"name": "Developer"}'
```

**Response:**
```json
{
  "message": "Hello, Developer!",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "userAgent": "curl/7.68.0",
  "ip": "192.168.1.1",
  "method": "POST",
  "path": "/api/hello",
  "body": {
    "name": "Developer"
  }
}
```

**Status Codes:**
- `200 OK` - Success
- `400 Bad Request` - Invalid JSON in request body

**Error Response:**
```json
{
  "error": "Invalid JSON in request body",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Response Headers

All API responses include the following security headers:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `X-XSS-Protection: 1; mode=block`
- `Access-Control-Allow-Origin: *` (for API routes)
- `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
- `Access-Control-Allow-Headers: Content-Type, Authorization`

## CORS

Cross-Origin Resource Sharing (CORS) is enabled for all API routes with the following configuration:

- **Allowed Origins**: `*` (all origins)
- **Allowed Methods**: `GET, POST, PUT, DELETE, OPTIONS`
- **Allowed Headers**: `Content-Type, Authorization`

## Examples

### JavaScript/Fetch

```javascript
// GET request
const response = await fetch('/api/hello?name=Developer');
const data = await response.json();
console.log(data.message); // "Hello, Developer!"

// POST request
const response = await fetch('/api/hello', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ name: 'Developer' }),
});
const data = await response.json();
console.log(data.message); // "Hello, Developer!"
```

### Python/Requests

```python
import requests

# GET request
response = requests.get('https://test-simple.vercel.app/api/hello', 
                       params={'name': 'Developer'})
data = response.json()
print(data['message'])  # "Hello, Developer!"

# POST request
response = requests.post('https://test-simple.vercel.app/api/hello',
                        json={'name': 'Developer'})
data = response.json()
print(data['message'])  # "Hello, Developer!"
```

### Node.js/Axios

```javascript
const axios = require('axios');

// GET request
const response = await axios.get('https://test-simple.vercel.app/api/hello', {
  params: { name: 'Developer' }
});
console.log(response.data.message); // "Hello, Developer!"

// POST request
const response = await axios.post('https://test-simple.vercel.app/api/hello', {
  name: 'Developer'
});
console.log(response.data.message); // "Hello, Developer!"
```

## Testing

You can test the API endpoints using the interactive demo on the homepage or with any HTTP client like curl, Postman, or Insomnia.

### Health Check Test

```bash
# Test health endpoint
curl -X GET "https://test-simple.vercel.app/api/health"

# Test health endpoint (HEAD request)
curl -I "https://test-simple.vercel.app/api/health"
```

### Hello World Test

```bash
# Test GET with query parameter
curl -X GET "https://test-simple.vercel.app/api/hello?name=Tester"

# Test POST with JSON body
curl -X POST "https://test-simple.vercel.app/api/hello" \
  -H "Content-Type: application/json" \
  -d '{"name": "Tester"}'

# Test POST with invalid JSON (should return 400)
curl -X POST "https://test-simple.vercel.app/api/hello" \
  -H "Content-Type: application/json" \
  -d 'invalid json'
```

## Monitoring

The application includes basic monitoring capabilities:

- Health check endpoint for uptime monitoring
- Request logging via middleware
- Error tracking and reporting
- Performance metrics collection

## Security

Security measures implemented:

- Security headers via middleware
- CORS configuration
- Input validation
- Error message sanitization
- Rate limiting (basic implementation)

## Future Enhancements

Potential improvements for production use:

- API key authentication
- Advanced rate limiting with Redis
- Request/response caching
- API versioning
- OpenAPI/Swagger documentation
- Comprehensive logging and monitoring
- Database integration
- User authentication and authorization
