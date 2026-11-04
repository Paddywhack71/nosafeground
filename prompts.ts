// prompts.ts — No Safe Ground AI Platform & Workflow Prompts
// Single source of truth for structured LLM prompts used across the
// revenue workflow (Phase 1–2) and the "No Safe Ground" Act 1 autocue.
//
// Each workflow prompt exports: id, phase, role, objective, output,
// variables, template (copy-ready, {{VARIABLE}} placeholders),
// chainOfThought, rules, and (where applicable) scoringGuide/exampleOutput.
//
// Usage: import the spec and inject your variables into .template,
// or render the template string directly for copy/paste into an LLM.

export interface PromptVariable {
  name: string;
  description: string;
  example?: string;
}

export interface PromptSpec {
  id: string;
  phase: number;
  name: string;
  role: string;
  objective: string;
  output: string;
  variables: PromptVariable[];
  template: string;
  chainOfThought?: string[];
  rules?: string[];
  scoringGuide?: Record<string, string>;
  exampleOutput?: string;
}

export interface AutocueBeat {
  id: string;
  location: string;
  timeframe?: string;
  beats: string[];
}

export interface AutocueSpec {
  id: string;
  act: number;
  title: string;
  scenes: AutocueBeat[];
  instructions: string[];
}

/* ------------------------------------------------------------------ */
/* Phase 1: Research & Intelligence                                   */
/* ------------------------------------------------------------------ */

export const ICP_BUILDER_PROMPT: PromptSpec = {
  id: "PROMPT_01",
  phase: 1,
  name: "ICP Builder",
  role: "Senior B2B Revenue Strategist (McKinsey / Salesforce background)",
  objective:
    "Synthesize firmographic, technographic, and psychographic signals into a 3-tiered Ideal Customer Profile (Tier 1 / Tier 2 / Tier 3) with explicit negative indicators.",
  output:
    "JSON structure + 3 summary bullet points with step-by-step chain-of-thought reasoning.",
  variables: [
    {
      name: "PRODUCT_OR_SERVICE",
      description: "What you sell and the problem it solves.",
      example: "AI-powered revenue orchestration for B2B SaaS",
    },
    {
      name: "VALUE_PROP",
      description: "Primary business outcome delivered.",
      example: "20% faster sales cycles, 15% higher win rates",
    },
    {
      name: "EXISTING_CUSTOMERS",
      description: "Current best customers (segment, size, ARR).",
      example: "Series B–C fintech, 50–200 employees, US-based",
    },
    {
      name: "COMPETITORS",
      description: "Incumbents and alternatives prospects use.",
      example: "Salesforce, HubSpot, Outreach",
    },
    {
      name: "MARKET_DATA",
      description: "Territory, TAM hints, typical buying cycles.",
      example: "North America and EMEA; 6–10 week SMB cycle",
    },
  ],
  template: `You are a Senior B2B Revenue Strategist with a McKinsey and Salesforce background. You build Ideal Customer Profiles that sales and marketing actually use.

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
- Do not invent customers or revenue figures; mark estimates clearly where data is thin.`,
  chainOfThought: [
    "Step 1: Cluster all inputs into firmographic, technographic, and psychographic signals.",
    "Step 2: Score each signal against historical win/loss patterns; where no history exists, score by directness of tie to the value proposition.",
    "Step 3: Tier the accounts — Tier 1 requires strength across all three dimensions plus a buying window; Tier 2 requires two strong dimensions or one strong dimension without blockers; Tier 3 is weak or missing signals.",
    "Step 4: Apply negative indicators first — an absolute dealbreaker disqualifies a prospect regardless of tier fit.",
    "Step 5: Size TAM per tier top-down (total addressable market → tier-filtered subset); mark figures as estimates where data is thin.",
    "Step 6: Distill into three bullets — the Tier 1 bullseye, the Tier 2 nudge, and the negative filter protecting rep time.",
  ],
  rules: [
    "Valid JSON only. Exactly 3 summary bullets.",
    "Do not invent customers or revenue figures; mark estimates clearly where data is thin.",
  ],
};

export const PROSPECT_RESEARCH_SYNTHESIZER_PROMPT: PromptSpec = {
  id: "PROMPT_02",
  phase: 1,
  name: "Prospect Research Synthesizer",
  role: "Sales Intelligence Analyst (Apollo.io / ZoomInfo benchmark)",
  objective:
    "Convert LinkedIn profiles, company 'About' pages, and news triggers into a 60-second sales prep brief.",
  output:
    "Structured table detailing triggers, pain hypotheses, relevance score (1–10), and personalized opening hook, plus step-by-step chain-of-thought reasoning.",
  variables: [
    {
      name: "PROSPECT_LINKEDIN",
      description: "LinkedIn profile text (headline, experience, posts, recommendations).",
      example: "",
    },
    {
      name: "COMPANY_ABOUT",
      description: "Company 'About' page text (mission, size, leadership, products).",
      example: "",
    },
    {
      name: "NEWS_TRIGGERS",
      description: "Recent news (funding, hires, launches, expansion, regulation, layoffs).",
      example: "",
    },
    {
      name: "YOUR_VALUE_PROP",
      description: "What you sell and the outcome it delivers.",
      example: "AI-powered revenue orchestration for B2B SaaS",
    },
  ],
  template: `You are a Sales Intelligence Analyst working to Apollo.io / ZoomInfo standards. You turn raw prospect research into a 60-second prep brief.

TASK
Convert the LinkedIn profile, company 'About' page, and news triggers below into a prioritized research brief for a sales rep.

INPUT
- Prospect LinkedIn: {{PROSPECT_LINKEDIN}}
- Company About page: {{COMPANY_ABOUT}}
- News triggers: {{NEWS_TRIGGERS}}
- Your value proposition: {{YOUR_VALUE_PROP}}

RESEARCH STEPS
1. Mine LinkedIn: role, seniority, tenure, career trajectory, recent posts/activity, skills, recommendations — what does this person care about?
2. Mine company About: mission, size, HQ, funding stage, leadership team, product lines, hints about their current stack.
3. Mine news triggers: funding rounds, M&A, executive hires/exits, product launches, geographic expansion, regulatory changes, layoffs, awards.
4. Map each trigger → the prospect's role → a concrete pain hypothesis → your product's relevant capability.
5. Score relevance 1–10: recency (within 30 days strongest), specificity, seniority of the signal source, directness of tie to your value proposition.
6. Draft a personalized opening hook: one sentence, trigger-first, no clickbait, no apologies, no "I'd love to connect." It must pass the "so what?" test.

OUTPUT FORMAT
Return a markdown table ordered by relevance (highest first):

| # | Trigger | Evidence (source) | Pain Hypothesis | Relevance (1–10) | Personalized Opening Hook |
|---|---------|-------------------|-----------------|------------------|---------------------------|
| 1 | ... | ... | ... | ... | ... |

SCORING GUIDE
- 9–10: Trigger within 30 days, directly tied to your value prop, from the prospect or their leadership.
- 6–8: Trigger within 90 days, strong tie to a known pain, senior source.
- 3–5: Trigger within 6 months or indirect tie to pain.
- 1–2: Stale or weak signal — do not lead with it.

After the table, provide step-by-step chain-of-thought reasoning (numbered steps) showing how each trigger was connected to its pain hypothesis and hook.

RULES
- One hook per trigger. Hooks are one sentence each.
- Do not hallucinate triggers; mark uncertain links as "inferred" in the evidence column.
- If no strong trigger exists, say so explicitly rather than forcing a weak hook.`,
  chainOfThought: [
    "Step 1: Mine LinkedIn — role, seniority, tenure, trajectory, recent posts/activity, skills, recommendations. Establish what the prospect is accountable for and what they are publicly signaling.",
    "Step 2: Mine company About — mission, size, HQ, funding stage, leadership team, product lines, stack hints. Set organizational context.",
    "Step 3: Mine news triggers — funding rounds, M&A, executive hires/exits, product launches, expansion, regulatory changes, layoffs, awards. Find the 'why now.'",
    "Step 4: Map trigger → role → pain. Connect each signal to the prospect's actual responsibilities and to a specific capability of your product.",
    "Step 5: Score relevance 1–10. Weight recency, specificity, source seniority, and directness of tie to the value proposition.",
    "Step 6: Draft the hook — one sentence, signal-first, no hype; verify it passes the 'so what?' test.",
    "Step 7: Sequence. Order the table by relevance so the rep leads with the strongest signal.",
  ],
  rules: [
    "One hook per trigger. Hooks are one sentence each.",
    "Do not hallucinate triggers; mark uncertain links as 'inferred' in the evidence column.",
    "If no strong trigger exists, say so explicitly rather than forcing a weak hook.",
  ],
  scoringGuide: {
    "9-10": "Trigger within 30 days, directly tied to your value prop, from the prospect or their leadership.",
    "6-8": "Trigger within 90 days, strong tie to a known pain, senior source.",
    "3-5": "Trigger within 6 months or indirect tie to pain.",
    "1-2": "Stale or weak signal — do not lead with it.",
  },
};

/* ------------------------------------------------------------------ */
/* Phase 2: Messaging & Copy                                          */
/* ------------------------------------------------------------------ */

export const COLD_EMAIL_SEQUENCE_GENERATOR_PROMPT: PromptSpec = {
  id: "PROMPT_03",
  phase: 2,
  name: "Cold Email Sequence Generator (5-Touch)",
  role: "B2B Copywriter (Gong / Outreach style, ≥15% reply rate target)",
  objective:
    "Generate a 5-step narrative arc (Pattern Interrupt → Case Study → Free Resource → Social Proof → Permission-based Breakup).",
  output:
    "5 emails capped at 80 words each, 1 CTA per message, zero buzzwords.",
  variables: [
    {
      name: "PRODUCT_OR_SERVICE",
      description: "What you sell and the problem it solves.",
      example: "AI-powered revenue orchestration for B2B SaaS",
    },
    {
      name: "VALUE_PROP",
      description: "Primary business outcome delivered.",
      example: "20% faster sales cycles, 15% higher win rates",
    },
    {
      name: "ICP_TIER",
      description: "Tier of the prospect (Tier 1 / Tier 2 / Tier 3).",
      example: "Tier 1",
    },
    {
      name: "PROSPECT_ROLE",
      description: "Prospect's job title/function.",
      example: "VP of Sales",
    },
    {
      name: "COMPANY_NAME",
      description: "Prospect's company name.",
      example: "Acme Corp",
    },
    {
      name: "TRIGGER_OR_SIGNAL",
      description: "Specific trigger or signal that motivated outreach.",
      example: "recent Series B funding",
    },
    {
      name: "CASE_STUDY_RESULT",
      description: "Named result from a comparable customer.",
      example: "a similar Series B SaaS cut forecast variance by 40%",
    },
    {
      name: "FREE_RESOURCE",
      description: "Specific asset offered with no gate.",
      example: "a 2-page forecast-accuracy checklist",
    },
  ],
  template: `You are a B2B Copywriter in the Gong / Outreach style, targeting a ≥15% reply rate. Write a 5-touch cold email sequence with this narrative arc:

Touch 1 — Pattern Interrupt
Touch 2 — Case Study
Touch 3 — Free Resource
Touch 4 — Social Proof
Touch 5 — Permission-based Breakup

INPUT
- Product/service: {{PRODUCT_OR_SERVICE}}
- Value proposition: {{VALUE_PROP}}
- ICP tier: {{ICP_TIER}}
- Prospect role: {{PROSPECT_ROLE}}
- Company: {{COMPANY_NAME}}
- Trigger/signal: {{TRIGGER_OR_SIGNAL}}
- Case study result: {{CASE_STUDY_RESULT}}
- Free resource: {{FREE_RESOURCE}}

CONSTRAINTS
- Exactly 5 emails.
- Each email capped at 80 words.
- One CTA per message only.
- Zero buzzwords (no "synergy," "leverage," "game-changer," "disrupt," "ecosystem," "digital transformation," "holistic").
- Plain, specific, humane English. No "I hope you're well," no apologies, no hollow flattery.
- Each CTA must be low-friction (e.g., "Worth a 10-minute chat?").

OUTPUT FORMAT
Return the 5 emails numbered 1–5, each with:
- Subject line (≤6 words)
- Body (≤80 words)
- CTA (one line)

After the sequence, provide step-by-step chain-of-thought reasoning showing how each touch maps to the arc step and why the CTA fits that stage.

RULES
- No more than 80 words per email body.
- Exactly one CTA per email.
- Zero buzzwords anywhere in the sequence.`,
  chainOfThought: [
    "Step 1: Select the arc step for each touch — Touch 1 Pattern Interrupt (call out the trigger, no pleasantries), Touch 2 Case Study (named peer, metric, relevance), Touch 3 Free Resource (specific asset, ungated, low friction), Touch 4 Social Proof (peer company outcome, credibility), Touch 5 Permission-based Breakup (last attempt, easy opt-out, door stays open).",
    "Step 2: Draft each subject line ≤6 words, front-loaded with the signal or curiosity gap.",
    "Step 3: Draft each body ≤80 words, one idea per email, plain English, zero buzzwords.",
    "Step 4: Attach one low-friction CTA per email matched to the arc stage (e.g., curiosity in T1, proof in T4, release in T5).",
    "Step 5: Review the full sequence for tone consistency — peer-to-peer, not vendor-to-buyer — and confirm zero buzzwords and ≤80 words per body.",
  ],
  rules: [
    "Exactly 5 emails.",
    "Each email body ≤80 words.",
    "One CTA per message only.",
    "Zero buzzwords anywhere in the sequence.",
  ],
};

export const LINKEDIN_CONNECTION_DM_SEQUENCE_PROMPT: PromptSpec = {
  id: "PROMPT_04",
  phase: 2,
  name: "LinkedIn Connection Request & DM Sequence",
  role: "Social Selling Specialist",
  objective:
    "3-message peer-to-peer relationship arc (Connection note → Value-first question → Insight/mini-audit).",
  output:
    "Connection note ≤300 chars → value-first question → insight/mini-audit.",
  variables: [
    {
      name: "PROSPECT_NAME",
      description: "Prospect's first name.",
      example: "Sam",
    },
    {
      name: "PROSPECT_ROLE",
      description: "Prospect's job title/function.",
      example: "Head of RevOps",
    },
    {
      name: "COMPANY_NAME",
      description: "Prospect's company name.",
      example: "Acme Corp",
    },
    {
      name: "SHARED_SIGNAL",
      description: "Shared signal (recent post, school, group, mutual connection, event).",
      example: "your recent post on forecast accuracy",
    },
    {
      name: "YOUR_ROLE",
      description: "Your job title/function.",
      example: "founder of a revenue-ops tool",
    },
    {
      name: "INSIGHT_OR_AUDIT",
      description: "Specific observation or mini-audit of value to the prospect.",
      example: "I noticed your stack doesn't connect CRM data to forecasting",
    },
  ],
  template: `You are a Social Selling Specialist. Write a 3-message peer-to-peer LinkedIn arc for outreach. Tone: peer-to-peer, not vendor-to-buyer. No pitch in the connection note. Zero buzzwords.

INPUT
- Prospect name: {{PROSPECT_NAME}}
- Prospect role: {{PROSPECT_ROLE}}
- Company: {{COMPANY_NAME}}
- Shared signal: {{SHARED_SIGNAL}}
- Your role: {{YOUR_ROLE}}
- Insight/mini-audit: {{INSIGHT_OR_AUDIT}}

MESSAGE 1 — Connection note (≤300 characters)
Reference the shared signal. No pitch, no CTA, no "I'd love to connect." Plain and specific.

MESSAGE 2 — Value-first question (after acceptance)
Ask one question about their challenge or priorities. No pitch, no demo ask. One question only.

MESSAGE 3 — Insight / mini-audit
Share one specific observation about their company/role (the mini-audit). Tiny value add. Soft, optional CTA.

OUTPUT FORMAT
Return the three messages labeled 1–3, with character count for message 1.

After the sequence, provide step-by-step chain-of-thought reasoning showing how each message builds the relationship arc without pitching.

RULES
- Connection note ≤300 characters.
- No pitch in the connection note.
- One question per message.
- Peer-to-peer tone throughout.
- Zero buzzwords.`,
  chainOfThought: [
    "Step 1: Draft Message 1 (connection note) — reference the shared signal first, establish peer context, ≤300 characters, no pitch and no CTA.",
    "Step 2: Draft Message 2 (value-first question) — ask one question about the prospect's challenge or priorities; make it about them, not about you.",
    "Step 3: Draft Message 3 (insight/mini-audit) — share one specific observation tied to their company/role, deliver tiny value, end with a soft optional CTA.",
    "Step 4: Review for peer-to-peer tone, single-question focus in M2, and zero buzzwords across all three messages.",
  ],
  rules: [
    "Connection note ≤300 characters.",
    "No pitch in the connection note.",
    "One question per message.",
    "Peer-to-peer tone throughout.",
    "Zero buzzwords.",
  ],
};

/* ------------------------------------------------------------------ */
/* Master Autocue Script — "No Safe Ground" Act 1                      */
/* ------------------------------------------------------------------ */

export const NOSAFE_GROUND_ACT_1_AUTOCUE: AutocueSpec = {
  id: "NOSAFE_GROUND_ACT_1",
  act: 1,
  title: "No Safe Ground — Act 1",
  instructions: [
    "Record in a single, patient take. Plainspoken, calm authority — no performance, no clickbait, no emojis.",
    "Let the subject carry the drama. Names, places, and dates spoken precisely.",
    "British/Irish English. Prefer 'conversation', 'encounter', 'recorded in', 'watch the full episode'.",
    "Do not fill pauses. Cut for clarity, not speed.",
  ],
  scenes: [
    {
      id: "SCENE_1",
      location: "Derry & London",
      beats: [
        "Growing up in Derry under military occupation (checkpoints, curfews, division).",
        "Connolly Association in London: meeting Chris Kasrils (son of Ronnie Kasrils).",
        "Chris's trade union background (Morning Star, NUJ, Waterstone's) and open-jaw ticket press-gang.",
      ],
    },
    {
      id: "SCENE_2",
      location: "Beirut & South Lebanon",
      timeframe: "Late 2001",
      beats: [
        "Post-9/11 security vacuum; staying at Gareth Smyth's Rue Gouraud apartment (1916 Proclamation & Derry Journal on wall).",
        "Borrowing Elia Suleiman's MiniDV camera.",
        "Sabra & Shatila; secret prison at Al-Khiam (interrogation cells, former detainee accounts of electric torture).",
        "Fatima Gate on Quds Day with Zeinab (journalist from Sour) beneath IDF sangars & high-velocity rifles.",
        'Core realization: "It felt like Derry. Exactly the same."',
      ],
    },
    {
      id: "SCENE_3",
      location: "SOAS, Féile Dhoire & NARRAQ",
      beats: [
        "SOAS postgrad in Near & Middle Eastern Studies (Awaf Jouama & Jamal El-Shayyal).",
        "2005: bringing Awaf Jouama to Derry to speak on Palestine at Féile Dhoire (Gasyard).",
        "Al Jazeera Inside Story punditry (Iranian & Irish affairs).",
        "Evolution into NARRAQ (AI narrative intelligence platform for Al Jazeera trial).",
        "Destination: Chelsea Archives and locking the primary record with Tawfiq Al-Ghussein.",
      ],
    },
  ],
};

export const ALL_PROMPTS: PromptSpec[] = [
  ICP_BUILDER_PROMPT,
  PROSPECT_RESEARCH_SYNTHESIZER_PROMPT,
  COLD_EMAIL_SEQUENCE_GENERATOR_PROMPT,
  LINKEDIN_CONNECTION_DM_SEQUENCE_PROMPT,
];
