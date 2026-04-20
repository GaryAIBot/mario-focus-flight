# Mario Focus Flight

A tiny full-stack focus simulator for Mario.

It frames work blocks like flight legs, helping Mario stay in focus mode instead of drifting into distractions or context switching.

## Stack

- FastAPI backend in `api/index.py`
- Static frontend in `public/`
- Vercel deployment via mixed static + Python routing

## Features

- View a focus flight board
- Add new focused work flights
- Save the current flight plan in memory
- Reset to a demo simulation
- See a lightweight focus stability meter

## Local run

Create a virtualenv, then install dependencies:

```bash
pip install -r requirements.txt uvicorn
uvicorn api.index:app --reload
```

Then open `public/index.html` through a simple static server, or deploy to Vercel for the combined app experience.

## Deploy

```bash
vercel --prod --yes
```
