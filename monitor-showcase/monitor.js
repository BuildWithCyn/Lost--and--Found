/**
 * FindBack — 3D Monitor Showcase Engine
 * monitor-showcase/monitor.js
 *
 * Architecture:
 *   • One long "scroll stage" (#monitor-showcase-section, 600vh)
 *   • The monitor is in a sticky container that never moves on screen
 *   • GSAP ScrollTrigger scrubs the monitor track vertically
 *     (translateY) so each scroll increment reveals the next slide
 *   • Simultaneously, GSAP rotates / zooms the monitor wrap
 *     for a cinematic parallax effect
 *
 * Five Screen Slides displayed inside the monitor:
 *   1. FindBack Home  — hero headline + live stats
 *   2. Browse Feed    — lost & found item cards
 *   3. AI Radar       — neural match engine
 *   4. Campus Map     — network hubs topology
 *   5. Stats + CTA    — recovery stats + final call-to-action
 */

(function () {
  'use strict';

  /* ── Reduced-motion guard ───────────────────────────────── */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Wait for DOM + GSAP ────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('[Monitor Showcase] GSAP not available — skipping 3D monitor.');
      applyStaticFallback();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    initMonitorShowcase();
  });

  /* ─────────────────────────────────────────────────────────
     BUILD THE MONITOR HTML  (injected before storytelling)
  ───────────────────────────────────────────────────────── */
  function buildMonitorHTML() {
    const section = document.createElement('section');
    section.id = 'monitor-showcase-section';
    section.setAttribute('aria-label', 'FindBack 3D Product Showcase');

    section.innerHTML = `
      <!-- Sticky viewport -->
      <div id="monitor-sticky">

        <!-- Ambient environment lighting -->
        <div id="monitor-environment" class="slide-browse"></div>

        <!-- Section label above monitor -->
        <div id="monitor-intro-text">
          <span class="eyebrow">FindBack 2.0 Platform</span>
          <span class="headline" id="monitor-headline-text">Experience the future of campus recovery</span>
        </div>

        <!-- 3D scene -->
        <div class="monitor-scene" id="monitor-scene">
          <div class="monitor-wrap" id="monitor-wrap">

            <!-- Actual monitor bezel -->
            <div class="monitor-bezel" id="monitor-bezel">

              <!-- Glass screen surface -->
              <div class="monitor-screen-glass">

                <!-- Scrollable content viewport -->
                <div id="monitor-screen-viewport">
                  <div id="monitor-screen-track">

                    <!-- SLIDE 1: FindBack Hero Homepage -->
                    <div class="monitor-slide monitor-slide-1" id="ms-slide-1">
                      ${buildSlide1()}
                    </div>

                    <!-- SLIDE 2: Browse Lost & Found Feed -->
                    <div class="monitor-slide monitor-slide-2" id="ms-slide-2">
                      ${buildSlide2()}
                    </div>

                    <!-- SLIDE 3: AI Radar Match Engine -->
                    <div class="monitor-slide monitor-slide-3" id="ms-slide-3">
                      ${buildSlide3()}
                    </div>

                    <!-- SLIDE 4: Campus Map & Safe Hubs -->
                    <div class="monitor-slide monitor-slide-4" id="ms-slide-4">
                      ${buildSlide4()}
                    </div>

                    <!-- SLIDE 5: Recovery Stats + CTA -->
                    <div class="monitor-slide monitor-slide-5" id="ms-slide-5">
                      ${buildSlide5()}
                    </div>

                  </div><!-- /track -->
                </div><!-- /viewport -->

              </div><!-- /glass -->

              <!-- Floor shadow -->
              <div class="monitor-shadow-plane"></div>

            </div><!-- /bezel -->

            <!-- Stand -->
            <div class="monitor-stand-neck"></div>
            <div class="monitor-stand-base"></div>

          </div><!-- /wrap -->
        </div><!-- /scene -->

        <!-- Scroll progress dots -->
        <div id="monitor-progress-dots" role="tablist" aria-label="Slide navigation">
          ${[1,2,3,4,5].map(i => `
            <div class="monitor-dot${i===1?' active':''}"
                 role="tab" tabindex="0"
                 aria-label="Slide ${i}"
                 data-slide="${i}"
                 onclick="monitorJumpTo(${i})"
                 onkeydown="if(event.key==='Enter')monitorJumpTo(${i})">
            </div>`).join('')}
        </div>

        <!-- Current slide label pill -->
        <div id="monitor-slide-label">
          <div class="monitor-label-pill">
            <span class="dot"></span>
            <span id="monitor-label-text">FindBack Home</span>
          </div>
        </div>

        <!-- Scroll cue at bottom -->
        <div id="monitor-scroll-cue" style="
          position:absolute; bottom:14px; left:50%; transform:translateX(-50%);
          font-size:11px; color:rgba(255,255,255,0.35); letter-spacing:.08em;
          font-weight:600; text-transform:uppercase; pointer-events:none;
          display:flex; align-items:center; gap:6px;
        ">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
          Scroll to explore
        </div>

      </div><!-- /sticky -->
    `;
    return section;
  }

  /* ─────────────────────────────────────────────────────────
     SLIDE CONTENT BUILDERS
  ───────────────────────────────────────────────────────── */

  function buildSlide1() {
    return `
      <div style="padding:28px 32px; height:100%; display:flex; flex-direction:column; justify-content:center; gap:14px;">
        <!-- Fake mini navbar -->
        <div style="display:flex;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.08);">
          <div style="width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#059669,#0d9488);display:flex;align-items:center;justify-content:center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/></svg>
          </div>
          <span style="font-size:14px;font-weight:900;color:#fff;letter-spacing:-.01em;">Find<span style="color:#34d399;">Back</span></span>
          <span style="font-size:9px;background:#064e3b;color:#34d399;padding:2px 6px;border-radius:4px;font-weight:800;margin-left:2px;">LIVE</span>
          <div style="margin-left:auto;display:flex;gap:6px;">
            ${['Browse','Map','AI Radar','SafeTags','Hubs','Rewards','Vault'].map((t,i) =>
              `<span style="font-size:9px;padding:3px 7px;border-radius:6px;background:${i===0?'rgba(16,185,129,0.25)':'rgba(255,255,255,0.06)'};color:${i===0?'#34d399':'rgba(255,255,255,0.5)'};font-weight:700;">${t}</span>`
            ).join('')}
          </div>
        </div>
        <!-- Hero content -->
        <div style="display:flex;flex-direction:column;gap:10px;max-width:580px;">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);color:#34d399;font-size:9px;font-weight:800;width:fit-content;letter-spacing:.05em;">
            <span style="width:6px;height:6px;border-radius:50%;background:#10b981;box-shadow:0 0 6px rgba(16,185,129,.8);"></span>
            AI MULTIMODAL MATCHING · CAMPUS SAFE HUBS · QR SAFETAGS
          </div>
          <div>
            <div style="font-size:clamp(18px,3.2vw,28px);font-weight:900;color:#fff;line-height:1.1;letter-spacing:-.03em;">Lost something?</div>
            <div style="font-size:clamp(18px,3.2vw,28px);font-weight:900;line-height:1.1;letter-spacing:-.03em;background:linear-gradient(90deg,#34d399,#67e8f9,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Let FindBack help you find it.</div>
          </div>
          <p style="font-size:11px;color:rgba(255,255,255,0.55);line-height:1.6;max-width:420px;">The centralized campus recovery platform powered by neural image matching, blind verification, and Good Samaritan rewards.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
            <span style="padding:6px 14px;border-radius:8px;background:#dc2626;color:#fff;font-size:10px;font-weight:800;">Report Lost Item</span>
            <span style="padding:6px 14px;border-radius:8px;background:#10b981;color:#022c22;font-size:10px;font-weight:800;">I Found Something</span>
            <span style="padding:6px 14px;border-radius:8px;background:rgba(255,255,255,0.1);color:rgba(255,255,255,.8);font-size:10px;font-weight:700;border:1px solid rgba(255,255,255,.12);">Explore Journey ↓</span>
          </div>
        </div>
        <!-- Stats row -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.08);">
          ${[['92.4%','Recovery Rate','#34d399'],['< 3.8h','Avg Handshake','#fff'],['1,450+','Items Returned','#fbbf24'],['12 Hubs','Verified Nodes','#67e8f9']].map(([v,l,c])=>`
          <div style="text-align:center;">
            <div style="font-size:16px;font-weight:900;color:${c};">${v}</div>
            <div style="font-size:9px;color:rgba(255,255,255,0.4);margin-top:2px;">${l}</div>
          </div>`).join('')}
        </div>
      </div>`;
  }

  function buildSlide2() {
    const items = [
      {type:'lost',title:'Apple AirPods Pro — Matte Black',loc:'Central Library 3F',match:'96%',img:'📱',bg:'#dc2626'},
      {type:'found',title:'Hydro Flask 32oz Navy Blue',loc:'Student Union Canteen',match:'89%',img:'🫙',bg:'#059669'},
      {type:'lost',title:'Campus ID Card + Green Lanyard',loc:'Engineering Hall',match:null,img:'🪪',bg:'#dc2626'},
      {type:'found',title:'Dorm Keys with Pikachu Keychain',loc:'Sports Complex',match:null,img:'🗝️',bg:'#059669'},
    ];
    return `
      <div style="padding:20px 24px;height:100%;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:12px;font-weight:900;color:#fff;">Browse Lost &amp; Found</span>
          <span style="font-size:9px;color:#34d399;font-weight:700;">24 Active Reports</span>
        </div>
        <!-- Search bar -->
        <div style="display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);">
          <span style="font-size:10px;color:rgba(255,255,255,0.3);">🔍</span>
          <span style="font-size:10px;color:rgba(255,255,255,0.25);">Search by name, brand, location…</span>
          <div style="margin-left:auto;display:flex;gap:4px;">
            ${['All','Lost','Found','Returned'].map((t,i)=>`<span style="font-size:9px;padding:2px 7px;border-radius:6px;background:${i===0?'rgba(16,185,129,0.25)':'rgba(255,255,255,0.06)'};color:${i===0?'#34d399':'rgba(255,255,255,0.4)'};font-weight:700;">${t}</span>`).join('')}
          </div>
        </div>
        <!-- Items grid -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:1;">
          ${items.map(it=>`
          <div style="border-radius:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);padding:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="font-size:16px;">${it.img}</span>
              <span style="font-size:8px;padding:2px 6px;border-radius:4px;background:${it.bg}22;color:${it.bg};font-weight:800;text-transform:uppercase;">${it.type}</span>
              ${it.match?`<span style="font-size:8px;padding:2px 6px;border-radius:4px;background:rgba(16,185,129,0.15);color:#34d399;font-weight:800;">${it.match} AI Match</span>`:''}
            </div>
            <div style="font-size:10px;font-weight:700;color:#fff;line-height:1.3;">${it.title}</div>
            <div style="font-size:9px;color:rgba(255,255,255,0.4);">📍 ${it.loc}</div>
            <div style="display:flex;gap:4px;margin-top:auto;">
              <span style="font-size:9px;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.7);font-weight:600;">Inspect</span>
              <span style="font-size:9px;padding:3px 8px;border-radius:6px;background:rgba(16,185,129,0.2);color:#34d399;font-weight:700;">${it.type==='found'?'Claim':'AI Match'}</span>
            </div>
          </div>`).join('')}
        </div>
      </div>`;
  }

  function buildSlide3() {
    return `
      <div style="padding:20px 24px;height:100%;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:9px;font-weight:800;color:#34d399;letter-spacing:.12em;text-transform:uppercase;">AI Neural Match Engine</span>
          <span style="display:flex;gap:3px;align-items:center;">
            <span style="width:5px;height:5px;border-radius:50%;background:#10b981;animation:pulse 1.5s infinite;"></span>
            <span style="font-size:9px;color:#34d399;font-weight:700;">Active Scan</span>
          </span>
        </div>
        <!-- HUD panel -->
        <div style="flex:1;border-radius:10px;background:#020c0a;border:1px solid rgba(16,185,129,0.25);overflow:hidden;position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0;">
          <!-- Scan line animation -->
          <div id="ms-scan-line" style="position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(52,211,153,0.9),rgba(34,211,238,1),rgba(52,211,153,0.9),transparent);box-shadow:0 0 12px rgba(34,211,238,0.9);top:0;z-index:10;animation:scanDown 2.5s ease-in-out infinite;"></div>
          <!-- Left — Lost report -->
          <div style="padding:12px;border-right:1px solid rgba(16,185,129,0.15);position:relative;">
            <div style="font-size:8px;font-weight:800;color:#f87171;margin-bottom:6px;padding:2px 6px;background:rgba(239,68,68,0.12);border-radius:4px;width:fit-content;">LOST REPORT #8841</div>
            <div style="width:100%;height:90px;border-radius:6px;background:linear-gradient(135deg,#1a1a2e,#16213e);border:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:28px;margin-bottom:8px;position:relative;overflow:hidden;">
              🎧
              <div style="position:absolute;inset:4px;border:1.5px dashed rgba(52,211,153,0.5);border-radius:4px;"></div>
              <div style="position:absolute;top:4px;left:4px;font-size:7px;background:#10b981;color:#022c22;padding:1px 4px;border-radius:3px;font-weight:800;">AIRPODS_PRO: 99.2%</div>
              <div style="position:absolute;bottom:4px;right:4px;font-size:7px;background:#0891b2;color:#fff;padding:1px 4px;border-radius:3px;font-weight:800;">BLACK_SILICON: 98.4%</div>
            </div>
            <div style="font-size:9px;color:rgba(255,255,255,0.6);line-height:1.4;">"AirPods Pro in black silicone with silver carabiner"</div>
          </div>
          <!-- Right — Found match -->
          <div style="padding:12px;position:relative;">
            <div style="font-size:8px;font-weight:800;color:#34d399;margin-bottom:6px;padding:2px 6px;background:rgba(16,185,129,0.15);border-radius:4px;width:fit-content;">MATCH FOUND #9102</div>
            <div style="width:100%;height:90px;border-radius:6px;background:linear-gradient(135deg,#0a2e1a,#042f1f);border:1px solid rgba(16,185,129,0.3);display:flex;align-items:center;justify-content:center;font-size:28px;margin-bottom:8px;position:relative;overflow:hidden;box-shadow:0 0 20px rgba(16,185,129,0.1);">
              🎧
              <div style="position:absolute;inset:4px;border:1.5px solid rgba(52,211,153,0.6);border-radius:4px;background:rgba(16,185,129,0.05);"></div>
              <div style="position:absolute;top:4px;left:4px;font-size:7px;background:#059669;color:#fff;padding:1px 4px;border-radius:3px;font-weight:800;">MATCH: 96.4%</div>
              <div style="position:absolute;bottom:4px;right:4px;font-size:7px;background:#0891b2;color:#fff;padding:1px 4px;border-radius:3px;font-weight:800;">CARABINER ✓</div>
            </div>
            <div style="font-size:9px;color:rgba(255,255,255,0.6);line-height:1.4;">"Black silicone AirPods found at library desk"</div>
          </div>
        </div>
        <!-- Confidence dial row -->
        <div style="display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:8px;background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.15);">
          <svg width="40" height="40" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.08)" stroke-width="8" fill="none"/>
            <circle cx="50" cy="50" r="40" stroke="#10b981" stroke-width="8" fill="none" stroke-linecap="round"
              stroke-dasharray="251" stroke-dashoffset="${251 - 251*0.964}"
              transform="rotate(-90 50 50)"/>
            <text x="50" y="55" text-anchor="middle" fill="#34d399" font-size="18" font-weight="900">96.4%</text>
          </svg>
          <div>
            <div style="font-size:11px;font-weight:800;color:#fff;">High-Confidence Neural Match</div>
            <div style="font-size:9px;color:rgba(255,255,255,0.45);margin-top:2px;">Texture · Accessory · Location · Timestamp</div>
          </div>
          <span style="margin-left:auto;font-size:9px;padding:4px 10px;border-radius:6px;background:rgba(16,185,129,0.2);color:#34d399;font-weight:800;cursor:pointer;">Inspect →</span>
        </div>
      </div>`;
  }

  function buildSlide4() {
    const nodes = [
      {label:'Central Library',sub:'8 Lockers',x:18,y:16,color:'#059669'},
      {label:'Science Hall',sub:'4ms sync',x:46,y:12,color:'#0891b2'},
      {label:'Student Union',sub:'Front Desk',x:74,y:18,color:'#d97706'},
      {label:'Engineering',sub:'Safe Drop',x:28,y:68,color:'#7c3aed'},
      {label:'Security HQ',sub:'Master Vault',x:50,y:50,color:'#4f46e5'},
      {label:'Sports Complex',sub:'Locker Pod',x:72,y:66,color:'#059669'},
    ];
    const lines = [[0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[4,5]];
    const positions = nodes.map(n=>({x:n.x,y:n.y}));
    return `
      <div style="padding:20px 24px;height:100%;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:12px;font-weight:900;color:#fff;">Smart Campus Network</span>
          <span style="font-size:9px;color:#22d3ee;font-weight:700;padding:3px 8px;border-radius:6px;background:rgba(6,182,212,0.12);border:1px solid rgba(6,182,212,0.25);">12 Hubs Online</span>
        </div>
        <!-- SVG network map -->
        <div style="flex:1;border-radius:10px;background:linear-gradient(135deg,#020b18,#030c1a);border:1px solid rgba(6,182,212,0.2);position:relative;overflow:hidden;">
          <!-- Grid overlay -->
          <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(6,182,212,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.04) 1px,transparent 1px);background-size:28px 28px;"></div>
          <svg viewBox="0 0 100 90" style="width:100%;height:100%;position:absolute;inset:0;">
            ${lines.map(([a,b])=>`
              <line x1="${positions[a].x}" y1="${positions[a].y+8}" x2="${positions[b].x}" y2="${positions[b].y+8}"
                stroke="rgba(16,185,129,0.4)" stroke-width="0.8" stroke-dasharray="2 2"/>`).join('')}
            ${nodes.map(n=>`
              <g>
                <circle cx="${n.x}" cy="${n.y+8}" r="6" fill="${n.color}22" stroke="${n.color}" stroke-width="1.2"/>
                <circle cx="${n.x}" cy="${n.y+8}" r="3" fill="${n.color}"/>
                <text x="${n.x}" y="${n.y+18}" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="3.5" font-weight="700">${n.label}</text>
                <text x="${n.x}" y="${n.y+21.5}" text-anchor="middle" fill="${n.color}" font-size="2.8">${n.sub}</text>
              </g>`).join('')}
          </svg>
        </div>
        <!-- Hub cards -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          ${[['📡','Live Latency','< 12ms'],['📌','Verified Hubs','12 Active'],['🛡️','Chain Custody','Signed Logs']].map(([e,l,v])=>`
          <div style="padding:8px;border-radius:8px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;gap:6px;">
            <span style="font-size:14px;">${e}</span>
            <div>
              <div style="font-size:9px;font-weight:700;color:#fff;">${v}</div>
              <div style="font-size:8px;color:rgba(255,255,255,0.4);">${l}</div>
            </div>
          </div>`).join('')}
        </div>
      </div>`;
  }

  function buildSlide5() {
    const stats = [
      {val:'92.4%',label:'Recovery Rate',color:'#34d399'},
      {val:'<3.8h',label:'Avg Handshake',color:'#22d3ee'},
      {val:'1,450+',label:'Items Returned',color:'#fbbf24'},
      {val:'45K pts',label:'Karma Awarded',color:'#c084fc'},
    ];
    return `
      <div style="padding:28px 32px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;">
        <!-- Glow orb -->
        <div style="position:absolute;top:-80px;left:50%;transform:translateX(-50%);width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(109,40,217,0.25) 0%,transparent 70%);filter:blur(40px);pointer-events:none;"></div>
        <div style="position:relative;">
          <div style="font-size:9px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:#a78bfa;margin-bottom:6px;">Community Impact</div>
          <div style="font-size:clamp(18px,3vw,26px);font-weight:900;color:#fff;letter-spacing:-.02em;line-height:1.1;">Real Numbers.<br><span style="background:linear-gradient(90deg,#34d399,#67e8f9,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Real Reunions.</span></div>
        </div>
        <!-- Stats grid -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;">
          ${stats.map(s=>`
          <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);">
            <div style="font-size:22px;font-weight:900;color:${s.color};letter-spacing:-.03em;">${s.val}</div>
            <div style="font-size:9px;color:rgba(255,255,255,0.45);margin-top:3px;">${s.label}</div>
          </div>`).join('')}
        </div>
        <!-- CTA buttons -->
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px;">
          <span style="padding:8px 18px;border-radius:10px;background:#dc2626;color:#fff;font-size:10px;font-weight:800;cursor:pointer;">Report Lost Item</span>
          <span style="padding:8px 18px;border-radius:10px;background:#10b981;color:#022c22;font-size:10px;font-weight:800;cursor:pointer;">I Found Something</span>
          <span style="padding:8px 18px;border-radius:10px;background:rgba(167,139,250,0.2);color:#c084fc;font-size:10px;font-weight:800;border:1px solid rgba(167,139,250,0.3);">Generate SafeTag QR</span>
        </div>
        <div style="display:flex;gap:12px;font-size:9px;color:rgba(255,255,255,0.3);">
          <span>🔒 Blind Verification</span>
          <span>🛡️ Zero PII Exposure</span>
          <span>⭐ Karma Rewards</span>
        </div>
      </div>`;
  }

  /* ─────────────────────────────────────────────────────────
     SLIDE METADATA
  ───────────────────────────────────────────────────────── */
  const SLIDES = [
    { label: 'FindBack Home',       env: 'slide-browse', headline: 'Experience the future of campus recovery'      },
    { label: 'Browse Lost & Found', env: 'slide-browse', headline: 'Every missing item — beautifully organised'    },
    { label: 'AI Match Engine',     env: 'slide-ai',     headline: 'Neural vision finds your belongings in seconds' },
    { label: 'Campus Network',      env: 'slide-campus', headline: '12 interconnected campus recovery nodes'       },
    { label: 'Stats & Impact',      env: 'slide-stats',  headline: '1,450+ items safely returned to their owners'  },
  ];

  let currentSlide = 0;
  let monitorST = null;  // ScrollTrigger instance for dot navigation jumps

  /* ─────────────────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────────────────── */
  function initMonitorShowcase() {
    /* Insert section before the storytelling journey */
    const journey = document.getElementById('storytelling-journey');
    if (!journey) { console.warn('[Monitor] storytelling-journey not found'); return; }

    const monitorSection = buildMonitorHTML();
    journey.parentNode.insertBefore(monitorSection, journey);

    /* Kick off scanline animation in Slide 3 via CSS */
    injectScanlineCSS();

    /* Wait one frame for DOM to settle, then set up GSAP */
    requestAnimationFrame(() => {
      setupGSAP();
      /* Expose jump helper globally for dot onclick */
      window.monitorJumpTo = jumpToSlide;
    });
  }

  function injectScanlineCSS() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes scanDown {
        0%   { top: 0%;   opacity: 0; }
        5%   { opacity: 1; }
        95%  { opacity: 1; }
        100% { top: 100%; opacity: 0; }
      }`;
    document.head.appendChild(style);
  }

  /* ─────────────────────────────────────────────────────────
     GSAP SCROLL-TRIGGER SETUP
  ───────────────────────────────────────────────────────── */
  function setupGSAP() {
    const wrap      = document.getElementById('monitor-wrap');
    const track     = document.getElementById('monitor-screen-track');
    const env       = document.getElementById('monitor-environment');
    const dots      = document.querySelectorAll('.monitor-dot');
    const labelEl   = document.getElementById('monitor-label-text');
    const headline  = document.getElementById('monitor-headline-text');
    const scrollCue = document.getElementById('monitor-scroll-cue');

    if (!wrap || !track) return;

    /* Number of scroll steps = number of slides − 1 */
    const totalSlides = SLIDES.length;        // 5
    const steps       = totalSlides - 1;      // 4  (each step = 100vh of pin)

    /* ── MASTER SCROLLTRIGGER: scrub the screen track ──── */
    monitorST = ScrollTrigger.create({
      trigger: '#monitor-showcase-section',
      start: 'top top',
      end: `+=${steps * 100}%`,   // 400vh of scroll travel
      pin: '#monitor-sticky',
      scrub: 1.4,
      onUpdate: (self) => {
        const progress = self.progress;              // 0 → 1
        const rawSlide = progress * steps;           // 0 → 4
        const slideIdx = Math.round(rawSlide);       // 0–4 (snapped)
        const slideIdx0 = Math.min(Math.floor(rawSlide), steps); // for continuous

        /* Track translateY — each slide is 20% of track height */
        const trackPct = rawSlide * 20; // 0% → 80%
        gsap.set(track, { y: `-${trackPct}%` });

        /* Monitor cinematic rotation — gentle yaw & pitch changes per segment */
        const rotY = gsap.utils.interpolate(
          [-4, -2, 0, 2, 4], rawSlide / steps * 1 /* 0→1 */
        );
        const rotX = gsap.utils.interpolate(
          [3, 1.5, 0, 1, 2], rawSlide / steps * 1
        );
        const scl  = gsap.utils.interpolate(
          [0.95, 1, 1.05, 1, 0.98], rawSlide / steps * 1
        );

        if (!reduced) {
          gsap.set(wrap, {
            rotateY: rotY,
            rotateX: rotX,
            scale:   scl,
          });
        }

        /* Update slide metadata */
        if (slideIdx !== currentSlide) {
          currentSlide = slideIdx;
          const meta = SLIDES[slideIdx];

          /* Dots */
          dots.forEach((d,i) => d.classList.toggle('active', i === slideIdx));

          /* Label pill */
          if (labelEl) {
            gsap.fromTo(labelEl,
              { opacity: 0, y: 6 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            );
            labelEl.textContent = meta.label;
          }

          /* Headline */
          if (headline) {
            gsap.fromTo(headline,
              { opacity: 0, y: -8 },
              { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
            );
            headline.textContent = meta.headline;
          }

          /* Environment class */
          if (env) {
            env.className = `slide-${['browse','browse','ai','campus','stats'][slideIdx]}`;
          }
        }

        /* Hide scroll cue once scrolled past first step */
        if (scrollCue) scrollCue.style.opacity = progress > 0.08 ? '0' : '1';
      }
    });

    /* ── HERO ENTRANCE: monitor scales and fades in ─────── */
    if (!reduced) {
      gsap.from('.monitor-scene', {
        scale: 0.82,
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#monitor-showcase-section',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      gsap.from('#monitor-intro-text', {
        y: -20,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#monitor-showcase-section',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }
  }

  /* ─────────────────────────────────────────────────────────
     DOT NAVIGATION — jump to a slide index (1-based)
  ───────────────────────────────────────────────────────── */
  function jumpToSlide(slideNum) {
    const idx         = Math.min(Math.max(slideNum - 1, 0), 4); // 0-based
    const section     = document.getElementById('monitor-showcase-section');
    if (!section) return;

    const sectionTop  = section.offsetTop;
    const sectionH    = section.offsetHeight;
    const steps       = 4;
    const targetScroll = sectionTop + (idx / steps) * (sectionH - window.innerHeight);

    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }

  /* ─────────────────────────────────────────────────────────
     STATIC FALLBACK (no GSAP / reduced motion)
  ───────────────────────────────────────────────────────── */
  function applyStaticFallback() {
    const section = document.getElementById('monitor-showcase-section');
    if (section) {
      section.style.height = 'auto';
      const sticky = section.querySelector('#monitor-sticky');
      if (sticky) sticky.style.position = 'relative';
    }
  }

})();
