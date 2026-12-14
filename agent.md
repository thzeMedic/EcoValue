# Agent Context — Ecovalue

## Project purpose
Ecovalue is a Docker-ready prototype that compares washing machines by lifetime cost, not purchase price or EU efficiency label alone.

## Repository layout
- `frontend/`: React 19, TypeScript, Vite, Tailwind CSS, Recharts
- `frontend/src/App.tsx`: landing page, questionnaire, API submission, top-three results, chart, and break-even card
- `frontend/src/main.tsx`: React entry point
- `frontend/src/index.css`: Tailwind directives and global styles
- `frontend/src/vite-env.d.ts`: Vite client ambient type declarations
- `backend/main.py`: FastAPI application and recommendation calculation
- `backend/data/washing_machines.json`: fixed washing-machine dataset
- `backend/requirements.txt`: pinned backend Python dependencies
- `compose.yaml`: frontend and backend services
- `documentation/ai-prompts.md`: complete prompt and model history
- `README.md`: setup and deployment instructions

## Local commands
- Full app: `docker compose up --build`
- Frontend URL: `http://localhost:3000`
- Backend URL: `http://localhost:8000`
- Swagger: `http://localhost:8000/docs`
- Backend: `cd backend && .venv/bin/python -m uvicorn main:app --reload --port 8000`
- Frontend build: containerized Node 20 or `npm run build`

## Architecture
The React frontend submits `cycles_per_week`, `ownership_years`, `electricity_eur_kwh`, and `water_eur_m3` to `POST /api/recommendations`. FastAPI loads the JSON dataset and calculates annual electricity cost, annual water cost, and lifetime cost. Lifetime cost is purchase price plus annual running cost multiplied by ownership years. The backend returns the top three, chart points, assumptions, and a break-even comparison.

## Known conventions└─(14:51:49)──> docker compose up --build                                                                                                  ──(Di,Dez01)─┘
WARN[0000] buildx Docker CLI plugin not found: falling back to the classic builder. BuildKit-only build features (multi-arch, secrets, ssh, additional contexts, ...) will not be available 
Sending build context to Docker daemon   12.8MB
Step 1/8 : FROM python:3.12-slim
 ---> 5b5fe805d367
Step 2/8 : WORKDIR /app
 ---> Using cache
 ---> 30eb0558ae54
Step 3/8 : COPY requirements.txt .
 ---> Using cache
 ---> e74ea052dfae
Step 4/8 : RUN pip install --no-cache-dir -r requirements.txt
 ---> Using cache
 ---> a6f8ba49cd49
Step 5/8 : COPY . .
 ---> 5d4a594dd6c2
Step 6/8 : EXPOSE 8000
 ---> Running in 4d8ed68e7a04
 ---> Removed intermediate container 4d8ed68e7a04
 ---> f3a97e306838
Step 7/8 : CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
 ---> Running in 1eff1e30c867
 ---> Removed intermediate container 1eff1e30c867
 ---> d836e5f58d0f
Step 8/8 : LABEL com.docker.compose.image.builder=classic
 ---> Running in b8b352167659
 ---> Removed intermediate container b8b352167659
 ---> 4485e4ca0870
Successfully built 4485e4ca0870
Successfully tagged project-backend:latest
Sending build context to Docker daemon  35.27MB
Step 1/11 : FROM node:20-alpine AS build
 ---> fb4cd12c85ee
Step 2/11 : WORKDIR /app
 ---> Using cache
 ---> b82bd222e5a1
Step 3/11 : COPY package*.json ./
 ---> fa396ea55696
Step 4/11 : RUN npm install
 ---> Running in 7bbec80f0c81

added 138 packages, and audited 139 packages in 2s

29 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
npm notice
npm notice New major version of npm available! 10.8.2 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
 ---> Removed intermediate container 7bbec80f0c81
 ---> 4b627640ca13
Step 5/11 : COPY . .
 ---> 8f9d0aee8575
Step 6/11 : RUN npm run build
 ---> Running in ff26c7c433f0

> ecovalue@1.0.0 build
> tsc -b && vite build

src/main.tsx(4,8): error TS2882: Cannot find module or type declarations for side-effect import of './index.css'.
The command '/bin/sh -c npm run build' returned a non-zero code: 1
- Use Tailwind utility classes.
- Preserve the green forest/lime visual identity.
- Keep washing machines as the only implemented appliance.
- API routes begin with `/api/`.
- Frontend and backend communicate through nginx `/api/` in Docker and Vite proxy during local development.
- Add source changes without modifying the fixed dataset unless explicitly requested.

## Validation checklist
1. `docker compose build` succeeds for both services.
2. `docker compose up` starts frontend and backend.
3. Frontend returns HTTP 200.
4. `POST /api/recommendations` accepts valid household values and returns three recommendations.
5. The lifetime-cost chart renders.
6. Run TypeScript production build with no compile errors.
7. Run Python syntax/import checks.

## Current project state
The frontend CSS import previously failed because TypeScript lacked Vite's ambient client declarations. `frontend/src/vite-env.d.ts` supplies those declarations. Continue using VS Code's project-level Python environment from `backend/.venv` when working on the backend.
