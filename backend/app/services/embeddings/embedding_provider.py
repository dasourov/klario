from typing import List


class EmbeddingProvider:
    async def embed(self, text: str) -> List[float]:
        return [0.0] * 1536
