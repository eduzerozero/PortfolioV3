# Production Deployment

## Overview

Portfolio V3 is hosted on a Raspberry Pi using Docker Compose,
Nginx, Apache, PHP and Cloudflare Tunnel.

The production deployment was successfully completed on
December 9, 2026.

## Architecture

```mermaid
flowchart TD
    A[Internet] -->|HTTPS| B[Cloudflare]
    B --> C[Cloudflare Tunnel]
    C --> D[Nginx / Angular]
    D -->|Private Docker Network| E[PHP Backend]
    E -->|SMTP / STARTTLS| F[Mail Provider]
```

## Security Controls

- Network segmentation between frontend and backend
- No published backend ports
- Restricted trusted proxy configuration
- Client IP forwarding
- Server-side input validation
- Request body size restrictions
- Rate limiting
- Honeypot spam protection
- HTTP security headers
- Non-root backend execution
- Read-only backend filesystem
- Dropped Linux capabilities
- No-new-privileges protection
- Container resource limits
- Pinned container image digests
- SMTP credentials stored outside version control

## Secrets Management

SMTP credentials are provided through a separate environment file.

The repository contains only placeholder values.
Production credentials, tunnel tokens, private keys and
personal log data must never be committed.

## Deployment Verification

| Verification | Result |
| --- | --- |
| Angular production build | Passed |
| Angular unit tests | 37 passed |
| Dependency audit | No vulnerabilities reported at release testing |
| Nginx configuration validation | Passed |
| Apache configuration validation | Passed |
| Local reverse proxy communication | Passed |
| Public HTTPS access | Passed |
| Client IP forwarding | Passed |
| Production contact form | Passed |
| Email delivery | Confirmed |

## Operational Security

Dependency updates, container image reviews, log monitoring
and periodic security assessments remain ongoing maintenance tasks.

Automated backend integration tests are intended for isolated,
authorized development environments.

## Deployment Platform

- Raspberry Pi
- Debian Linux
- Docker and Docker Compose
- Nginx
- Apache and PHP 8.3
- PHPMailer
- Cloudflare Tunnel
