import{d as $,l as p,v as f,a as c,n as h,o as v,q as b}from"./effectRules-BoOAGpKl.js";function E(l,o){const{stats:e,role:u,bio:d}=$[o],r=(n,a)=>{const i=n*Math.PI/3-Math.PI/2;return[120+Math.cos(i)*a,96+Math.sin(i)*a]},t=n=>n.map((a,i)=>r(i,a*6.4).join(",")).join(" "),s=p.map((n,a)=>`${n} ${e[a]}／10`).join("，");l.innerHTML=`<figure class="character-radar" data-profile="${o}">
    <figcaption>${u}</figcaption>
    <svg viewBox="0 0 240 192" role="img" aria-label="${s}">
      ${[2,4,6,8,10].map(n=>`<polygon class="radar-grid" points="${t(p.map(()=>n))}"/>`).join("")}
      ${p.map((n,a)=>{const[i,m]=r(a,64);return`<line class="radar-grid" x1="120" y1="96" x2="${i}" y2="${m}"/>`}).join("")}
      <polygon class="radar-value" points="${t(e)}"/>
      ${p.map((n,a)=>{const[i,m]=r(a,89),[g,y]=r(a,e[a]*6.4);return`<circle class="radar-dot" cx="${g}" cy="${y}" r="2.5"/><text x="${i}" y="${m+4}">${n} ${e[a]}</text>`}).join("")}
    </svg><p class="radar-bio">${d}</p></figure>`}const k={master:"主音量 Master",bgm:"背景音樂 BGM",sfx:"遊戲音效 SFX"};function x(l,o=!0){const e=document.createElement("fieldset");e.className="audio-settings",e.innerHTML=`<legend>聲音</legend>
    ${f.map(t=>`<label>${k[t]} <output></output>
      <input name="${t}" type="range" min="0" max="100"></label>`).join("")}
    <label class="check"><input name="muted" type="checkbox">全部靜音</label>
    ${o?`<div class="audio-samples" aria-label="試聽音效">
      <button type="button" data-sample="receive">試聽接球</button>
      <button type="button" data-sample="set">試聽舉球</button>
    </div>
    <div class="audio-samples" aria-label="重扣音效比較">
      <button type="button" data-sample="spike">一般重扣</button>
      <button type="button" data-sample="spike-boost">×1.80 高速重扣</button>
    </div>`:""}
    <button type="button" class="dialog-action" data-audio-reset>恢復預設音量</button>`;const u=e.querySelector("[name=muted]"),d=f.map(t=>({name:t,slider:e.querySelector(`[name=${t}]`),output:e.querySelector(`[name=${t}]`).parentElement.querySelector("output")}));function r(){for(const{name:t,slider:s,output:n}of d)s.value=String(c.settings[t]),n.value=`${s.value}%`;u.checked=c.settings.muted}for(const{name:t,slider:s}of d)s.addEventListener("input",()=>{c.configure({...c.settings,[t]:s.valueAsNumber}),r()});u.addEventListener("change",()=>c.configure({...c.settings,muted:u.checked}));for(const t of["receive","set"])e.querySelector(`[data-sample=${t}]`)?.addEventListener("click",()=>c.sample(t));for(const[t,s]of[["spike",!1],["spike-boost",!0]])e.querySelector(`[data-sample=${t}]`)?.addEventListener("click",()=>c.sampleSpike(s));e.querySelector("[data-audio-reset]").addEventListener("click",()=>{c.configure({...h}),r()}),l.append(e),r()}function q(l){const o=document.createElement("label");o.className="check",o.innerHTML='<input type="checkbox" name="match-effects" checked>遊戲特效';const e=o.querySelector("input");try{e.checked=v(localStorage.getItem(b))}catch{}e.addEventListener("change",()=>{try{localStorage.setItem(b,e.checked?"on":"off")}catch{}window.dispatchEvent(new CustomEvent(b,{detail:e.checked}))}),l.append(o)}export{x as a,q as m,E as r};
