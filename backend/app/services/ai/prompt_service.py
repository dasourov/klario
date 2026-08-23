class PromptService:
    def get_document_summary_prompt(self, document_text: str) -> str:
        return f"Summarize the following document:\n\n{document_text}"
