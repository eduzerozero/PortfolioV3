import pytest

pytestmark = [
    pytest.mark.integration,
    pytest.mark.validation,
    pytest.mark.security,
]


def test_get_method_rejected(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 405
    assert response.json()["success"] is False


def test_invalid_json_rejected(client, backend_url):
    response = client.post(
        backend_url,
        data="{invalid json",
        headers={"Content-Type": "application/json"},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False


def test_invalid_content_type_rejected(client, backend_url):
    response = client.post(
        backend_url,
        data="Test message",
        headers={"Content-Type": "text/plain"},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 415
    assert response.json()["success"] is False


def test_missing_fields_rejected(client, backend_url):
    response = client.post(
        backend_url,
        json={},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False


def test_invalid_email_rejected(client, backend_url, valid_payload):
    valid_payload["email"] = "invalid-email"

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False


@pytest.mark.parametrize(
    "field,value",
    [
        ("name", ["Test User"]),
        ("name", None),
        ("name", 123),
        ("email", ["test@example.com"]),
        ("email", None),
        ("email", True),
        ("message", {"text": "Test message"}),
        ("message", None),
        ("message", 123),
        ("website", ["example.com"]),
        ("website", None),
    ],
)
def test_invalid_field_types_rejected(client, backend_url, valid_payload, field, value):
    valid_payload[field] = value

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False


@pytest.mark.parametrize(
    "field,value",
    [
        ("name", "Test User\r\nBcc: test@example.com"),
        ("name", "Test\nUser"),
        ("name", "Test\x00User"),
        ("email", "test@example.com\r\nBcc: bot@example.com"),
    ],
)
def test_header_injection_rejected(client, backend_url, valid_payload, field, value):
    valid_payload[field] = value

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False


@pytest.mark.parametrize(
    "field,value",
    [
        ("name", ""),
        ("name", "A"),
        ("name", "A" * 101),
        ("name", "    "),
        ("message", ""),
        ("message", "Too short"),
        ("message", "A" * 2001),
        ("email", "A" * 255 + "@example.com"),
    ],
)
def test_invalid_field_lengths_rejected(
    client, backend_url, valid_payload, field, value
):
    valid_payload[field] = value

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 400
    assert response.json()["success"] is False


def test_php_request_size_limit(client, backend_url):
    response = client.post(
        backend_url,
        data="A" * 40000,
        headers={"Content-Type": "application/json"},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 413
    assert response.json()["success"] is False


def test_apache_request_size_limit(client, backend_url):
    response = client.post(
        backend_url,
        data="A" * 70000,
        headers={"Content-Type": "application/json"},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 413
    assert "Request too large" in response.text
