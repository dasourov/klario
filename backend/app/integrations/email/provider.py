import asyncio
import logging
import smtplib
from abc import ABC, abstractmethod
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import httpx

from app.core.config import settings

logger = logging.getLogger("klario.email")


class EmailProvider(ABC):
    @abstractmethod
    async def send_verification_email(self, to_email: str, token: str) -> bool:
        """Send email verification link / code."""
        pass

    @abstractmethod
    async def send_password_reset_email(self, to_email: str, token: str) -> bool:
        """Send password reset link / code."""
        pass


class ConsoleEmailProvider(EmailProvider):
    """Development/Testing provider that logs verification code clearly in the backend console."""

    async def send_verification_email(self, to_email: str, token: str) -> bool:
        print("\n" + "=" * 70)
        print(f"  📩 [ACCOUNT ACTIVATION CODE] To: {to_email}")
        print(f"  🔑 6-Digit Verification Code: >>> {token} <<<")
        print("=" * 70 + "\n")
        logger.info(f"[CONSOLE EMAIL] Verification code sent to {to_email}: {token}")
        return True

    async def send_password_reset_email(self, to_email: str, token: str) -> bool:
        reset_link = f"{settings.FRONTEND_URL}/forgot-password?token={token}"
        print("\n" + "=" * 70)
        print(f"  🔑 [PASSWORD RESET] To: {to_email}")
        print(f"  🔑 Code / Token: {token}")
        print(f"  🔗 Link: {reset_link}")
        print("=" * 70 + "\n")
        logger.info(f"[CONSOLE EMAIL] Password reset sent to {to_email}: {token}")
        return True


class ResendEmailProvider(EmailProvider):
    """Production provider integration using Resend API (https://resend.com)."""

    def __init__(self, api_key: str, from_email: str):
        self.api_key = api_key
        self.from_email = from_email
        self.api_url = "https://api.resend.com/emails"

    async def send_verification_email(self, to_email: str, token: str) -> bool:
        html_content = f"""
        <div style="font-family: 'Segoe UI', Helvetica, Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
            <div style="text-align: center; margin-bottom: 20px;">
                <h1 style="color: #2563eb; margin: 0; font-size: 24px;">Klario</h1>
                <p style="color: #64748b; font-size: 14px; margin-top: 4px;">Document Navigator & AI Assistant</p>
            </div>
            <h2 style="color: #0f172a; font-size: 18px; margin-bottom: 8px;">Verify Your Email Address 👋</h2>
            <p style="color: #334155; font-size: 14px; line-height: 20px;">Use the 6-digit verification code below to activate your account:</p>
            <div style="background-color: #f1f5f9; padding: 18px; border-radius: 12px; text-align: center; margin: 20px 0;">
                <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #2563eb;">{token}</span>
            </div>
            <p style="color: #94a3b8; font-size: 12px; text-align: center; margin-top: 20px;">This code will expire in 24 hours. If you did not request this, please ignore this email.</p>
        </div>
        """
        return await self._send(to_email, f"Your Klario Verification Code: {token} 🔑", html_content)

    async def send_password_reset_email(self, to_email: str, token: str) -> bool:
        reset_link = f"{settings.FRONTEND_URL}/forgot-password?token={token}"
        html_content = f"""
        <div style="font-family: 'Segoe UI', Helvetica, Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
            <h2 style="color: #2563eb;">Password Reset Request 🔒</h2>
            <p style="color: #334155; font-size: 14px;">Use the token below to reset your Klario password:</p>
            <div style="background-color: #f1f5f9; padding: 14px; border-radius: 10px; text-align: center; margin: 16px 0;">
                <span style="font-size: 20px; font-weight: 700; color: #0f172a;">{token}</span>
            </div>
            <p style="color: #64748b; font-size: 13px;">Or click the link: <a href="{reset_link}">{reset_link}</a></p>
        </div>
        """
        return await self._send(to_email, "Reset your Klario Password 🔑", html_content)

    async def _send(self, to_email: str, subject: str, html: str) -> bool:
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        payload = {
            "from": self.from_email,
            "to": [to_email],
            "subject": subject,
            "html": html,
        }
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(self.api_url, json=payload, headers=headers, timeout=10.0)
                if response.status_code in (200, 201, 202):
                    logger.info(f"Successfully sent email to {to_email} via Resend")
                    return True
                else:
                    logger.error(f"Resend email error {response.status_code}: {response.text}")
                    return False
        except Exception as e:
            logger.error(f"Failed to send email via Resend: {str(e)}")
            return False


class SMTPEmailProvider(EmailProvider):
    """SMTP Email Provider for standard mail servers."""

    async def send_verification_email(self, to_email: str, token: str) -> bool:
        html = f"<h2>Verify your Klario Account</h2><p>Your 6-Digit Code is: <strong style='font-size:24px;'>{token}</strong></p>"
        return await self._send_smtp(to_email, f"Your Verification Code: {token}", html)

    async def send_password_reset_email(self, to_email: str, token: str) -> bool:
        reset_link = f"{settings.FRONTEND_URL}/forgot-password?token={token}"
        html = f"<h2>Reset your Klario Password</h2><p>Token: <strong>{token}</strong></p><p>Link: <a href='{reset_link}'>{reset_link}</a></p>"
        return await self._send_smtp(to_email, "Reset your Klario Password", html)

    async def _send_smtp(self, to_email: str, subject: str, html_body: str) -> bool:
        def sync_send():
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = settings.EMAIL_FROM
            msg["To"] = to_email
            msg.attach(MIMEText(html_body, "html"))

            with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
                if settings.SMTP_TLS:
                    server.starttls()
                if settings.SMTP_USER and settings.SMTP_PASSWORD:
                    server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
                server.sendmail(settings.EMAIL_FROM, [to_email], msg.as_string())

        try:
            await asyncio.to_thread(sync_send)
            logger.info(f"Successfully sent email to {to_email} via SMTP")
            return True
        except Exception as e:
            logger.error(f"Failed to send email via SMTP: {str(e)}")
            return False


def get_email_provider() -> EmailProvider:
    """Factory to return configured EmailProvider instance."""
    provider_name = settings.EMAIL_PROVIDER.lower()
    if provider_name == "resend" and settings.EMAIL_PROVIDER_API_KEY:
        return ResendEmailProvider(
            api_key=settings.EMAIL_PROVIDER_API_KEY,
            from_email=settings.EMAIL_FROM,
        )
    elif provider_name == "smtp" and settings.SMTP_HOST:
        return SMTPEmailProvider()

    return ConsoleEmailProvider()
