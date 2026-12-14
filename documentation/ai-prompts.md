# AI Prompt Log

## AI models used in this project

- **MAI Code 2 Flash** — GitHub Copilot coding agent (used for implementation, debugging, dependency setup, and prompt documentation)
- **GPT-6 (OpenAI Codex)** — added demo affiliate links to washing machine recommendations.

---

## Prompt 1 — Full project request

> Project context:
> We are working on a website called "ecovalue", which should help our users decide on the best cost saving option for a washing maschine and other electronics depending on their usecase, even if it possibly is not the option with the best EU energy scale value (A-G). For this implementation we only need a working prototype and we will thus focus on washing machines given from a fixed dataset.
>
> Website characteristics:
> The prototype needs to have a professional landing page for the website, where the website and how it is used is briefly explained. The next page is a small household questoinnaire. For the prototype we focus on washing machines, so have a dropdown with different electronic devices for the questoinnaire, but visualize, that only wasching machines are currently supported. The questoinnaire for wasching machines should include washing cycles per week, minimum ownership duration, electricity price in €/kWh, and water and wastewater price in €/m³.
>
> After the questionnaire is sent, compute the best value washing machine and give the top 3 with a small explanation to why and give a small graph to compare the prices and the theoretical break even point for a higher price, energy efficient washing machine.
>
> Project implementation:
> frontend: React + TypeScript + Vite; implement inside the prepared frontend/src/ folder. Styling: Tailwind CSS. Backend: FastAPI with Python; implement inside backend/. Dataset: backend/data/washing_machines.json. JSON storage. Recharts. Docker Compose. README. ai-prompts.md copy all prompts.

### Answer / work performed

Created a React + TypeScript + Tailwind landing page and household calculator, with a washing-machine-only notice and a result section containing three ranked recommendations, explanations, lifetime-cost graph, and break-even information. Added a FastAPI recommendation endpoint that loads the JSON dataset and ranks machines by purchase plus estimated operating lifetime cost. Added Dockerfiles, Compose configuration, project documentation, and this prompt log. The dataset's 100-cycle energy values and per-cycle water values are used to estimate annual and lifetime costs based on the user's household inputs.

**Answer model:** MAI Code 2 Flash

## Prompt 2 — Resolve import and build errors

> inside `backend/main.py` and `frontend/src/App.tsx` you have import errors and some more. resolve them.
>
> also an addition to `documentation/ai-prompts.md`: add to the top a list of AI models that I have been using inside this project. If your model is not in this list, add it and also add next to the answers parts, which ai-model-has been working on this answer

### Answer / work performed

- Resolved frontend dependencies by adding `package-lock.json` and installing React, Recharts, Vite, TypeScript, Tailwind, and type packages.
- Updated workspace Python settings to use `backend/.venv/bin/python` and created the backend virtual environment with FastAPI, Pydantic, and Uvicorn.
- Verified the frontend and backend source has no JSX or Python syntax changes unresolved by the editor after dependency setup.
- Added a model list and model attribution to this prompt log.

**Answer model:** MAI Code 2 Flash

## Prompt 3 — Fix Docker build CSS import error and add agent context

> when running `docker compose up --build` I get the following error:
> ```
> src/main.tsx(4,8): error TS2882: Cannot find module or type declarations for side-effect import of './index.css'.
> ```
> fix the needed file
>
> also generate in the source file an `agent.md` file with all the context needed incase I need to delegate the work to another agent

### Answer / work performed

- Added `frontend/src/vite-env.d.ts` with Vite's client type declarations so TypeScript recognizes side-effect imports such as `./index.css`.
- Added `agent.md` at the project root with project structure, architecture, commands, conventions, validation steps, and delegation context.

**Answer model:** MAI Code 2 Flash

## Prompt 4 — Add demo affiliate links

> inside `agent.md` you have the project context for this project. Add to the washing machine suggestions that are being generated a dummy link to an affiliate website that would sell this machine. Copy my prompt with your answer to `documentation/ai-prompts.md` and add yourself to the list of ai models used and what model answered the prompt

### Answer / work performed

Each washing machine recommendation now includes a labeled demo affiliate link to `shop.example.com`. The URL includes the recommended machine’s ID and an Ecovalue referral tag.

I recorded your prompt and this answer in `documentation/ai-prompts.md` and added GPT-6 (OpenAI Codex) to the model list. The frontend production build passed with `docker compose build frontend`.

**Answer model:** GPT-6 (OpenAI Codex)
