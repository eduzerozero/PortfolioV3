# Cyber Security Portfolio

[![Angular CI](https://github.com/eduzerozero/PortfolioV3/actions/workflows/angular-ci.yml/badge.svg?branch=feature%2Fcybersecurity-portfolio)](https://github.com/eduzerozero/PortfolioV3/actions/workflows/angular-ci.yml)
[![Python Security CI](https://github.com/eduzerozero/PortfolioV3/actions/workflows/python-security-ci.yml/badge.svg?branch=feature%2Fcybersecurity-portfolio)](https://github.com/eduzerozero/PortfolioV3/actions/workflows/python-security-ci.yml)

![Angular](https://img.shields.io/badge/Angular-22.3.0-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6)
![Node.js](https://img.shields.io/badge/Node.js-22-339933)
![Python](https://img.shields.io/badge/Python-3.12-3776AB)
![Focus](https://img.shields.io/badge/Focus-Cybersecurity-8A2BE2)

## Overview

A personal portfolio showcasing my journey as a Cyber Security student,
combining software development, network security, security monitoring
and IT infrastructure.

The project demonstrates practical experience in secure software
development, automated security testing, vulnerability management,
container hardening and DevSecOps practices.

## Featured Projects

| Project | Focus |
| --- | --- |
| Wazuh SIEM | Security monitoring, detection engineering and event correlation |
| Python Network Scanner | TCP port scanning, multithreading and automated testing |
| Cyber Security Homelab | Linux, Docker, networking and infrastructure security |
| OWASP Juice Shop | Web application security and vulnerability analysis |

## Features

- Cybersecurity-focused portfolio design
- German and English language support
- Cybersecurity and software development project showcase
- Contact form with client-side input validation
- Honeypot spam protection in development
- Strict JSON response validation
- HTTP request timeout and error handling
- Responsive layout
- Automated security testing
- CI pipelines and dependency security checks

## Technology Stack

| Category | Technologies |
| --- | --- |
| Frontend | Angular, TypeScript, HTML, SCSS |
| Backend | PHP, Apache, PHPMailer |
| Frontend Testing | Jasmine, Karma, ChromeHeadless |
| Security Testing | Python, pytest, requests |
| CI | GitHub Actions |
| Dependency Security | npm audit, pip-audit, Dependabot |
| Container Security | Docker, Docker Compose, Trivy |
| Version Control | Git, GitHub |
| Infrastructure | Linux, Nginx, Raspberry Pi, Cloudflare |

## Security and DevSecOps

### Angular CI

- Reproducible dependency installation using npm ci
- TypeScript compilation checks
- Automated Angular unit tests
- Dependency vulnerability scanning
- Production build verification

The Angular pipeline fails when moderate or higher severity
dependency vulnerabilities are reported.

### Python Security CI

- Python dependency installation
- Dependency consistency checks
- Automated test collection
- Local framework unit tests
- Dependency vulnerability scanning using pip-audit

Backend integration tests require explicit activation and are
excluded from standard CI execution.

The first Python CI execution is pending.

### Vulnerability Management

During the initial Angular CI execution, a moderate severity
vulnerability was detected in the transitive Terser dependency.

- Vulnerable version: 5.51.2
- Updated version: 5.51.4
- Advisory: GHSA-6jpm-p5cq-9q44
- Remediation: Dependency update and regression testing
- Result: Successful CI execution following remediation

The latest local npm audit and Python requirements audit reported
no known vulnerabilities.

Dependabot is configured for npm, pip and GitHub Actions.
Scheduled version updates require integration into the default branch.

## Automated Testing

| Test Category | Test Cases | Status |
| --- | ---: | --- |
| Angular Unit Tests | 32 | Passed locally |
| Python Framework Unit Tests | 17 | Passed locally |
| Input and Request Validation | 30 | Integration pending |
| HTTP Security Headers | 8 | Integration pending |
| CORS Security | 10 | Integration pending |
| Honeypot Detection | 5 | Integration pending |
| Rate Limiting and Concurrency | 1 | Integration pending |
| **Total** | **103** | **49 passed locally** |

Frontend HTTP requests are mocked during unit testing.
No actual emails are sent by the frontend unit tests.

See the [Security Test Suite Documentation](security-tests/README.md)
for installation, usage and safety requirements.

## Backend Security Hardening

A separate Docker-based PHP development environment is used
to implement and validate security controls before deployment.

Implemented development controls include:

- Strict server-side input validation
- Request size restrictions
- Generic error responses
- PHP and Apache security configuration
- Honeypot spam detection
- Security event logging
- Non-root container execution
- Read-only container filesystem
- Dropped Linux capabilities
- No-new-privileges protection
- CPU, memory and process limits
- Pinned container base image digests
- Composer dependency locking
- Container vulnerability scanning

Rate limiting has been implemented as a standalone PHP component.
Backend integration and further verification are pending.

The hardened development backend has not yet been deployed
to production.

## Getting Started

### Prerequisites

- Node.js 22.23.5
- npm 11.0.0
- Python 3.12 for security testing
- Git

### Installation

```bash
git clone https://github.com/eduzerozero/PortfolioV3.git
cd PortfolioV3
git checkout feature/cybersecurity-portfolio
cd portfoliov3
npm ci
```

### Development Server

```bash
npx ng serve
```

Open http://localhost:4200 in your browser.

### Production Build

```bash
npx ng build
```

### Angular Unit Tests

```bash
npx ng test --watch=false --browsers=ChromeHeadless
```

### TypeScript Check

```bash
npx tsc --noEmit -p tsconfig.spec.json
```

### Angular Security Audit

```bash
npm audit --audit-level=moderate
```

### Python Security Tests

From the repository root:

```powershell
cd security-tests
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest -m "not integration"
```

Integration tests must only be executed against the authorized,
isolated development backend.

## Repository Structure

```text
PortfolioV3/
|-- .github/
|   |-- workflows/
|   |   |-- angular-ci.yml
|   |   `-- python-security-ci.yml
|   `-- dependabot.yml
|-- portfoliov3/
|   |-- src/
|   |-- angular.json
|   |-- package.json
|   |-- package-lock.json
|   `-- proxy.conf.json
|-- security-tests/
|   |-- tests/
|   |   |-- test_config.py
|   |   |-- test_validation.py
|   |   |-- test_headers.py
|   |   |-- test_cors.py
|   |   |-- test_honeypot.py
|   |   `-- test_rate_limiting.py
|   |-- security_config.py
|   |-- conftest.py
|   |-- pytest.ini
|   |-- requirements.txt
|   |-- .gitignore
|   `-- README.md
`-- README.md
```

## Roadmap

- [x] Angular framework modernization
- [x] Cybersecurity-focused redesign
- [x] Contact form frontend validation
- [x] Angular unit testing
- [x] Angular CI pipeline
- [x] Automated npm dependency security audits
- [x] Backend input validation hardening
- [x] Container runtime hardening
- [x] Honeypot spam protection in development
- [x] Python security test framework
- [x] Local Python framework unit tests
- [x] Prepare backend integration tests
- [ ] Verify Python CI pipeline
- [ ] Complete rate limiter integration
- [ ] Execute backend integration tests
- [ ] Verify trusted client IP handling
- [ ] Complete SMTP integration testing
- [ ] Review remaining container vulnerability findings
- [ ] Mobile layout verification
- [ ] Frontend HTTP security headers and Content Security Policy
- [ ] SEO improvements
- [ ] Production deployment

## Related Repositories

- [Wazuh SIEM Correlation](https://github.com/eduzerozero/wazuh-siem-correlation)
- [Python Network Scanner](https://github.com/eduzerozero/python-network-scanner)
- [Cyber Security Homelab](https://github.com/eduzerozero/cybersecurity-homelab)

## Author

Eduard Kammerzel

B.Sc. Cyber Security Student

Interested in Security Monitoring, Network Security,
IT Infrastructure and Secure Software Development.

- [GitHub](https://github.com/eduzerozero)
- [LinkedIn](https://www.linkedin.com/in/eduard-kammerzel-877b77206/)
