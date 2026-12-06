from urllib.parse import urlsplit

ALLOWED_BACKEND_URLS = frozenset(
    {
        "http://127.0.0.1:8090/sendMail.php",
        "http://localhost:8090/sendMail.php",
    }
)


def validate_backend_url(url: str) -> str:
    if url not in ALLOWED_BACKEND_URLS:
        raise ValueError("Only the local development backend is permitted.")

    return url
