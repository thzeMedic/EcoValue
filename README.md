# Ecovalue

Ecovalue is a working prototype that helps households choose a washing machine based on lifetime cost rather than purchase price or energy label alone. Users enter weekly wash cycles, expected ownership duration, electricity price, and combined water/wastewater price.

## Stack

- React + TypeScript + Vite frontend
- Tailwind CSS and Recharts
- FastAPI backend
- JSON washing-machine dataset
- Docker Compose deployment

## Run with Docker

```bash
docker compose up --build
```

Open `http://localhost:3000`. The API is available at `http://localhost:8000`, with Swagger UI at `http://localhost:8000/docs`.

## Local development

Backend:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

The frontend development server proxies `/api` to the backend on port 8000.

## Calculation

For each machine, Ecovalue calculates annual electricity and water costs from 100-cycle energy and per-cycle water values, then adds purchase price and operating costs over the requested ownership period. The three lowest lifetime-cost machines are returned. A Recharts line graph compares costs over time, and the API also estimates a break-even point between the best value model and a higher-priced alternative with lower running costs.
