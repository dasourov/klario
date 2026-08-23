from typing import List


class ContextService:
    def assemble_context(self, chunks: List[dict]) -> str:
        return "\n\n".join([chunk.get("content", "") for chunk in chunks])
