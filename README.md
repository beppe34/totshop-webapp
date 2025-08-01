# ToTShop WebApp

A simple React client for the ToTShop backend API.

## Features

- Simple React 19 + TypeScript setup
- Material-UI for styling
- Axios for HTTP requests
- Proxy configuration to connect to backend API
- API connection testing

## Development

### Prerequisites

- Node.js 18+
- npm

### Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will run on http://localhost:3000

### API Connection

The app is configured to proxy API calls to `http://localhost:5128` (the main ToTShop API).

In development, the proxy is configured in `package.json`:
```json
"proxy": "http://localhost:5128"
```

## Building for Production

```bash
npm run build
```

## Docker

The app can be built and run using Docker:

```bash
docker build -t totshop-webapp .
docker run -p 3000:80 totshop-webapp
```

## Architecture

This is a minimal React client that connects to the ToTShop backend API. It follows the CQRS architecture where:

- **Queries**: Synchronous HTTP calls to the API
- **Commands**: Will be implemented as event-driven operations through the API

The app is designed to be simple and focused, avoiding complex state management or routing until needed.
