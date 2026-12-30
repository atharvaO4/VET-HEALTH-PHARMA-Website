import base64
import hashlib
import hmac
import json
import time

from app.core.config import settings


def _b64encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _b64decode(data: str) -> bytes:
    padding = "=" * (-len(data) % 4)
    return base64.urlsafe_b64decode(data + padding)


def create_access_token(username: str) -> str:
    """Create an HMAC-SHA256 signed bearer token for the given username."""
    header = _b64encode(json.dumps({"alg": "HS256", "typ": "JWT"}, separators=(",", ":")).encode())
    now = int(time.time())
    payload = _b64encode(
        json.dumps(
            {
                "sub": username,
                "iat": now,
                "exp": now + settings.AUTH_TOKEN_TTL_SECONDS,
            },
            separators=(",", ":"),
        ).encode()
    )
    signing_input = f"{header}.{payload}".encode("ascii")
    signature = hmac.new(
        settings.AUTH_SECRET_KEY.encode("utf-8"), signing_input, hashlib.sha256
    ).digest()
    return f"{header}.{payload}.{_b64encode(signature)}"


def verify_access_token(token: str) -> str | None:
    """Verify an HMAC-SHA256 signed bearer token and return its subject, or None."""
    parts = token.split(".")
    if len(parts) != 3:
        return None
    header_b64, payload_b64, signature_b64 = parts
    signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
    expected_sig = hmac.new(
        settings.AUTH_SECRET_KEY.encode("utf-8"), signing_input, hashlib.sha256
    ).digest()
    try:
        provided_sig = _b64decode(signature_b64)
    except Exception:
        return None
    if not hmac.compare_digest(expected_sig, provided_sig):
        return None
    try:
        payload = json.loads(_b64decode(payload_b64))
    except Exception:
        return None
    if not isinstance(payload, dict):
        return None
    exp = payload.get("exp")
    sub = payload.get("sub")
    if not isinstance(exp, int) or exp < int(time.time()):
        return None
    if not isinstance(sub, str) or not sub:
        return None
    return sub


def verify_admin_credentials(username: str, password: str) -> bool:
    """Constant-time check of admin username and password."""
    user_ok = hmac.compare_digest(username.strip(), settings.ADMIN_USERNAME)
    pass_ok = hmac.compare_digest(password, settings.ADMIN_PASSWORD)
    return user_ok and pass_ok
