
// WhatsApp Chat Switcher
window.switchRStateChat = function(num, btn) {
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById("rst-chat-sc" + i);
    if (el) el.style.display = i === num ? "block" : "none";
  }
  const btns = btn?.parentNode?.querySelectorAll(".rstate-scenario-btn");
  btns?.forEach(b => b.classList.remove("active"));
  btn?.classList.add("active");
};

// n8n Node Selection
window.selectN8nNode = function(nodeId) {
  document.querySelectorAll(".n8n-node-card").forEach(el => el.classList.remove("selected"));
  const card = document.getElementById("n8n-node-" + nodeId);
  if (card) card.classList.add("selected");

  const detailEl = document.getElementById("n8n-terminal-content");
  if (!detailEl) return;

  const NODE_DATA = {
    1: `// [NODE 1: WhatsApp Inquiry Webhook]
{
  "event": "whatsapp_inquiry_webhook",
  "inquiry_id": "wa_inq_9820149204",
  "created_time": "2026-10-24T10:14:02.100Z",
  "inquiry_data": {
    "full_name": "Priya Sharma",
    "phone": "+91 98765 43210",
    "channel": "WhatsApp_Concierge",
    "property_interest": "3 BHK Penthouse",
    "location": "Whitefield, Bengaluru"
  },
  "execution_time_ms": 210,
  "status": "200_SUCCESS"
}`,
    2: `// [NODE 2: n8n AI Agent (GPT-4o Concierge)]
{
  "agent_model": "gpt-4o-realtime",
  "tools_connected": ["Knowledge_Base", "Calculator_EMI", "Calendar_Booking"],
  "intent_detected": "Site_Visit_Scheduling_Request",
  "priority_score": 92,
  "budget_extracted": "$2.4M - $3.0M",
  "recommended_inventory": ["Tower_Solarium_Unit_1804", "SkyVilla_Duplex_02"],
  "next_action": "DISPATCH_WHATSAPP_RESPONSE_AND_CALENDAR_SLOT",
  "execution_time_ms": 420
}`,
    3: `// [NODE 3: WhatsApp Cloud API Dispatcher]
{
  "message_id": "wamid_HBgMOTE5ODc2NTQzMjEwFQIA",
  "recipient": "+91 98765 43210",
  "template": "rstate_vip_inquiry_ack",
  "media_attached": {
    "type": "document",
    "filename": "RState_Sky_Villas_Brochure.pdf",
    "url": "https://vault.cypherai.in/rstate/brochure.pdf"
  },
  "interactive_buttons": ["Schedule Site Visit", "View 3D Tour", "Payment Schedule"],
  "delivery_status": "delivered",
  "execution_time_ms": 180
}`,
    4: `// [NODE 4: Google Calendar Slot Lock]
{
  "calendar_action": "create_event",
  "calendar_id": "vip_tours@rstate.com",
  "event_title": "VIP Site Inspection - Priya Sharma",
  "start_time": "2026-10-26T11:00:00+05:30",
  "end_time": "2026-10-26T12:00:00+05:30",
  "assigned_host": "Vikram Mehta (Director Client Relations)",
  "location_pin": "RState Experience Lounge, Whitefield Gate 2",
  "calendar_sync_status": "CONFIRMED_200"
}`,
    5: `// [NODE 5: HubSpot CRM Record Sync]
{
  "crm_provider": "HubSpot_Enterprise_V3",
  "contact_id": "hs_cnt_9820149204",
  "record_created": {
    "title": "Priya Sharma - SkyVilla 3BHK Penthouse",
    "amount": 2850000,
    "pipeline_stage": "site_visit_scheduled",
    "status": "scheduled"
  },
  "whatsapp_transcript_logged": true,
  "webhook_latency_ms": 310
}`
  };

  detailEl.textContent = NODE_DATA[nodeId] || "// Select any n8n workflow node above to inspect its real-time payload.";
};

// Live n8n Simulation Runner
window.runN8nSimulation = function() {
  const runBtn = document.getElementById("n8n-sim-run-btn");
  if (runBtn) {
    runBtn.innerHTML = "<span>⚙️</span> Simulating Pipeline...";
    runBtn.style.background = "#d97706";
  }

  const terminal = document.getElementById("n8n-terminal-content");
  if (terminal) terminal.textContent = "// [INITIATING N8N PIPELINE SIMULATION] Running 5-stage real estate flow...";

  const sequence = [
    { id: 1, name: "Webhook Trigger (WhatsApp)", time: "0.2s", log: "[0.2s] Webhook received: Priya Sharma sent WhatsApp inquiry (3 BHK Whitefield)" },
    { id: 2, name: "n8n AI Agent (GPT-4o)", time: "0.6s", log: "[0.6s] GPT-4o analyzed request context: Budget $2.85M · Priority Score 92 · Matched Unit #1804" },
    { id: 3, name: "WhatsApp Cloud API", time: "1.0s", log: "[1.0s] WhatsApp message + PDF brochure dispatched directly to +91 98765 43210" },
    { id: 4, name: "Google Calendar Booking", time: "1.4s", log: "[1.4s] Calendar slot locked: Saturday 11:00 AM with Vikram Mehta (Host)" },
    { id: 5, name: "Sync to HubSpot CRM", time: "1.8s", log: "[1.8s] HubSpot Deal created: $2,850,000 · Stage: Site Visit Scheduled · Complete Transcript Logged" }
  ];

  sequence.forEach((step, idx) => {
    setTimeout(() => {
      document.querySelectorAll(".n8n-node-card").forEach(el => el.classList.remove("executing"));
      const node = document.getElementById("n8n-node-" + step.id);
      if (node) node.classList.add("executing");
      if (terminal) {
        terminal.textContent += "\n" + step.log;
        terminal.scrollTop = terminal.scrollHeight;
      }

      if (idx === sequence.length - 1) {
        setTimeout(() => {
          if (runBtn) {
            runBtn.innerHTML = "<span>▶</span> Run Live Test Simulation";
            runBtn.style.background = "#ff5c35";
          }
          if (terminal) {
            terminal.textContent += "\n// [PIPELINE EXECUTION COMPLETE] All 5 nodes executed successfully in 1.82s (200 OK)";
          }
          document.querySelectorAll(".n8n-node-card").forEach(el => el.classList.remove("executing"));
        }, 600);
      }
    }, idx * 600);
  });
};
