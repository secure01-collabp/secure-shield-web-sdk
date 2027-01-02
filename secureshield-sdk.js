/*! Secure Shield Anti-AI & Anti-Hack Web SDK v2.0 | Copyright (c) 2026 | ROC No. SW-2026025313 */
(function(g){"use strict";
const S={
  config:{alertThreshold:500,enableSiren:true,antiAiLock:true},
  locked:false,
  init:function(c){
    this.config=Object.assign({},this.config,c||{});
    this._antiIframe();let reqTimes=[];document.addEventListener("click",()=>{const n=Date.now();reqTimes.push(n);if(reqTimes.length>5)reqTimes.shift();if(reqTimes.length===5&&(reqTimes[4]-reqTimes[0])<2000){S.lockSystem("Rapid Bot Flood / DDoS Request Surge Blocked");}},true);
    this._antiDevTools();
    this._detectAiAgent();
    this._links();
    this._screen();
  },
  triggerSiren:function(){
    if(!this.config.enableSiren)return;
    try{
      const A=window.AudioContext||window.webkitAudioContext,x=new A(),o=x.createOscillator(),gn=x.createGain();
      o.type="sawtooth";o.frequency.setValueAtTime(920,x.currentTime);
      o.frequency.exponentialRampToValueAtTime(420,x.currentTime+0.45);
      gn.gain.setValueAtTime(0.35,x.currentTime);
      o.connect(gn);gn.connect(x.destination);o.start();
      setTimeout(()=>{o.stop();x.close();},1400);
    }catch(e){}
  },
  lockSystem:function(reason){
    if(this.locked)return;
    this.locked=true;
    this.triggerSiren();
    let old=document.getElementById("ss-lockdown-screen");
    if(old)old.remove();
    const ov=document.createElement("div");
    ov.id="ss-lockdown-screen";
    ov.style.cssText="position:fixed;inset:0;z-index:9999999;background:rgba(127,29,29,0.97);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:system-ui,sans-serif;";
    ov.innerHTML=`<div style="font-size:54px;">&#128274; &#128680;</div>
      <h1 style="margin:10px 0;font-size:24px;">&#128274; &#128680;<br>SYSTEM LOCKED - HACK / AI AGENT BLOCKED</h1>
      <p style="max-width:480px;font-size:15px;color:#fecaca;"><b>Threat Detected:</b> ${reason}</p>
      <p style="max-width:460px;font-size:13px;color:#fca5a5;">All banking inputs, links, and sessions have been frozen to protect user credentials.</p>
      <button onclick="SecureShield.unlockSystem()" style="margin-top:20px;padding:12px 22px;border:none;border-radius:10px;background:#fff;color:#991b1b;font-weight:800;cursor:pointer;">Verify Human &amp; Unlock &#9654;</button>`;
    document.body.appendChild(ov);
  },
  unlockSystem:function(){
    this.locked=false;
    const ov=document.getElementById("ss-lockdown-screen");
    if(ov)ov.remove();
  },
  _detectAiAgent:function(){
    if(!this.config.antiAiLock)return;
    const isBot = navigator.webdriver || window._phantom || window.__nightmare || window.callPhantom || /HeadlessChrome|Puppeteer|Playwright|Selenium/i.test(navigator.userAgent);
    if(isBot){ this.lockSystem("Automated AI Agent / Headless Browser Execution Detected"); }
    let keyTimes=[];
    document.addEventListener("keydown",e=>{
      const now=Date.now();
      keyTimes.push(now);
      if(keyTimes.length>12)keyTimes.shift();
      if(keyTimes.length===12 && (keyTimes[11]-keyTimes[0])<250){
        this.lockSystem("Superhuman AI Bot Typing Speed Detected (Brute-Force Shield)");
      }
    },true);
  },
  _antiDevTools:function(){
    document.addEventListener("contextmenu",e=>{e.preventDefault();this.lockSystem("Unauthorized Inspect / Context Menu Tampering");},true);
    document.addEventListener("keydown",e=>{
      if(e.key==="F12" || (e.ctrlKey&&e.shiftKey&&(e.key==="I"||e.key==="J"||e.key==="C")) || (e.ctrlKey&&e.key==="u")){
        e.preventDefault();
        this.lockSystem("Developer Console / Source Code Extraction Attempt");
      }
    },true);
  },
  _antiIframe:function(){
    if(window.top!==window.self){ this.lockSystem("Clickjacking / Malicious Iframe Overlay Detected"); }
  },
  evaluateUrl:function(u){
    const l=(u||"").toLowerCase().trim(),h=/^(upi:|phonepe:|tez:|paytmmp:)/.test(l),gov=/(\.gov\.in|\.nic\.in)/.test(l),p=!gov&&/(kyc|refund|challan|echallan|parivahan|yojana|pm-kisan|awas|uppcl|sbi|hdfc|icici|yono|indiapost|redeem|verify|\.apk|\.xyz|\.online|\.top|lottery|reward|bit\.ly|tinyurl|update-bank|free-claim|example\.com)/.test(l);
    return{safe:!(h||p),reason:h?"Unauthorized Auto-UPI Hijack Attempt":(p?"Suspicious Phishing / Fraud Keyword Detected":"Verified Safe Link")};
  },
  evaluateTransaction:function(pa,am){
    const a=Number(am)||0,p=(pa||"").toLowerCase();
    if(/(refund|kyc|lottery|prize|custom|reward|support|help)/.test(p)){this.triggerSiren();return{level:"HIGH_RISK",message:"&#128680; DANGER: Payee ID matches known scam pattern!"};}
    if(a>=this.config.alertThreshold){return{level:"THRESHOLD_WARNING",message:`\u26A0\uFE0F High-Value Alert: Payment of \u20B9${a} exceeds \u20B9${this.config.alertThreshold}. Verify recipient before PIN.`};}
    return{level:"SAFE",message:"\u2705 Pre-Payment Security Check Passed."};
  },
  _links:function(){document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a||!a.href||/\/(index|about|privacy|terms|security|refund|contact)\.html$/i.test(a.href)||a.hostname===location.hostname)return;const r=this.evaluateUrl(a.href);if(!r.safe){e.preventDefault();this.lockSystem(r.reason);}},true);},
  _screen:function(){if(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia){const o=navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getDisplayMedia=(...ar)=>{this.lockSystem("Unauthorized Screen Sharing During Banking Session");return o(...ar);};}}
};
g.SecureShield=S;
})(window);
(function(){'use strict';try{var h=[location.hostname,'gov.in','nic.in','npci.org.in','netlify.app'];var ok=function(u){if(!u||u[0]==='/'||u.indexOf('data:')===0)return true;try{var d=new URL(u,location.origin).hostname;return h.some(function(t){return d===t||d.slice(-t.length-1)==='.'+t;});}catch(e){return false;}};var obs=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&(n.tagName==='IFRAME'||n.tagName==='SCRIPT')&&n.src&&!ok(n.src)){n.remove();}});});});if(document.body)obs.observe(document.body,{childList:true,subtree:true});var cp='';document.addEventListener('copy',function(){try{cp=(window.getSelection()||'').toString().trim();}catch(e){}});document.addEventListener('paste',function(e){try{var p=(e.clipboardData||window.clipboardData).getData('text').trim();if(cp&&p&&cp!==p&&/@[a-zA-Z0-9.-]+|^\d{9,18}$/.test(p)){alert('Secure Shield Alert: Clipboard modified before paste! Verify UPI ID or Account Number.');}}catch(err){}});}catch(e){}})();

/* === Secure Shield In-SDK Panel: Block History, Settings & User Guide === */
(function () {
  "use strict";
  try {
    if (window.__SS_PANEL_LOADED) return;
    window.__SS_PANEL_LOADED = true;

    const state = {
      soundEnabled: true,
      threshold: 5000,
      logs: JSON.parse(sessionStorage.getItem("ss_block_logs") || "[]")
    };

    window.SecureShieldLogBlock = function (type, detail) {
      const entry = {
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        type: type || "Security Threat",
        detail: detail || "Blocked unauthorized activity"
      };
      state.logs.unshift(entry);
      if (state.logs.length > 50) state.logs.pop();
      try { sessionStorage.setItem("ss_block_logs", JSON.stringify(state.logs)); } catch (e) {}
      updateBadge();
    };

    const origAlert = window.alert;
    window.alert = function (msg) {
      if (typeof msg === "string" && /Secure Shield|Blocked|Phishing|UPI|Clipboard|Threat|Locked/i.test(msg)) {
        window.SecureShieldLogBlock("Active Shield Alert", msg.replace(/[^\x20-\x7E]/g, "").trim());
      }
      return origAlert.apply(this, arguments);
    };

    function createUI() {
      if (document.getElementById("ss-floating-btn")) return;

      const btn = document.createElement("button");
      btn.id = "ss-floating-btn";
      btn.innerHTML = "&#9881; Security Menu (<span id='ss-count'>" + state.logs.length + "</span>)";
      btn.style.cssText = "position:fixed;bottom:18px;left:18px;z-index:999998;background:#0f172a;color:#38bdf8;border:2px solid #38bdf8;border-radius:30px;padding:10px 16px;font-family:system-ui,sans-serif;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.4);";

      const modal = document.createElement("div");
      modal.id = "ss-panel-modal";
      modal.style.cssText = "display:none;position:fixed;bottom:70px;left:18px;width:340px;max-width:90vw;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:12px;z-index:999999;font-family:system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,0.6);overflow:hidden;";

      modal.innerHTML = `
        <div style="background:#1e293b;padding:12px 15px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;">
          <strong style="color:#38bdf8;font-size:14px;">&#128737; Security &amp; Audit Panel</strong>
          <span id="ss-close-btn" style="cursor:pointer;color:#94a3b8;font-size:18px;font-weight:bold;">&times;</span>
        </div>
        <div style="display:flex;background:#1e293b;border-bottom:1px solid #334155;font-size:12px;">
          <button class="ss-tab" data-tab="history" style="flex:1;padding:9px;background:#0f172a;color:#38bdf8;border:none;font-weight:bold;cursor:pointer;">History (<span id="ss-tab-count">0</span>)</button>
          <button class="ss-tab" data-tab="settings" style="flex:1;padding:9px;background:transparent;color:#94a3b8;border:none;font-weight:bold;cursor:pointer;">Settings</button>
          <button class="ss-tab" data-tab="guide" style="flex:1;padding:9px;background:transparent;color:#94a3b8;border:none;font-weight:bold;cursor:pointer;">User Guide</button>
        </div>
        <div id="ss-body-history" style="padding:12px;max-height:240px;overflow-y:auto;font-size:12px;"></div>
        <div id="ss-body-settings" style="display:none;padding:14px;font-size:12px;">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <span>Emergency Alert Sound</span>
            <input type="checkbox" id="ss-set-sound" checked>
          </label>
          <label style="display:block;margin-bottom:6px;">High-Value Alert Threshold (&#8377;):</label>
          <input type="number" id="ss-set-thresh" value="5000" style="width:100%;padding:6px;background:#1e293b;border:1px solid #334155;color:#fff;border-radius:4px;margin-bottom:10px;">
          <button id="ss-save-set" style="width:100%;padding:8px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;">Save Settings</button>
        </div>
        <div id="ss-body-guide" style="display:none;padding:14px;font-size:12px;line-height:1.6;">
          <p style="margin-top:0;color:#38bdf8;"><strong>How Secure Shield Protects You:</strong></p>
          <ul style="padding-left:16px;margin:0;">
            <li><strong>Phishing &amp; Link Guard:</strong> Blocks fake KYC/refund URLs before payment.</li>
            <li><strong>Auto-UPI Blocker:</strong> Stops unauthorized background UPI triggers.</li>
            <li><strong>Clipboard Shield:</strong> Warns if malware alters copied UPI IDs or account numbers.</li>
            <li><strong>Zero-Data Privacy:</strong> 100% local execution; no PIN or password is ever stored.</li>
          </ul>
        </div>
      `;

      document.body.appendChild(btn);
      document.body.appendChild(modal);

      btn.onclick = () => {
        modal.style.display = modal.style.display === "none" ? "block" : "none";
        if(typeof refreshAll==="function")refreshAll();
      };
      document.getElementById("ss-close-btn").onclick = () => { modal.style.display = "none"; };

      modal.querySelectorAll(".ss-tab").forEach((t) => {
        t.onclick = () => {
          modal.querySelectorAll(".ss-tab").forEach((x) => { x.style.background = "transparent"; x.style.color = "#94a3b8"; });
          t.style.background = "#0f172a"; t.style.color = "#38bdf8";
          ["history", "settings", "guide"].forEach((id) => {
            document.getElementById("ss-body-" + id).style.display = t.dataset.tab === id ? "block" : "none";
          });
          if (t.dataset.tab === "history") if(typeof refreshAll==="function")refreshAll();
        };
      });

      document.getElementById("ss-save-set").onclick = () => {
        state.soundEnabled = document.getElementById("ss-set-sound").checked;
        state.threshold = Number(document.getElementById("ss-set-thresh").value) || 100000000;
        window.__SS_THRESHOLD = state.threshold; const inp = document.querySelector("input[type=number]:not(#ss-set-thresh)"); if(inp) inp.value = state.threshold; origAlert("Settings Saved! New Alert Limit: Rs. " + state.threshold);
      };

      updateBadge();
      if(typeof refreshAll==="function")refreshAll();
    }

    function updateBadge() {
      const c1 = document.getElementById("ss-count");
      const c2 = document.getElementById("ss-tab-count");
      if (c1) c1.textContent = state.logs.length;
      if (c2) c2.textContent = state.logs.length;
    }

    function renderHistory() {
      const box = document.getElementById("ss-body-history");
      if (!box) return;
      if (state.logs.length === 0) {
        box.innerHTML = "<p style='color:#94a3b8;text-align:center;margin:20px 0;'>No threats blocked yet in this session. Shield is actively monitoring.</p>";
        return;
      }
      box.innerHTML = "<div style='margin-bottom:8px;color:#38bdf8;font-weight:bold;'>Total Blocked Attacks: " + state.logs.length + "</div>" +
        state.logs.map((item) => "<div style='background:#1e293b;padding:8px;border-radius:6px;margin-bottom:6px;border-left:3px solid #ef4444;'><strong>[" + item.time + "] " + item.type + "</strong><br><span style='color:#cbd5e1;'>" + item.detail + "</span></div>").join("");
    }

    if (document.body) createUI();
    else window.addEventListener("DOMContentLoaded", createUI);
  } catch (e) {}
})();


/* === Single Clean Persistent Settings & Audit History === */
(function () {
  "use strict";
  try {
    var savedLimit = Number(localStorage.getItem("ss_saved_threshold")) || 100000000;
    window.__SS_THRESHOLD = savedLimit;

    function refreshAll() {
      // 1. Keep saved threshold persistent
      var setInp = document.getElementById("ss-set-thresh");
      if (setInp && document.activeElement !== setInp && setInp.value !== String(window.__SS_THRESHOLD)) {
        setInp.value = window.__SS_THRESHOLD;
      }

      var saveBtn = document.getElementById("ss-save-set");
      if (saveBtn && !saveBtn.dataset.ssFinal) {
        saveBtn.dataset.ssFinal = "1";
        saveBtn.addEventListener("click", function () {
          var v = Number(document.getElementById("ss-set-thresh").value) || 100000000;
          window.__SS_THRESHOLD = v;
          localStorage.setItem("ss_saved_threshold", String(v));
        }, true);
      }

      // 2. Read audit table and merge permanently into localStorage without flicker
      var logs = [];
      try { logs = JSON.parse(localStorage.getItem("ss_permanent_history") || "[]"); } catch (e) {}

      var today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
      var changed = false;

      document.querySelectorAll("table tbody tr").forEach(function (tr) {
        var cols = tr.querySelectorAll("td");
        if (cols.length >= 3 && /BLOCKED|LOCKED|ALERT|THREAT/i.test(cols[2].innerText)) {
          var item = {
            date: today,
            time: cols[0].innerText.trim(),
            detail: cols[1].innerText.trim(),
            status: cols[2].innerText.trim()
          };
          var exists = logs.some(function (x) {
            return x.date === item.date && x.time === item.time && x.detail === item.detail;
          });
          if (!exists) {
            logs.unshift(item);
            changed = true;
          }
        }
      });

      if (changed) {
        try { localStorage.setItem("ss_permanent_history", JSON.stringify(logs.slice(0, 100))); } catch (e) {}
      }

      // 3. Update badge and render history only when content actually changes
      var c1 = document.getElementById("ss-count");
      var c2 = document.getElementById("ss-tab-count");
      if (c1 && c1.textContent !== String(logs.length)) c1.textContent = logs.length;
      if (c2 && c2.textContent !== String(logs.length)) c2.textContent = logs.length;

      var box = document.getElementById("ss-body-history");
      if (box && (box.dataset.lastCount !== String(logs.length) || (logs.length > 0 && box.innerHTML.indexOf("Permanent Audit Logs") === -1))) {
        box.dataset.lastCount = String(logs.length);
        if (logs.length === 0) {
          box.innerHTML = "<p style='color:#94a3b8;text-align:center;margin:20px 0;'>No attacks recorded yet.</p>";
        } else {
          var html = "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;'>" +
                     "<span style='color:#38bdf8;font-weight:bold;'>Permanent Audit Logs: " + logs.length + "</span>" +
                     "<button id='ss-clr-btn' style='background:#334155;color:#f87171;border:none;border-radius:4px;padding:3px 8px;font-size:11px;cursor:pointer;'>Clear</button></div>";
          logs.forEach(function (it, idx) {
            html += "<div style='background:#1e293b;padding:9px;border-radius:6px;margin-bottom:7px;border-left:3px solid #ef4444;'>" +
                    "<div style='color:#f87171;font-weight:bold;'>#" + (logs.length - idx) + " " + it.status + "</div>" +
                    "<div style='color:#94a3b8;font-size:11px;margin:2px 0;'>Date: " + it.date + " | Time: " + it.time + "</div>" +
                    "<div style='color:#e2e8f0;'>" + it.detail + "</div></div>";
          });
          box.innerHTML = html;

          var clr = document.getElementById("ss-clr-btn");
          if (clr) {
            clr.onclick = function () {
              localStorage.removeItem("ss_permanent_history");
              box.dataset.lastCount = "";
              refreshAll();
            };
          }
        }
      }
    }

    setInterval(refreshAll, 600);
  } catch (e) {}
})();
/* === Hide Legacy Broken Alert Box & Sync Threshold Display === */
(function () {
  "use strict";
  setInterval(function () {
    var lim = Number(localStorage.getItem("ss_saved_threshold")) || 100000000;
    window.__SS_THRESHOLD = lim;
    document.querySelectorAll("div,p,span").forEach(function (el) {
      if (el.children.length === 0 && /High-Value Alert: Payment of.*exceeds/.test(el.textContent)) {
        el.style.display = "none";
      }
    });
  }, 300);
})();