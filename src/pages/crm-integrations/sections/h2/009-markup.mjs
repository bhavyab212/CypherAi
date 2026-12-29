// Original page markup; assembly order is listed in the manifest.
export default [
  "<h2>",
  "Real-time bi-directional sync: how calls and messages sync instantly</h2>",
  "\r\n  <p>",
  "Our integration architecture functions as an active, two-way nervous system rather than a primitive one-way webhook forwarder. Bi-directional synchronization begins the millisecond an inbound interaction occurs. When a customer places a call, our <a href=\"/voice-agents/\">",
  "AI voice agents</a>",
  " execute an immediate REST API lookup against your CRM database using the caller's phone number or incoming email identifier. Within 120 milliseconds, the agent retrieves the caller's full profile: their first and last name, organization details, active records, recent support tickets, and assigned account owner.</p>",
  "\r\n  <p>",
  "Armed with this real-time contextual intelligence, the conversational model greets the customer by name, references ongoing discussions, and bypasses redundant intake questions. During the conversation, structured function calling extracts essential request parameters—such as service scope, scheduling preferences, technical requirements, and stakeholder roles—validating the payload against strict JSON schemas in flight. Immediately upon call termination, our backend pushes the complete session package back into the CRM: a speaker-separated transcript, an executive bullet summary, audio recording URLs, extracted custom properties, sentiment classifications, and auto-scheduled meeting objects. Concurrently, native CRM workflows trigger instant status updates, guaranteeing that no detail is lost to human error.</p>",
  "\r\n\r\n  <div class=\"stat\">",
  "<strong>",
  "Response-time benchmark:</strong>",
  " Real-time bi-directional CRM synchronization cuts contact update latency from hours down to under 12 seconds, eliminating manual data entry and ensuring zero dropped conversation records across client workflows.</div>",
  "\r\n\r\n  ",
].join('');
