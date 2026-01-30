# coweave-hello-api

Hello World API for CoWeave tutorial - A Node.js Express API with greeting and health check endpoints.

## Features

- **GET /greet**: Returns a personalized greeting message
- **GET /health**: Returns service health status with timestamp
- Full test coverage with Jest
- Docker containerization
- Kubernetes deployment ready

## Prerequisites

- Node.js v18+
- npm or yarn
- Docker (for containerization)
- kubectl (for Kubernetes deployment)

## Installation

```bash
# Clone the repository
git clone https://github.com/rajatprakash77/coweave-hello-api.git
cd coweave-hello-api

# Install dependencies
npm install
```

## Running the API

```bash
# Start the server
npm start

# Server runs on http://localhost:3000
```

## API Endpoints

### GET /greet

Returns a personalized greeting message.

**Query Parameters:**
- `name` (required): The name to greet

**Success Response (200):**
```json
{
  "message": "Hello, John!"
}
```

**Error Response (400):**
```json
{
  "error": "Name parameter is required and cannot be empty"
}
```

### GET /health

Returns the service health status.

**Success Response (200):**
```json
{
  "status": "healthy",
  "timestamp": "2026-01-30T15:00:00.000Z"
}
```

## Testing

```bash
# Run tests
npm test

# Run tests with coverage report
npm run test:coverage
```

## Docker

### Build the image

```bash
docker build -t coweave-hello-api:latest .
```

### Run the container

```bash
docker run -p 3000:3000 coweave-hello-api:latest
```

## Kubernetes Deployment

```bash
# Apply the deployment
kubectl apply -f k8s/deployment.yaml

# Check the deployment status
kubectl get deployments
kubectl get pods
kubectl get services
```

## Project Structure

```
coweave-hello-api/
├── src/
│   ├── app.js          # Express application
│   └── server.js       # Server entry point
├── tests/
│   ├── health.test.js  # Health endpoint tests
│   ├── greet.test.js   # Greet endpoint tests
│   └── errors.test.js  # Error handling tests
├── k8s/
│   └── deployment.yaml # Kubernetes manifest
├── Dockerfile
├── .dockerignore
├── .gitignore
├── jest.config.js
├── package.json
└── README.md
```

## License

MIT
