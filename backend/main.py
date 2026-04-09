import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import question, evaluate

# Setup basic logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

app = FastAPI(title="AI Interview Prep Backend")

# Setup CORS for Frontend (React/Next.js typically runs on 3000)
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect Routers
app.include_router(question.router)
app.include_router(evaluate.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Interview Prep Backend"}

if __name__ == "__main__":
    import uvicorn
    logger.info("Starting the API on port 8000")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
