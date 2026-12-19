import{b as y,j as p}from"./characters-03ICUxmP.js";import{v as b,a as s,c as h,r as g,e as f}from"./effectRules-CSUm_Uyf.js";function x(u,r){const{stats:e,role:c,bio:d}=y[r],l=(n,a)=>{const i=n*Math.PI/3-Math.PI/2;return[120+Math.cos(i)*a,96+Math.sin(i)*a]},t=n=>n.map((a,i)=>l(i,a*6.4).join(",")).join(" "),o=p.map((n,a)=>`${n} ${e[a]}／10`).join("，");u.innerHTML=`<figure class="character-radar" data-profile="${r}">
    <figcaption>${c}</figcaption>
    <svg viewBox="0 0 240 192" role="img" aria-label="${o}">
      ${[2,4,6,8,10].map(n=>`<polygon class="radar-grid" points="${t(p.map(()=>n))}"/>`).join("")}
      ${p.map((n,a)=>{const[i,m]=l(a,64);return`<line class="radar-grid" x1="120" y1="96" x2="${i}" y2="${m}"/>`}).join("")}
      <polygon class="radar-value" points="${t(e)}"/>
      ${p.map((n,a)=>{const[i,m]=l(a,89),[$,v]=l(a,e[a]*6.4);return`<circle class="radar-dot" cx="${$}" cy="${v}" r="2.5"/><text x="${i}" y="${m+4}">${n} ${e[a]}</text>`}).join("")}
    </svg><p class="radar-bio">${d}</p></figure>`}const E={master:"主音量 Master",bgm:"背景音樂 BGM",sfx:"遊戲音效 SFX"};function M(u,r=!0){const e=document.createElement("fieldset");e.className="audio-settings",e.innerHTML=`<legend>聲音</legend>
    ${b.map(t=>`<label>${E[t]} <output></output>
      <input name="${t}" type="range" min="0" max="100"></label>`).join("")}
    <label class="check"><input name="muted" type="checkbox">全部靜音</label>
    ${r?`<div class="audio-samples" aria-label="試聽音效">
      <button type="button" data-sample="receive">試聽接球</button>
      <button type="button" data-sample="set">試聽舉球</button>
    </div>
    <div class="audio-samples" aria-label="重扣音效比較">
      <button type="button" data-sample="spike">一般重扣</button>
      <button type="button" data-sample="spike-boost">×1.80 高速重扣</button>
    </div>`:""}
    <button type="button" class="dialog-action" data-audio-reset>恢復預設音量</button>`;const c=e.querySelector("[name=muted]"),d=b.map(t=>({name:t,slider:e.querySelector(`[name=${t}]`),output:e.querySelector(`[name=${t}]`).parentElement.querySelector("output")}));function l(){for(const{name:t,slider:o,output:n}of d)o.value=String(s.settings[t]),n.value=`${o.value}%`;c.checked=s.settings.muted}for(const{name:t,slider:o}of d)o.addEventListener("input",()=>{s.configure({...s.settings,[t]:o.valueAsNumber}),l()});c.addEventListener("change",()=>s.configure({...s.settings,muted:c.checked}));for(const t of["receive","set"])e.querySelector(`[data-sample=${t}]`)?.addEventListener("click",()=>s.sample(t));for(const[t,o]of[["spike",!1],["spike-boost",!0]])e.querySelector(`[data-sample=${t}]`)?.addEventListener("click",()=>s.sampleSpike(o));e.querySelector("[data-audio-reset]").addEventListener("click",()=>{s.configure({...h}),l()}),u.append(e),l()}function j(u){const r=document.createElement("label");r.textContent="遊戲特效 ";const e=document.createElement("select");e.name="match-effects",e.append(new Option("完整","full"),new Option("簡化","simple"),new Option("關閉","off"));try{e.value=g(localStorage.getItem(f))}catch{}e.addEventListener("change",()=>{const c=g(e.value);try{localStorage.setItem(f,c)}catch{}window.dispatchEvent(new CustomEvent(f,{detail:c}))}),r.append(e),u.append(r)}export{M as a,j as m,x as r};
