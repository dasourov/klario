import asyncio


async def cleanup_expired_tokens():
    """Purge expired sessions and verification tokens"""
    print("Cleaning up expired tokens...")


if __name__ == "__main__":
    asyncio.run(cleanup_expired_tokens())
