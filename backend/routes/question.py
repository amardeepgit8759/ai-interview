from fastapi import APIRouter, HTTPException, Query
from services.dataset_service import dataset_service

router = APIRouter()

@router.get("/question")
async def get_question(type: str = Query(..., description="Topic type like DSA, HR, DBMS, OS")):
    question_data = dataset_service.get_random_question(type)
    if not question_data:
        raise HTTPException(status_code=404, detail=f"No questions found for type: {type}")
    
    return {
        "question": question_data["question"],
        "type": question_data["type"]
    }
