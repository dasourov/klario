import asyncio


async def create_admin_user():
    """Create superadmin user account"""
    print("Creating admin user...")


if __name__ == "__main__":
    asyncio.run(create_admin_user())
