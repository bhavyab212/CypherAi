(function () {
  'use strict';

  var IS_MOBILE_TREE = /^\/m(\/|$)/.test(window.location.pathname);
  var HOME_URL = IS_MOBILE_TREE ? '/m/' : '/';
  var CONTACT_URL = IS_MOBILE_TREE ? '/m/contact/' : '/contact/';
  var PROOF_URL = IS_MOBILE_TREE ? '/m/seo/proof/' : '/seo/proof/';
  var RSTATE_URL = IS_MOBILE_TREE ? '/m/work/rstate-automation/' : '/work/rstate-automation/';
  var WHATSAPP_BASE = 'https://wa.me/919582440495';
  var EMAIL = 'Aiwithpriyansh@gmail.com';

  var ICON = {
    overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>',
    workflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>',
    process: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    banknote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    listOrdered: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5h10M11 12h10M11 19h10M4 4h1v5M4 9h2"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>'
  };

  var PROCESS_STEPS = [
    {
      id: 'diagnose',
      num: '01',
      title: 'Diagnose',
      description: 'We map your existing manual workflows to identify bottlenecks, data silos, and exact points of friction. Nothing is built until the business problem is completely understood.',
      activities: ['Stakeholder discovery call', 'SOP & bottleneck mapping', 'Tech stack audit', 'ROI feasibility review'],
      deliverables: ['Current-state process map', 'Bottleneck breakdown', 'Fixed-price quote in 48 hrs']
    },
    {
      id: 'design',
      num: '02',
      title: 'Design',
      description: 'We architect the target system: choosing the right AI models, telephony or messaging channels, webhook triggers, data schemas, and human-in-the-loop guardrails.',
      activities: ['Data schema mapping', 'API & CRM endpoint design', 'Conversation & logic flows', 'Security & guardrail review'],
      deliverables: ['Architecture diagram', 'Integration spec', 'Approval milestone plan']
    },
    {
      id: 'deploy',
      num: '03',
      title: 'Deploy',
      description: 'We build, test edge cases, and launch in parallel with your existing workflow so your team sees reliable execution before full cutover.',
      activities: ['n8n & API pipeline build', 'Voice / WhatsApp setup', 'Parallel QA testing', 'Team walkthrough & handover'],
      deliverables: ['Live production system', 'PostgreSQL & error logging', 'SOP documentation']
    },
    {
      id: 'improve',
      num: '04',
      title: 'Improve',
      description: 'We monitor live runs, handle API updates proactively, and refine prompts and routing as call volume and operations grow.',
      activities: ['24/7 error monitoring', 'Prompt & latency tuning', 'API version updates', 'Quarterly SLA reviews'],
      deliverables: ['Uptime & run visibility', 'Optimization updates', 'Priority support channel']
    }
  ];

  var TECH_STACK = [
    { name: 'n8n', code: 'n8n', bg: '#fff1f2', fg: '#e11d48' },
    { name: 'OpenAI', code: 'AI', bg: '#ecfdf5', fg: '#047857' },
    { name: 'Claude', code: 'CL', bg: '#fff7ed', fg: '#c2410c' },
    { name: 'Vapi AI', code: 'VA', bg: '#eff6ff', fg: '#1d4ed8' },
    { name: 'Twilio', code: 'TW', bg: '#fef2f2', fg: '#dc2626' },
    { name: 'WhatsApp', code: 'WA', bg: '#f0fdf4', fg: '#15803d' },
    { name: 'HubSpot', code: 'HS', bg: '#fff7ed', fg: '#ea580c' },
    { name: 'Next.js', code: 'N', bg: '#111111', fg: '#ffffff' },
    { name: 'React', code: 'RC', bg: '#eff6ff', fg: '#2563eb' },
    { name: 'TypeScript', code: 'TS', bg: '#2563eb', fg: '#ffffff' },
    { name: 'Python', code: 'PY', bg: '#fefce8', fg: '#a16207' },
    { name: 'Postgres', code: 'PG', bg: '#eef2ff', fg: '#4338ca' },
    { name: 'Supabase', code: 'SB', bg: '#ecfdf5', fg: '#059669' },
    { name: 'Docker', code: 'DK', bg: '#eff6ff', fg: '#0284c7' },
    { name: 'Figma', code: 'FG', bg: '#fdf2f8', fg: '#be185d' }
  ];

  var WORK_FILTERS = ['All Projects', 'WhatsApp AI', 'Proof & Ledger', 'Voice & Ops', 'Sales & CRM', 'Content', 'AI Systems', 'Research'];

  var RSTATE_SPECS = [
    { label: 'Platform', value: 'RState Automation' },
    { label: 'Domain', value: 'Luxury Real Estate & High-Rises' },
    { label: 'Core Pipeline', value: 'n8n Workflow & GPT-4o' },
    { label: 'Messaging Protocol', value: 'WhatsApp Cloud API (Meta)' },
    { label: 'Response Time', value: '< 2.4s instant reply' },
    { label: 'Lifecycle Scope', value: '30-day automated cadence' },
    { label: 'Client Check-Ins', value: '30 to 90-day scheduled updates' },
    { label: 'CRM Sync', value: 'HubSpot, Salesforce, PostgreSQL' }
  ];

  var RSTATE_KPIS = [
    { value: '89.4%', delta: '+76.6% vs email/SMS', label: 'Inbound WhatsApp engagement & response rate' },
    { value: '3.8x', delta: '412 bookings/mo', label: 'Increase in confirmed VIP penthouse site inspections' },
    { value: '41.2%', delta: '180+ re-booked visits', label: 'Past inquiry re-engagement rate (>30 days)' },
    { value: '< 2.4s', delta: '-99% response lag', label: 'Instant 24/7 inquiry routing & floor plan dispatch' }
  ];

  var RSTATE_NODES = [
    {
      name: 'Webhook Trigger',
      sub: 'WhatsApp Inquiry Hook',
      badge: '1 new inquiry',
      time: '0.2s',
      payload: '{\n  "event": "whatsapp_inquiry_webhook",\n  "inquiry_id": "wa_inq_9820149204",\n  "created_time": "2026-10-24T10:14:02.100Z",\n  "inquiry_data": {\n    "full_name": "Priya Sharma",\n    "phone": "+91 98765 43210",\n    "channel": "WhatsApp_Concierge",\n    "property_interest": "3 BHK Penthouse",\n    "location": "Whitefield, Bengaluru"\n  },\n  "execution_time_ms": 210,\n  "status": "200_SUCCESS"\n}'
    },
    {
      name: 'n8n AI Agent',
      sub: 'GPT-4o Property Concierge',
      badge: 'Knowledge tools',
      time: '0.4s',
      payload: '{\n  "node": "gpt4o_property_concierge",\n  "intent_score": 92,\n  "tier": "VIP_Priority_Visit",\n  "matched_inventory": "Tower Aurum 4-BHK Duplex",\n  "proposed_action": "send_floorplan_and_offer_slot",\n  "execution_time_ms": 412,\n  "status": "200_SUCCESS"\n}'
    },
    {
      name: 'WhatsApp Cloud',
      sub: 'Message & Brochure',
      badge: 'Delivered',
      time: '0.2s',
      payload: '{\n  "channel": "meta_whatsapp_cloud_api",\n  "recipient": "+91 98765 43210",\n  "template": "vip_concierge_reply_v4",\n  "attachment": "RState_Palm_SkyVilla_Floorplan.pdf (14.2 MB)",\n  "execution_time_ms": 195,\n  "status": "DELIVERED"\n}'
    },
    {
      name: 'Book Site Visit',
      sub: 'Google Calendar Sync',
      badge: 'Slot confirmed',
      time: '0.4s',
      payload: '{\n  "calendar": "senior_director_vikram_mehta",\n  "slot": "Saturday 11:00 AM",\n  "location": "RState Experience Lounge, Palm West Wing",\n  "reminders": ["T-24h WhatsApp", "T-2h Gate Pass"],\n  "execution_time_ms": 388,\n  "status": "CONFIRMED"\n}'
    },
    {
      name: 'Sync to HubSpot',
      sub: 'Deal & Contact Sync',
      badge: 'Deal updated',
      time: '0.3s',
      payload: '{\n  "crm": "hubspot_bi_directional",\n  "deal_stage": "VIP_Site_Inspection_Booked",\n  "followup_cadence": "30_day_automated_nurture",\n  "logged_to": "postgresql_audit_ledger",\n  "execution_time_ms": 274,\n  "status": "SYNCED"\n}'
    }
  ];

  var RSTATE_SCENARIOS = [
    {
      id: 'booking',
      label: '1. Penthouse Booking',
      messages: [
        { from: 'user', time: '10:14 AM', text: "Hi! I'm inquiring about Palm Jumeirah Sky Villas. Are 4-BHK duplex units available for viewing this weekend?" },
        { from: 'ai', time: '10:14 AM · RState AI', text: 'Hello Priya! Yes, we have 2 exclusive high-floor 4-BHK duplex penthouses available in Tower Aurum with panoramic sea views and private plunge pools. Pricing is $2.85M with flexible construction-linked schedules. Are you seeking personal residency or an investment asset?' },
        { from: 'user', time: '10:15 AM', text: 'Personal residency. Can I schedule a private viewing this Saturday morning?' },
        { from: 'ai', time: '10:15 AM · RState AI', text: "Splendid! I checked senior property director Vikram Mehta's calendar. We have an executive slot open this Saturday at 11:00 AM. Would you like me to lock that slot and dispatch your VIP entrance gate pass?" },
        { from: 'user', time: '10:16 AM', text: 'Yes please, 11:00 AM works perfectly.' },
        { from: 'ai', time: '10:16 AM · RState AI · Synced to HubSpot', text: 'Your site viewing is confirmed. Location: RState Experience Lounge, Palm West Wing. Host: Senior Director Vikram Mehta. Floor plan attached: RState_Palm_SkyVilla_Floorplan.pdf (14.2 MB).' }
      ]
    },
    {
      id: 'roi',
      label: '2. Payment Plan & ROI',
      messages: [
        { from: 'user', time: '02:30 PM', text: 'Could you share the payment schedule and expected rental yields for your 3-BHK luxury suites?' },
        { from: 'ai', time: '02:30 PM · RState AI', text: 'For our 3-BHK luxury suites (2,450 sq.ft.), we offer a structured 20:80 investor payment plan: 10% on booking confirmation, 10% within 45 days, and 80% upon superstructure handover. Historical rental yield averages 7.2% to 8.6% net annually.' },
        { from: 'user', time: '02:32 PM', text: 'That sounds competitive. Is there any bank pre-approval in place?' },
        { from: 'ai', time: '02:32 PM · RState AI · Deal Stage Updated', text: 'Yes, we have pre-approved mortgage partnerships with HSBC, Standard Chartered, and Emirates NBD with preferred financing rates. Attached: RState_Investor_ROI_Mortgage_Guide.pdf (8.6 MB).' }
      ]
    },
    {
      id: 'checkin',
      label: '3. Client Check-In (Day 90+)',
      messages: [
        { from: 'ai', time: '11:00 AM · Automated n8n Check-In', text: 'Hello Rajesh! You previously inquired about high-floor penthouses at RState Residences last month. We just released the Penthouse Collection in Tower Solarium with early-access pricing before November 1st. Would you like the private 3D virtual walkthrough?' },
        { from: 'user', time: '11:18 AM', text: 'Hello! Yes, I was still looking. Please send over the virtual tour link and price sheet.' },
        { from: 'ai', time: '11:18 AM · RState AI · Record Updated in CRM', text: 'Wonderful to reconnect! Our senior consultant Natasha is available tomorrow at 4:00 PM for a guided virtual walk-through. May I book that slot for you?' }
      ]
    }
  ];

  var RSTATE_BENCHMARKS = [
    ['Response Time', '2 to 6 hours lag', 'Scheduled batch lag', '< 2.4 seconds instant reply'],
    ['Client Engagement Rate', '18.4% phone pickup', '4.2% click-through rate', '89.4% conversation completion'],
    ['Site Visit Booking Rate', '6.1% of inquiries', '1.2% link conversions', '23.8% confirmed calendar visits'],
    ['Site Visit No-Show Rate', '38% absent on appointment', 'N/A (No calendar lock)', '9% (T-24h / T-2h reminders)'],
    ['30-Day Follow-Up Rigor', '1-2 sporadic manual calls', 'Generic unread promo blasts', 'Tailored milestones, 4K video, PDFs'],
    ['Past Inquiry Follow-Up', '0% (Dormant abandoned)', 'Flagged as spam / opt-out', '41.2% re-engaged for site visits'],
    ['CRM Synchronization', 'Manual entry (2-3 day delay)', 'None', 'Real-time bi-directional (<3s)']
  ];

  var PROOF_ROWS = [
    { id: 'C-01', claim: 'Delivery range', target: '2-4 weeks, representative', source: 'Engagement records, Oct 2026', status: 'Process', verify: 'Fixed quote per proposal' },
    { id: 'C-02', claim: 'Speed targets', target: 'LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75', source: 'Baseline run scheduled Oct 2026', status: 'Target', verify: 'Run PageSpeed' },
    { id: 'C-03', claim: 'Production stack', target: 'GPT-4o, Claude, Gemini, Llama; n8n, Make; ElevenLabs, Twilio; PostgreSQL', source: 'Build practice, Oct 2026', status: 'Practice', verify: 'Recent work' },
    { id: 'C-04', claim: 'CRM integrations', target: 'HubSpot, Salesforce, GoHighLevel, WhatsApp, Slack', source: 'Integration practice, Oct 2026', status: 'Practice', verify: 'Attribution demo call' },
    { id: 'C-05', claim: 'Structured data validates', target: '0 errors at publish', source: 'Schema.org validator, Oct 2026', status: 'Measured', verify: 'Validate this site' },
    { id: 'C-06', claim: 'Quote and kickoff SLAs', target: '48h quote; 45-min kickoff', source: 'Process commitment, Oct 2026', status: 'Process', verify: 'Start the clock' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getServices() {
    return Array.isArray(window.RL_SERVICES) ? window.RL_SERVICES.filter(function (s) { return !s.hidden; }) : [];
  }

  function getAutomations() {
    return Array.isArray(window.RL_AUTOMATIONS) ? window.RL_AUTOMATIONS.filter(function (a) { return !a.hidden; }) : [];
  }

  function getAutomationCategories() {
    return Array.isArray(window.RL_AUTOMATION_CATEGORIES)
      ? window.RL_AUTOMATION_CATEGORIES
      : ['All', 'Sales & CRM', 'Support', 'Content', 'AI Systems', 'Research', 'Operations'];
  }

  function renderServiceMark(type, size) {
    if (typeof window.RL_serviceMark === 'function') return window.RL_serviceMark(type, size || 'md');
    return '<span class="studio-mark" style="width:52px;height:52px;border-radius:14px;">' + ICON.briefcase + '</span>';
  }

  function renderAutomationMark(type, size) {
    if (typeof window.RL_automationMark === 'function') return window.RL_automationMark(type, size || 'sm');
    return '<span class="studio-mark" style="width:44px;height:44px;border-radius:12px;">' + ICON.workflow + '</span>';
  }

  function getWorkItems() {
    var items = [
      {
        id: 'rstate-automation',
        kind: 'case-study',
        title: 'RState Automation',
        tagline: 'Autonomous WhatsApp AI property concierge & n8n pipeline',
        service: 'WhatsApp AI',
        status: 'Live Case Study',
        statusClass: 'live',
        year: '2026',
        impact: '30-day follow-up',
        dot: '#10b981',
        bg: '#ecfdf5',
        image: '/images/rstate-banner-concierge.png',
        tags: ['WhatsApp AI', 'Real Estate', 'n8n']
      },
      {
        id: 'proof-ledger',
        kind: 'proof-ledger',
        title: 'Proof & Methodology',
        tagline: 'Claim Provenance Ledger (C-01 to C-06), freshness SLAs, and verification changelog.',
        service: 'Proof & Ledger',
        status: 'Claim Ledger',
        statusClass: 'ready',
        year: '2026',
        impact: '6 tracked claims',
        dot: '#eab308',
        bg: '#fefce8',
        image: null,
        tags: ['Verification', 'SEO & GEO', 'SLA']
      }
    ];
    getAutomations().slice(0, 6).forEach(function (a) {
      var dot = '#f59e0b';
      var bg = '#fefce8';
      if (a.category.indexOf('Sales') !== -1) { dot = '#3b82f6'; bg = '#eff6ff'; }
      else if (a.category.indexOf('Support') !== -1) { dot = '#10b981'; bg = '#ecfdf5'; }
      else if (a.category.indexOf('Content') !== -1) { dot = '#ec4899'; bg = '#fdf2f8'; }
      else if (a.category.indexOf('AI') !== -1) { dot = '#0f766e'; bg = '#f0fdfa'; }
      else if (a.category.indexOf('Research') !== -1) { dot = '#ea580c'; bg = '#fff7ed'; }
      items.push({
        id: a.id,
        kind: 'automation',
        title: a.title,
        tagline: a.shortDescription,
        service: a.category,
        status: a.status || 'Workflow ready',
        statusClass: 'ready',
        year: '2026',
        impact: 'Blueprint ready',
        dot: dot,
        bg: bg,
        image: a.workflowImage,
        tags: a.tags || []
      });
    });
    return items;
  }

  var state = {
    view: 'overview',
    workFilter: 'All Projects',
    workDetail: null,
    rstateNode: 0,
    rstateScenario: 0,
    rstateSimDone: false,
    serviceId: null,
    automationCategory: 'All',
    automationId: null,
    processIndex: 0,
    contactService: '',
    drawerOpen: false
  };

  function readInitialView() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qView = params.get('view');
      var hashView = (window.location.hash || '').replace(/^#/, '');
      var valid = ['overview', 'activity', 'work', 'services', 'automations', 'process', 'contact'];
      var chosen = qView || hashView || 'overview';
      if (chosen === 'results') {
        state.view = 'work';
        state.workDetail = null;
      } else if (chosen === 'rstate' || chosen === 'rstate-automation') {
        state.view = 'work';
        state.workDetail = 'rstate-automation';
      } else if (chosen === 'proof' || chosen === 'proof-ledger') {
        state.view = 'work';
        state.workDetail = 'proof-ledger';
      } else {
        state.view = valid.indexOf(chosen) !== -1 ? chosen : 'overview';
      }
      var qService = params.get('service');
      if (qService) state.contactService = qService;
    } catch (e) {}
  }

  function returnHome() {
    try { window.sessionStorage.setItem('cypher-skip-boot', '1'); } catch (e) {}
    window.location.href = HOME_URL;
  }

  function scrollMainTop() {
    window.scrollTo({ top: 0, behavior: 'auto' });
    var main = document.querySelector('.studio-main');
    if (main) main.scrollTop = 0;
  }

  function setView(view, opts) {
    opts = opts || {};
    if (view === 'results') view = 'work';
    state.view = view;
    if (!opts.keepDetail) {
      state.serviceId = null;
      state.automationId = null;
      state.workDetail = null;
    }
    if (opts.workDetail !== undefined) {
      state.workDetail = opts.workDetail;
    }
    if (opts.contactService !== undefined) {
      state.contactService = opts.contactService;
    }
    state.drawerOpen = false;
    document.body.classList.remove('studio-drawer-open');
    try {
      var nextHash = view === 'overview' ? '' : '#' + view;
      if (view === 'work' && state.workDetail) nextHash = '#' + state.workDetail;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', window.location.pathname + nextHash);
      }
    } catch (e) {}
    render();
    scrollMainTop();
  }

  function toggleDrawer(force) {
    state.drawerOpen = typeof force === 'boolean' ? force : !state.drawerOpen;
    document.body.classList.toggle('studio-drawer-open', state.drawerOpen);
    var sidebar = document.getElementById('studio-sidebar');
    var backdrop = document.getElementById('studio-backdrop');
    if (sidebar) sidebar.classList.toggle('is-open', state.drawerOpen);
    if (backdrop) backdrop.classList.toggle('is-open', state.drawerOpen);
  }

  function renderNavItem(id, label, iconSvg, badge) {
    var active = state.view === id;
    return (
      '<button type="button" class="studio-nav-item' + (active ? ' is-active' : '') + '"' +
      ' data-nav="' + id + '"' + (active ? ' aria-current="page"' : '') + '>' +
        '<span class="studio-nav-item__left">' + iconSvg + '<span>' + esc(label) + '</span></span>' +
        (badge ? '<span class="studio-nav-badge">' + esc(badge) + '</span>' : '') +
      '</button>'
    );
  }

  function renderOverview() {
    var servicesCount = getServices().length || 7;
    var automationsCount = getAutomations().length || 12;

    var techHtml = TECH_STACK.map(function (t) {
      return (
        '<div class="studio-tech-chip">' +
          '<div class="studio-tech-chip__badge" style="background:' + t.bg + ';color:' + t.fg + '">' + esc(t.code) + '</div>' +
          '<span>' + esc(t.name) + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="studio-overview studio-view">' +
        '<div class="studio-overview__bg" aria-hidden="true">' +
          '<img class="studio-overview__bg-img" src="/images/studio-bg-light.png" alt="">' +
          '<div class="studio-overview__cube"><img src="/images/studio-hero-cube.png" alt=""></div>' +
          '<div class="studio-overview__scrim-r"></div>' +
          '<div class="studio-overview__scrim-b"></div>' +
        '</div>' +
        '<div class="studio-overview__inner">' +
          '<div class="studio-hero">' +
            '<div class="studio-hero__copy">' +
              '<p class="studio-hero__kicker">Welcome to</p>' +
              '<h1 class="studio-hero__title">Cypher AI<span>Studio</span></h1>' +
              '<p class="studio-hero__desc">Engineering bespoke AI systems, voice agents, and custom workflows that remove manual work and help ambitious teams move faster.</p>' +
            '</div>' +
            '<div class="studio-dial-wrap" aria-hidden="true">' +
              '<div class="studio-dial">' +
                '<svg class="studio-dial__orbit" viewBox="0 0 100 100">' +
                  '<circle cx="50" cy="50" r="48" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="0.6" stroke-dasharray="4 4"/>' +
                  '<circle cx="50" cy="2" r="1.6" fill="#facc15"/>' +
                  '<circle cx="98" cy="50" r="1.1" fill="rgba(0,0,0,0.22)"/>' +
                  '<circle cx="2" cy="50" r="1.1" fill="rgba(0,0,0,0.22)"/>' +
                '</svg>' +
                '<svg class="studio-dial__main" viewBox="0 0 100 100">' +
                  '<circle class="studio-dial__bg-circle" cx="50" cy="50" r="48"/>' +
                  '<circle class="studio-dial__arc" cx="50" cy="50" r="48" transform="rotate(180 50 50)"/>' +
                '</svg>' +
                '<div class="studio-dial__words">' +
                  '<div class="studio-dial__word"><span class="studio-dial__dot"></span>BUILD</div>' +
                  '<div class="studio-dial__word"><span class="studio-dial__dot"></span>AUTOMATE</div>' +
                  '<div class="studio-dial__word"><span class="studio-dial__dot"></span>SCALE</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="studio-features-bar">' +
            '<div class="studio-feature-item">' +
              '<div class="studio-feature-item__icon studio-feature-item__icon--orange">' + ICON.zap + '</div>' +
              '<div><h4>Rapid Execution</h4><p>Focused 2-4 week sprints</p></div>' +
            '</div>' +
            '<div class="studio-feature-item">' +
              '<div class="studio-feature-item__icon studio-feature-item__icon--amber">' + ICON.cpu + '</div>' +
              '<div><h4>AI-Native</h4><p>Voice, chat &amp; workflows</p></div>' +
            '</div>' +
            '<div class="studio-feature-item">' +
              '<div class="studio-feature-item__icon studio-feature-item__icon--blue">' + ICON.process + '</div>' +
              '<div><h4>Connected Stack</h4><p>Syncs with your CRM</p></div>' +
            '</div>' +
            '<div class="studio-feature-item">' +
              '<div class="studio-feature-item__icon studio-feature-item__icon--green">' + ICON.chart + '</div>' +
              '<div><h4>Built to Scale</h4><p>Monitored in production</p></div>' +
            '</div>' +
          '</div>' +

          '<div class="studio-kpi-grid">' +
            '<div class="studio-kpi-wrap">' +
              '<div class="studio-kpi-card" data-spotlight="rgba(0,0,0,0.06)">' +
                '<div class="studio-spotlight"></div>' +
                '<div class="studio-kpi-card__head"><div class="studio-kpi-card__icon">' + ICON.workflow + '</div><span class="studio-kpi-card__label">Workflow Systems</span></div>' +
                '<div class="studio-kpi-card__value">' + automationsCount + '</div>' +
                '<div class="studio-kpi-card__foot"><span class="studio-kpi-card__note">Published blueprints</span>' +
                  '<svg width="58" height="28" viewBox="0 0 60 30" fill="none" stroke="#eab308" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 25 L16 15 L26 20 L40 6 L56 10"/></svg>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="studio-kpi-wrap">' +
              '<div class="studio-kpi-card" data-spotlight="rgba(0,0,0,0.06)">' +
                '<div class="studio-spotlight"></div>' +
                '<div class="studio-kpi-card__head"><div class="studio-kpi-card__icon">' + ICON.briefcase + '</div><span class="studio-kpi-card__label">Core Capabilities</span></div>' +
                '<div class="studio-kpi-card__value">' + servicesCount + '</div>' +
                '<div class="studio-kpi-card__foot"><span class="studio-kpi-card__note">Ready to scope</span>' +
                  '<svg width="58" height="28" viewBox="0 0 60 30" fill="none" stroke="#eab308" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 26 L18 19 L30 12 L44 17 L56 5"/></svg>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="studio-kpi-wrap">' +
              '<div class="studio-kpi-card" data-spotlight="rgba(0,0,0,0.06)">' +
                '<div class="studio-spotlight"></div>' +
                '<div class="studio-kpi-card__head"><div class="studio-kpi-card__icon">' + ICON.activity + '</div><span class="studio-kpi-card__label">Agent Coverage</span></div>' +
                '<div class="studio-kpi-card__value">24/7</div>' +
                '<div class="studio-kpi-card__foot"><span class="studio-kpi-card__note">Voice &amp; WhatsApp live</span>' +
                  '<div style="display:flex;align-items:flex-end;gap:4px;height:24px;">' +
                    '<span style="width:6px;height:11px;background:#facc15;border-radius:2px;display:block"></span>' +
                    '<span style="width:6px;height:16px;background:#facc15;border-radius:2px;display:block"></span>' +
                    '<span style="width:6px;height:24px;background:#facc15;border-radius:2px;display:block"></span>' +
                    '<span style="width:6px;height:19px;background:#facc15;border-radius:2px;display:block"></span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="studio-kpi-wrap">' +
              '<div class="studio-kpi-card" data-spotlight="rgba(0,0,0,0.06)">' +
                '<div class="studio-spotlight"></div>' +
                '<div class="studio-kpi-card__head"><div class="studio-kpi-card__icon">' + ICON.check + '</div><span class="studio-kpi-card__label">Delivery Sprint</span></div>' +
                '<div class="studio-kpi-card__value">1-4w</div>' +
                '<div class="studio-kpi-card__foot"><span class="studio-kpi-card__note">Quote within 48 hrs</span>' +
                  '<svg width="58" height="28" viewBox="0 0 60 30" fill="none" stroke="#eab308" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 26 L20 14 L34 17 L46 8 L56 4"/></svg>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="studio-lower-grid">' +
            '<button type="button" class="studio-ql-card" data-spotlight="rgba(250,204,21,0.16)" data-go="work">' +
              '<div class="studio-spotlight"></div>' +
              '<div class="studio-ql-card__wave"><img src="/repeatless-import/assets/quick-launch-wave.png" alt=""></div>' +
              '<div class="studio-ql-card__glow"></div>' +
              '<div class="studio-ql-card__icon">' + ICON.layers + '</div>' +
              '<h3>Explore Our Work</h3>' +
              '<p>Open selected case studies and live automation systems built by Cypher AI.</p>' +
              '<span class="studio-ql-card__arrow">' + ICON.arrowRight + '</span>' +
            '</button>' +

            '<button type="button" class="studio-ql-card" data-spotlight="rgba(250,204,21,0.16)" data-go="services">' +
              '<div class="studio-spotlight"></div>' +
              '<div class="studio-ql-card__wave studio-ql-card__wave--flip"><img src="/repeatless-import/assets/quick-launch-wave.png" alt=""></div>' +
              '<div class="studio-ql-card__glow"></div>' +
              '<div class="studio-ql-card__icon">' + ICON.briefcase + '</div>' +
              '<h3>Core Services</h3>' +
              '<p>Discover voice agents, CRM sync, custom web platforms, and AI workflows.</p>' +
              '<span class="studio-ql-card__arrow">' + ICON.arrowRight + '</span>' +
            '</button>' +

            '<div class="studio-tech-panel">' +
              '<h4 class="studio-tech-panel__title">Technologies We Use</h4>' +
              '<div class="studio-tech-panel__scroll"><div class="studio-tech-grid">' + techHtml + '</div></div>' +
              '<div class="studio-tech-panel__fade" aria-hidden="true"></div>' +
            '</div>' +
          '</div>' +

          '<div class="studio-trust-banner">' +
            '<div class="studio-trust-item">' +
              '<div class="studio-trust-item__icon" style="background:#fff7ed;color:#ea580c">' + ICON.clock + '</div>' +
              '<div><h5>On-time delivery</h5><p>We respect your timeline</p></div>' +
            '</div>' +
            '<div class="studio-trust-item">' +
              '<div class="studio-trust-item__icon" style="background:#fefce8;color:#ca8a04">' + ICON.users + '</div>' +
              '<div><h5>Transparent process</h5><p>Always in the loop</p></div>' +
            '</div>' +
            '<div class="studio-trust-item">' +
              '<div class="studio-trust-item__icon" style="background:#eff6ff;color:#2563eb">' + ICON.headset + '</div>' +
              '<div><h5>Dedicated support</h5><p>Post-launch monitoring</p></div>' +
            '</div>' +
            '<div class="studio-trust-item">' +
              '<div class="studio-trust-item__icon" style="background:#ecfdf5;color:#059669">' + ICON.shield + '</div>' +
              '<div><h5>Secure &amp; reliable</h5><p>Built with guardrails</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderRstateCaseStudy() {
    var activeNode = RSTATE_NODES[state.rstateNode] || RSTATE_NODES[0];
    var activeScenario = RSTATE_SCENARIOS[state.rstateScenario] || RSTATE_SCENARIOS[0];

    var specsHtml = RSTATE_SPECS.map(function (sp) {
      return '<div class="studio-cs-spec"><span>' + esc(sp.label) + '</span><strong>' + esc(sp.value) + '</strong></div>';
    }).join('');

    var kpisHtml = RSTATE_KPIS.map(function (k) {
      return (
        '<div class="studio-cs-kpi">' +
          '<div class="studio-cs-kpi__val">' + esc(k.value) + '</div>' +
          '<div class="studio-cs-kpi__delta">' + esc(k.delta) + '</div>' +
          '<div class="studio-cs-kpi__label">' + esc(k.label) + '</div>' +
        '</div>'
      );
    }).join('');

    var nodesHtml = RSTATE_NODES.map(function (n, idx) {
      return (
        '<button type="button" class="studio-n8n-node' + (idx === state.rstateNode ? ' is-active' : '') + (state.rstateSimDone ? ' is-sim-ok' : '') + '" data-rstate-node="' + idx + '">' +
          '<span class="studio-n8n-node__idx">' + (idx + 1) + '</span>' +
          '<strong>' + esc(n.name) + '</strong>' +
          '<small>' + esc(n.sub) + '</small>' +
          '<span class="studio-n8n-node__meta">' + esc(n.badge) + ' &bull; ' + esc(n.time) + '</span>' +
        '</button>'
      );
    }).join('');

    var scenarioTabsHtml = RSTATE_SCENARIOS.map(function (sc, idx) {
      return (
        '<button type="button" class="studio-pill studio-pill--dark' + (idx === state.rstateScenario ? ' is-active' : '') + '" data-rstate-scenario="' + idx + '">' +
          esc(sc.label) +
        '</button>'
      );
    }).join('');

    var messagesHtml = activeScenario.messages.map(function (m) {
      return (
        '<div class="studio-wa-msg studio-wa-msg--' + m.from + '">' +
          '<p>' + esc(m.text) + '</p>' +
          '<span>' + esc(m.time) + '</span>' +
        '</div>'
      );
    }).join('');

    var benchRowsHtml = RSTATE_BENCHMARKS.map(function (row) {
      return (
        '<tr>' +
          '<td><strong>' + esc(row[0]) + '</strong></td>' +
          '<td>' + esc(row[1]) + '</td>' +
          '<td>' + esc(row[2]) + '</td>' +
          '<td class="is-highlight">' + esc(row[3]) + '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<button type="button" class="studio-inline-back" data-work-back>' + ICON.arrowLeft + ' Back to Selected Work</button>' +

          '<div class="studio-cs-hero">' +
            '<div class="studio-cs-tags">' +
              '<span class="studio-status-pill studio-status-pill--live">Live Case Study</span>' +
              '<span class="studio-chip">WhatsApp Cloud API</span>' +
              '<span class="studio-chip">n8n Orchestration</span>' +
              '<span class="studio-chip">Real Estate Concierge</span>' +
            '</div>' +
            '<h1 class="studio-page__title">RState Automation</h1>' +
            '<p class="studio-page__subtitle">Autonomous WhatsApp AI Concierge &amp; Scheduling Pipeline with 30-day automated client follow-up and real-time CRM sync.</p>' +
            '<div class="studio-cs-actions">' +
              '<button type="button" class="studio-cta-primary" style="width:auto;padding:0 24px;" data-request-service="WhatsApp Automation (RState-style)">Build a similar system ' + ICON.arrowRight + '</button>' +
              '<button type="button" class="studio-cta-secondary" data-work-open="proof-ledger">View Proof Ledger ' + ICON.shield + '</button>' +
            '</div>' +
          '</div>' +

          '<figure class="studio-cs-figure">' +
            '<img src="/images/rstate-banner-concierge.png" alt="RState Automation high-contrast operating console">' +
            '<figcaption>RState operating console: real-time Palm Jumeirah villa inventory, active WhatsApp concierge dialogue, priority intent gauge (92/100), and live n8n workflow execution feeds.</figcaption>' +
          '</figure>' +

          '<div class="studio-cs-specs">' + specsHtml + '</div>' +
          '<div class="studio-cs-kpis">' + kpisHtml + '</div>' +

          '<div class="studio-cs-section">' +
            '<div class="studio-cs-section__head">' +
              '<div><h2>Interactive n8n Automation Canvas</h2><p>Click any node below to inspect its live JSON payload, or run a simulated test execution.</p></div>' +
              '<button type="button" class="studio-cta-primary" style="width:auto;padding:0 20px;" data-rstate-sim>' + ICON.zap + ' ' + (state.rstateSimDone ? 'Simulation Complete - Re-run' : 'Run Live Test Simulation') + '</button>' +
            '</div>' +
            '<div class="studio-n8n-flow">' + nodesHtml + '</div>' +
            '<div class="studio-n8n-inspector">' +
              '<div class="studio-n8n-inspector__head"><span>Node ' + (state.rstateNode + 1) + ': ' + esc(activeNode.name) + '</span><span class="studio-status-pill studio-status-pill--live">200 OK</span></div>' +
              '<pre>' + esc(activeNode.payload) + '</pre>' +
            '</div>' +
          '</div>' +

          '<div class="studio-cs-section">' +
            '<h2>Live WhatsApp Interactive Experience</h2>' +
            '<p>Switch between customer journeys to see how RState responds in real time over WhatsApp.</p>' +
            '<div class="studio-pills">' + scenarioTabsHtml + '</div>' +
            '<div class="studio-wa-box">' +
              '<div class="studio-wa-head"><div class="studio-wa-avatar">R</div><div><strong>RState Concierge Agent</strong><small>Verified &bull; Replies in under 15 seconds</small></div></div>' +
              '<div class="studio-wa-body">' + messagesHtml + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="studio-cs-section">' +
            '<h2>Production n8n Architecture Blueprint</h2>' +
            '<p>End-to-end schematic connecting WhatsApp inquiry webhooks, AI decision logic, Google Calendar site visit booking, and HubSpot CRM synchronization.</p>' +
            '<figure class="studio-cs-figure">' +
              '<img src="/images/rstate-n8n-concierge.png" alt="RState Automation n8n workflow architecture blueprint">' +
              '<figcaption>Webhook ingestion (WhatsApp), n8n AI Concierge agent, WhatsApp Cloud API sender, Google Calendar booker, HubSpot CRM updater, and 30-day follow-up wait loop.</figcaption>' +
            '</figure>' +
          '</div>' +

          '<div class="studio-cs-section">' +
            '<h2>Comparative Performance Benchmarks</h2>' +
            '<p>90-day comparison across legacy manual staff follow-up, generic WhatsApp blasts, and RState Automation (n8n + AI).</p>' +
            '<div class="studio-bench-wrap">' +
              '<table class="studio-bench-table">' +
                '<thead><tr><th>Capability</th><th>Manual Staff Follow-Up</th><th>Generic WhatsApp Blasts</th><th>RState Automation (n8n + AI)</th></tr></thead>' +
                '<tbody>' + benchRowsHtml + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +

          '<div class="studio-cs-roi">' +
            '<div>' +
              '<h2>Commercial ROI</h2>' +
              '<ul>' +
                '<li><strong>412 Confirmed VIP Site Visits Monthly:</strong> A 3.8x lift over manual staff follow-up.</li>' +
                '<li><strong>$4.2M in Bookings From Follow-Up Archives:</strong> 180+ past inquiries re-engaged via automated updates.</li>' +
                '<li><strong>89.4% Client Engagement on WhatsApp:</strong> Direct two-way dialogue instead of voicemails.</li>' +
                '<li><strong>Zero Missed Nights &amp; Weekends Inquiries:</strong> 100% answered and booked automatically.</li>' +
              '</ul>' +
            '</div>' +
            '<blockquote class="studio-cs-quote">' +
              '<p>&ldquo;RState Automation handles inquiries in seconds, books our site visits flawlessly, and follows up with architectural updates so thoughtfully that clients assume they are speaking with our top partner.&rdquo;</p>' +
              '<footer><strong>Rajeshwar Kulkarni</strong><span>Chief Marketing Officer, RState Luxury Living</span></footer>' +
            '</blockquote>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderProofLedger() {
    var rowsHtml = PROOF_ROWS.map(function (r) {
      var pillClass = r.status === 'Measured' ? 'live' : 'ready';
      return (
        '<tr>' +
          '<td><strong>' + esc(r.id) + ' - ' + esc(r.claim) + '</strong></td>' +
          '<td>' + esc(r.target) + '</td>' +
          '<td>' + esc(r.source) + '</td>' +
          '<td><span class="studio-status-pill studio-status-pill--' + pillClass + '">' + esc(r.status) + '</span></td>' +
          '<td>' + esc(r.verify) + '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<button type="button" class="studio-inline-back" data-work-back>' + ICON.arrowLeft + ' Back to Selected Work</button>' +

          '<div class="studio-cs-tags"><span class="studio-status-pill studio-status-pill--ready">Claim Provenance Ledger</span><span class="studio-chip">Updated 12 October 2026</span></div>' +
          '<h1 class="studio-page__title">Proof &amp; Methodology</h1>' +
          '<p class="studio-page__subtitle">How every claim published by Cypher AI is sourced, verified, and audited. Targets are labeled targets, processes are labeled processes, and rows graduate to measured data only after a dated verification run.</p>' +
          '<div class="studio-accent-bar"></div>' +

          '<div class="studio-detail-overview">' +
            '<h3>' + ICON.shield + ' How a ledger row is verified</h3>' +
            '<p>Every row resolves to one of three checks: a live tool run (PageSpeed, Schema.org validator, or Search Console), a live site page showing production practice, or a dated process commitment you can hold us to in writing (48-hour quote, 45-minute kickoff).</p>' +
          '</div>' +

          '<div class="studio-bench-wrap" style="margin-bottom:26px;">' +
            '<table class="studio-bench-table">' +
              '<thead><tr><th>Claim</th><th>Number or Target</th><th>Source + Date</th><th>Status</th><th>Verification</th></tr></thead>' +
              '<tbody>' + rowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="studio-process-cols" style="margin-bottom:26px;">' +
            '<div class="studio-process-col">' +
              '<h4>Freshness SLAs</h4>' +
              '<ul>' +
                '<li>Stack &amp; integration rows (C-03, C-04): re-confirmed quarterly</li>' +
                '<li>Speed rows (C-02): re-run after template, hosting, or script changes</li>' +
                '<li>Schema rows (C-05): re-validated on every publish</li>' +
                '<li>Process rows (C-01, C-06): reviewed annually</li>' +
              '</ul>' +
            '</div>' +
            '<div class="studio-process-col">' +
              '<h4>Changelog</h4>' +
              '<ul>' +
                '<li><strong>v1.0 - 12 October 2026:</strong> Rows C-01 through C-06 opened; C-05 verified at publish; C-02 baseline scheduled.</li>' +
                '<li>Expired rows stay flagged with their previous date until re-verified.</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<button type="button" class="studio-cta-primary" style="width:auto;padding:0 26px;" data-request-service="AI SEO &amp; Automation Audit">Start a project ' + ICON.arrowRight + '</button>' +
        '</div>' +
      '</section>'
    );
  }

  function renderWork() {
    if (state.workDetail === 'rstate-automation') return renderRstateCaseStudy();
    if (state.workDetail === 'proof-ledger') return renderProofLedger();

    var allItems = getWorkItems();
    var filter = state.workFilter;
    var filtered = filter === 'All Projects'
      ? allItems
      : allItems.filter(function (item) {
          return item.service.toLowerCase().indexOf(filter.toLowerCase()) !== -1 ||
            item.tags.some(function (t) { return t.toLowerCase().indexOf(filter.toLowerCase()) !== -1; });
        });

    var filtersHtml = WORK_FILTERS.map(function (cat) {
      return (
        '<button type="button" class="studio-pill' + (filter === cat ? ' is-active' : '') + '" data-work-filter="' + esc(cat) + '">' +
          esc(cat) +
        '</button>'
      );
    }).join('');

    var cardsHtml = filtered.map(function (item) {
      var isCase = item.kind === 'case-study';
      var isProof = item.kind === 'proof-ledger';
      var mediaClass = isCase
        ? 'studio-work-card__media studio-work-card__media--cover'
        : (isProof ? 'studio-work-card__media studio-work-card__media--ledger' : 'studio-work-card__media studio-work-card__media--contain');
      var mediaMarkup = item.image
        ? '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy">'
        : (isProof
            ? '<div class="studio-ledger-cover">' + ICON.shield + '<span>C-01 to C-06</span><small>Claim Provenance Ledger</small></div>'
            : ICON.workflow);
      var attr = isCase
        ? 'data-work-open="rstate-automation"'
        : (isProof ? 'data-work-open="proof-ledger"' : 'data-open-automation="' + esc(item.id) + '"');
      var ctaLabel = isCase ? 'Read case study' : (isProof ? 'Open ledger' : 'View workflow');
      var tagsHtml = (item.tags || []).slice(0, 3).map(function (t) {
        return '<span class="studio-chip">' + esc(t) + '</span>';
      }).join('');
      return (
        '<button type="button" class="studio-work-card" ' + attr + '>' +
          '<div class="' + mediaClass + '">' + mediaMarkup + '</div>' +
          '<div class="studio-work-card__body">' +
            '<div class="studio-work-card__meta">' +
              '<span class="studio-status-pill studio-status-pill--' + item.statusClass + '">' + esc(item.status) + '</span>' +
              '<span class="studio-work-card__year">' + esc(item.year) + '</span>' +
            '</div>' +
            '<h3 class="studio-work-card__title">' + esc(item.title) + '</h3>' +
            '<p class="studio-work-card__desc">' + esc(item.tagline) + '</p>' +
            '<div class="studio-work-card__service"><span class="studio-dot" style="background:' + item.dot + '"></span><span>' + esc(item.service) + '</span></div>' +
            (tagsHtml ? '<div class="studio-chips">' + tagsHtml + '</div>' : '') +
            '<div class="studio-work-card__foot">' +
              '<span class="studio-impact-cell">' + esc(item.impact) + '</span>' +
              '<span class="studio-work-card__cta">' + ctaLabel + ' ' + ICON.arrowRight + '</span>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    if (!cardsHtml) {
      cardsHtml = '<div class="studio-work-empty">No entries match this filter yet.</div>';
    }

    return (
      '<section class="studio-page studio-page--alt studio-view">' +
        '<svg class="studio-page__lines" viewBox="0 0 500 320" fill="none" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">' +
          '<line x1="500" y1="0" x2="0" y2="320" stroke="#8a8a9a" stroke-width="0.6" opacity="0.2"/>' +
          '<line x1="500" y1="48" x2="48" y2="320" stroke="#8a8a9a" stroke-width="0.6" opacity="0.2"/>' +
          '<line x1="500" y1="96" x2="96" y2="320" stroke="#8a8a9a" stroke-width="0.6" opacity="0.2"/>' +
          '<line x1="500" y1="144" x2="144" y2="320" stroke="#8a8a9a" stroke-width="0.6" opacity="0.2"/>' +
          '<line x1="500" y1="192" x2="192" y2="320" stroke="#8a8a9a" stroke-width="0.6" opacity="0.2"/>' +
        '</svg>' +
        '<div class="studio-page__decor" aria-hidden="true"><img src="/images/studio-work-cube.png" alt=""></div>' +
        '<div class="studio-page__inner">' +
          '<div class="studio-breadcrumb"><span>Work</span><span>&rsaquo;</span><strong>All Projects</strong></div>' +
          '<h1 class="studio-page__title">Selected Work</h1>' +
          '<p class="studio-page__subtitle">Live AI case studies and ready-to-deploy workflow systems engineered by Cypher AI.</p>' +
          '<div class="studio-accent-bar"></div>' +

          '<div class="studio-work-kpis">' +
            '<div class="studio-work-kpi">' +
              '<div class="studio-work-kpi__head">' + ICON.briefcase + '<span>Published Case Study</span></div>' +
              '<div class="studio-work-kpi__num">1</div>' +
              '<div class="studio-work-kpi__foot"><span>RState Automation live</span>' +
                '<svg width="62" height="28" viewBox="0 0 64 32" fill="none"><path d="M2 27 C14 24, 24 20, 34 15 S48 8, 56 4" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><path d="M51 2 L57 4 L55 10" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
              '</div>' +
            '</div>' +
            '<div class="studio-work-kpi">' +
              '<div class="studio-work-kpi__head">' + ICON.workflow + '<span>Workflow Blueprints</span></div>' +
              '<div class="studio-work-kpi__num">' + getAutomations().length + '</div>' +
              '<div class="studio-work-kpi__foot"><span>Interactive system library</span>' +
                '<svg width="62" height="28" viewBox="0 0 64 32" fill="none"><path d="M2 28 C12 24, 22 20, 32 14 S46 7, 56 3" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><path d="M51 1 L57 3 L55 9" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
              '</div>' +
            '</div>' +
            '<div class="studio-work-kpi">' +
              '<div class="studio-work-kpi__head">' + ICON.activity + '<span>Agent Uptime Mode</span></div>' +
              '<div class="studio-work-kpi__num">24/7</div>' +
              '<div class="studio-work-kpi__foot"><span>Autonomous response ready</span>' +
                '<svg width="38" height="38" viewBox="0 0 40 40" style="transform:rotate(-90deg)"><circle cx="20" cy="20" r="16" fill="none" stroke="#e5e7eb" stroke-width="4"/><circle cx="20" cy="20" r="16" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="100.5" stroke-dashoffset="4" stroke-linecap="round"/></svg>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="studio-pills">' + filtersHtml + '</div>' +

          '<div class="studio-work-grid">' +
            cardsHtml +
          '</div>' +

          '<div class="studio-preserved-note">' +
            '<span>Want to explore every automation diagram in detail?</span>' +
            '<a href="#automations" data-go="automations">Open Automation Library ' + ICON.arrowRight + '</a>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderServices() {
    var services = getServices();
    if (state.serviceId) {
      var s = services.find(function (x) { return x.id === state.serviceId; });
      if (s) {
        var delivHtml = (s.deliverables || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
        var procHtml = (s.process || []).map(function (p, i) {
          return (
            '<div class="studio-step-card">' +
              '<div class="studio-step-card__num">' + (i + 1) + '</div>' +
              '<div><h4>' + esc(p.title) + '</h4><p>' + esc(p.description) + '</p></div>' +
            '</div>'
          );
        }).join('');
        var faqHtml = (s.faq || []).map(function (q) {
          return '<div class="studio-faq-item"><h4>' + esc(q.question) + '</h4><p>' + esc(q.answer) + '</p></div>';
        }).join('');
        var techHtml = (s.techStack || []).map(function (t) { return '<span class="studio-chip">' + esc(t) + '</span>'; }).join('');

        return (
          '<section class="studio-page studio-view">' +
            '<div class="studio-page__inner">' +
              '<button type="button" class="studio-inline-back" data-service-back>' + ICON.arrowLeft + ' Back to all services</button>' +
              '<div class="studio-detail-head">' +
                renderServiceMark(s.logoType, 'lg') +
                '<div><h1>' + esc(s.title) + '</h1><p>' + esc(s.oneLine) + '</p></div>' +
              '</div>' +
              '<div class="studio-detail-overview">' +
                '<h3>' + ICON.target + ' Overview</h3>' +
                '<p>' + esc(s.description) + '</p>' +
              '</div>' +
              '<div class="studio-detail-grid">' +
                '<div>' +
                  '<div class="studio-detail-section"><h3>' + ICON.check + ' What You Get</h3><ul class="studio-deliverables">' + delivHtml + '</ul></div>' +
                  '<div class="studio-detail-section"><h3>' + ICON.listOrdered + ' How We Build It</h3><div class="studio-step-list">' + procHtml + '</div></div>' +
                  '<div class="studio-detail-section"><h3>' + ICON.help + ' Frequently Asked Questions</h3><div class="studio-faq-list">' + faqHtml + '</div></div>' +
                '</div>' +
                '<div class="studio-detail-side">' +
                  '<div class="studio-invest-card">' +
                    '<div><div class="studio-invest-card__label">' + ICON.banknote + ' Investment</div><div class="studio-invest-card__val">' + esc(s.priceLabel) + '</div></div>' +
                    '<div><div class="studio-invest-card__label">' + ICON.clock + ' Timeline</div><div class="studio-invest-card__val">' + esc(s.timelineEstimate) + '</div></div>' +
                    '<button type="button" class="studio-cta-primary" data-request-service="' + esc(s.title) + '">Request this service ' + ICON.arrowRight + '</button>' +
                  '</div>' +
                  '<div class="studio-side-card"><h4>' + ICON.code + ' Tech Stack</h4><div class="studio-chips">' + techHtml + '</div></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>'
        );
      }
    }

    var cardsHtml = services.map(function (s) {
      return (
        '<button type="button" class="studio-service-card" data-service-id="' + esc(s.id) + '">' +
          '<div class="studio-service-card__top">' +
            renderServiceMark(s.logoType, 'md') +
            '<span class="studio-service-card__arrow">' + ICON.arrowRight + '</span>' +
          '</div>' +
          '<h3>' + esc(s.title) + '</h3>' +
          '<p>' + esc(s.oneLine) + '</p>' +
          '<div class="studio-service-card__foot">' +
            '<span>' + ICON.banknote + esc(s.priceLabel) + '</span>' +
            '<span>' + ICON.clock + esc(s.timelineEstimate) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<h1 class="studio-page__title">Our Capabilities</h1>' +
          '<p class="studio-page__subtitle">AI automation, voice agents, CRM sync, and custom software built for real business outcomes.</p>' +
          '<div class="studio-accent-bar"></div>' +
          '<div class="studio-services-grid">' + cardsHtml + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAutomations() {
    var all = getAutomations();
    if (state.automationId) {
      var a = all.find(function (x) { return x.id === state.automationId; });
      if (a) {
        var tagsHtml = (a.tags || []).map(function (t) { return '<span class="studio-chip">' + esc(t) + '</span>'; }).join('');
        return (
          '<section class="studio-page studio-view">' +
            '<div class="studio-page__inner">' +
              '<button type="button" class="studio-inline-back" data-auto-back>' + ICON.arrowLeft + ' Back to automations</button>' +
              '<div class="studio-detail-head">' +
                renderAutomationMark(a.logoType, 'lg') +
                '<div><div class="studio-auto-cat">' + esc(a.category) + '</div><h1>' + esc(a.title) + '</h1></div>' +
              '</div>' +
              '<div class="studio-detail-grid">' +
                '<div>' +
                  '<div class="studio-detail-overview">' +
                    '<h3>' + ICON.workflow + ' How this workflow is structured</h3>' +
                    '<p>' + esc(a.explainer) + '</p>' +
                  '</div>' +
                  '<div class="studio-detail-section">' +
                    '<h3>' + ICON.check + ' Capabilities</h3>' +
                    '<div class="studio-chips">' + tagsHtml + '</div>' +
                  '</div>' +
                  '<div class="studio-detail-section">' +
                    '<h3>Status</h3>' +
                    '<span class="studio-status-pill studio-status-pill--live">' + esc(a.status || 'Workflow ready') + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="studio-detail-side">' +
                  '<div class="studio-auto-canvas"><img src="' + esc(a.workflowImage) + '" alt="Workflow diagram for ' + esc(a.title) + '"></div>' +
                  '<button type="button" class="studio-cta-primary" data-request-service="' + esc(a.title) + '">Discuss a similar system ' + ICON.arrowRight + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>'
        );
      }
    }

    var cats = getAutomationCategories();
    var pillsHtml = cats.map(function (c) {
      return '<button type="button" class="studio-pill studio-pill--dark' + (state.automationCategory === c ? ' is-active' : '') + '" data-auto-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');

    var filtered = state.automationCategory === 'All'
      ? all
      : all.filter(function (e) {
          return (e.category || '').indexOf(state.automationCategory) !== -1 || (e.tags || []).indexOf(state.automationCategory) !== -1;
        });

    var featuredHtml = '';
    var restHtml = '';
    if (filtered.length > 0) {
      var f = filtered[0];
      featuredHtml = (
        '<button type="button" class="studio-auto-featured" data-auto-id="' + esc(f.id) + '">' +
          '<div class="studio-auto-media"><img src="' + esc(f.workflowImage) + '" alt="Workflow for ' + esc(f.title) + '"></div>' +
          '<div class="studio-auto-featured__body">' +
            renderAutomationMark(f.logoType, 'lg') +
            '<div class="studio-auto-cat">' + esc(f.category) + '</div>' +
            '<h2>' + esc(f.title) + '</h2>' +
            '<p>' + esc(f.explainer) + '</p>' +
            '<div class="studio-chips">' + (f.tags || []).map(function (t) { return '<span class="studio-chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
            '<span class="studio-view-link">View workflow ' + ICON.arrowRight + '</span>' +
          '</div>' +
        '</button>'
      );
      restHtml = filtered.slice(1).map(function (e) {
        return (
          '<button type="button" class="studio-auto-card" data-auto-id="' + esc(e.id) + '">' +
            '<div class="studio-auto-card__img"><img src="' + esc(e.workflowImage) + '" alt="Workflow for ' + esc(e.title) + '" loading="lazy"></div>' +
            '<div class="studio-auto-card__body">' +
              '<div class="studio-auto-card__top">' + renderAutomationMark(e.logoType, 'sm') + '<span class="studio-auto-cat">' + esc(e.category) + '</span></div>' +
              '<h3>' + esc(e.title) + '</h3>' +
              '<p>' + esc(e.shortDescription) + '</p>' +
              '<div class="studio-chips">' + (e.tags || []).slice(0, 2).map(function (t) { return '<span class="studio-chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
              '<span class="studio-view-link">View workflow ' + ICON.arrowRight + '</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');
    }

    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<div class="studio-breadcrumb"><span>Agency Apps</span><span>&rsaquo;</span><strong>Automation Library</strong></div>' +
          '<h1 class="studio-page__title">Automations</h1>' +
          '<p class="studio-page__subtitle">Selected workflow systems designed to remove repetitive work, connect tools, and keep operations moving.</p>' +
          '<div class="studio-accent-bar"></div>' +
          '<div class="studio-pills">' + pillsHtml + '</div>' +
          (filtered.length
            ? featuredHtml + '<div class="studio-auto-grid">' + restHtml + '</div>'
            : '<div style="padding:48px;text-align:center;color:#6b7280;background:#fff;border-radius:20px;border:1px solid #eef0f3;">No workflows found for this category.</div>') +
        '</div>' +
      '</section>'
    );
  }

  function renderProcess() {
    var step = PROCESS_STEPS[state.processIndex] || PROCESS_STEPS[0];
    var trackHtml = PROCESS_STEPS.map(function (s, idx) {
      return (
        '<button type="button" class="studio-process-step-btn' + (idx === state.processIndex ? ' is-active' : '') + '" data-step-idx="' + idx + '">' +
          '<span class="studio-process-step-btn__num">' + s.num + '</span>' +
          '<span><strong>' + esc(s.title) + '</strong><small>Stage ' + (idx + 1) + ' of ' + PROCESS_STEPS.length + '</small></span>' +
        '</button>'
      );
    }).join('');

    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<h1 class="studio-page__title">Our Process</h1>' +
          '<p class="studio-page__subtitle">A repeatable methodology for taking AI automation from discovery call to live production.</p>' +
          '<div class="studio-accent-bar"></div>' +
          '<div class="studio-process-track">' + trackHtml + '</div>' +
          '<div class="studio-process-panel">' +
            '<div class="studio-process-panel__num">Stage ' + step.num + '</div>' +
            '<h2>' + esc(step.title) + '</h2>' +
            '<p>' + esc(step.description) + '</p>' +
            '<div class="studio-process-cols">' +
              '<div class="studio-process-col"><h4>Key Activities</h4><ul>' + step.activities.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>' +
              '<div class="studio-process-col"><h4>Deliverables</h4><ul>' + step.deliverables.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div>' +
            '</div>' +
          '</div>' +
          '<div class="studio-process-nav">' +
            '<button type="button" class="studio-cta-secondary" data-step-prev' + (state.processIndex === 0 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>' + ICON.arrowLeft + ' Back</button>' +
            '<button type="button" class="studio-cta-primary" style="width:auto;padding:0 26px;" data-step-next' + (state.processIndex === PROCESS_STEPS.length - 1 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>Next Step ' + ICON.arrowRight + '</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderActivity() {
    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<h1 class="studio-page__title">Activity Feed</h1>' +
          '<p class="studio-page__subtitle">Recent updates inside Cypher AI Studio. Click any entry to open it right here.</p>' +
          '<div class="studio-accent-bar"></div>' +
          '<div class="studio-feed-list">' +
            '<button type="button" class="studio-feed-item studio-feed-item--btn" data-work-open="rstate-automation">' +
              '<div class="studio-feed-item__icon">' + ICON.check + '</div>' +
              '<div><h4>RState Automation case study is live</h4><p>Full interactive breakdown of the WhatsApp AI property concierge and n8n follow-up pipeline.</p><span class="studio-feed-item__meta">Work &bull; Open in Studio</span></div>' +
            '</button>' +
            '<button type="button" class="studio-feed-item studio-feed-item--btn" data-go="automations">' +
              '<div class="studio-feed-item__icon">' + ICON.workflow + '</div>' +
              '<div><h4>' + getAutomations().length + ' workflow blueprints active</h4><p>Browse structured n8n, voice, RAG, support, and content automation diagrams right inside the Studio.</p><span class="studio-feed-item__meta">Automation Library &bull; Open in Studio</span></div>' +
            '</button>' +
            '<button type="button" class="studio-feed-item studio-feed-item--btn" data-work-open="proof-ledger">' +
              '<div class="studio-feed-item__icon">' + ICON.shield + '</div>' +
              '<div><h4>Proof &amp; Methodology ledger available</h4><p>Inspect claim provenance rows C-01 through C-06, freshness SLAs, and changelog right inside Work.</p><span class="studio-feed-item__meta">Verification &bull; Open in Studio</span></div>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderContact() {
    var serviceOpts = ['AI Automation', 'AI Agent / Chatbot', 'Chatbots & Dialogflow', 'Travel Voice & Chatbot AI Agent', 'Voice Agents', 'Voice AI & IVR (ElevenLabs)', 'Calling Agents (Twilio)', 'Custom Workflows', 'CRM & Tool Integration', 'AI SEO & GEO', 'UGC Ads Generator', 'Dashboard & Analytics', 'Full-stack Implementation', 'RAG / Knowledge Base AI', 'Custom Request', 'Not sure yet'];
    var inIndia = false;
    try { inIndia = Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Kolkata'; } catch (e) {}
    var budgets = inIndia
      ? ['Prefer not to say', 'Under ₹20,000', '₹20,000 - ₹50,000', '₹50,000 - ₹1,00,000', '₹1,00,000 - ₹3,00,000', '₹3,00,000+']
      : ['Prefer not to say', 'Under $500', '$500 - $1,000', '$1,000 - $5,000', '$5,000 - $15,000', '$15,000+'];
    var budgetHtml = budgets.map(function (value, index) {
      return '<option value="' + (index ? esc(value) : '') + '">' + esc(value) + '</option>';
    }).join('');
    if (state.contactService && serviceOpts.indexOf(state.contactService) === -1) {
      serviceOpts.unshift(state.contactService);
    }
    var optionsHtml = serviceOpts.map(function (opt) {
      var sel = state.contactService === opt ? ' selected' : '';
      return '<option value="' + esc(opt) + '"' + sel + '>' + esc(opt) + '</option>';
    }).join('');

    return (
      '<section class="studio-page studio-view">' +
        '<div class="studio-page__inner">' +
          '<h1 class="studio-page__title">Let’s build something that works smarter.</h1>' +
          '<p class="studio-page__subtitle">Tell us what you’re working on. We’ll help you find a practical way forward.</p>' +
          '<div class="studio-accent-bar"></div>' +
          '<div class="studio-contact-grid">' +
            '<form class="studio-form-card" id="studio-contact-form" novalidate>' +
              '<div class="studio-form-row">' +
                '<div class="studio-field"><label for="sc-name">Your name</label><input id="sc-name" name="name" type="text" autocomplete="name" placeholder="Your name" required></div>' +
                '<div class="studio-field"><label for="sc-email">Email</label><input id="sc-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required></div>' +
              '</div>' +
              '<div class="studio-form-row">' +
                '<div class="studio-field"><label for="sc-company">Company (optional)</label><input id="sc-company" name="company" autocomplete="organization" placeholder="Company name"></div>' +
                '<div class="studio-field"><label for="sc-phone">Phone / WhatsApp (optional)</label><input id="sc-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210"></div>' +
              '</div>' +
              '<div class="studio-form-row">' +
                '<div class="studio-field"><label for="sc-service">What do you need?</label><select id="sc-service" name="service">' + optionsHtml + '</select></div>' +
                '<div class="studio-field"><label for="sc-budget">Budget (optional)</label><select id="sc-budget" name="budget">' + budgetHtml + '</select></div>' +
              '</div>' +
              '<div class="studio-field" id="sc-detail-wrap" hidden><label for="sc-detail">Describe your custom request (optional)</label><input id="sc-detail" name="serviceDetail" maxlength="200" placeholder="e.g. an AI recruiter that screens candidates on WhatsApp"></div>' +
              '<div class="studio-field"><label for="sc-when">Best time for a call (optional)</label><input id="sc-when" name="preferredTime" type="datetime-local"></div>' +
              '<div class="studio-field"><label for="sc-msg">What would you like to automate?</label><textarea id="sc-msg" name="message" placeholder="Tell us about the process, the tools you use today, and where time gets lost." required></textarea></div>' +
              '<p class="studio-form-error" id="sc-error" hidden></p>' +
              '<div class="studio-form-actions">' +
                '<button type="submit" class="studio-cta-primary" data-channel="whatsapp">Send via WhatsApp ' + ICON.arrowRight + '</button>' +
                '<button type="button" class="studio-cta-secondary" id="sc-email-btn">Send via Email</button>' +
              '</div>' +
            '</form>' +
            '<div class="studio-contact-card">' +
              '<h3>Get in touch</h3>' +
              '<p>Tell us what you\'re trying to automate. We\'ll map the workflow, show you what\'s realistic, and follow up with a concrete plan - no obligation.</p>' +
              '<p>Founder-led · Replies within 24 hours<br>Practical scope first - we start where the time is actually lost.</p>' +
              '<a class="studio-contact-link" href="' + WHATSAPP_BASE + '" target="_blank" rel="noopener noreferrer">' + ICON.phone + '<span>WhatsApp: +91 95824 40495</span></a>' +
              '<a class="studio-contact-link" href="mailto:' + EMAIL + '">' + ICON.mail + '<span>' + EMAIL + '</span></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderMainContent() {
    switch (state.view) {
      case 'work': return renderWork();
      case 'services': return renderServices();
      case 'automations': return renderAutomations();
      case 'process': return renderProcess();
      case 'activity': return renderActivity();
      case 'contact': return renderContact();
      default: return renderOverview();
    }
  }

  function render() {
    var root = document.getElementById('cypher-studio-root');
    if (!root) return;

    root.innerHTML =
      '<div class="studio-shell" data-liquid-cursor>' +
        '<header class="studio-mobile-bar">' +
          '<button type="button" class="studio-mobile-bar__brand" data-nav="overview">' +
            '<img src="/images/studio-logo.png" alt="Cypher AI logo">' +
            '<div><strong>CYPHER AI</strong><span>Studio</span></div>' +
          '</button>' +
          '<div class="studio-mobile-bar__actions">' +
            '<button type="button" class="studio-icon-btn" data-return-home aria-label="Back to website">' + ICON.back + '</button>' +
            '<button type="button" class="studio-icon-btn" data-drawer-open aria-label="Open menu">' + ICON.menu + '</button>' +
          '</div>' +
        '</header>' +

        '<div class="studio-drawer-backdrop' + (state.drawerOpen ? ' is-open' : '') + '" id="studio-backdrop" data-drawer-close></div>' +

        '<aside class="studio-sidebar' + (state.drawerOpen ? ' is-open' : '') + '" id="studio-sidebar" aria-label="Studio navigation">' +
          '<div class="studio-sidebar__head">' +
            '<div class="studio-back-row">' +
              '<button type="button" class="studio-back-btn" data-return-home>' + ICON.back + '<span>Back</span></button>' +
              '<button type="button" class="studio-icon-btn studio-drawer-close" data-drawer-close aria-label="Close menu">' + ICON.close + '</button>' +
            '</div>' +
            '<button type="button" class="studio-brand" data-nav="overview">' +
              '<div class="studio-brand__mark"><img src="/images/studio-logo.png" alt="Cypher AI logo"></div>' +
              '<div class="studio-brand__text"><span class="studio-brand__name">CYPHER AI</span><span class="studio-brand__sub">Studio</span></div>' +
            '</button>' +
          '</div>' +
          '<div class="studio-sidebar__body">' +
            '<nav>' +
              '<div class="studio-nav-group">' +
                '<h4 class="studio-nav-group__title">Main</h4>' +
                '<div class="studio-nav-list">' +
                  renderNavItem('overview', 'Overview', ICON.overview) +
                  renderNavItem('activity', 'Activity Feed', ICON.activity, 'Live') +
                '</div>' +
              '</div>' +
              '<div class="studio-nav-group">' +
                '<h4 class="studio-nav-group__title">Agency Apps</h4>' +
                '<div class="studio-nav-list">' +
                  renderNavItem('work', 'Work', ICON.layers) +
                  renderNavItem('services', 'Services', ICON.briefcase) +
                  renderNavItem('automations', 'Automations', ICON.workflow) +
                  renderNavItem('process', 'Process', ICON.process) +
                '</div>' +
              '</div>' +
              '<div class="studio-nav-group">' +
                '<h4 class="studio-nav-group__title">System</h4>' +
                '<div class="studio-nav-list">' +
                  renderNavItem('contact', 'Contact', ICON.mail) +
                '</div>' +
              '</div>' +
            '</nav>' +
            '<div class="studio-sidebar__foot">' +
              '<div class="studio-status-card">' +
                '<div class="studio-status-card__top">' +
                  '<div class="studio-status-card__icon">' + ICON.activity + '</div>' +
                  '<span class="studio-status-card__label">System Status</span>' +
                  '<span class="studio-status-dot" aria-hidden="true"></span>' +
                '</div>' +
                '<span class="studio-status-card__title">All Systems Operational</span>' +
                '<span class="studio-status-card__meta">Live 24/7 monitoring</span>' +
              '</div>' +
              '<div class="studio-account">' +
                '<div class="studio-account__left">' +
                  '<div class="studio-account__ring"><div class="studio-account__avatar">CA</div></div>' +
                  '<div><span class="studio-account__name">Cypher AI</span><span class="studio-account__role">Studio Account</span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</aside>' +

        '<main class="studio-main">' + renderMainContent() + '</main>' +
      '</div>';

    bindEvents(root);
  }

  function bindSpotlights(root) {
    if (window.matchMedia && window.matchMedia('(max-width: 809.98px)').matches) return;
    root.querySelectorAll('[data-spotlight]').forEach(function (card) {
      var glow = card.querySelector('.studio-spotlight');
      if (!glow) return;
      var color = card.getAttribute('data-spotlight');
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        glow.style.background = 'radial-gradient(380px circle at ' + (e.clientX - r.left) + 'px ' + (e.clientY - r.top) + 'px, ' + color + ', transparent 42%)';
      });
      card.addEventListener('mouseenter', function () { glow.style.opacity = '1'; });
      card.addEventListener('mouseleave', function () { glow.style.opacity = '0'; });
    });
  }

  function bindContactForm(root) {
    var form = root.querySelector('#studio-contact-form');
    if (!form) return;
    var err = root.querySelector('#sc-error');
    var emailBtn = root.querySelector('#sc-email-btn');

    var serviceField = form.elements.namedItem('service');
    var detailWrap = root.querySelector('#sc-detail-wrap');
    function updateDetail() {
      detailWrap.hidden = serviceField.value !== 'Custom Request';
    }
    serviceField.addEventListener('change', updateDetail);
    updateDetail();

    function readFields() {
      function value(name) { return form.elements.namedItem(name).value.trim(); }
      var data = {
        name: value('name'), email: value('email'), company: value('company'),
        phone: value('phone'), service: value('service'), budget: value('budget'),
        serviceDetail: serviceField.value === 'Custom Request' ? value('serviceDetail') : '',
        preferredTime: value('preferredTime'), message: value('message')
      };
      if (data.name.length < 2) err.textContent = 'Please tell us your name.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) err.textContent = 'Enter a valid email address.';
      else if (data.message.length < 10) err.textContent = 'A sentence or two about the work, please.';
      else { err.hidden = true; return data; }
      err.hidden = false;
      return null;
    }

    function formatInquiry(data) {
      var lines = ['Name: ' + data.name, 'Email: ' + data.email];
      if (data.company) lines.push('Company: ' + data.company);
      if (data.phone) lines.push('Phone / WhatsApp: ' + data.phone);
      lines.push('Service: ' + data.service);
      if (data.serviceDetail) lines.push('Custom request: ' + data.serviceDetail);
      if (data.budget) lines.push('Budget: ' + data.budget);
      if (data.preferredTime) lines.push('Best time for a call: ' + data.preferredTime);
      return lines.join('\n') + '\n\n' + data.message;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = readFields();
      if (!data) return;
      window.open(WHATSAPP_BASE + '?text=' + encodeURIComponent('Hi Cypher AI,\n' + formatInquiry(data)), '_blank', 'noopener,noreferrer');
    });

    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        var data = readFields();
        if (!data) return;
        var subject = 'Cypher AI Studio Inquiry: ' + data.service;
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(formatInquiry(data));
      });
    }
  }

  function bindEvents(root) {
    root.querySelectorAll('[data-return-home]').forEach(function (el) {
      el.addEventListener('click', returnHome);
    });
    root.querySelectorAll('[data-drawer-open]').forEach(function (el) {
      el.addEventListener('click', function () { toggleDrawer(true); });
    });
    root.querySelectorAll('[data-drawer-close]').forEach(function (el) {
      el.addEventListener('click', function () { toggleDrawer(false); });
    });
    root.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { setView(el.getAttribute('data-nav')); });
    });
    root.querySelectorAll('[data-go]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        setView(el.getAttribute('data-go'));
      });
    });
    root.querySelectorAll('[data-work-filter]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.workFilter = el.getAttribute('data-work-filter');
        render();
      });
    });
    root.querySelectorAll('[data-work-open]').forEach(function (el) {
      el.addEventListener('click', function () {
        setView('work', { keepDetail: true, workDetail: el.getAttribute('data-work-open') });
      });
    });
    root.querySelectorAll('[data-work-back]').forEach(function (el) {
      el.addEventListener('click', function () {
        setView('work', { workDetail: null });
      });
    });
    root.querySelectorAll('[data-rstate-node]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.rstateNode = Number(el.getAttribute('data-rstate-node')) || 0;
        render();
      });
    });
    root.querySelectorAll('[data-rstate-scenario]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.rstateScenario = Number(el.getAttribute('data-rstate-scenario')) || 0;
        render();
      });
    });
    root.querySelectorAll('[data-rstate-sim]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.rstateSimDone = false;
        state.rstateNode = 0;
        render();
        var i = 0;
        var timer = setInterval(function () {
          i++;
          if (i >= RSTATE_NODES.length) {
            clearInterval(timer);
            state.rstateSimDone = true;
            state.rstateNode = RSTATE_NODES.length - 1;
            render();
            return;
          }
          state.rstateNode = i;
          render();
        }, 320);
      });
    });
    root.querySelectorAll('[data-open-automation]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.automationId = el.getAttribute('data-open-automation');
        setView('automations', { keepDetail: true });
      });
    });
    root.querySelectorAll('[data-service-id]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.serviceId = el.getAttribute('data-service-id');
        render();
        scrollMainTop();
      });
    });
    root.querySelectorAll('[data-service-back]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.serviceId = null;
        render();
      });
    });
    root.querySelectorAll('[data-auto-cat]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.automationCategory = el.getAttribute('data-auto-cat');
        render();
      });
    });
    root.querySelectorAll('[data-auto-id]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.automationId = el.getAttribute('data-auto-id');
        render();
        scrollMainTop();
      });
    });
    root.querySelectorAll('[data-auto-back]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.automationId = null;
        render();
      });
    });
    root.querySelectorAll('[data-request-service]').forEach(function (el) {
      el.addEventListener('click', function () {
        setView('contact', { contactService: el.getAttribute('data-request-service') });
      });
    });
    root.querySelectorAll('[data-step-idx]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.processIndex = Number(el.getAttribute('data-step-idx')) || 0;
        render();
      });
    });
    root.querySelectorAll('[data-step-prev]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.processIndex > 0) {
          state.processIndex--;
          render();
        }
      });
    });
    root.querySelectorAll('[data-step-next]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.processIndex < PROCESS_STEPS.length - 1) {
          state.processIndex++;
          render();
        }
      });
    });

    bindSpotlights(root);
    bindContactForm(root);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.drawerOpen) toggleDrawer(false);
  });

  window.addEventListener('hashchange', function () {
    var hashView = (window.location.hash || '').replace(/^#/, '');
    if (hashView === 'results') { setView('work'); return; }
    if (hashView === 'rstate' || hashView === 'rstate-automation') { setView('work', { keepDetail: true, workDetail: 'rstate-automation' }); return; }
    if (hashView === 'proof' || hashView === 'proof-ledger') { setView('work', { keepDetail: true, workDetail: 'proof-ledger' }); return; }
    var valid = ['overview', 'activity', 'work', 'services', 'automations', 'process', 'contact'];
    if (valid.indexOf(hashView) !== -1 && hashView !== state.view) {
      setView(hashView);
    }
  });

  function init() {
    readInitialView();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
