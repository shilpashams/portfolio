# Shilpa Sharma — Product Management Portfolio

A personal portfolio showcasing 17+ years of senior product management experience, featuring interactive case studies that demonstrate end-to-end product thinking from strategy through execution.

## Live Site

Built with React, TypeScript, Tailwind CSS, and Vite. Deployed on Bolt.

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-nhsfujnk)

## Featured Case Studies

### NullifyAI — Pre-Action AI Enforcement
A runtime governance layer for autonomous AI agents. Includes a full product landing page, PRD, system architecture, MVP specification, success metrics dashboard, and competitive analysis — demonstrating the complete product lifecycle from discovery through go-to-market.

- Real-time policy enforcement with P95 < 10ms latency
- Behavioral drift detection using CUSUM statistical process control
- Tamper-proof audit trails for EU AI Act compliance
- Pre-built rule libraries for healthcare, lending, and fraud detection verticals

### Predictive Autoscale
An intelligent infrastructure scaling system that uses machine learning to forecast traffic patterns and proactively allocate cloud resources before demand spikes, reducing costs while eliminating downtime.

### Adventures Of
An AI-powered personalized storybook platform where children become the heroes of their own adventures, featuring custom story and illustration generation, with digital, print, and subscription models.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Backend | Supabase (Edge Functions, PostgreSQL) |
| Icons | Lucide React |
| Deployment | Bolt |

## Project Structure

```
src/
  components/
    Hero.tsx                 — Landing hero section
    Projects.tsx             — Case study cards
    GoverningAgentsDetail.tsx — NullifyAI full case study
    PredictiveAutoscaleDetail.tsx — Autoscale case study
    AdventuresOfDetail.tsx   — Adventures Of case study
    About.tsx, Skills.tsx, Contact.tsx — Portfolio sections
    ExperiencePage.tsx       — Work history
    ResumePage.tsx           — Resume viewer
public/
    nullify_landing.html     — NullifyAI product landing page
    nullify_prd.html         — Product Requirements Document
    nullify_architecture.html — System architecture deep-dive
    nullify_mvp.html         — MVP feature specification
    nullify_metrics.html     — Success metrics dashboard
    nullify_personas.html    — User personas
```

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

## Building for Production

```bash
npm run build
```

Output is generated in the `dist/` directory.

## Contact

Reach out via the contact form on the live site or connect on LinkedIn.
