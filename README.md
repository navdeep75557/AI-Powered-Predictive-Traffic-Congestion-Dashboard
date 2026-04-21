# AI-Powered Predictive Traffic Congestion Dashboard

A production-style full-stack web application that simulates urban traffic, computes congestion metrics, predicts likely hotspots 15-30 minutes ahead, and visualizes the network on an animated Leaflet dashboard.

## Features

- Simulated live traffic data for multiple roads and intersections
- Traffic density, average speed, congestion score, and anomaly detection
- Predictive congestion reasoning with optional OpenAI-powered summaries
- Leaflet map with congestion-colored roads and hotspot markers
- Interactive React + Tailwind dashboard with animated cards and ranked insights
- MongoDB-ready backend with a graceful in-memory fallback

## Folder Structure

```text
.
|-- client
|   |-- public
|   |-- src
|   |   |-- components
|   |   |-- hooks
|   |   |-- lib
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- package.json
|   |-- tailwind.config.js
|   `-- vite.config.js
|-- server
|   |-- src
|   |   |-- config
|   |   |-- controllers
|   |   |-- data
|   |   |-- models
|   |   |-- routes
|   |   |-- services
|   |   |-- utils
|   |   `-- index.js
|   `-- package.json
|-- package.json
`-- README.md
```

## Backend APIs

- `GET /api/traffic/live`
  Returns current road metrics, ranked congestion areas, and prediction summaries.
- `GET /api/traffic/predictions`
  Returns prediction-focused output in the requested JSON format.
- `POST /api/traffic/simulate`
  Accepts optional custom road snapshots or generates a new simulation cycle.
- `GET /api/health`
  Returns service health and dependency mode.

## Prediction Output

Each prediction object follows this structure:

```json
{
  "location": "MG Road & Residency Junction",
  "current_status": "moderate",
  "predicted_status": "heavy",
  "confidence": 0.88,
  "reason": "Vehicle count is rising while average speed is falling, indicating queue build-up."
}
```

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create `server/.env` from `server/.env.example`.

### 3. Start the app

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

## MongoDB Notes

If `MONGODB_URI` is set, the backend will connect to MongoDB and persist generated traffic snapshots.  
If it is not set, the app still works using the bundled simulation dataset.

## OpenAI Notes

If `OPENAI_API_KEY` is provided, the server can enrich prediction reasons with OpenAI-generated reasoning.  
Without it, the app uses deterministic local reasoning so the dashboard remains fully functional.

## Vercel Deployment Steps

### Frontend on Vercel

1. Push the repository to GitHub.
2. Import the repo into Vercel.
3. Set the project root to `client`.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add `VITE_API_BASE_URL` pointing to your deployed backend.

### Backend Deployment Options

Vercel serverless functions are possible, but this Express app is best deployed on Render, Railway, or a Node hosting target.

1. Deploy the `server` folder as a Node service.
2. Set environment variables:
   - `PORT`
   - `MONGODB_URI`
   - `OPENAI_API_KEY`
   - `CLIENT_ORIGIN`
3. Update the frontend `VITE_API_BASE_URL` to the deployed backend URL.

### Optional Full Vercel Adaptation

To deploy everything on Vercel, convert the backend routes into serverless functions under `api/`.  
The current separation keeps the architecture cleaner for production teams.
