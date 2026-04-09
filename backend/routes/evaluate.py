from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.dataset_service import dataset_service
from services.similarity_service import similarity_service
from services.gemini_service import gemini_service

router = APIRouter()

class EvaluationRequest(BaseModel):
    question: str
    answer: str

@router.post("/evaluate")
async def evaluate_answer(request: EvaluationRequest):
    # 1. Get correct answer from dataset
    correct_answer = dataset_service.get_correct_answer(request.question)
    
    # If the exact question string isn't found in mock dataset, use a generic fallback for similarity scoring
    if not correct_answer:
        correct_answer = "This question isn't in the dataset, but a good answer covers the core concepts clearly."

    # 2. Compute similarity score (out of 10)
    score = similarity_service.compute_similarity_score(correct_answer, request.answer)

    # 3. Call Gemini API for feedback
    gemini_feedback = gemini_service.evaluate_with_gemini(request.question, request.answer)

    # 4. Construct output
    return {
        "score": score,
        "strengths": gemini_feedback.get("strengths", []),
        "weaknesses": gemini_feedback.get("weaknesses", []),
        "improved_answer": gemini_feedback.get("improved_answer", "")
    }
