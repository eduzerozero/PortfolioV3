# Cyber Security Portfolio

[![Angular CI](https://github.com/eduzerozero/PortfolioV3/actions/workflows/angular-ci.yml/badge.svg?branch=feature%2Fcybersecurity-portfolio)](https://github.com/eduzerozero/PortfolioV3/actions/workflows/angular-ci.yml)
![Angular](https://img.shields.io/badge/Angular-22.3.0-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6)
![Node.js](https://img.shields.io/badge/Node.js-22-339933)
![Focus](https://img.shields.io/badge/Focus-Cybersecurity-8A2BE2)

## Overview

A personal portfolio showcasing my journey as a Cyber Security student, combining software development, network security, security monitoring and IT infrastructure.

The project demonstrates practical experience in modern web development, automated testing, dependency management and DevSecOps practices.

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
- Automated HTTP error handling tests
- Responsive layout
- Automated CI and dependency security checks

## Technology Stack

| Category | Technologies |
| --- | --- |
| Frontend | Angular, TypeScript, HTML, SCSS |
| Testing | Jasmine, Karma, ChromeHeadless |
| CI | GitHub Actions |
| Dependency Security | npm audit, Dependabot |
| Version Control | Git, GitHub |
| Infrastructure | Linux, Docker, Nginx, Raspberry Pi, Cloudflare |

## Security and DevSecOps

This project integrates security checks into the software development lifecycle.

The GitHub Actions workflow performs:

- Reproducible dependency installation using `npm ci`
- TypeScript compilation checks
- Automated unit tests
- Dependency vulnerability scanning
- Production build verification

The pipeline fails when moderate or higher severity dependency vulnerabilities are reported.

### Vulnerability Management

During the initial CI execution, a moderate severity vulnerability was detected in the transitive Terser dependency.

- Vulnerable version: 5.51.2
- Updated version: 5.51.4
- Advisory: GHSA-6jpm-p5cq-9q44
- Remediation: Dependency update and regression testing
- Result: Successful CI execution following remediation

Dependabot alerts and security updates are enabled. Scheduled dependency version updates are configured for npm and GitHub Actions and will become active once the configuration is integrated into the default branch.

## Automated Testing

The application currently includes 28 automated unit tests.

Contact form tests cover:

- Empty and invalid form submissions
- Email address validation
- Whitespace validation
- Privacy checkbox validation
- HTTP request payload verification
- Duplicate submission prevention
- Successful response handling
- Server error handling
- Form reset behavior

HTTP requests are mocked during testing. No actual emails are sent by the unit tests.

## Getting Started

### Prerequisites

- Node.js 22.23.5
- npm 11.0.0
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

Open `http://localhost:4200` in your browser.

### Production Build

```bash
npx ng build
```

### Run Unit Tests

```bash
npx ng test --watch=false --browsers=ChromeHeadless
```

### TypeScript Check

```bash
npx tsc --noEmit -p tsconfig.spec.json
```

### Security Audit

```bash
npm audit --audit-level=moderate
```

## Repository Structure

```text
PortfolioV3/
├── .github/
│   ├── workflows/
│   │   └── angular-ci.yml
│   └── dependabot.yml
├── portfoliov3/
│   ├── src/
│   ├── angular.json
│   ├── package.json
│   └── package-lock.json
└── README.md
```

## Roadmap

- [x] Angular framework modernization
- [x] Cybersecurity-focused redesign
- [x] Automated unit testing
- [x] Contact form frontend validation
- [x] GitHub Actions CI pipeline
- [x] Automated dependency security audits
- [x] Dependabot configuration
- [ ] Backend security hardening
- [ ] Spam protection and rate limiting
- [ ] Mobile layout verification
- [ ] HTTP security headers and Content Security Policy
- [ ] SEO improvements
- [ ] Production deployment

## Related Repositories

- [Wazuh SIEM Correlation](https://github.com/eduzerozero/wazuh-siem-correlation)
- [Python Network Scanner](https://github.com/eduzerozero/python-network-scanner)
- [Cyber Security Homelab](https://github.com/eduzerozero/cybersecurity-homelab)

## Author

Eduard Kammerzel

B.Sc. Cyber Security Student

Interested in Security Monitoring, Network Security, IT Infrastructure and Secure Software Development.

- [GitHub](https://github.com/eduzerozero)
- [LinkedIn](https://www.linkedin.com/in/eduard-kammerzel-877b77206/)