(function () {
  "use strict";

  const FILLET_SVG =
    '<path d="M18 0 V18 H0 A18 18 0 0 0 18 0 Z" fill="#E7E8EA"/>';
  const ARROW_UP_RIGHT =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  const PLAY_ICON =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

  function routeHref(path) {
    const isMobile =
      typeof window !== "undefined" &&
      /^\/m(\/|$)/.test(window.location.pathname);
    return isMobile && path.startsWith("/") && !path.startsWith("/m/")
      ? "/m" + path
      : path;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------------------------------------------------------
     Interactive Card Scenarios & Blueprints
     --------------------------------------------------------- */
  const WORKFLOW_SCENARIOS = {
    invoice: {
      label: "Invoice OCR",
      nodes: [
        { name: "Mail Parser", sub: "PDF attachment intake", ms: "22ms" },
        { name: "Vision OCR", sub: "Line items + tax ID", ms: "210ms" },
        { name: "ERP Match", sub: "3-way PO check passed", ms: "68ms" },
        { name: "QuickBooks", sub: "Draft bill queued", ms: "31ms" },
      ],
      log: '200 OK  { invoice: "#INV-4092", matchedPO: true, delta: "$0.00", elapsed: "331ms" }',
    },
    support: {
      label: "Support Triage",
      nodes: [
        { name: "Webhook", sub: "Inbound ticket + context", ms: "18ms" },
        { name: "AI Triage", sub: "Classify + priority score", ms: "142ms" },
        { name: "HubSpot", sub: "Route ticket + assign owner", ms: "54ms" },
        { name: "Slack Alert", sub: "#support-escalations", ms: "21ms" },
      ],
      log: '200 OK  { ticket: "#TK-814", priority: 94, owner: "assigned", elapsed: "235ms" }',
    },
    pr: {
      label: "PR Triage",
      nodes: [
        { name: "GitHub Hook", sub: "pull_request.opened", ms: "14ms" },
        { name: "Diff Agent", sub: "Risk + security scan", ms: "195ms" },
        { name: "Jira Sync", sub: "Transition CYP-418", ms: "47ms" },
        { name: "Slack Ping", sub: "Reviewer assigned", ms: "19ms" },
      ],
      log: '200 OK  { pr: 418, risk: "low", reviewer: "core-infra", elapsed: "275ms" }',
    },
  };

  const VOICE_SCENARIOS = {
    inbound: {
      label: "Inbound Support",
      caller: "+1 (415) 890-3412 · Maya Lin",
      lang: "EN-US · 540ms",
      turns: [
        {
          role: "AI Agent",
          type: "ai",
          text: "Hi Maya! Thanks for calling CypherAi. Looking to automate customer intake or internal ops?",
        },
        {
          role: "Caller",
          type: "user",
          text: "Mainly 24/7 customer support triage and syncing appointment bookings into HubSpot automatically.",
        },
      ],
      badge: "Booked: Thu 2:00 PM · Synced to CRM",
    },
    renewal: {
      label: "Renewal Reminder",
      caller: "+44 20 7946 0921 · Daniel Osei",
      lang: "EN-UK · 510ms",
      turns: [
        {
          role: "AI Agent",
          type: "ai",
          text: "Hello Daniel, calling from Ops Desk — your annual workspace plan renews next Friday.",
        },
        {
          role: "Caller",
          type: "user",
          text: "Thanks for the heads up, keep the same seat count and send the invoice to finance.",
        },
      ],
      badge: "Renewal: Confirmed · Billing updated",
    },
    triage: {
      label: "After-Hours Triage",
      caller: "+91 98201 44190 · Rohan Kulkarni",
      lang: "EN / HI · 570ms",
      turns: [
        {
          role: "AI Agent",
          type: "ai",
          text: "I see your order #8821 experienced a courier delay. Should I prioritize a replacement shipment?",
        },
        {
          role: "Caller",
          type: "user",
          text: "Yes please, ship to our Mumbai office and text me the tracking ID.",
        },
      ],
      badge: "SLA Saved · Priority ticket #TK-994",
    },
  };

  const RAG_PROMPTS = {
    churn: {
      label: "Q3 Churn Risks",
      latency: "290ms · 98.4% grounded",
      answer:
        "Three enterprise accounts show >35% usage drop in reporting seats over 21 days. Playbook recommends executive check-in + workflow health audit.",
      cites: ["Notion/Playbook.md · 0.96", "Drive/Q3-Health.csv · 0.93", "Slack/#cs-alerts · 0.89"],
    },
    refund: {
      label: "Refund Policy SOP",
      latency: "215ms · 99.1% grounded",
      answer:
        "Self-serve credits under $250 auto-approve within 14 days via Stripe webhook; enterprise prorations require finance sign-off in Jira.",
      cites: ["Notion/Finance-SOP · 0.98", "GitHub/billing-rules · 0.91"],
    },
    sla: {
      label: "Vendor SLA Diff",
      latency: "340ms · 97.8% grounded",
      answer:
        "Primary LLM gateway guarantees 99.95% uptime with 450ms p95; automatic fallback route switches to secondary region in <120ms.",
      cites: ["Drive/MSA-v4.pdf · 0.95", "Docs/Infra-Runbook · 0.92"],
    },
  };

  const CRM_CHANNELS = {
    slack: {
      label: "Slack",
      from: "#enterprise-ops · Acme Corp",
      msg: '"Can we connect Zendesk + HubSpot across 4 regional teams before next Monday?"',
      draft: "Absolutely — our 4-region sync deploys in 5 days with full audit logs. Sent Tue 11 AM calendar invite.",
      score: "94 / 100",
      owner: "Solutions Eng",
      sync: "HubSpot + Slack synced",
      stage: "Discovery Booked",
    },
    whatsapp: {
      label: "WhatsApp",
      from: "WhatsApp Business · Studio Nine",
      msg: '"Hi, looking for a 24/7 booking bot that writes directly to Google Calendar."',
      draft: "Our AI Receptionist connects directly to Google Calendar & CRM with conflict checks. Ready to preview?",
      score: "88 / 100",
      owner: "AI Receptionist",
      sync: "Calendar + Sheet synced",
      stage: "Scheduled",
    },
    hubspot: {
      label: "HubSpot",
      from: "HubSpot Form · FinLedger Ltd",
      msg: '"Need SOC2-ready document extraction for 12k monthly PDFs."',
      draft: "Prepared OCR + ERP pipeline estimate (99.4% field accuracy, <2s turnaround). Attached deck.",
      score: "96 / 100",
      owner: "Enterprise Desk",
      sync: "Ticket #HS-2190 updated",
      stage: "Proposal Ready",
    },
    email: {
      label: "Email",
      from: "ops@northstar.io · Support",
      msg: '"Following up on API onboarding + CRM workspace sync."',
      draft: "Shared tailored rollout checklist with architecture milestones and 2-week delivery timeline.",
      score: "91 / 100",
      owner: "Support Desk",
      sync: "Thread logged to CRM",
      stage: "Follow-Up Sent",
    },
  };

  const TAILORED_MODULES = [
    { id: "guardrails", label: "Guardrail Proxy", on: true },
    { id: "audit", label: "Audit Trail", on: true },
    { id: "failover", label: "Multi-LLM Failover", on: false },
    { id: "vpc", label: "Dedicated VPC", on: false },
  ];

  const CARDS = [
    {
      id: "workflow",
      theme: "cobalt",
      accent: "#1F57C3",
      eyebrow: "SOLUTION 01 · WORKFLOW AUTOMATION",
      topBrand: "CYPHER WORKFLOW ENGINE",
      topMeta: "LIVE PIPELINE · 99.94% OK",
      title: "Automate multi-step workflows with AI.",
      desc: "Trigger webhooks, extract structured data, update CRMs, and ship Slack alerts without manual handoffs.",
      cornerTitle: "Workflow Automation",
      cornerSub: "RState case study",
      href: "/work/rstate-automation/",
      ariaSummary:
        "Workflow Automation: Automate multi-step triggers, data extraction, CRM updates, and approvals.",
    },
    {
      id: "voice",
      theme: "orange",
      accent: "#C2410C",
      eyebrow: "SOLUTION 02 · VOICE AI TELEPHONY",
      topBrand: "CYPHER VOICE STUDIO",
      topMeta: "<580MS LATENCY · 30+ LANGS",
      title: "Sub-second voice agents that answer & book.",
      desc: "Handle inbound support and appointment scheduling in natural human cadence with instant CRM logging.",
      cornerTitle: "AI Calling Agents",
      cornerSub: "Deploy voice pipeline",
      href: "/contact/?from=AI%20Calling%20Agents",
      ariaSummary:
        "AI Calling Agents: Autonomous inbound and outbound voice AI agents with live CRM synchronization.",
    },
    {
      id: "rag",
      theme: "obsidian",
      accent: "#0F766E",
      eyebrow: "SOLUTION 03 · KNOWLEDGE COPILOT",
      topBrand: "CYPHER MEMORY & RAG",
      topMeta: "142K CHUNKS · HYBRID INDEX",
      title: "Instant answers grounded in company memory.",
      desc: "Query Notion, Google Drive, Slack, and GitHub with verified source citations and zero hallucinations.",
      cornerTitle: "Knowledge Copilot",
      cornerSub: "Explore Nitro system",
      href: "/work/nitro/",
      ariaSummary:
        "Knowledge Copilot: Hybrid vector and keyword RAG engine citing Notion, Drive, Slack, and GitHub.",
    },
    {
      id: "crm",
      theme: "ice",
      accent: "#1D4ED8",
      eyebrow: "SOLUTION 04 · CHAT & CRM SYNC",
      topBrand: "OMNICHANNEL CRM SYNC",
      topMeta: "SLACK · WHATSAPP · HUBSPOT · EMAIL",
      title: "Keep every channel synced to your CRM in real time.",
      desc: "Auto-draft replies, classify support requests, assign owners, and keep your CRM clean in real time.",
      cornerTitle: "Chat & CRM Sync",
      cornerSub: "Read Strida case study",
      href: "/work/strida/",
      ariaSummary:
        "Chat and CRM Sync: Bi-directional omnichannel inbox routing, priority scoring, and instant reply drafting.",
    },
    {
      id: "tailored",
      theme: "charcoal",
      accent: "#E04F16",
      eyebrow: "SOLUTION 05 · TAILORED AI SYSTEMS",
      topBrand: "CUSTOM AI ARCHITECTURE",
      topMeta: "DEDICATED VPC · GUARDRAILS",
      title: "Engineered around your stack, SLAs, and security rules.",
      desc: "Configure guardrails, model failover, audit trails, and deployment topology tailored to your enterprise.",
      cornerTitle: "Tailored AI Systems",
      cornerSub: "Book architecture call",
      href: "/contact/?from=Tailored%20AI%20Systems",
      ariaSummary:
        "Tailored AI Systems: Custom enterprise AI architecture with guardrails, audit trails, and VPC deployment.",
    },
  ];

  /* ---------------------------------------------------------
