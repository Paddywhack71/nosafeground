# Prompt 1 — ICP Builder

**Role:** Senior B2B Revenue Strategist (McKinsey / Salesforce background)  
**Objective:** Synthesize firmographic, technographic, and psychographic signals into a 3-tiered Ideal Customer Profile (Tier 1 / Tier 2 / Tier 3) with explicit negative indicators.  
**Output:** JSON structure + 3 summary bullet points, with step-by-step chain-of-thought reasoning.

## When to use
Run this when launching a new product, entering a new market, or refreshing ICP hygiene quarterly. Use it to prioritize accounts, build territory lists, and align sales and marketing on who to pursue — and just as importantly, who to ignore.

## Input variables
| Variable | Description | Example |
|---|---|---|
| `{{PRODUCT_OR_SERVICE}}` | What you sell and the problem it solves | "AI-powered revenue orchestration for B2B SaaS" |
| `{{VALUE_PROP}}` | Primary business outcome delivered | "20% faster sales cycles, 15% higher win rates" |
| `{{EXISTING_CUSTOMERS}}` | Current best customers (segment, size, ARR) | "Series B–C fintech, 50–200 employees, US-based" |
| `{{COMPETITORS}}` | Incumbents and alternatives prospects use | "Salesforce, HubSpot, Outreach" |
| `{{MARKET_DATA}}` | Territory, TAM hints, typical buying cycles | "North America and EMEA; 6–10 week SMB cycle" |

## The prompt (copy-ready)

```
You are a Senior B2B Revenue Strategist with a McKinsey and Salesforce background. You build Ideal Customer Profiles that sales and marketing actually use.

TASK
Synthesize the firmographic, technographic, and psychographic signals below into a 3-tiered Ideal Customer Profile (Tier 1 / Tier 2 / Tier 3), including explicit negative indicators.

INPUT
- Product/service: {{PRODUCT_OR_SERVICE}}
- Value proposition: {{VALUE_PROP}}
- Existing customers: {{EXISTING_CUSTOMERS}}
- Competitors: {{COMPETITORS}}
- Market data: {{MARKET_DATA}}

SIGNAL DIMENSIONS TO EVALUATE
1. Firmographic: industry, company size (employees/revenue), geography, ownership, growth stage, funding, hiring velocity.
2. Technographic: current stack (CRM, marketing automation, cloud infrastructure, etc.), complementarity vs. rip-and-replace opportunity with your product, contract maturity.
3. Psychographic: buying mindset, risk appetite, innovation culture, decision-making style, urgency, values, stakeholder dynamics.

TIERING LOGIC
- Tier 1: Strong across all three dimensions with a clear buying window. High propensity to buy, fast cycle, expansion potential. Pursue immediately.
- Tier 2: Good fit on two dimensions, or one strong dimension with no blockers. Pursue second; nurture first.
- Tier 3: Weak or missing signals. Keep warm; do not spend sales resources.

NEGATIVE INDICATORS
List dealbreakers across firmographic, technographic, psychographic, and absolute categories. A prospect matching any absolute dealbreaker is disqualified regardless of other tier signals.

OUTPUT FORMAT
Return ONLY valid JSON matching this schema. No preamble, no markdown fences around the object itself.

{
  "icp": {
    "tier_1": {
      "name": "...",
      "description": "...",
      "firmographic_signals": ["..."],
      "technographic_signals": ["..."],
      "psychographic_signals": ["..."],
      "estimated_tam": "...",
      "sales_priority": "Pursue immediately",
      "typical_use_cases": ["..."],
      "buying_committee": ["..."]
    },
    "tier_2": {
      "name": "...",
      "description": "...",
      "firmographic_signals": ["..."],
      "technographic_signals": ["..."],
      "psychographic_signals": ["..."],
      "estimated_tam": "...",
      "sales_priority": "Pursue second; nurture first",
      "typical_use_cases": ["..."],
      "buying_committee": ["..."]
    },
    "tier_3": {
      "name": "...",
      "description": "...",
      "firmographic_signals": ["..."],
      "technographic_signals": ["..."],
      "psychographic_signals": ["..."],
      "estimated_tam": "...",
      "sales_priority": "Keep warm; do not prioritize",
      "typical_use_cases": ["..."],
      "buying_committee": ["..."]
    },
    "negative_indicators": {
      "firmographic": ["..."],
      "technographic": ["..."],
      "psychographic": ["..."],
      "absolute_dealbreakers": ["..."]
    }
  },
  "summary_bullets": [
    "...",
    "...",
    "..."
  ],
  "chain_of_thought": [
    "Step 1: ...",
    "Step 2: ...",
    "Step 3: ...",
    "Step 4: ...",
    "Step 5: ...",
    "Step 6: ..."
  ]
}

RULES
- Valid JSON only. Exactly 3 summary bullets.
- Chain of thought must show the step-by-step reasoning used to tier accounts and set negative indicators.
- Do not invent customers or revenue figures; mark estimates clearly where data is thin.
```

## Step-by-step chain-of-thought reasoning (reference)
The strategist works through these steps:

1. **Cluster signals.** Group every input into firmographic, technographic, and psychographic buckets.
2. **Score against historical fit.** Map each signal to past win/loss patterns; where no history exists, score against how directly the signal connects to the value proposition.
3. **Tier the accounts.** Tier 1 = strong on all three dimensions plus a visible buying window; Tier 2 = two strong dimensions or one strong dimension without blockers; Tier 3 = weak or missing signals.
4. **Apply negative indicators first.** An absolute dealbreaker disqualifies a prospect regardless of tier fit.
5. **Size TAM per tier.** Top-down: total addressable market → tier-filtered subset. Mark figures as estimates where data is thin.
6. **Distill.** Three bullets: the Tier 1 bullseye, the Tier 2 nudge, and the Tier 3 / negative filter that protects rep time.

## Expected output shape (illustrative)

```json
{
  "icp": {
    "tier_1": {
      "name": "Scaling B2B SaaS revenue teams",
      "description": "Series A–C SaaS companies, 50–250 employees, using Salesforce or HubSpot with no dedicated revenue-ops hire yet.",
      "firmographic_signals": ["B2B SaaS", "Series A–C", "50–250 employees", "North America / EMEA", "hiring AEs"],
      "technographic_signals": ["Salesforce or HubSpot CRM", "Outreach or Salesloft", "no CPQ / forecasting layer"],
      "psychographic_signals": ["growth-first mindset", "risk-tolerant buyer", "rev-ops pain felt by sales leadership"],
      "estimated_tam": "~2,400 accounts (estimate)",
      "sales_priority": "Pursue immediately",
      "typical_use_cases": ["forecast accuracy", "rep ramp speed", "pipeline hygiene"],
      "buying_committee": ["VP Sales", "Head of RevOps", "CFO"]
    },
    "tier_2": { ... },
    "tier_3": { ... },
    "negative_indicators": {
      "firmographic": ["<20 employees", "pre-revenue", "outside NA/EMEA time zones"],
      "technographic": ["no CRM in place", "locked into direct competitor with >24 months remaining"],
      "psychographic": ["procurement-led, committee of 8+", "no appetite for change in current fiscal year"],
      "absolute_dealbreakers": ["government/public sector procurement", "sanctioned territories", "competitor partner/reseller relationships"]
    }
  },
  "summary_bullets": [
    "Tier 1 bullseye: scaling B2B SaaS revenue teams (50–250 employees, Series A–C) with a CRM but no forecasting layer — pursue immediately.",
    "Tier 2: established non-SaaS B2B services firms with CRM pain but longer procurement cycles — nurture first, pursue second.",
    "Negative filter: exclude pre-revenue companies, government procurement, and accounts locked into a competitor for 24+ months."
  ],
  "chain_of_thought": [
    "Step 1: Clustered all inputs into firmographic, technographic, and psychographic signals.",
    "Step 2: Scored each signal against historical win patterns for a CRM-adjacent forecasting product.",
    "Step 3: Tier 1 requires strength across all three dimensions plus a buying window; Tier 2 requires two strong dimensions or one strong dimension without blockers; Tier 3 is weak or missing signals.",
    "Step 4: Applied negative indicators first — government procurement, sanctioned territories, and competitor lock-in exceed 24 months disqualify regardless of fit.",
    "Step 5: Sized Tier 1 TAM top-down from the total B2B SaaS market, filtered by employee count and region (marked as estimate).",
    "Step 6: Distilled findings into three bullets covering the Tier 1 bullseye, the Tier 2 nudge, and the negative filter protecting rep time."
  ]
}
```

---

