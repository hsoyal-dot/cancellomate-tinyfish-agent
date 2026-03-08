import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from tinyfish import TinyFish

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# TinyFish uses TINYFISH_API_KEY from the environment automatically
client = TinyFish()

class AgentRequest(BaseModel):
    url: str
    goal: str

@app.post("/api/cancel")
async def run_cancellation_agent(request: AgentRequest):
    try:
        if not os.environ.get("TINYFISH_API_KEY"):
            raise HTTPException(status_code=500, detail="Missing TINYFISH_API_KEY")

        response = client.agent.run(
            goal=request.goal,
            url=request.url,
        )
        return {"status": "success", "result": response.result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
