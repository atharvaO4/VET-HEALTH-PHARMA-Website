import logging
import smtplib
from email.message import EmailMessage

from app.core.config import settings

logger = logging.getLogger(__name__)


def send_enquiry_notification(
    *,
    name: str,
    email: str,
    phone: str,
    company: str,
    enquiry_type: str,
    subject: str,
    message: str,
) -> bool:
    """Send an email notification for a newly submitted enquiry.

    Returns True if the email was sent, False if SMTP is not configured or sending failed.
    """
    recipient = settings.ENQUIRY_NOTIFICATION_EMAIL.strip()
    if not recipient or not settings.SMTP_HOST.strip():
        logger.info(
            "Enquiry notification skipped (SMTP not configured). Recipient=%s, From=%s, Type=%s",
            recipient,
            email,
            enquiry_type,
        )
        return False

    sender = settings.SMTP_FROM_EMAIL.strip() or settings.SMTP_USER.strip() or recipient
    msg = EmailMessage()
    msg["Subject"] = f"New VetHealth Pharma Enquiry: {enquiry_type} - {subject or name}"
    msg["From"] = sender
    msg["To"] = recipient
    msg["Reply-To"] = email
    msg.set_content(
        "\n".join(
            [
                "A new enquiry has been submitted on the VetHealth Pharma website.",
                "",
                f"Name: {name}",
                f"Email: {email}",
                f"Phone: {phone or 'Not provided'}",
                f"Company: {company or 'Not provided'}",
                f"Enquiry Type: {enquiry_type}",
                f"Subject: {subject or 'Not provided'}",
                "",
                "Message:",
                message,
            ]
        )
    )

    try:
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
            if settings.SMTP_USE_TLS:
                server.starttls()
            if settings.SMTP_USER and settings.SMTP_PASSWORD:
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(msg)
        logger.info("Enquiry notification sent to %s", recipient)
        return True
    except Exception:
        logger.exception("Failed to send enquiry notification to %s", recipient)
        return False
