import json
import os
import random
from typing import Optional, List, Dict

DATASET_PATH = os.path.join(os.path.dirname(__file__), '..', 'dataset', 'dataset.json')

class DatasetService:
    def __init__(self):
        self.data = self._load_data()

    def _load_data(self) -> List[Dict]:
        if not os.path.exists(DATASET_PATH):
            return []
        with open(DATASET_PATH, 'r', encoding='utf-8') as file:
            try:
                return json.load(file)
            except json.JSONDecodeError:
                return []

    def get_questions_by_type(self, type_col: str) -> List[Dict]:
        return [item for item in self.data if item.get('type') == type_col]

    def get_random_question(self, type_col: str) -> Optional[Dict]:
        questions = self.get_questions_by_type(type_col)
        if not questions:
            return None
        return random.choice(questions)

    def get_correct_answer(self, question: str) -> Optional[str]:
        for item in self.data:
            if item.get('question') == question:
                return item.get('answer')
        return None

dataset_service = DatasetService()
