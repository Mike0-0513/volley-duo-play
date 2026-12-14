import{x as v,g as S,d as E,y as p,z as g,a as c,A as x,s as y,t as f}from"./effectRules-CWQBPGz0.js";const M="volley-duo.home.preferences",b={name:"",character:v.id,animation:!0};function k(s){return typeof s=="string"?[...s.trim().normalize("NFC").replace(/[\p{Cc}\p{Cf}]/gu,"")].slice(0,24).join(""):""}function L(s){try{const a=JSON.parse(s??"null");return!a||typeof a!="object"||Array.isArray(a)?{...b}:{name:k(a.name),character:S(a.character).id,animation:typeof a.animation=="boolean"?a.animation:b.animation}}catch{return{...b}}}function q(s,a){const{stats:e,role:i,bio:d}=E[a],l=(o,n)=>{const u=o*Math.PI/3-Math.PI/2;return[120+Math.cos(u)*n,96+Math.sin(u)*n]},t=o=>o.map((n,u)=>l(u,n*6.4).join(",")).join(" "),r=p.map((o,n)=>`${o} ${e[n]}／10`).join("，");s.innerHTML=`<figure class="character-radar" data-profile="${a}">
    <figcaption>${i}</figcaption>
    <svg viewBox="0 0 240 192" role="img" aria-label="${r}">
      ${[2,4,6,8,10].map(o=>`<polygon class="radar-grid" points="${t(p.map(()=>o))}"/>`).join("")}
      ${p.map((o,n)=>{const[u,m]=l(n,64);return`<line class="radar-grid" x1="120" y1="96" x2="${u}" y2="${m}"/>`}).join("")}
      <polygon class="radar-value" points="${t(e)}"/>
      ${p.map((o,n)=>{const[u,m]=l(n,89),[$,h]=l(n,e[n]*6.4);return`<circle class="radar-dot" cx="${$}" cy="${h}" r="2.5"/><text x="${u}" y="${m+4}">${o} ${e[n]}</text>`}).join("")}
    </svg><p class="radar-bio">${d}</p></figure>`}const j={master:"主音量 Master",bgm:"背景音樂 BGM",sfx:"遊戲音效 SFX"};function w(s,a=!0){const e=document.createElement("fieldset");e.className="audio-settings",e.innerHTML=`<legend>聲音</legend>
    ${g.map(t=>`<label>${j[t]} <output></output>
      <input name="${t}" type="range" min="0" max="100"></label>`).join("")}
    <label class="check"><input name="muted" type="checkbox">全部靜音</label>
    ${a?`<div class="audio-samples" aria-label="試聽音效">
      <button type="button" data-sample="receive">試聽接球</button>
      <button type="button" data-sample="set">試聽舉球</button>
    </div>
    <div class="audio-samples" aria-label="重扣音效比較">
      <button type="button" data-sample="spike">一般重扣</button>
      <button type="button" data-sample="spike-boost">×1.80 高速重扣</button>
    </div>`:""}
    <button type="button" class="dialog-action" data-audio-reset>恢復預設音量</button>`;const i=e.querySelector("[name=muted]"),d=g.map(t=>({name:t,slider:e.querySelector(`[name=${t}]`),output:e.querySelector(`[name=${t}]`).parentElement.querySelector("output")}));function l(){for(const{name:t,slider:r,output:o}of d)r.value=String(c.settings[t]),o.value=`${r.value}%`;i.checked=c.settings.muted}for(const{name:t,slider:r}of d)r.addEventListener("input",()=>{c.configure({...c.settings,[t]:r.valueAsNumber}),l()});i.addEventListener("change",()=>c.configure({...c.settings,muted:i.checked}));for(const t of["receive","set"])e.querySelector(`[data-sample=${t}]`)?.addEventListener("click",()=>c.sample(t));for(const[t,r]of[["spike",!1],["spike-boost",!0]])e.querySelector(`[data-sample=${t}]`)?.addEventListener("click",()=>c.sampleSpike(r));e.querySelector("[data-audio-reset]").addEventListener("click",()=>{c.configure({...x}),l()}),s.append(e),l()}function A(s){const a=document.createElement("label");a.textContent="遊戲特效 ";const e=document.createElement("select");e.name="match-effects",e.append(new Option("完整","full"),new Option("簡化","simple"),new Option("關閉","off"));try{e.value=y(localStorage.getItem(f))}catch{}e.addEventListener("change",()=>{const i=y(e.value);try{localStorage.setItem(f,i)}catch{}window.dispatchEvent(new CustomEvent(f,{detail:i}))}),a.append(e),s.append(a)}export{w as a,b,k as c,L as d,A as m,M as p,q as r};
