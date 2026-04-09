import json
import google.generativeai as genai
from utils.config import config

class GeminiService:
    def __init__(self):
        if config.GEMINI_API_KEY and config.GEMINI_API_KEY != "your_api_key_here":
            genai.configure(api_key=config.GEMINI_API_KEY)
            self.model = genai.GenerativeModel('gemini-1.5-flash')
        else:
            self.model = None

    def evaluate_with_gemini(self, question: str, answer: str) -> dict:
        fallback_response = {
            "strengths": ["Clear attempt to answer the question."],
            "weaknesses": ["Lack of depth.", "API key missing or invalid configuration."],
            "improved_answer": "Please configure a valid GEMINI_API_KEY in the .env file to generate comprehensive feedback."
        }

        if not self.model:
            return fallback_response

        prompt = f"""
Evaluate this interview answer.

Question: {question}
Answer: {answer}

Provide constructive feedback. Follow this JSON format strictly:
{{
  "strengths": ["strength 1", "strength 2"],
  "weaknesses": ["weakness 1", "weakness 2"],
  "improved_answer": "A well-structured and comprehensive answer."
}}

Return ONLY valid JSON.
"""
        try:
            response = self.model.generate_content(prompt)
            # Remove markdown syntax if Gemini wraps it
            raw_text = response.text.strip()
            if raw_text.startswith("```json"):
                raw_text = raw_text[7:]
            if raw_text.endswith("```"):
                raw_text = raw_text[:-3]
            
            return json.loads(raw_text.strip())
        except Exception as e:
            print(f"Gemini API Error: {e}")
            return fallback_response

gemini_service = GeminiService()
