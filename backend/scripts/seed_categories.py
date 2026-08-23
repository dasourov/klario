import asyncio


async def seed_categories():
    """Seed initial document categories into the database"""
    print("Seeding document categories...")


if __name__ == "__main__":
    asyncio.run(seed_categories())
