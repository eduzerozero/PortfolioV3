import pytest

pytestmark = [
    pytest.mark.integration,
    pytest.mark.security,
]


@pytest.mark.parametrize(
    "origin",
    [
        "http://localhost:4200",
        "http://127.0.0.1:4200",
        "https://portfoliov2.eduard-kammerzel.com",
    ],
)
def test_allowed_origin(client, backend_url, origin):
    response = client.options(
        backend_url,
        headers={
            "Origin": origin,
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type",
        },
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 204

    assert response.headers.get("Access-Control-Allow-Origin") == origin


@pytest.mark.parametrize(
    "origin",
    [
        "https://untrusted.example",
        "http://localhost:9999",
        "null",
        "https://portfoliov2.eduard-kammerzel.com.example.org",
    ],
)
def test_untrusted_origin_rejected(client, backend_url, origin):
    response = client.options(
        backend_url,
        headers={"Origin": origin},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 403
    assert response.json()["success"] is False
    assert "Access-Control-Allow-Origin" not in response.headers


def test_cors_without_origin(client, backend_url):
    response = client.get(
        backend_url,
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 405
    assert "Access-Control-Allow-Origin" not in response.headers


def test_cors_vary_header(client, backend_url):
    response = client.options(
        backend_url,
        headers={"Origin": "http://localhost:4200"},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 204

    vary = {
        value.strip().lower() for value in response.headers.get("Vary", "").split(",")
    }

    assert "origin" in vary


def test_cors_allowed_methods(client, backend_url):
    response = client.options(
        backend_url,
        headers={"Origin": "http://localhost:4200"},
        timeout=5,
        allow_redirects=False,
    )

    assert response.status_code == 204

    methods = {
        method.strip()
        for method in response.headers.get("Access-Control-Allow-Methods", "").split(
            ","
        )
    }

    assert methods == {"POST", "OPTIONS"}
