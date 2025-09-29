# main.py
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from app.recommender import Recommender
import os

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'internships.csv')
DATA_PATH = os.path.abspath(DATA_PATH)

app = FastAPI(title="Internship Recommender")

class Req(BaseModel):
    profile: str
    top_k: int = 5

# load recommender once
recommender = Recommender(DATA_PATH)

@app.post("/recommend")
def recommend(request: Req):
    results = recommender.recommend(request.profile, request.top_k)
    out = []
    for idx, score in results:
        job = recommender.get_job(idx)
        job['score'] = round(score, 4)
        out.append(job)
    return {"results": out}
