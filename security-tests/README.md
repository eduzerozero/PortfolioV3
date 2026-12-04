# Backend Security Test Suite

## Overview

An automated security testing suite for the PHP contact backend of my cybersecurity portfolio.

The project focuses on security regression testing, input validation, HTTP security controls, spam prevention and rate limiting.

## Technologies

- Python 3.12
- pytest
- requests
- Git and GitHub
- Docker-based PHP development environment

## Test Coverage

| Category | Test Cases |
|---|---:|
| Input and Request Validation | 30 |
| HTTP Security Headers | 8 |
| CORS Security | 10 |
| Honeypot Detection | 5 |
| Rate Limiting and Concurrency | 1 |
| Framework Unit Tests | 17 |
| **Total** | **71** |

## Security Controls

- HTTP method validation
- JSON and content-type validation
- Input type and length validation
- Header injection prevention
- Request size limits
- Information disclosure prevention
- CORS origin allowlisting
- Honeypot spam protection
- Rate limiting and concurrent request handling

## Installation

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
python -m pip install -r requirements.txt
```

## Usage

Run local unit tests:

```bash
python -m pytest -m "not integration"
```

List all available tests:

```bash
python -m pytest --collect-only
```

Run integration tests against the isolated V12 development backend:

```bash
python -m pytest --run-integration -m "integration and not rate_limit"
```

Run dedicated rate limiting tests against the future V13 development backend:

```bash
python -m pytest --run-integration --run-rate-limit -m rate_limit
```

Rate limiting tests require an empty rate limiting state and a development backend without SMTP credentials.

## Safety Controls

- Integration tests are disabled by default.
- Rate limiting tests require explicit activation.
- Backend URLs are restricted to approved local development endpoints.
- Environment proxy configuration is disabled.
- HTTP redirects are not followed.
- Network requests use explicit timeouts.

These tests are intended exclusively for authorized and isolated development environments. Verify that the expected development container is listening on port 8090 before enabling integration tests.

## Current Status

- 17 local unit tests passed.
- 53 backend integration tests prepared.
- 1 rate limiting and concurrency test prepared.
- Integration test execution is pending.

## Roadmap

- Validate all backend integration tests.
- Complete rate limiter integration.
- Add rate limit expiration tests.
- Verify honeypot events through backend logs.
- Integrate automated tests into CI.
- Generate security test reports.