from abc import ABC, abstractmethod


class BaseOCRProvider(ABC):
    @abstractmethod
    async def process_image(self, image_bytes: bytes) -> str:
        pass
