// Original page markup; assembly order is listed in the manifest.
export default [
  "<h2>",
  "Which AI stack powers our SEO automation?</h2>",
  "\r\n  <p>",
  "We build on GPT-4o, Anthropic Claude, Google Gemini, and open-source Llama models, orchestrated through n8n and Make, voiced via ElevenLabs and Twilio, and persisted in PostgreSQL. Model choice is per task, not per religion: GPT-4o-class models for drafting and extraction, Claude-class for long-form reasoning, Gemini where its context or cost fits, and Llama-based deployments where data must stay inside your boundary. Guardrails are non-negotiable: human approval on publishing and outbound actions, eval checks on extraction quality, and observability on every run so failures page someone instead of silently corrupting content. Schemas we ship validate — Organization, WebSite, Service, WebPage, BreadcrumbList, Person — and we never ship deprecated HowTo markup or FAQPage markup chasing rich results Google no longer awards to commercial sites. The FAQ below stays plain HTML for readers and AI citation, deliberately.</p>",
  "\r\n\r\n  <div class=\"stat\">",
  "<strong>",
  "Delivery signal:</strong>",
  " typical automation engagements go live in 2–4 weeks with training and documentation included — and SEO foundation sprints follow the same cadence, with a measurement checkpoint every week and a five-percent regression gate before the next phase starts.</div>",
  "\r\n\r\n  ",
].join('');
