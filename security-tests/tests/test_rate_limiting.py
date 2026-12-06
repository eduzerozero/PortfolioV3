from concurrent.futures import ThreadPoolExecutor

import pytest
import requests

pytestmark = [
    pytest.mark.integration,
    pytest.mark.security,
    pytest.mark.rate_limit,
]


MAX_REQUESTS = 5
WINDOW_SECONDS = 60


def send_request(backend_url, payload):
    with requests.Session() as session:
        session.trust_env = False

        return session.post(
            backend_url,
            json=payload,
            timeout=10,
            allow_redirects=False,
        )


def test_rate_limit_concurrent_requests(backend_url, valid_payload):
    with ThreadPoolExecutor(max_workers=10) as executor:
        responses = list(
            executor.map(
                lambda _: send_request(backend_url, valid_payload.copy()),
                range(10),
            )
        )

    allowed = [response for response in responses if response.status_code == 503]

    blocked = [response for response in responses if response.status_code == 429]

    assert len(allowed) == MAX_REQUESTS
    assert len(blocked) == 5

    for response in blocked:
        assert response.json()["success"] is False

        retry_after = int(response.headers["Retry-After"])

        assert 1 <= retry_after <= WINDOW_SECONDS
