from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import json
from pathlib import Path

app = FastAPI(title="Ecovalue API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_PATH = Path(__file__).parent / "data" / "washing_machines.json"

class Household(BaseModel):
    cycles_per_week: float = Field(gt=0, le=50)
    ownership_years: float = Field(gt=0, le=30)
    electricity_eur_kwh: float = Field(gt=0, le=5)
    water_eur_m3: float = Field(gt=0, le=20)

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.post("/api/recommendations")
def recommendations(household: Household):
    try:
        with DATA_PATH.open(encoding="utf-8") as file:
            machines = json.load(file)
    except (OSError, json.JSONDecodeError) as exc:
        raise HTTPException(500, "Could not load machine data") from exc

    cycles_per_year = household.cycles_per_week * 52.14
    ranked = []
    for machine in machines:
        kwh_cycle = machine["energy_kwh_per_100_cycles"] / 100
        water_m3_cycle = machine["water_liters_per_cycle"] / 1000
        annual_energy = cycles_per_year * kwh_cycle * household.electricity_eur_kwh
        annual_water = cycles_per_year * water_m3_cycle * household.water_eur_m3
        annual_running = annual_energy + annual_water
        lifetime_cost = machine["price_eur"] + annual_running * household.ownership_years

        ranked.append({
            **machine,
            "annual_running_cost_eur": round(annual_running, 2),
            "annual_energy_cost_eur": round(annual_energy, 2),
            "annual_water_cost_eur": round(annual_water, 2),
            "lifetime_cost_eur": round(lifetime_cost, 2),
        })

    ranked.sort(key=lambda item: (item["lifetime_cost_eur"], item["price_eur"]))
    top = ranked[:3]

    baseline = ranked[0]
    efficient = next((item for item in ranked[1:] if item["price_eur"] > baseline["price_eur"] and item["annual_running_cost_eur"] < baseline["annual_running_cost_eur"]), None)

    if efficient is None:
        efficient = ranked[-1]

    premium = efficient["price_eur"] - baseline["price_eur"]
    annual_saving = baseline["annual_running_cost_eur"] - efficient["annual_running_cost_eur"]

    if annual_saving > 0:
        breakeven_years = max(0, premium / annual_saving)
    else:
        breakeven_years = None

    chart = []
    for year in range(0, int(household.ownership_years) + 2):
        chart.append({
            "year": year,
            **{
                f"{item['brand']} {item['model']}".replace(" ", "_"): round(item["price_eur"] + item["annual_running_cost_eur"] * year, 2)
                for item in top
            },
        })

    return {
        "recommendations": top,
        "breakeven": {
            "higher_price_machine": efficient,
            "lower_price_machine": baseline,
            "years": round(breakeven_years, 1) if breakeven_years is not None else None,
            "within_ownership": bool(breakeven_years is not None and breakeven_years <= household.ownership_years),
        },
        "chart": chart,
        "assumptions": {
            "cycles_per_year": round(cycles_per_year, 1),
            "ownership_years": household.ownership_years,
            "electricity_eur_kwh": household.electricity_eur_kwh,
            "water_eur_m3": household.water_eur_m3,
        },
    }
