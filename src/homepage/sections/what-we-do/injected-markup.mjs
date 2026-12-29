// The seven original capabilities, presented as dimensional workflow scenes.
const panels = [
  { title:'Proven Results', tag:'Practical impact', nodes:[['↗','Find friction','BUSINESS NEED'],['✳','Automate','CUSTOM WORKFLOW'],['✓','Less manual work','TIME BACK'],['↗','Move faster','BETTER RESPONSE']] },
  { title:'n8n Automation', tag:'Connected workflows', nodes:[['⚡','Trigger','NEW EVENT'],['◇','n8n workflow','ROUTE & TRANSFORM'],['▦','Update CRM','DATA SYNCED'],['↗','Notify team','ACTION SENT']] },
  { title:'Consultant Approach', tag:'Founder-led delivery', nodes:[['◉','Understand','YOUR PRIORITIES'],['◇','Map the work','PRACTICAL SCOPE'],['⌘','Build & launch','HANDS-ON DELIVERY'],['↗','Improve together','ONGOING SUPPORT']] },
  { title:'AI Integration', tag:'Intelligence in your tools', nodes:[['✉','Request arrives','INCOMING WORK'],['✳','AI intelligence','UNDERSTAND & SORT'],['▤','Draft a response','ASSIST YOUR TEAM'],['↗','Route the task','RIGHT NEXT STEP']] },
  { title:'Workflow Optimization', tag:'A smoother operation', nodes:[['⌁','Current process','MAP THE FLOW'],['◇','Find friction','ANALYZE STEPS'],['✓','Simplify work','REMOVE REPETITION'],['↗','Improve the flow','REFINE OVER TIME']] },
  { title:'Continuous Scaling', tag:'Built to grow', nodes:[['↗','Growing demand','MORE ACTIVITY'],['◇','Connected system','RELIABLE WORKFLOW'],['▤','Handle the work','AUTOMATED ACTIONS'],['◉','Keep improving','ONGOING SUPPORT']] },
  { title:'Seamless APIs', tag:'Connected systems', nodes:[['▦','Your tools','EXISTING APPS'],['⌘','API connection','SECURE HANDOFF'],['◉','Customer data','CRM & SYSTEMS'],['↗','Keep in sync','CONNECTED WORK']] }
];
const artwork = panels.map((panel,index) => {
  const pos = index === 0 ? 'left' : index === 3 ? 'center' : index === 6 ? 'right' : 'hidden';
  const nodes = panel.nodes.map((node,i) => `<div class="cdf-workflow-node cdf-node-${i}" data-cdf-step="${Math.min(i,2)}"><div class="cdf-node-face"><span class="cdf-node-glow"></span><i>${node[0]}</i><b>${node[1]}</b><small>${node[2]}</small></div></div>`).join('');
  return `<article class="cdf-panel" data-cdf-panel="${index}" data-pos="${pos}" aria-hidden="true">
    <div class="cdf-appbar"><span class="cdf-app-logo">⌘</span><strong>${panel.title}</strong><span class="cdf-app-status"><b></b> EXAMPLE FLOW</span><span class="cdf-app-menu">···</span></div>
    <div class="cdf-appbody"><aside class="cdf-app-rail"><span>◫</span><span class="is-active">◇</span><span>◉</span><span class="cdf-rail-spacer"></span><span>⚙</span></aside>
      <div class="cdf-canvas"><div class="cdf-canvas-caption">◇ &nbsp; ${panel.tag.toUpperCase()}</div><svg class="cdf-edges"><defs><linearGradient id="cdf-wire-${index}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#55baff"/><stop offset=".5" stop-color="#b18aff"/><stop offset="1" stop-color="#55d7ac"/></linearGradient></defs><path class="cdf-main-wire" stroke="url(#cdf-wire-${index})"></path><path class="cdf-signal"></path></svg><div class="cdf-nodes">${nodes}</div><p class="cdf-diagram-note">AN ILLUSTRATIVE CYPHER AI WORKFLOW</p></div>
    </div>
    <div class="cdf-app-footer"><span>◇ &nbsp; Designed around your business</span><span>Human guidance at every step</span><span class="cdf-run-mark">▷</span></div>
  </article>`;
}).join('');
const names = panels.map((panel,index) => `<button type="button" data-cdf-nav="${index}">${panel.title}<i></i></button>`).join('');
export default `
<div class="rl-import"><section class="cdf-story" id="wwd-section" aria-label="Explore Cypher AI capabilities">
  <a class="cdf-skip" href="#rl-solutions">Skip animated demonstration</a>
  <div class="cdf-scene"><div class="cdf-background" aria-hidden="true"></div>
    <div class="cdf-copy">
      <div class="cdf-intro" data-cdf-intro><p class="cdf-eyebrow"><span></span> BUILT AROUND YOUR BUSINESS</p><h2 id="cdf-title">Less busywork.<br>More <em>possibility.</em></h2><p class="cdf-description">Your conversations, tools and next steps.<br>Connected into a flow that works for you.</p><button class="cdf-cta" type="button" data-cdf-start>See how it flows <span aria-hidden="true">↓</span></button></div>
      <div class="cdf-chapter-copy" data-cdf-copy hidden aria-live="polite"><p class="cdf-eyebrow" data-cdf-eyebrow></p><h2 data-cdf-title></h2><p class="cdf-description" data-cdf-description></p><ol class="cdf-steps" data-cdf-steps></ol></div>
    </div>
    <div class="cdf-stage" aria-label="Illustrated examples of Cypher AI workflows">${artwork}</div>
    <div class="cdf-finale" data-cdf-finale hidden><p class="cdf-eyebrow">A BETTER WAY TO WORK</p><h2>Make room for<br><em>what comes next.</em></h2><a href="/contact/?from=Capabilities&amp;path=/">Plan your first workflow <span aria-hidden="true">↗</span></a></div>
    <nav class="cdf-nav" aria-label="Choose a capability">${names}</nav>
    <div class="cdf-footer"><span>ILLUSTRATIVE WORKFLOWS · BUILT AROUND YOUR BUSINESS</span><span>SCROLL TO EXPLORE &nbsp; ↓</span></div>
  </div>
</section></div>`;
