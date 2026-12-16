# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers filling identity and access management roles (identity administrator, IAM analyst, IAM engineer) centered on Microsoft Entra ID and Microsoft 365.

- **Recruiters** screen fast: role fit, location and availability, headline numbers, resume.
- **Hiring managers and technical interviewers** read in depth: the experience bullets, the client automation work, and the side-project case studies, to judge how Andy thinks and builds.

## Product Purpose

jasanchez.net is Andy Sanchez's career portfolio. It presents him as an IAM practitioner who manages who can get into what across many tenants and automates the repetitive parts, and moves a qualified visitor toward a conversation.

Success, in any of these forms:
- a contact form message or email to hello@jasanchez.net
- a resume download (resume.pdf)
- a click through to LinkedIn or GitHub
- ultimately, an interview booked

## Positioning

Hands-on identity work at MSP scale: Andy runs identity lifecycle, Conditional Access and MFA across 30+ client Microsoft 365 tenants on a small team, contains compromised identities and enforces least privilege, and builds client automations himself (HR-to-Entra provisioning, a ServiceTitan sales dashboard, automated BSOD triage, a cloud fax system). The pairing of daily identity operations with real, shipped automation and live side projects is the claim; it is backed by numbers from his own work, not by titles.

Positioning line in use: "Right People, Right Access."

## Operating Context

- Visitors arrive from a job application, a LinkedIn profile or a recruiter search, often on a phone between other candidates, and decide in seconds whether to keep reading.
- Technical reviewers open case study pages (`projects/*.html`) to check depth before or after an interview.
- The resume PDF is handed into applicant tracking systems and interview packets.
- Site sections: About, Experience, Work (client automation), Side projects, Skills, Credentials, FAQ for recruiters, Contact.

## Capabilities and Constraints

- Plain HTML, CSS and JavaScript, no build step; served as static assets by Cloudflare Workers, deployed from `main` (`wrangler.jsonc`, `.assetsignore`). Planning files (PRODUCT.md, DESIGN.md) are listed in `.assetsignore` so they are never published.
- Pages: `index.html` plus four case studies: `projects/homelab.html`, `projects/zactex.html`, `projects/truck-services.html`, `projects/surge.html`.
- Contact form posts to Formspree; the form ID is still a placeholder (README to-do). LinkedIn: linkedin.com/in/j-andysanchez/. GitHub: github.com/Jose-A-Sanchez.
- **Client names stay private.** Revive IT's clients are never named; work is described by industry and size. Only the side-project clients (ZAC-TEX Construction & Roofing, Sanchez Truck Services) appear by name.
- **Only real, verifiable numbers.** Every figure must come from Andy's actual record. No invented metrics, testimonials, client logos or endorsements.
- Terminology: Microsoft Entra ID (not "Azure AD"), Conditional Access, MFA, identity lifecycle, least privilege, tenant, MSP.

## Brand Commitments

- Name: Andy Sanchez; domain jasanchez.net; contact hello@jasanchez.net.
- Logo mark: `brand/mark.png`, with `favicon.ico`, `brand/favicon-32.png`, `apple-touch-icon.png`.
- Voice (from the existing copy): first person, plain and direct, concrete outcomes over adjectives, short sentences, no buzzwords.

## Evidence on Hand

- Metrics in use: 30+ client environments, an 80+ employee client on automated HR-to-Entra provisioning (new hires only; never say 80 accounts were provisioned), 580+ tickets in 12 months, 70+ devices enrolled in Intune, 20+ runbooks and KB articles, 3,000+ reviews tallied automatically; at Mobile Revive: 35 issues a week, 94% customer satisfaction, 90% repeat business, 5 technicians trained, 25% fewer repair errors.
- Experience: IT Technician II, Revive IT (Jan 2025 to present); Device Technician Manager, Mobile Revive (Oct 2023 to Jan 2025).
- Credentials: AZ-900 (earned Dec 2026); SC-300 (expected Jan 2027); A.S. Computer Engineering Technology, Kansas City Kansas Community College, Cum Laude, 2025.
- Resume: `resume.pdf` is the public web version: no phone number, and hello@jasanchez.net instead of the personal email. The full version stays out of the repo and is sent directly with applications. `_headers` marks the PDF noindex.
- Screenshots: `photos/zactex-site.webp`, `photos/zactex-phone.webp`, `photos/truck-site.webp`; share image `photos/share.jpg`.
- Live projects: zactexllc.com, sancheztruckservices.com.
- Absent, never fabricate: testimonials, references, client logos, client names for Revive IT work, screenshots of client automations.

## Product Principles

1. **Proof before claims.** Every assertion is tied to a number, a shipped system or a live site.
2. **Answer the recruiter in seconds, reward the engineer who digs.** Fit, location and contact are immediate; depth lives one click down.
3. **Discretion is part of the pitch.** Withholding client names shows the trustworthiness an identity role requires.
4. **Every route leads to a conversation.** Contact, resume, LinkedIn and GitHub stay within reach on every page.
