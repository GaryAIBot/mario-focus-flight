from copy import deepcopy
from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import List

app = FastAPI(title="Mario Focus Flight")

DEFAULT_SIMULATION = {
    "pilot": "Mario",
    "mode": "Focus Flight",
    "mission": "Stay locked in for the next meaningful stretch instead of context switching.",
    "encouragement": "You do not need to do everything. Just keep this flight stable until the next checkpoint.",
    "destination": "Deep Work Window",
    "flights": [
        {
            "id": 1,
            "time": "09:00",
            "flightCode": "MF-101",
            "route": "Inbox to Priority Runway",
            "altitude": "12,000 ft",
            "focusTarget": "Choose the one task that makes the day easier",
            "distractionRisk": "Slack and shiny side quests",
            "status": "🟢 Cleared for takeoff"
        },
        {
            "id": 2,
            "time": "10:30",
            "flightCode": "MF-202",
            "route": "Priority Runway to Build Zone",
            "altitude": "28,000 ft",
            "focusTarget": "Work uninterrupted for one concentrated sprint",
            "distractionRisk": "Switching tabs when the work gets uncomfortable",
            "status": "✈️ Cruising"
        },
        {
            "id": 3,
            "time": "12:00",
            "flightCode": "MF-303",
            "route": "Build Zone to Review Tower",
            "altitude": "18,000 ft",
            "focusTarget": "Check progress and decide the next clean move",
            "distractionRisk": "Drifting into low-value cleanup",
            "status": "🛬 Approach"
        }
    ]
}

simulation_store = deepcopy(DEFAULT_SIMULATION)


class Flight(BaseModel):
    id: int
    time: str = Field(..., min_length=1)
    flightCode: str = Field(..., min_length=1)
    route: str = Field(..., min_length=1)
    altitude: str = Field(..., min_length=1)
    focusTarget: str = Field(..., min_length=1)
    distractionRisk: str = Field(..., min_length=1)
    status: str = ""


class SimulationPayload(BaseModel):
    pilot: str = "Mario"
    mode: str = "Focus Flight"
    mission: str = ""
    encouragement: str = ""
    destination: str = ""
    flights: List[Flight] = []


@app.get("/api/simulation")
def get_simulation():
    return simulation_store


@app.post("/api/simulation")
def save_simulation(payload: SimulationPayload):
    global simulation_store
    simulation_store = payload.model_dump()
    return {"ok": True, "simulation": simulation_store}


@app.post("/api/simulation/reset")
def reset_simulation():
    global simulation_store
    simulation_store = deepcopy(DEFAULT_SIMULATION)
    return {"ok": True, "simulation": simulation_store}
