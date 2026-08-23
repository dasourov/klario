from typing import List


class EmbeddingService:
    async def generate_embedding(self, text: str) -> List[float]:
        return [0.0] * 1536
