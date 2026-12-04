from security_config import validate_backend_url

import pytest
import requests


def pytest_addoption(parser):
    parser.addoption(
        "--backend-url",
        action="store",
        default="http://127.0.0.1:8090/sendMail.php",
        help="URL of the local PHP development backend",
    )
    parser.addoption(
        "--run-rate-limit",
        action="store_true",
        default=False,
        help="Enable dedicated rate limiting tests",
    )

    parser.addoption(
        "--run-integration",
        action="store_true",
        default=False,
        help="Enable backend integration tests",
    )


def pytest_collection_modifyitems(config, items):
    run_integration = config.getoption("--run-integration")
    run_rate_limit = config.getoption("--run-rate-limit")

    for item in items:
        if "rate_limit" in item.keywords and not run_rate_limit:
            item.add_marker(
                pytest.mark.skip(reason="Rate limit tests require --run-rate-limit")
            )

        if "integration" in item.keywords and not run_integration:
            item.add_marker(
                pytest.mark.skip(reason="Integration tests require --run-integration")
            )


@pytest.fixture(scope="session")
def backend_url(pytestconfig):
    url = pytestconfig.getoption("--backend-url")

    try:
        return validate_backend_url(url)
    except ValueError as error:
        pytest.fail(str(error))


@pytest.fixture
def client():
    with requests.Session() as session:
        session.trust_env = False
        yield session


@pytest.fixture
def valid_payload():
    return {
        "name": "Security Test",
        "email": "test@example.com",
        "message": "Automated backend security test.",
        "website": "",
    }
