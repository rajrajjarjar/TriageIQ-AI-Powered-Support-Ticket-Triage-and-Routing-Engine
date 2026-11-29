# TriageIQ — Ticket Taxonomy

## Categories

| Category | Description | Example |
|----------|-------------|---------|
| `billing` | Charges, invoices, refunds, payment methods | "I was charged twice this month" |
| `bug` | Something is broken or behaving incorrectly | "The app crashes when uploading files" |
| `outage` | Service is completely down or unreachable | "API returning 503 for the past hour" |
| `account_access` | Login, password reset, account lockout, email change | "My account was locked" |
| `feature_request` | Request for new functionality | "Please add dark mode" |
| `general` | Questions, how-to, documentation, everything else | "Where is the API documentation?" |

## Priority Levels

| Priority | Meaning | SLA target | Examples |
|----------|---------|------------|----------|
| `P0` | Critical — widespread outage or data loss | Respond within 15 min | Full platform down, data corruption |
| `P1` | High — major feature broken for many users | Respond within 1 hour | Login broken, payments failing |
| `P2` | Medium — feature broken for some users, workaround exists | Respond within 4 hours | Search not loading, export broken |
| `P3` | Low — minor issue, question, or feature request | Respond within 24 hours | UI glitch, how-to question |

## Routing Rules (future)

| Category | Default team |
|----------|-------------|
| billing | Finance / Billing Support |
| bug | Engineering |
| outage | On-call / SRE |
| account_access | Account Support |
| feature_request | Product |
| general | General Support |
