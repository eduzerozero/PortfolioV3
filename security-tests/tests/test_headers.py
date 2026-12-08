import pytest

pytestmark = [
    pytest.mark.integration,
    pytest.mark.security,
]


def test_content_type_options(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert response.headers.get("X-Content-Type-Options") == "nosniff"


def test_cache_control(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert "no-store" in response.headers.get("Cache-Control", "").lower()


def test_json_content_type(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert (
        response.headers.get("Content-Type", "").lower().startswith("application/json")
    )


def test_php_version_not_disclosed(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert "X-Powered-By" not in response.headers


def test_apache_version_not_disclosed(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert response.headers.get("Server") == "Apache"


def test_allowed_http_methods(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 405

    allowed = {
        method.strip() for method in response.headers.get("Allow", "").split(",")
    }

    assert allowed == {"POST", "OPTIONS"}


def test_no_information_disclosure(client, backend_url, valid_payload):
    valid_payload["name"] = ["Invalid name"]

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False

    forbidden_patterns = [
        "fatal error",
        "stack trace",
        "typeerror",
        "warning:",
        "/var/www/html",
        "/opt/php-deps",
        "phpmailer",
    ]

    response_body = response.text.lower()

    for pattern in forbidden_patterns:
        assert (
            pattern not in response_body
        ), f"Information disclosure detected: {pattern}"


def test_trace_method_disabled(client, backend_url):
    response = client.request(
        "TRACE",
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 405
