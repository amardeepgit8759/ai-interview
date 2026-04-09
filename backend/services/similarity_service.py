from sentence_transformers import SentenceTransformer, util
import warnings

# Suppress HuggingFace symmetric warning for cleaner logs
warnings.filterwarnings('ignore', module='sentence_transformers')

class SimilarityService:
    def __init__(self):
        # Load the model once globally when this module is imported.
        # This prevents reloading latency on every request.
        print("Loading sentence-transformers model...")
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        print("Model loaded successfully.")

    def compute_similarity_score(self, ground_truth: str, user_answer: str) -> float:
        if not ground_truth or not user_answer:
            return 0.0

        # Compute embeddings
        embedding1 = self.model.encode(ground_truth, convert_to_tensor=True)
        embedding2 = self.model.encode(user_answer, convert_to_tensor=True)

        # Compute cosine similarity
        cosine_score = util.cos_sim(embedding1, embedding2).item()
        
        # Convert similarity score (-1 to 1 theoretical, practically 0 to 1) 
        # to a 0–10 scale rating
        score_out_of_10 = max(0.0, min(10.0, cosine_score * 10))
        return round(score_out_of_10, 1)

similarity_service = SimilarityService()
