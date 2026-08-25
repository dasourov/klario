from app.core.exceptions import InvalidTokenException


def validate_password_strength(password: str) -> None:
    """Validate password rules: minimum length and basic quality checks."""
    if len(password) < 8:
        raise InvalidTokenException("Password must be at least 8 characters long.")

    common_passwords = {"password", "12345678", "qwertyuiop", "admin123", "klario123"}
    if password.lower() in common_passwords:
        raise InvalidTokenException("Password is too weak or common. Please choose a stronger password.")
