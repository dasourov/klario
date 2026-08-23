from typing import Type, TypeVar
from pydantic import BaseModel

T = TypeVar("T", bound=BaseModel)


class StructuredOutputService:
    async def extract_structured_data(self, text: str, schema_cls: Type[T]) -> T:
        pass
