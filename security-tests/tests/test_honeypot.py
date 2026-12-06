import pytest

pytestmark = [
    pytest.mark.integration,
    pytest.mark.security,
]


def test_empty_honeypot_allows_processing(client, backend_url, valid_payload):
    valid_payload["website"] = ""

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 503
    assert response.json()["success"] is False
    assert response.json()["error"] == "Mail service unavailable"


@pytest.mark.parametrize(
    "website",
    [
        "https://example.com",
        "spam",
        " ",
    ],
)
def test_filled_honeypot_returns_decoy_success(
    client, backend_url, valid_payload, website
):
    valid_payload["website"] = website

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 200
    assert response.json()["success"] is True


def test_missing_honeypot_backwards_compatibility(client, backend_url, valid_payload):
    valid_payload.pop("website")

    response = client.post(
        backend_url,
        json=valid_payload,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 503
    assert response.json()["success"] is False
    assert response.json()["error"] == "Mail service unavailable"
