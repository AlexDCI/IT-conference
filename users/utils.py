# users/utils.py
import json, base64, time
from django.conf import settings
from django.core.signing import TimestampSigner, BadSignature, SignatureExpired

PASSWORD_RESET_SALT = "participant-password-reset-salt"
PASSWORD_RESET_TIMEOUT = 3600  # 1 час

def _urlsafe_b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode().rstrip("=")

def _urlsafe_b64decode(s: str) -> bytes:
    pad = "=" * (-len(s) % 4)
    return base64.urlsafe_b64decode(s + pad)

def generate_password_reset_token(email: str, ttl_seconds: int = PASSWORD_RESET_TIMEOUT) -> str:
    payload = {"email": email, "ts": int(time.time())}
    raw = json.dumps(payload, separators=(",", ":")).encode()
    b64 = _urlsafe_b64(raw)
    signer = TimestampSigner(key=settings.SECRET_KEY, salt=PASSWORD_RESET_SALT)
    return signer.sign(b64)  # строка без пробелов и слешей, годится для URL

def verify_password_reset_token(token: str, max_age: int = PASSWORD_RESET_TIMEOUT):
    signer = TimestampSigner(key=settings.SECRET_KEY, salt=PASSWORD_RESET_SALT)
    try:
        b64 = signer.unsign(token, max_age=max_age)
        payload = json.loads(_urlsafe_b64decode(b64))
        return payload.get("email")
    except (BadSignature, SignatureExpired, ValueError, json.JSONDecodeError):
        return None
