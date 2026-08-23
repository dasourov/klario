class TranslationService:
    async def translate_text(self, text: str, target_language: str) -> str:
        return f"[{target_language}] {text}"
