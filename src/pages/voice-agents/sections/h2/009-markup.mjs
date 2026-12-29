// Original page markup; assembly order is listed in the manifest.
export default [
  "<h2>",
  "Human-like conversational flow and sub-second voice latency</h2>",
  "\r\n  <p>",
  "The single greatest point of failure for automated voice systems is latency. In human phone conversation, response delays exceeding 800 milliseconds feel unnatural, mechanical, and disjointed. When legacy voice bots process audio through disjointed, batch-based architectures—transcribing speech, querying an LLM, and generating speech sequentially—the resulting two- to four-second delay immediately shatters conversational immersion. Callers realize they are speaking with a rigid machine, lose patience, and hang up.</p>",
  "\r\n  <p>",
  "CypherAi solves the latency hurdle through an optimized, streaming-first voice architecture engineered specifically for real-time telephony. We deploy high-throughput speech-to-text models that stream transcribed tokens over secure bidirectional WebSockets the instant a caller speaks. Our GPT-4o orchestration engine processes input streams incrementally, initiating completion generation before the caller has even finished articulating their complete sentence. These tokens are piped concurrently into ElevenLabs neural voice synthesis engines using WebSocket audio streaming, delivering crystal-clear synthesized audio back to the caller within 450 to 700 milliseconds total turnaround time.</p>",
  "\r\n  <p>",
  "Natural conversation requires more than low latency; it demands fluid conversational mechanics. Our voice agents are configured with realistic speech cadence, subtle breath pauses, dynamic emotional inflection, and native support for acoustic barge-in. If a caller interrupts the voice agent mid-sentence, the system detects incoming audio through full-duplex RTP streams, silences playback in under 120 milliseconds, updates conversation state, and smoothly answers the caller's new direction without robotic hesitation. The resulting experience feels fluid, attentive, and genuinely human.</p>",
  "\r\n\r\n  ",
].join('');
