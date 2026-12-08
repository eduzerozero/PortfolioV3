import pytest

from security_config import validate_backend_url


@pytest.mark.parametrize(
    "url",
    [
        "http://127.0.0.1:8090/sendMail.php",
        "http://localhost:8090/sendMail.php",
    ],
)
def test_allowed_backend_urls(url):
    assert validate_backend_url(url) == url


@pytest.mark.parametrize(
    "url",
    [
        "https://example.com/sendMail.php",
        "http://192.168.178.162:8090/sendMail.php",
        "http://127.0.0.1:8082/sendMail.php",
        "http://127.0.0.1:80/sendMail.php",
        "https://127.0.0.1:8090/sendMail.php",
        "http://localhost.example.com:8090/sendMail.php",
        "http://localhost:8090/admin.php",
        "http://localhost:8090/sendMail.php?test=1",
        "http://localhost:8090/sendMail.php#test",
        "http://user:password@localhost:8090/sendMail.php",
        "ftp://localhost:8090/sendMail.php",
        "",
    ],
)
def test_untrusted_backend_urls_rejected(url):
    with pytest.raises(ValueError):
        validate_backend_url(url)


def test_client_disables_environment_proxies(client):
    assert client.trust_env is False


def test_default_payload_contains_empty_honeypot(valid_payload):
    assert valid_payload["website"] == ""


def test_default_payload_contains_required_fields(valid_payload):
    assert set(valid_payload) == {
        "name",
        "email",
        "message",
        "website",
    }
