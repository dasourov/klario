# Authentication Architecture & Security Documentation — Klario

This document provides a comprehensive specification of the production authentication system in Klario.

---

## 1. Overview

Klario's authentication backend is built on top of **FastAPI**, **SQLAlchemy 2.x (AsyncIO)**, **Alembic**, and **Neon PostgreSQL**. It strictly adheres to modern security standards:
- **No plaintext password storage**: Passwords are hashed using **Argon2id**.
- **No tokens in `localStorage`**: Authentication state relies on **secure HttpOnly cookies**.
- **Dual Token Architecture**: Short-lived JWT access tokens paired with long-lived, opaque, cryptographically random refresh tokens.
- **Session Revocation & Rotation**: Automatic refresh token rotation on every use with replay-attack detection.
- **Email Verification & Password Reset**: Single-use token hashes stored in database.

---

## 2. Database Schema

The authentication subsystem defines four database tables in PostgreSQL:

### `users`
- `id`: String(36) UUID primary key
- `email`: Normalized lowercase unique email address (indexed)
- `password_hash`: Argon2id hashed password string
- `full_name`: Optional user full name
- `is_active`: Boolean status flag (default `true`)
- `email_verified`: Boolean status flag (default `false`)
- `role`: Role permissions (`user`, `admin`)
- `created_at`, `updated_at`, `last_login_at`: Timezone-aware timestamps

### `sessions`
- `id`: String(36) UUID primary key
- `user_id`: Foreign key to `users.id` (`ON DELETE CASCADE`, indexed)
- `refresh_token_hash`: SHA-256 hash of the opaque refresh token (unique, indexed)
- `expires_at`: Timezone-aware expiration timestamp
- `revoked_at`: Timestamp when revoked (nullable)
- `created_at`, `updated_at`: Timezone-aware timestamps
- `user_agent`, `ip_address`: Audit metadata

### `email_verification_tokens`
- `id`: String(36) UUID primary key
- `user_id`: Foreign key to `users.id` (`ON DELETE CASCADE`, indexed)
- `token_hash`: SHA-256 hash of the verification token (unique, indexed)
- `expires_at`: Expiration timestamp (24 hours)
- `used_at`: Timestamp when token was consumed (nullable)
- `created_at`, `updated_at`: Timezone-aware timestamps

### `password_reset_tokens`
- `id`: String(36) UUID primary key
- `user_id`: Foreign key to `users.id` (`ON DELETE CASCADE`, indexed)
- `token_hash`: SHA-256 hash of the reset token (unique, indexed)
- `expires_at`: Expiration timestamp (60 minutes)
- `used_at`: Timestamp when token was consumed (nullable)
- `created_at`, `updated_at`: Timezone-aware timestamps

---

## 3. Key Workflows & Token Strategy

### Password Hashing (Argon2id)
Passwords are validated against minimum length (≥ 8 characters) and common compromise lists before being hashed using the **Argon2id** algorithm (`passlib` + `argon2-cffi`).

### JWT Access Tokens
- **Lifetime**: 15 minutes.
- **Location**: Delivered in HttpOnly cookie `access_token`.
- **Payload**: `sub` (User UUID), `token_type` ("access"), `exp`, `iat`, `jti`.

### Opaque Refresh Tokens & Rotation
- **Lifetime**: 7 days.
- **Location**: Delivered in HttpOnly cookie `refresh_token`.
- **Storage**: Only SHA-256 token hashes are stored in `sessions`.
- **Rotation**: On every `/api/v1/auth/refresh` request, the previous session is marked `revoked_at=now()`, and a fresh opaque token + session record are created.
- **Replay Protection**: If a previously revoked refresh token is presented, all active sessions for that user are immediately revoked to protect against session theft.

### Email Verification
1. User registers via `POST /api/v1/auth/register`.
2. Backend creates `email_verified=false` user and issues a single-use verification token.
3. User receives email link and calls `POST /api/v1/auth/verify-email`. Token hash is checked, `used_at` set, and `email_verified=true`.

### Password Reset
1. User submits email via `POST /api/v1/auth/forgot-password`.
2. Response is always generic: *"If an account exists with this email address, a password reset link has been sent."* (Prevents user enumeration attacks).
3. Reset link calls `POST /api/v1/auth/reset-password`.
4. Password is updated with Argon2id, reset token marked used, and **all existing active sessions for the user are revoked**.

---

## 4. Environment Variables

| Variable | Description | Default / Example |
|---|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection URI | `postgresql+asyncpg://user:pass@host/db?ssl=require` |
| `SECRET_KEY` | Strong secret for signing JWT access tokens | `super-secret-jwt-key-...` |
| `JWT_ALGORITHM` | JWT signing algorithm | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Access JWT validity in minutes | `15` |
| `REFRESH_TOKEN_EXPIRE_DAYS` | Refresh token validity in days | `7` |
| `COOKIE_SECURE` | Enable HTTPS-only cookies | `true` in production, `false` in dev |
| `COOKIE_SAMESITE` | SameSite cookie policy | `lax` |
| `FRONTEND_URL` | Allowed frontend origin for CORS and email links | `http://localhost:8081` |
| `EMAIL_PROVIDER` | Email provider backend (`console`, `resend`, `smtp`) | `console` |
| `EMAIL_PROVIDER_API_KEY` | Resend or SMTP API key | `re_123456789` |
| `EMAIL_FROM` | Sender email address | `noreply@klario.de` |

---

## 5. API Endpoints Reference

| HTTP Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | No | Register new account and send email verification link |
| `POST` | `/api/v1/auth/verify-email` | No | Verify email address using single-use token |
| `POST` | `/api/v1/auth/resend-verification` | No | Resend verification email |
| `POST` | `/api/v1/auth/login` | No | Authenticate credentials and set HttpOnly cookies |
| `GET` | `/api/v1/auth/me` | Yes (Access JWT) | Fetch authenticated user profile |
| `POST` | `/api/v1/auth/refresh` | Yes (Refresh Cookie) | Rotate refresh token & issue new access JWT |
| `POST` | `/api/v1/auth/logout` | Yes (Refresh Cookie) | Revoke current session & clear cookies |
| `POST` | `/api/v1/auth/logout-all` | Yes (Access JWT) | Revoke all active sessions for current user |
| `POST` | `/api/v1/auth/forgot-password` | No | Request password reset email |
| `POST` | `/api/v1/auth/reset-password` | No | Reset password using reset token |

---

## 6. How to Run Migrations & Tests

### Run Migrations
```bash
cd backend
alembic upgrade head
```

### Run Automated Test Suite
```bash
cd backend
python -m pytest tests/test_auth.py -v
```
