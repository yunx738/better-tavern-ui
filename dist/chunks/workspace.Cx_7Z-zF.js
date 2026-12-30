import{A as e,At as t,B as n,Bt as r,Cn as i,D as a,Dt as o,E as s,Et as c,F as l,Ft as u,G as d,H as f,Ht as ee,I as p,It as m,J as h,K as g,L as _,Lt as v,M as y,Mt as b,N as te,Nt as x,O as ne,Ot as S,P as C,Pt as w,R as T,Rt as re,S as E,St as D,T as ie,Tn as ae,Tt as oe,U as O,Ut as se,V as ce,Vt as le,W as ue,X as de,Y as et,Z as tt,b as nt,bn as rt,dn as k,gn as it,j as at,jt as ot,kt as st,mn as ct,n as A,pt as lt,q as ut,r as dt,t as en,vn as j,wt as tn,x as nn,xn as rn,y as an,yn as M,z as on,zt as sn}from"../index.js";var cn=[`better-tavern-ui:`,`st-modern-ui:`],ln=`st-settings-confirm-modal`,un=`st-settings-sheet-modal`,dn=`st-settings-pop`,er=`<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.2v3.6"/><circle cx="8" cy="4.9" r="0.55" fill="currentColor" stroke="none"/></svg>`,tr={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`},nr=[{value:`0`,label:`关闭`},{value:`3`,label:`3 秒`},{value:`5`,label:`5 秒`},{value:`10`,label:`10 秒`},{value:`15`,label:`15 秒`}],rr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],ir=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`],ar=new Set,N={mobSimMode:`expanded`},P=null;function or(e,t,n,r){let i=!e||typeof e.closest!=`function`?null:e.closest(`.st-ws-stage`)||e.closest(`.st-sh-body`)||e;if(!i||!i.isConnected){r();return}let a=i.scrollTop,o=null;t&&t.isConnected&&i.contains(t)&&t.getClientRects().length>0&&(o=t.getBoundingClientRect().top-i.getBoundingClientRect().top),r();let s=!1;if(o!==null&&n){let t=e.querySelector(n);if(t&&t.isConnected&&t.getClientRects().length>0){let e=t.getBoundingClientRect().top-i.getBoundingClientRect().top,n=i.scrollTop+(e-o),r=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(n,r)),s=!0}}if(!s){let e=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(a,e))}}function F(e,t){let n=e?.closest(`.st-seg`),r=n?n.querySelectorAll(`button`):e?.ownerDocument?.querySelectorAll(t)||[];for(let t of r)t.classList.toggle(`is-active`,t===e)}function sr(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?sr(n.items,t):n.key&&t.push(n));return t}function cr(e){let t=String(e??``);return cn.some(e=>t.startsWith(e))}function lr(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function ur(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!cr(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function dr({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=ur(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{lt()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=ur(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}function ei(e){let t=String(e||``).trim();return t?`<button type="button" class="st-set-info-btn" data-info-tip="${k(t)}" aria-label="查看说明">${er}</button>`:``}function I(e,{tip:t=``,badge:n=``}={}){return`<span class="st-set-row-t">${k(e)}${n?`<span class="st-set-badge-now">${k(n)}</span>`:``}${ei(t)}</span>`}function L({cls:e=``,attrs:t=``,checked:n=!1,label:r=``}={}){return`
        <label class="st-switch"${r?` aria-label="${k(r)}"`:``}>
            <input type="checkbox"${e?` class="${e}"`:``}${t?` ${t}`:``}${n?` checked`:``}>
            <span class="st-switch-track" aria-hidden="true"></span>
        </label>`}function ti({label:e=``,cls:t=``,attrs:n=``,ariaLabel:r=``}={}){return`
        <button type="button" class="st-set-select-btn${t?` ${t}`:``}"${n?` ${n}`:``}${r?` aria-label="${k(r)}"`:``}>
            <span class="st-set-select-label">${k(e)}</span>
            <i class="fa-solid fa-chevron-down st-set-select-chev" aria-hidden="true"></i>
        </button>`}function ni({sheetId:e,title:t,summary:n=``,tip:r=``,badge:i=``}){return`
        <div class="st-set-row st-set-nav-row" role="button" tabindex="0" data-set-sheet="${k(e)}">
            <div class="st-set-row-info">
                ${I(t,{tip:r,badge:i})}
            </div>
            <div class="st-set-nav-right">
                <span class="st-set-nav-val" data-sheet-summary="${k(e)}">${k(n)}</span>
                <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
            </div>
        </div>`}function ri(e){if(!(e instanceof HTMLInputElement))return;let t=Number(e.min||0),n=Number(e.max||100),r=Number(e.value||0),i=n>t?(r-t)/(n-t)*100:0;e.style.setProperty(`--range-pct`,`${Math.max(0,Math.min(100,i)).toFixed(2)}%`)}function ii(e,t){let n=e.getBoundingClientRect(),r=Number(e.min||0),i=Number(e.max||100),a=Number(e.step)||1;if(n.width<=0||i<=r)return Number(e.value||r);let o=r+Math.max(0,Math.min(1,(t-n.left)/n.width))*(i-r),s=r+Math.round((o-r)/a)*a,c=Math.max(r,Math.min(i,s)),l=String(a).includes(`.`)?String(a).split(`.`)[1].length:0;return l>0?Number(c.toFixed(l)):Math.round(c)}function ai(e,{valEl:t=null,unit:n=``,format:r=null,onPreview:i=null,onCommit:a=null}={}){if(!(e instanceof HTMLInputElement))return;let o=e=>typeof r==`function`?r(e):`${e}${n}`,s=n=>{e.value=String(n),ri(e),t&&(t.textContent=o(n))};ri(e),t&&(t.textContent=o(Number(e.value)));let c=null;e.addEventListener(`pointerdown`,t=>{c=t.pointerType===`touch`?{id:t.pointerId,startX:t.clientX,startY:t.clientY,startVal:Number(e.value),tappedVal:null,mode:`pending`}:null}),e.addEventListener(`pointermove`,t=>{if(!c||t.pointerId!==c.id)return;let n=Math.abs(t.clientX-c.startX),r=Math.abs(t.clientY-c.startY);if(c.mode===`pending`){if(r>8&&r>n*1.05){c.mode=`scroll`,s(c.startVal),i?.(c.startVal);return}if(n>7&&n>=r){c.mode=`drag`;try{e.setPointerCapture?.(t.pointerId)}catch{}}}if(c.mode===`drag`){let n=ii(e,t.clientX);n!==Number(e.value)&&(s(n),i?.(n))}});let l=(t,n=!1)=>{if(!c||t.pointerId!==c.id)return;let r=c;if(c=null,n||r.mode===`scroll`){s(r.startVal),i?.(r.startVal);return}if(r.mode===`drag`){let t=Number(e.value);ri(e),a?.(t);return}let o=r.tappedVal===null?ii(e,t.clientX):r.tappedVal;s(o),i?.(o),o!==r.startVal&&a?.(o)};e.addEventListener(`pointerup`,e=>l(e,!1)),e.addEventListener(`pointercancel`,e=>l(e,!0)),e.addEventListener(`input`,()=>{if(c){if(c.mode===`pending`){c.tappedVal=Number(e.value),s(c.startVal);return}if(c.mode===`scroll`){s(c.startVal);return}}let n=Number(e.value);ri(e),t&&(t.textContent=o(n)),i?.(n)}),e.addEventListener(`change`,()=>{if(c&&c.mode!==`drag`)return;let n=Number(e.value);ri(e),t&&(t.textContent=o(n)),a?.(n)})}var R=null,z=null,oi=!1;function si(){z&&(z.hoverTimer&&(clearTimeout(z.hoverTimer),z.hoverTimer=null),z.leaveTimer&&(clearTimeout(z.leaveTimer),z.leaveTimer=null))}function ci(){return R&&document.body?.contains(R)||(R=document.createElement(`div`),R.id=dn,R.className=`st-shell-root`,R.setAttribute(`aria-hidden`,`true`),R.addEventListener(`pointerenter`,()=>{z?.kind===`info`&&z.leaveTimer&&(clearTimeout(z.leaveTimer),z.leaveTimer=null)}),R.addEventListener(`pointerleave`,()=>{z?.kind===`info`&&z.openedByHover&&li()}),document.body.appendChild(R),oi||(oi=!0,document.addEventListener(`pointerdown`,e=>{if(!z||!R?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&(R.contains(t)||z.anchorEl&&z.anchorEl.contains(t)||B())},!0),document.addEventListener(`scroll`,e=>{if(!z||!R?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&R.contains(t)||B()},!0),window.addEventListener(`resize`,()=>{z&&R?.classList.contains(`is-open`)&&(z.anchorEl?.isConnected?rn(R,z.anchorEl,{preferBelow:z.kind!==`info`,gap:6,pad:10,mobileBottomPad:16}):B())}))),R}function li(){z&&z.kind===`info`&&(z.leaveTimer&&clearTimeout(z.leaveTimer),z.leaveTimer=setTimeout(()=>{B()},150))}function B(){si(),z?.anchorEl?.isConnected&&(z.anchorEl.classList.remove(`is-pop-open`),z.anchorEl.setAttribute(`aria-expanded`,`false`)),z=null,R&&(R.classList.remove(`is-open`,`is-kind-info`,`is-kind-select`,`is-kind-slider`),R.setAttribute(`aria-hidden`,`true`),R.innerHTML=``,i(R))}function ui(e,t,n,{openedByHover:r=!1,preferBelow:i=!0}={}){if(!(t instanceof HTMLElement))return null;B();let a=ci();return a.className=`st-shell-root is-kind-${e}`,a.innerHTML=n,a.setAttribute(`aria-hidden`,`false`),a.classList.add(`is-open`),t.classList.add(`is-pop-open`),t.setAttribute(`aria-expanded`,`true`),z={kind:e,anchorEl:t,openedByHover:r,hoverTimer:null,leaveTimer:null},rn(a,t,{preferBelow:i,gap:6,pad:10,mobileBottomPad:16}),a}function di(e,t,{openedByHover:n=!1}={}){let r=String(t||``).trim();r&&ui(`info`,e,`<div class="st-sp-info" role="tooltip">${k(r)}</div>`,{openedByHover:n,preferBelow:!1})}function ea(e,t,n,r){let i=ui(`select`,e,`<div class="st-sp-menu" role="listbox">${t.map(e=>{let t=String(e.value)===String(n);return`
                <button type="button" class="st-sp-opt${t?` is-active`:``}" data-sp-val="${k(e.value)}" role="option" aria-selected="${t?`true`:`false`}">
                    <span class="st-sp-opt-label">${k(e.label)}</span>
                    <i class="fa-solid fa-check st-sp-opt-chk" aria-hidden="true"></i>
                </button>`}).join(``)}</div>`,{preferBelow:!0});i&&i.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-sp-val]`):null;if(!t)return;let n=t.dataset.spVal;B(),r?.(n)})}function ta(e,{title:t,min:n,max:r,step:i=1,value:a,unit:o=``,onPreview:s,onCommit:c}){let l=ui(`slider`,e,`
        <div class="st-sp-slider">
            <div class="st-sp-slider-head">
                <span class="st-sp-slider-t">${k(t)}</span>
                <span class="st-set-range-val st-sp-slider-val">${k(a)}${k(o)}</span>
            </div>
            <input type="range" class="st-sp-slider-input" min="${n}" max="${r}" step="${i}" value="${a}">
        </div>`,{preferBelow:!0});l&&ai(l.querySelector(`.st-sp-slider-input`),{valEl:l.querySelector(`.st-sp-slider-val`),unit:o,onPreview:s,onCommit:c})}var V=null;function na(e){e&&(e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&(e.preventDefault(),e.stopPropagation(),V&&(clearTimeout(V),V=null),z?.kind===`info`&&z.anchorEl===t&&!z.openedByHover?B():di(t,t.dataset.infoTip,{openedByHover:!1}))}),function(){try{return!!window.matchMedia?.(`(hover: hover) and (pointer: fine)`)?.matches}catch{return!1}}()&&(e.addEventListener(`pointerenter`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(V&&clearTimeout(V),z?.kind===`info`&&z.anchorEl===t?si():V=setTimeout(()=>{V=null,t.isConnected&&(z&&z.kind!==`info`||di(t,t.dataset.infoTip,{openedByHover:!0}))},180))},!0),e.addEventListener(`pointerleave`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(V&&(clearTimeout(V),V=null),z?.kind===`info`&&z.anchorEl===t&&z.openedByHover&&li())},!0)))}var H=null,ra=!1,ia=null;function aa(){return H&&document.body?.contains(H)||(H=document.createElement(`div`),H.id=un,H.className=`st-shell-root`,H.setAttribute(`aria-hidden`,`true`),H.addEventListener(`click`,e=>{(e.target===H||e.target instanceof Element&&e.target.closest(`[data-sh-act="close"]`))&&ca()}),na(H),document.body.appendChild(H)),H}function oa(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=null;t.addEventListener(`pointerdown`,r=>{if(!(window.innerWidth>768)&&!(r.target instanceof Element&&r.target.closest(`button, a, input`))){n={id:r.pointerId,startY:r.clientY,dy:0,startTime:Date.now()},e.style.transition=`none`;try{t.setPointerCapture?.(r.pointerId)}catch{}}}),t.addEventListener(`pointermove`,t=>{if(!n||t.pointerId!==n.id)return;let r=Math.max(0,t.clientY-n.startY);n.dy=r,e.style.transform=`translate3d(0, ${r}px, 0)`});let r=(t,r=!1)=>{if(!n||t.pointerId!==n.id)return;let i=n;n=null,e.style.transition=``;let a=Math.max(1,Date.now()-i.startTime),o=i.dy/a;!r&&(i.dy>72||i.dy>28&&o>.45)?(e.style.transform=``,ca()):e.style.transform=``};t.addEventListener(`pointerup`,e=>r(e,!1)),t.addEventListener(`pointercancel`,e=>r(e,!0))}function sa({id:e=``,title:t=``,wide:n=!1,actionsHtml:r=``,bodyHtml:i=``,onMount:a=null,onClose:o=null}={}){B();let s=aa();ra=!0,ia=typeof o==`function`?o:null,s.innerHTML=`
        <div class="st-sh-card${n?` is-wide`:``}" role="dialog" aria-modal="true" aria-label="${k(t)}">
            <div class="st-sh-grab-zone">
                <span class="st-sh-grabber" aria-hidden="true"></span>
                <header class="st-sh-head">
                    <h3 class="st-sh-title">${k(t)}</h3>
                    <div class="st-sh-head-acts">
                        ${r}
                        <button type="button" class="st-icon-btn st-sh-close-btn" data-sh-act="close" title="关闭" aria-label="关闭">
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                </header>
            </div>
            <div class="st-sh-body">
                ${i}
            </div>
        </div>`,s.classList.add(`is-open`),s.setAttribute(`aria-hidden`,`false`);let c=s.querySelector(`.st-sh-card`),l=s.querySelector(`.st-sh-grab-zone`),u=s.querySelector(`.st-sh-body`);oa(c,l),a?.({modalEl:s,cardEl:c,bodyEl:u})}function ca(){B();let e=ia;ia=null,ra=!1,H&&(H.classList.remove(`is-open`),H.setAttribute(`aria-hidden`,`true`),H.innerHTML=``),e?.()}var U=null,la=!1,ua=null;function da(){return U&&document.body?.contains(U)||(U=document.createElement(`div`),U.id=ln,U.className=`st-shell-root`,U.setAttribute(`aria-hidden`,`true`),U.addEventListener(`click`,e=>{if(e.target===U){to();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)to();else if(n===`confirm`){let e=ua;to(),e?.()}}),document.body.appendChild(U)),U}function eo({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){B();let o=da();ua=typeof a==`function`?a:null,la=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${k(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${k(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${k(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${k(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${k(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${k(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function to(){ua=null,la=!1,U&&(U.classList.remove(`is-open`),U.setAttribute(`aria-hidden`,`true`))}function no(){return la?(to(),!0):z&&R?.classList.contains(`is-open`)?(B(),!0):ra?(ca(),!0):!1}function ro(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function io(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}function ao(e,t){if(!e)return``;let n=[];if(Array.isArray(e.variants)&&e.variants.length>1){let r=e.variants.find(e=>e.id===t.variant)||e.variants[0];r?.label&&n.push(r.label)}let r=sr(e.controls);for(let e of r){if(n.length>=2)break;let r=t[e.key];if(e.type===`swatches`){let t=e.items?.find(e=>e.id===r);t?.label&&n.push(t.label)}else if(e.type===`segment`){let t=e.options?.find(e=>e.value===r);t?.label&&n.push(t.label)}}return n.join(` · `)||`自定义`}function oo(e,t){return(e===`pc`?t.pcReadLayoutMode===`single`:t.mobReadLayoutMode!==`dual`)?(e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1)?`上下阅读栏 · 自动隐藏`:`上下阅读栏`:e===`mob`?`侧边双栏 · ${tr[t.mobReadTabSide||`right`]||`右侧`}贴边`:`侧边双栏`}function so(e){let t=le(e.readSetOrder);if(e.readSetFoldEnabled===!1)return`全部展开（${t.length} 项）`;let n=r(e.readSetFolded).filter(e=>t.includes(e)),i=Math.max(0,t.length-n.length);return n.length>0?`主栏 ${i} · 更多 ${n.length}`:`主栏 ${t.length} 项`}function co(e){let t=e.mobHubLayout===`list`?`列表菜单`:`网格菜单`,n=(e.mobWsFavAutoOpenSub===!1?0:1)+ +!!e.mobWsSettingsAutoOpenSub;return n>0?`${t} · ${n} 项自动展开`:t}function lo(e,t,n){return e.map(e=>{let r=ro(e,E(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${k(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${k(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${k(o)}" style="--pv-bg:${k(r.bg||`#232630`)};--pv-card:${k(r.card||`#ffffff`)};--pv-accent:${k(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${k(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${k(s)}</span></span>`:``}
                        ${i?`<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>`:`<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>`}
                    </span>
                </button>`}).join(``)}function uo(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${I(`款式配色`,{tip:`切换该主题的不同配色风格`})}
                </div>
                <div class="st-skin-swatches">
                    ${e.variants.map(e=>{let t=r===e.id,n=e.swatch||e.preview?.bg||`#78b4ff`,i=e.preview?.accent||n;return`
                                <button type="button" class="st-skin-swatch${t?` is-active`:``}"
                                    data-skin-variant-opt="${k(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${k(n)};--sw-ring:${k(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${k(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`,i=e.fxPresets.length>=4,a=e.fxPresets.find(e=>e.id===r)?.label||e.fxPresets[0]?.label||``;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`氛围特效`,{tip:`选择书架背景的动态效果`})}
                </div>
                ${i?ti({label:a,attrs:`data-skin-fx-select="1"`,ariaLabel:`选择氛围特效`}):`<div class="st-seg">
                              ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${k(e.id)}"${r===e.id?` class="is-active"`:``}>${k(e.label)}</button>`).join(``)}
                          </div>`}
            </div>`)}return n.join(``)}function es(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=ar.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${k(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        ${I(e.label||`更多微调`,{tip:e.desc||``})}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>es(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${k(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${k(e.key)}"
                                    data-skin-swatch-id="${k(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${k(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${k(i)};--sw-ring:${k(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${k(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${k(e.key)}" value="${k(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${k(e.key)}">${k(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[],n=t.length>=4,i=t.find(e=>e.value===r)?.label||t[0]?.label||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                ${n?ti({label:i,attrs:`data-skin-select-key="${k(e.key)}"`,ariaLabel:e.label}):`<div class="st-seg">
                              ${t.map(t=>`<button type="button" data-skin-seg-key="${k(e.key)}" data-skin-seg-val="${k(t.value)}"${r===t.value?` class="is-active"`:``}>${k(t.label)}</button>`).join(``)}
                          </div>`}
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row st-set-range-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${k(e.key)}" data-skin-range-unit="${k(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${k(e.key)}">${t}${k(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(e.label,{tip:e.desc||``})}
                </div>
                ${L({cls:`st-skin-toggle-input`,attrs:`data-skin-toggle-key="${k(e.key)}"`,checked:!!r,label:e.label})}
            </div>`:``}function W(e,t){return`${(e/t*100).toFixed(2)}%`}function ts(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=nr.find(e=>Number(e.value)===a)?.label||`${a} 秒`,s=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`下滑阅读时自动隐藏`,{tip:`向下滑动正文时自动收起阅读栏`})}
                </div>
                ${L({cls:`st-set-rl-autohide`,attrs:`data-rl-single-dev="${e}"`,checked:n,label:`下滑阅读时自动隐藏`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`向上滚动时自动展开`,{tip:`向上滑动正文时重新显示阅读栏`})}
                </div>
                ${L({cls:`st-set-rl-scrollup`,attrs:`data-rl-single-dev="${e}"`,checked:r,label:`向上滚动时自动展开`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`无操作自动隐藏`,{tip:`一段时间无操作后自动收起阅读栏`})}
                </div>
                ${ti({label:o,attrs:`data-rl-idle-select="${e}"`,ariaLabel:`无操作自动隐藏时间`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`点击聊天空白处显隐`,{tip:`点击聊天空白处显示或隐藏阅读栏`})}
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${s===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${s===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${s===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function ns(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">排列方向</span>
            <div class="st-seg">
                <button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-dir="vertical"${n.dir===`vertical`?` class="is-active"`:``}>纵向</button>
                <button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-dir="horizontal"${n.dir===`horizontal`?` class="is-active"`:``}>横向</button>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">上下位置</span>
            <div class="st-seg">
                ${r.map(([r,i])=>`<button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-v="${r}"${n.v===r?` class="is-active"`:``}>${i}</button>`).join(``)}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">左右位置</span>
            <div class="st-seg">
                ${i.map(([r,i])=>`<button type="button" data-rl-dev="${e}" data-rl-bar="${t}" data-rl-h="${r}"${n.hAlign===r?` class="is-active"`:``}>${i}</button>`).join(``)}
            </div>
        </div>`}function rs(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">停靠边</span>
            <div class="st-seg">
                ${[[`left`,`左侧`],[`right`,`右侧`],[`top`,`顶部`],[`bottom`,`底部`]].map(([e,n])=>`<button type="button" data-mob-tab-side="${e}"${t===e?` class="is-active"`:``}>${n}</button>`).join(``)}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">沿边位置</span>
            <div class="st-phone-offset-box">
                <input type="range" class="st-mob-tab-offset" min="0" max="100" step="1" value="${n}">
                <span class="st-set-range-val st-mob-tab-offset-val">${n}%</span>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">快捷位置</span>
            <div class="st-phone-presets">
                ${r.map(([e,t])=>`<button type="button" class="st-phone-preset-btn${Math.abs(n-e)<=2?` is-active`:``}" data-mob-tab-preset="${e}">${t}</button>`).join(``)}
            </div>
        </div>`}function is(e){let t=le(e.readSetOrder),n=e.readSetFoldEnabled!==!1,i=new Set(r(e.readSetFolded)),a=e.showWorkspaceFavorites!==!1;return t.map((e,r)=>{let o=re.get(e);if(!o)return``;let s=i.has(e),c=e===`favorites`&&!a;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${k(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${k(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${k(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${k(e)}" title="上移" aria-label="上移"${r===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${k(e)}" title="下移" aria-label="下移"${r===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${k(e)}" title="${s?`放到主栏显示`:`收进「更多」菜单`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}function as(e){if(!e)return!1;let t=Array.isArray(e.variants)&&e.variants.length>1&&!e.controls?.some(e=>e.key===`variant`)||Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!e.controls?.some(e=>e.key===`fx`);return Array.isArray(e.controls)&&e.controls.length>0||t||!!e?.capabilities?.reader}function os(e){let t=o(),n=nt(),r=nn(t.skin),i=as(r),a=r?.optionsTitle||`自定义`,s=r?.description||`跟随酒馆当前主题与自定义样式`;sa({id:`theme-gallery`,title:`界面主题`,actionsHtml:i?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-open-opts">
               <i class="fa-solid fa-sliders" aria-hidden="true"></i><span>${k(a)}</span>
           </button>`:``,bodyHtml:`
        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
            ${lo(n,r.id,t.skinOptions)}
        </div>
        <p class="st-skin-gallery-desc">${k(s)}</p>`,onMount:({modalEl:t,bodyEl:n})=>{t.querySelector(`.st-skin-open-opts`)?.addEventListener(`click`,()=>{ss(P||e)});for(let t of n.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let n=t.dataset.skin,r=nn(n,{includeLocked:!0});r?.locked?globalThis.toastr?.info?.(r.lockedReason||`该主题尚未完成，敬请期待`):n!==o().skin&&(x(`skin`,n),e?.commitSkin?.(),os(P||e))})}})}function ss(e){let n=o(),r=nn(n.skin),i=E(r,n.skinOptions?.[r.id]),a=!!r?.capabilities?.reader,s=Array.isArray(r.variants)&&r.variants.length>1&&!r.controls?.some(e=>e.key===`variant`)||Array.isArray(r.fxPresets)&&r.fxPresets.length>0&&!r.controls?.some(e=>e.key===`fx`),c=(Array.isArray(r.controls)&&r.controls.length>0||s)&&io(r,n.skinOptions?.[r.id]),l=`
        ${a?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                       <i class="fa-solid fa-file-export" aria-hidden="true"></i><span>导出主题</span>
                   </button>`:``}
        ${c?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-opts-reset">
                       <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
                   </button>`:``}`,u=`
        <div class="st-set-group-list">
            ${uo(r,i)}
            ${(r.controls||[]).map(e=>es(e,i,r.id)).join(``)}
        </div>`;sa({id:`theme-opts`,title:r.optionsTitle||`${r.label||`主题`}自定义`,actionsHtml:l,bodyHtml:u,onMount:({modalEl:n,bodyEl:i})=>{let a=sr(r.controls),s=new Map(a.map(e=>[e.key,e])),c=t=>{e?.syncSkinPreview?.(r,t),e?.syncSummaries?.()},l=()=>{let t=i?.scrollTop||0;ss(e);let n=H?.querySelector(`.st-sh-body`);n&&(n.scrollTop=t),e?.syncSummaries?.()};n.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await dt({skinId:r.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)}),n.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{b(r.id),r.capabilities?.reader?en({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id))),l()});for(let e of i.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))e.addEventListener(`toggle`,()=>{let t=e.dataset.skinGroupId;t&&(e.open?ar.add(t):ar.delete(t))});for(let n of i.querySelectorAll(`[data-skin-variant-opt]`))n.addEventListener(`click`,()=>{let i=n.dataset.skinVariantOpt;t(r.id,{variant:i}),r.capabilities?.reader&&o().skinScope!==`shell`?en({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id))),l()});for(let n of i.querySelectorAll(`[data-skin-fx-opt]`))n.addEventListener(`click`,()=>{let i=n.dataset.skinFxOpt;t(r.id,{fx:i}),A(r.id),e?.onSkinChange?.(),F(n,`[data-skin-fx-opt]`),c(E(r,S(r.id)))});let u=i.querySelector(`[data-skin-fx-select]`);u?.addEventListener(`click`,()=>{let n=E(r,S(r.id)).fx??r.defaultFx??`none`;ea(u,r.fxPresets.map(e=>({value:e.id,label:e.label})),n,n=>{t(r.id,{fx:n}),A(r.id),e?.onSkinChange?.();let i=u.querySelector(`.st-set-select-label`),a=r.fxPresets.find(e=>e.id===n);i&&a&&(i.textContent=a.label),c(E(r,S(r.id)))})});for(let n of i.querySelectorAll(`[data-skin-swatch-key]`))n.addEventListener(`click`,()=>{let i=n.dataset.skinSwatchKey,a=n.dataset.skinSwatchId,o=s.get(i)?.items?.find(e=>e.id===a);if(!o)return;let u=o.patch&&typeof o.patch==`object`?{[i]:o.id,...o.patch}:{[i]:o.id};t(r.id,u),A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id))),l()});let d=(n,i)=>{let a=s.get(n),o=a?.options?.find(e=>e.value===i),l=E(r,S(r.id)),u=typeof a?.onChangePatch==`function`?a.onChangePatch(i,l):null;return t(r.id,{[n]:i,...u||null}),a?.syncNative&&r.capabilities?.reader?en({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id))),o?.openModule&&typeof e?.onOpenModule==`function`?(ca(),e.onOpenModule(o.openModule),!0):!1};for(let e of i.querySelectorAll(`[data-skin-seg-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSegKey,n=e.dataset.skinSegVal;d(t,n)||(F(e,`[data-skin-seg-key="${t}"]`),l())});for(let e of i.querySelectorAll(`[data-skin-select-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSelectKey,n=s.get(t);if(!n)return;let i=E(r,S(r.id));ea(e,n.options||[],i[t],r=>{if(d(t,r))return;let i=e.querySelector(`.st-set-select-label`),a=n.options?.find(e=>e.value===r);i&&a&&(i.textContent=a.label),l()})});for(let n of i.querySelectorAll(`.st-skin-color-input`)){let a=n.dataset.skinColorKey,o=s.get(a),u=i.querySelector(`[data-skin-color-hex='${a}']`),d=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,S(r.id)):null;return{[a]:e,...t||null}};n.addEventListener(`input`,()=>{let e=String(n.value||``).toLowerCase();u&&(u.textContent=e.toUpperCase());let t=d(e),i=E(r,{...S(r.id),...t});A(r.id,i),c(i)}),n.addEventListener(`change`,()=>{let i=String(n.value||``).toLowerCase();t(r.id,d(i)),A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id))),l()})}for(let n of i.querySelectorAll(`.st-skin-range-input`)){let a=n.dataset.skinRangeKey,o=n.dataset.skinRangeUnit||``;ai(n,{valEl:i.querySelector(`[data-skin-range-val='${a}']`),unit:o,onPreview:e=>{let t=E(r,{...S(r.id),[a]:e});A(r.id,t),c(t)},onCommit:n=>{t(r.id,{[a]:n}),A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id)))}})}for(let n of i.querySelectorAll(`.st-skin-toggle-input`))n.addEventListener(`change`,()=>{let i=n.dataset.skinToggleKey;t(r.id,{[i]:n.checked}),A(r.id),e?.onSkinChange?.(),c(E(r,S(r.id))),l()})}})}function cs(e){let t=o(),n=!(window.innerWidth<=768),r=n?`手机端卡片宽度`:`电脑端卡片宽度`,i=n?`cardWidthMobile`:`cardWidthDesktop`,a=n?86:124,s=n?186:260,c=n?t.cardWidthMobile:t.cardWidthDesktop;sa({id:`other-width`,title:r,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row st-set-range-row">
                    <div class="st-set-row-info">
                        ${I(r,{tip:n?`手机与窄屏下封面墙每张卡片的最小宽度`:`宽屏下封面墙每张卡片的最小宽度`})}
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-other-width-range" min="${a}" max="${s}" step="4" value="${c}">
                        <span class="st-set-range-val st-other-width-val">${c}px</span>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{ai(t.querySelector(`.st-other-width-range`),{valEl:t.querySelector(`.st-other-width-val`),unit:`px`,onCommit:t=>{x(i,t),e?.syncSummaries?.()}})}})}function ls(e,t){let n=e===`pc`,r=n?`电脑端阅读栏布局`:`手机端阅读栏布局`,i=document.querySelectorAll(`#top-settings-holder > .drawer`).length,a=Math.max(8,i>0?i+1:10),s=W(m.sheldLeft,m.width),l=W(m.sheldRight-m.sheldLeft,m.width),u=n?`
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`布局方式`,{tip:`上下阅读栏收纳在顶部；侧边双栏分列在页面两侧`})}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-rl-mode-dev="pc" data-rl-mode="single">上下阅读栏</button>
                        <button type="button" data-rl-mode-dev="pc" data-rl-mode="dual">侧边双栏</button>
                    </div>
                </div>
            </div>
            <div class="st-rl-pc-single-wrap"></div>
            <div class="st-pc-editor">
                <div class="st-pc-sim-col">
                    <div class="st-pc-frame" aria-label="电脑端阅读页布局预览">
                        <div class="st-pc-topbar" aria-hidden="true">
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-dot"></span>
                            <span class="st-pc-bar-title">电脑端预览</span>
                        </div>
                        <div class="st-pc-screen">
                            <div class="st-pc-sheld" style="left:${s};width:${l}" aria-hidden="true">
                                <div class="st-phone-chat is-desktop">
                                    <div class="st-phone-bubble is-user"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                </div>
                                <div class="st-phone-input is-desktop">
                                    <span class="st-phone-input-field">输入框区域</span>
                                    <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                                </div>
                            </div>
                            <div class="st-phone-nav st-pc-nav" title="导航栏">
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                                <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                            </div>
                            <div class="st-phone-set st-pc-set" title="设置栏"></div>
                        </div>
                    </div>
                    <div class="st-phone-legend">
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>导航栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-sheld"></span>聊天区域</span>
                    </div>
                    <div class="st-phone-sim-status st-pc-sim-status"></div>
                </div>
                <div class="st-phone-ctrl-col">
                    <div class="st-phone-sec" data-sec="pc-nav">
                        <div class="st-phone-sec-head"><span class="st-phone-sec-title">导航栏</span></div>
                        <div class="st-phone-sec-body st-pc-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="pc-set">
                        <div class="st-phone-sec-head"><span class="st-phone-sec-title">设置栏</span></div>
                        <div class="st-phone-sec-body st-pc-set-body"></div>
                    </div>
                </div>
            </div>
        </div>`:`
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`布局方式`,{tip:`上下阅读栏可滑动或点空白处显隐；侧边双栏通过贴边按钮展开`})}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-rl-mode-dev="mob" data-rl-mode="single">上下阅读栏</button>
                        <button type="button" data-rl-mode-dev="mob" data-rl-mode="dual">侧边双栏</button>
                    </div>
                </div>
            </div>
            <div class="st-rl-mob-single-wrap"></div>
            <div class="st-rl-mob-dual-wrap">
                <div class="st-set-group-list st-rl-mob-opts">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`双击聊天区展开工具栏`,{tip:`收起时双击聊天空白处即可快速展开`})}
                        </div>
                        ${L({cls:`st-set-mob-dbltap`,label:`双击聊天区展开工具栏`})}
                    </div>
                </div>
                <div class="st-phone-editor">
                    <div class="st-phone-sim-col">
                        <div class="st-seg st-phone-sim-tabs">
                            <button type="button" data-sim-mode="expanded">展开态</button>
                            <button type="button" data-sim-mode="collapsed">收起态</button>
                        </div>
                        <div class="st-phone-frame" aria-label="手机阅读页布局预览">
                            <div class="st-phone-notch" aria-hidden="true"></div>
                            <div class="st-phone-screen">
                                <div class="st-phone-safe-top" aria-hidden="true"></div>
                                <div class="st-phone-chat" aria-hidden="true">
                                    <div class="st-phone-bubble is-user"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                    <div class="st-phone-bubble is-char"><span class="st-phone-line"></span><span class="st-phone-line is-short"></span></div>
                                </div>
                                <div class="st-phone-input" aria-hidden="true">
                                    <span class="st-phone-input-field">输入框区域</span>
                                    <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                                </div>
                                <button type="button" class="st-phone-ear" title="点击预览展开" aria-label="贴边按钮">
                                    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                                    <span class="st-phone-ear-bar"></span>
                                </button>
                                <div class="st-phone-nav st-mob-nav" title="导航栏">
                                    <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                                    <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                                    <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                                    <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                                    <span class="st-phone-nav-chip is-collapse" title="点击预览收起"><i class="fa-solid fa-angles-left"></i></span>
                                </div>
                                <div class="st-phone-set st-mob-set" title="设置栏"></div>
                            </div>
                        </div>
                        <div class="st-phone-legend">
                            <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>贴边 / 导航栏</span>
                            <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                        </div>
                        <div class="st-phone-sim-status st-mob-sim-status"></div>
                        <div class="st-phone-sim-tip">可点击预览中的按钮或屏幕测试展开/收起</div>
                    </div>
                    <div class="st-phone-ctrl-col">
                        <div class="st-phone-sec" data-sec="ear">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">贴边按钮</span></div>
                            <div class="st-phone-sec-body st-phone-ear-body"></div>
                        </div>
                        <div class="st-phone-sec" data-sec="mob-nav">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">导航栏</span></div>
                            <div class="st-phone-sec-body st-phone-nav-body"></div>
                        </div>
                        <div class="st-phone-sec" data-sec="mob-set">
                            <div class="st-phone-sec-head"><span class="st-phone-sec-title">设置栏</span></div>
                            <div class="st-phone-sec-body st-phone-set-body"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;sa({id:n?`reader-pc`:`reader-mob`,title:r,wide:!0,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-phone-reset-btn">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:u,onMount:({modalEl:e,bodyEl:r})=>{let i=Array.from({length:a},(e,t)=>`<span class="st-phone-set-dot${t===a-1?` is-gear`:``}"></span>`).join(``),s=r.querySelector(`.st-rl-pc-single-wrap`),l=r.querySelector(`.st-pc-editor`),u=r.querySelector(`.st-pc-nav-body`),d=r.querySelector(`.st-pc-set-body`),f=r.querySelector(`.st-pc-nav`),p=r.querySelector(`.st-pc-set`),h=r.querySelector(`.st-pc-sim-status`),g=r.querySelector(`.st-rl-mob-single-wrap`),_=r.querySelector(`.st-rl-mob-dual-wrap`),y=r.querySelector(`.st-set-mob-dbltap`),b=r.querySelector(`.st-phone-ear-body`),te=r.querySelector(`.st-phone-nav-body`),ne=r.querySelector(`.st-phone-set-body`),S=r.querySelector(`.st-phone-ear`),C=r.querySelector(`.st-mob-nav`),w=r.querySelector(`.st-mob-set`),T=r.querySelector(`.st-mob-sim-status`),re=r.querySelector(`.st-phone-sim-tip`),E=r.querySelector(`.st-phone-screen`);p&&(p.innerHTML=i),w&&(w.innerHTML=i);let D=()=>{let e=o(),i=n?e.pcReadLayoutMode===`single`:e.mobReadLayoutMode!==`dual`;for(let e of r.querySelectorAll(`[data-rl-mode-dev]`))e.classList.toggle(`is-active`,e.dataset.rlMode===(i?`single`:`dual`));if(n){s&&(s.hidden=!i),l&&(l.hidden=i);let t=ee(e,m,{navCount:5,setCount:a}),{width:n,height:r}=t.viewport;f&&(f.dataset.dir=t.nav.dir,f.style.left=W(t.nav.x,n),f.style.top=W(t.nav.y,r),f.style.width=W(t.nav.w,n),f.style.height=W(t.nav.h,r)),p&&(p.dataset.dir=t.set.dir,p.style.left=W(t.set.x,n),p.style.top=W(t.set.y,r),p.style.width=W(t.set.w,n),p.style.height=W(t.set.h,r)),h&&(h.classList.toggle(`is-adjusted`,t.adjusted),h.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${k(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`)}else{g&&(g.hidden=!i),_&&(_.hidden=i);let t=se(e,v,{navCount:6,setCount:a}),{width:n,height:o}=t.viewport,s=N.mobSimMode===`collapsed`;for(let e of r.querySelectorAll(`[data-sim-mode]`))e.classList.toggle(`is-active`,e.dataset.simMode===N.mobSimMode);if(E?.classList.toggle(`is-sim-collapsed`,s),S&&(S.hidden=!s,S.dataset.edgeSide=t.ear.side,S.style.left=W(t.ear.x,n),S.style.top=W(t.ear.y,o),S.style.width=W(t.ear.w,n),S.style.height=W(t.ear.h,o)),C&&(C.hidden=s,C.dataset.dir=t.nav.dir,C.style.left=W(t.nav.x,n),C.style.top=W(t.nav.y,o),C.style.width=W(t.nav.w,n),C.style.height=W(t.nav.h,o)),w&&(w.hidden=s,w.dataset.dir=t.set.dir,w.style.left=W(t.set.x,n),w.style.top=W(t.set.y,o),w.style.width=W(t.set.w,n),w.style.height=W(t.set.h,o)),T){if(s){T.classList.remove(`is-adjusted`);let e=tr[t.ear.side]||`右侧`;T.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${t.ear.offset}%）`}else T.classList.toggle(`is-adjusted`,t.adjusted),T.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${k(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}re&&(re.textContent=s?e.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)}t?.syncSummaries?.()},ie=()=>{let e=r.scrollTop,t=o();n?(s&&(s.innerHTML=ts(`pc`,t)),u&&(u.innerHTML=ns(`pc`,`nav`,sn(t.pcReadNavDir,t.pcReadNavV,t.pcReadNavH,`right`))),d&&(d.innerHTML=ns(`pc`,`set`,sn(t.pcReadSetDir,t.pcReadSetV,t.pcReadSetH,`right`)))):(g&&(g.innerHTML=ts(`mob`,t)),y&&(y.checked=!!t.mobReadDoubleTap),b&&(b.innerHTML=rs(t),ai(b.querySelector(`.st-mob-tab-offset`),{valEl:b.querySelector(`.st-mob-tab-offset-val`),unit:`%`,onPreview:e=>{x(`mobReadTabOffset`,e);for(let t of b.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(e-Number(t.dataset.mobTabPreset))<=2);N.mobSimMode=`collapsed`,D()},onCommit:e=>{x(`mobReadTabOffset`,e),N.mobSimMode=`collapsed`,D()}})),te&&(te.innerHTML=ns(`mob`,`nav`,sn(t.mobReadNavDir,t.mobReadNavV,t.mobReadNavH,`right`))),ne&&(ne.innerHTML=ns(`mob`,`set`,sn(t.mobReadSetDir,t.mobReadSetV,t.mobReadSetH,`right`)))),D(),r.scrollTop=Math.min(e,Math.max(0,r.scrollHeight-r.clientHeight))};ie(),e.querySelector(`.st-phone-reset-btn`)?.addEventListener(`click`,()=>{let e=n?ir:rr;for(let t of e)x(t,c[t]);ie()}),y?.addEventListener(`change`,()=>{x(`mobReadDoubleTap`,y.checked),D()}),r.addEventListener(`change`,e=>{let r=e.target instanceof HTMLInputElement?e.target:null;r&&(r.classList.contains(`st-set-rl-autohide`)?(x(n?`pcReadAutoHide`:`mobReadAutoHide`,r.checked),t?.syncSummaries?.()):r.classList.contains(`st-set-rl-scrollup`)&&x(n?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,r.checked))}),r.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let r=t.closest(`[data-rl-mode-dev]`);if(r){let e=r.dataset.rlMode===`single`?`single`:`dual`;x(n?`pcReadLayoutMode`:`mobReadLayoutMode`,e),D();return}let i=t.closest(`[data-rl-idle-select]`);if(i){let e=o(),t=Number.isFinite(Number(n?e.pcReadIdleHideSec:e.mobReadIdleHideSec))?Math.round(Number(n?e.pcReadIdleHideSec:e.mobReadIdleHideSec)):5;ea(i,nr,String(t),e=>{let t=Number(e);x(n?`pcReadIdleHideSec`:`mobReadIdleHideSec`,t);let r=i.querySelector(`.st-set-select-label`),a=nr.find(t=>t.value===e);r&&a&&(r.textContent=a.label)});return}let a=t.closest(`[data-rl-blank-tap]`);if(a){x(`readBlankTapMode`,a.dataset.rlBlankTap),F(a,`[data-rl-blank-tap]`);return}let s=t.closest(`[data-sim-mode]`);if(s){N.mobSimMode=s.dataset.simMode===`collapsed`?`collapsed`:`expanded`,D();return}if(t.closest(`.st-phone-ear`)){N.mobSimMode=`expanded`,D();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){N.mobSimMode=`collapsed`,D();return}let c=t.closest(`[data-mob-tab-side]`);if(c){x(`mobReadTabSide`,c.dataset.mobTabSide),N.mobSimMode=`collapsed`,ie();return}let l=t.closest(`[data-mob-tab-preset]`);if(l){x(`mobReadTabOffset`,Number(l.dataset.mobTabPreset)),N.mobSimMode=`collapsed`,ie();return}let u=t.closest(`[data-rl-bar]`);if(u){let e=u.dataset.rlBar===`nav`,t=n?`pcRead`:`mobRead`,r=e?`Nav`:`Set`,i=`${t}${r}Dir`,a=`${t}${r}V`,s=`${t}${r}H`,c=e?`left`:`right`;if(u.dataset.rlDir){let e=o(),t=sn(u.dataset.rlDir,e[a],e[s],c);x(i,t.dir),x(a,t.v),x(s,t.hAlign)}else u.dataset.rlV?x(a,u.dataset.rlV):u.dataset.rlH&&x(s,u.dataset.rlH);n||(N.mobSimMode=`expanded`),ie()}}),E?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||N.mobSimMode===`expanded`&&(N.mobSimMode=`collapsed`,D())}),E?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||o().mobReadDoubleTap&&N.mobSimMode===`collapsed`&&(N.mobSimMode=`expanded`,D())})}})}function us(e){let t=o();sa({id:`reader-order`,title:`设置项排序与折叠`,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-rl-order-reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:`
        <div class="st-set-group-list">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${I(`折叠低频设置项到「更多」`,{tip:`仅在主栏保留常用项，其余收纳进「更多」菜单`})}
                </div>
                ${L({cls:`st-set-rl-fold-enabled`,checked:t.readSetFoldEnabled!==!1,label:`折叠低频设置项到「更多」`})}
            </div>
        </div>
        <div class="st-rl-order-hint">按住左侧拖柄拖动或点击箭头调整顺序</div>
        <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序">
            ${is(t)}
        </div>`,onMount:({modalEl:t,bodyEl:n})=>{let i=n.querySelector(`.st-set-rl-fold-enabled`),a=n.querySelector(`.st-rl-order-list`),s=()=>{let t=o();i&&(i.checked=t.readSetFoldEnabled!==!1),a&&(a.innerHTML=is(t)),e?.syncSummaries?.()};if(t.querySelector(`.st-rl-order-reset`)?.addEventListener(`click`,()=>{x(`readSetOrder`,[...u]),x(`readSetFolded`,[...w]),x(`readSetFoldEnabled`,c.readSetFoldEnabled),s()}),i?.addEventListener(`change`,()=>{x(`readSetFoldEnabled`,i.checked),s()}),a?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let n=t.closest(`[data-order-move]`);if(n){let e=n.dataset.orderId,t=n.dataset.orderMove,r=le(o().readSetOrder),i=r.indexOf(e),a=t===`up`?i-1:i+1;if(i>=0&&a>=0&&a<r.length){let[e]=r.splice(i,1);r.splice(a,0,e),x(`readSetOrder`,r),s()}return}let i=t.closest(`[data-order-fold]`);if(i){let e=i.dataset.orderFold,t=new Set(r(o().readSetFolded));t.has(e)?t.delete(e):t.add(e),x(`readSetFolded`,[...t]),s()}}),a){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),a.classList.remove(`is-reordering`);let t=[...a.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(x(`readSetOrder`,t),s())};a.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),a.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),a.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...a.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){a.insertBefore(e.item,i),r=!0;break}}r||a.appendChild(e.item)}),a.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),a.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}}})}function ds(e){let t=o(),n=t.mobHubLayout===`list`?`list`:`grid`;sa({id:`mob-nav`,title:`手机端导航偏好`,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`进入收藏页默认展开目录`,{tip:`手机端进入「收藏」时自动展开左侧目录`})}
                    </div>
                    ${L({cls:`st-set-mob-fav-auto-sub`,checked:t.mobWsFavAutoOpenSub!==!1,label:`进入收藏页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`进入设置页默认展开目录`,{tip:`手机端进入设置页时自动展开左侧目录`})}
                    </div>
                    ${L({cls:`st-set-mob-ws-auto-sub`,checked:!!t.mobWsSettingsAutoOpenSub,label:`进入设置页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${I(`底栏「酒馆」菜单样式`,{tip:`选择底栏「酒馆」按钮展开后的排布方式`})}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${n===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${n===`list`?` class="is-active"`:``}>纵向列表</button>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{t.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,t=>{x(`mobWsFavAutoOpenSub`,t.target.checked),e?.syncSummaries?.()}),t.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,t=>{x(`mobWsSettingsAutoOpenSub`,t.target.checked),e?.syncSummaries?.()});for(let n of t.querySelectorAll(`[data-mob-hub]`))n.addEventListener(`click`,()=>{x(`mobHubLayout`,n.dataset.mobHub),F(n,`[data-mob-hub]`),e?.syncSummaries?.()})}})}function ec(e){if(!e||!P)return!1;switch(e){case`theme-gallery`:return os(P),!0;case`theme-opts`:return ss(P),!0;case`other-width`:return cs(P),!0;case`reader-pc`:return ls(`pc`,P),!0;case`reader-mob`:return ls(`mob`,P),!0;case`reader-order`:return us(P),!0;case`mob-nav`:return ds(P),!0;default:return!1}}function tc(){let e=o(),t=nn(e.skin),n=[];for(let e of sr(t?.controls))e?.label&&n.push({cardTitle:`外观与主题`,subOutlineTitle:`主题与外观`,title:e.label,desc:e.desc||`${t.label||`主题`}自定义`,sheetId:`theme-opts`});let r=window.innerWidth<=768;return n.push({cardTitle:`书架与世界书`,subOutlineTitle:`角色卡书架`,title:r?`电脑端卡片宽度`:`手机端卡片宽度`,desc:r?`宽屏下封面墙每张卡片的最小宽度`:`手机与窄屏下封面墙每张卡片的最小宽度`,sheetId:`other-width`}),n.push({cardTitle:`阅读与交互`,subOutlineTitle:``,title:`下滑阅读时自动隐藏`,desc:`向下滑动正文时自动收起阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`向上滚动时自动展开`,desc:`向上滑动正文时重新显示阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`无操作自动隐藏`,desc:`一段时间无操作后自动收起阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`点击聊天空白处显隐`,desc:`点击聊天空白处显示或隐藏阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`双击聊天区展开工具栏`,desc:`收起时双击聊天空白处即可快速展开`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`贴边按钮位置`,desc:`调整手机端侧边双栏收起后的贴边按钮`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`折叠低频设置项到「更多」`,desc:`仅在主栏保留常用项，其余收纳进「更多」菜单`,sheetId:`reader-order`},{cardTitle:`实验性功能`,subOutlineTitle:``,title:`聊天区模糊强度`,desc:`模糊强度调整`,sheetId:``},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开收藏页默认展开目录`,desc:`手机端进入「收藏」时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开设置页默认展开目录`,desc:`手机端进入设置页时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端「酒馆」菜单样式`,desc:`选择底栏「酒馆」按钮展开后的排布方式`,sheetId:`mob-nav`}),n}function nc(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:i}={}){if(!e)return;let c=!!e.isConnected;c&&B();let l=o(),u=window.innerWidth<=768,d=nn(l.skin),f=E(d,l.skinOptions?.[d.id]),ee=as(d),p=!!d?.capabilities?.reader,m=l.skinScope===`shell`?`shell`:`all`,h=l.fxLevel===`static`||l.fxLevel===`off`?l.fxLevel:`dynamic`,g=l.shelfMobToolbarMode===`button`||l.shelfMobToolbarMode===`fixed`?l.shelfMobToolbarMode:`scroll`,_=d?.description||`跟随酒馆当前主题与自定义样式`,v=d?.label||`当前主题`,b=d?.optionsTitle||`${v}自定义`,S=at(l.fastBlurStrength),C=u?`手机端卡片宽度`:`电脑端卡片宽度`,w=u?86:124,T=u?186:260,re=u?l.cardWidthMobile:l.cardWidthDesktop,D=u?`电脑端卡片宽度`:`手机端卡片宽度`,ae=u?l.cardWidthDesktop:l.cardWidthMobile,oe=document.createElement(`div`);oe.innerHTML=`
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                </header>
                <div class="st-set-subhead">主题与外观</div>
                <div class="st-set-group-list">
                    <div class="st-set-row st-set-nav-row st-skin-entry-row" role="button" tabindex="0" data-set-sheet="theme-gallery">
                        <div class="st-skin-entry-main">
                            ${function(e,t){let n=ro(e,t),r=n.style||`flat`;return`
        <span class="st-skin-preview st-skin-mini-pv is-${k(r)}" style="--pv-bg:${k(n.bg||`#232630`)};--pv-card:${k(n.card||`#ffffff`)};--pv-accent:${k(n.accent||`#4e94ff`)}" aria-hidden="true">
            <span class="st-skin-pv-bar"></span>
            <span class="st-skin-pv-body">
                <span class="st-skin-pv-tile"></span>
                <span class="st-skin-pv-tile"></span>
            </span>
        </span>`}(d,f)}
                            <div class="st-set-row-info">
                                ${I(`界面主题`,{tip:_})}
                            </div>
                        </div>
                        <div class="st-set-nav-right">
                            <span class="st-set-nav-val" data-sheet-summary="theme-gallery">${k(v)}</span>
                            <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
                        </div>
                    </div>
                    ${p?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`${v}生效范围`,{tip:`选择仅美化书架，或同时应用到聊天阅读页`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${m===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${m===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${ee?ni({sheetId:`theme-opts`,title:b,summary:ao(d,f)}):``}
                    ${d.id===`theme`?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`同步酒馆边栏外观`,{tip:`关闭后保持统一的深色边栏`})}
                        </div>
                        ${L({cls:`st-set-sync-theme-chrome`,checked:l.syncThemeChrome!==!1,label:`同步酒馆边栏外观`})}
                    </div>`:``}
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`书架氛围特效`,{tip:`控制书架背景的雨滴、飘雪等动态效果`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${h===`dynamic`?` class="is-active"`:``}>动态</button>
                            <button type="button" data-fx-level="static"${h===`static`?` class="is-active"`:``}>静态</button>
                            <button type="button" data-fx-level="off"${h===`off`?` class="is-active"`:``}>关闭</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">书架与世界书</h3>
                    </div>
                </header>
                <div class="st-set-subhead">角色卡书架</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${l.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${l.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${l.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row st-set-range-row">
                        <div class="st-set-row-info">
                            ${I(C)}
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-cur" min="${w}" max="${T}" step="4" value="${re}">
                            <span class="st-set-range-val st-val-cur">${re}px</span>
                        </div>
                    </div>

                    ${ni({sheetId:`other-width`,title:D,summary:`${ae}px`})}

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`点击角色卡`,{tip:`选择点击卡片时直接进入对话，或先查看详情与存档`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${l.clickAction===`open`?` class="is-active"`:``}>直接对话</button>
                            <button type="button" data-click="detail"${l.clickAction===`detail`?` class="is-active"`:``}>查看详情</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`手机端工具栏`,{tip:`下滑找卡时自动收起顶栏，留出更大视野`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${g===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${g===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${g===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`显示角色标签`)}
                        </div>
                        ${L({cls:`st-set-badge`,checked:!!l.showBadge,label:`显示角色标签`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`显示最近阅读时间`)}
                        </div>
                        ${L({cls:`st-set-time`,checked:!!l.showTime,label:`显示最近阅读时间`})}
                    </div>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`书库默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${l.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${l.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`默认隐藏角色绑定世界书`,{tip:`打开书库时优先显示未绑定角色的独立世界书`})}
                        </div>
                        ${L({cls:`st-set-wi-hide-bound`,checked:!!l.wiHideBound,label:`默认隐藏角色绑定世界书`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`按注入位置分组显示条目`,{tip:`按条目在提示词中的注入位置分类显示`})}
                        </div>
                        ${L({cls:`st-set-wi-group-pos`,checked:!!l.wiGroupByPos,label:`按注入位置分组显示条目`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`默认展开长条目正文`)}
                        </div>
                        ${L({cls:`st-set-wi-expand-default`,checked:!!l.wiExpandContentByDefault,label:`默认展开长条目正文`})}
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-reader-layout-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">阅读与交互</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`阅读划词工具栏`,{tip:`选中正文时弹出菜单，方便高亮、记笔记或引用`})}
                        </div>
                        ${L({cls:`st-set-rl-sel-toolbar`,checked:l.readSelectionToolbar!==!1,label:`阅读划词工具栏`})}
                    </div>
                    ${ni({sheetId:`reader-pc`,title:`电脑端阅读栏布局`,summary:oo(`pc`,l),badge:u?``:`当前`})}
                    ${ni({sheetId:`reader-mob`,title:`手机端阅读栏布局`,summary:oo(`mob`,l),badge:u?`当前`:``})}
                    ${ni({sheetId:`reader-order`,title:`设置项排序与折叠`,summary:so(l)})}
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`自动整理扩展悬浮按钮`,{tip:`将其他扩展的悬浮按钮整齐停靠在阅读页边缘`})}
                        </div>
                        ${L({cls:`st-set-manage-floats`,checked:!!l.manageFloatingWidgets,attrs:l.sideRailFloatingWidgets?`disabled`:``,label:`自动整理扩展悬浮按钮`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`手动侧边收纳`,{tip:`从阅读页侧边耳标拾取指定悬浮按钮；开启时暂停自动整理`})}
                        </div>
                        ${L({cls:`st-set-side-rail`,checked:!!l.sideRailFloatingWidgets,label:`手动侧边收纳`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`极速批量导入`,{tip:`大幅加快大批量导入角色卡的速度`})}
                        </div>
                        ${L({cls:`st-set-exp-batch-importer`,checked:!!l.experimentalBatchImporter,label:`极速批量导入`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`更好的模糊`,{tip:`替换酒馆原生模糊效果，性能更好`})}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-fast-blur-btn"${l.experimentalFastBlur?``:` hidden`} title="模糊强度调整">
                                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                                <span class="st-val-fast-blur">${S}px</span>
                            </button>
                            ${L({cls:`st-set-exp-fast-blur`,checked:!!l.experimentalFastBlur,label:`更好的模糊`})}
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;let O=oe.querySelector(`.st-set-upd-card`),se=()=>{if(!e.isConnected)return;let t=o(),n=nn(t.skin),r=E(n,t.skinOptions?.[n.id]),i=(t,n)=>{let r=e.querySelector(`[data-sheet-summary="${t}"]`);r&&(r.textContent=n)};i(`theme-gallery`,n.label||`当前主题`),i(`theme-opts`,ao(n,r)),i(`other-width`,`${u?t.cardWidthDesktop:t.cardWidthMobile}px`),i(`reader-pc`,oo(`pc`,t)),i(`reader-mob`,oo(`mob`,t)),i(`reader-order`,so(t)),i(`mob-nav`,co(t))},ce=(t,n)=>{if(!t)return;let r=ro(t,n),i=[e.isConnected?e.querySelector(`.st-skin-mini-pv`):null,H?.querySelector(`.st-skin-card[data-skin='${t.id}'] .st-skin-preview`)||null];for(let e of i)e instanceof HTMLElement&&(e.style.setProperty(`--pv-bg`,r.bg||`#232630`),e.style.setProperty(`--pv-card`,r.card||`#ffffff`),e.style.setProperty(`--pv-accent`,r.accent||`#4e94ff`))},le=(a=null,o=``)=>{or(e,a,o,()=>{nc(e,{onSkinChange:t,onRerender:n,onClearLocalCache:r,onOpenModule:i}),n?.({preserveScroll:!0})})},ue=({prevNativeTheme:e=``,anchorEl:n=null,anchorSelector:r=``}={})=>{en({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),le(n,r)},de=(t,{initial:n=!1}={})=>{if(!O||!n&&!O.isConnected)return;let i=()=>{let e=o(),n=e.wsLayoutMode===`paged`?`paged`:`scroll`,i=t||s(),a=`v${String(i.localVersion||`0.5.1`).replace(/^v/i,``)}`,c=i.status===`checking`?`检查中`:i.hasUpdate?`新版本 ${i.remoteVersion===`新提交`?``:`v${String(i.remoteVersion).replace(/^v/i,``)}`}`.trim():i.status===`latest`?`已是最新`:i.status===`error`?`检查失败`:``,l=ur(),u=lr(l.bytes);O.innerHTML=`
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-gear" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">通用与维护</h3>
                    </div>
                </header>
                <div class="st-set-subhead">导航与工作台</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`设置页浏览方式`,{tip:`选择整页滚动浏览，或每次仅显示一个分组`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${n===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${n===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`显示设置收藏栏`,{tip:`在导航栏显示「收藏」入口，快速打开常用设置`})}
                        </div>
                        ${L({cls:`st-set-ws-favorites`,checked:e.showWorkspaceFavorites!==!1,label:`显示设置收藏栏`})}
                    </div>

                    ${ni({sheetId:`mob-nav`,title:`手机端导航偏好`,summary:co(e)})}
                </div>

                <div class="st-set-subhead">版本与维护</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`使用向导`,{tip:`重新打开新手引导，快速配置外观与习惯`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 打开引导
                        </button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                BetterTavern UI · ${k(a)}
                                ${c?`<span class="st-set-badge-now${i.hasUpdate?` is-accent`:``}">${k(c)}</span>`:``}
                            </span>
                        </div>
                        <div class="st-set-upd-acts">
                            <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${i.status===`checking`?` disabled`:``}>
                                <i class="fa-solid ${i.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                                ${i.status===`checking`?`检查中…`:`检查更新`}
                            </button>
                            ${i.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                           <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                       </button>`:``}
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                浏览器本地缓存
                                <span class="st-set-storage-pill">${k(u)}</span>
                                ${ei(`保存游玩时长、字数统计、分组折叠记忆等本机数据`)}
                            </span>
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${l.count===0?` disabled`:``}>清除缓存</button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${I(`恢复默认设置`,{tip:`将本插件的所有界面设置重置为默认值`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                    </div>
                </div>`;for(let e of O.querySelectorAll(`[data-ws-layout]`))e.addEventListener(`click`,()=>{x(`wsLayoutMode`,e.dataset.wsLayout),F(e,`[data-ws-layout]`)});O.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>{x(`showWorkspaceFavorites`,e.target.checked)}),O.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{y({step:0,onDone:()=>le()})}),O.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{ie({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),O.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{ne()}),O.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=ur();e.count===0?de(s()):eo({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${lr(e.bytes)}，清除后将清空以下内容：`,items:[`游玩时长与字数统计（游玩时长会清零，字数将在下次查看存档时重新计算）`,`分组折叠状态、引导提示记录与更新检查记录`,`本机界面加载缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{dr({onAfterClear:r}),de(s()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),O.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{eo({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`阅读页工具栏布局及实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=o().prevNativeTheme;ot(),ue({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};n?i():or(e,null,``,i)};de(s(),{initial:!0}),e.replaceChildren(...oe.childNodes),c&&(P={host:e,onSkinChange:t,onOpenModule:i,commitSkin:ue,syncSummaries:se,syncSkinPreview:ce});let et=e.querySelector(`.st-set-page`);c&&na(et),et?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t||t.closest(`.st-set-info-btn`))return;let n=t.closest(`[data-set-sheet]`);n&&ec(n.dataset.setSheet)}),et?.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target instanceof Element?e.target.closest(`[data-set-sheet]`):null;t&&!e.target.closest(`.st-set-info-btn`)&&(e.preventDefault(),ec(t.dataset.setSheet))}),typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),c&&(e._btuUnsubUpdater=a(t=>{!e.isConnected||!O?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):de(t)}));for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinScope;x(`skinScope`,e),ue({anchorEl:t,anchorSelector:`[data-skin-scope="${e}"]`})});for(let n of e.querySelectorAll(`[data-fx-level]`))n.addEventListener(`click`,()=>{x(`fxLevel`,n.dataset.fxLevel),A(d.id),t?.(),F(n,`[data-fx-level]`)});e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>{x(`syncThemeChrome`,e.target.checked)});for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{x(`view`,t.dataset.view),F(t,`[data-view]`)});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{x(`clickAction`,t.dataset.click),F(t,`[data-click]`)});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{x(`shelfMobToolbarMode`,t.dataset.mobToolbar),F(t,`[data-mob-toolbar]`)});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{x(`wiBookView`,t.dataset.wiview),F(t,`[data-wiview]`)});ai(e.querySelector(`.st-set-width-cur`),{valEl:e.querySelector(`.st-val-cur`),unit:`px`,onCommit:e=>x(u?`cardWidthMobile`:`cardWidthDesktop`,e)}),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>x(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>x(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>x(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>x(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>x(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-side-rail`)?.addEventListener(`change`,t=>{x(`sideRailFloatingWidgets`,t.target.checked);let n=e.querySelector(`.st-set-manage-floats`);n&&(n.disabled=t.target.checked)}),e.querySelector(`.st-set-rl-sel-toolbar`)?.addEventListener(`change`,e=>{x(`readSelectionToolbar`,e.target.checked)}),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>x(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>x(`experimentalBatchImporter`,e.target.checked));let tt=e.querySelector(`.st-set-exp-fast-blur`),nt=e.querySelector(`.st-set-fast-blur-btn`),rt=e.querySelector(`.st-val-fast-blur`);tt?.addEventListener(`change`,e=>{let t=e.target.checked;x(`experimentalFastBlur`,t),nt&&(nt.hidden=!t),!t&&z?.kind===`slider`&&B()}),nt?.addEventListener(`click`,()=>{if(z?.kind===`slider`&&z.anchorEl===nt){B();return}let e=at(o().fastBlurStrength);ta(nt,{title:`模糊强度调整`,min:2,max:28,step:1,value:e,unit:`px`,onPreview:e=>{let t=at(e);rt&&(rt.textContent=`${t}px`),te({enabled:!0,radius:t})},onCommit:e=>{let t=at(e);rt&&(rt.textContent=`${t}px`),x(`fastBlurStrength`,t)}})})}var rc=`st-workspace`,ic=`better-tavern-ui:ws-drawer-collapsed:v1`,ac={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},oc={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},sc=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],cc=null,lc=null,uc=null,dc=new Map;function el(){if(uc)return uc;try{let e=localStorage.getItem(ic),t=e?JSON.parse(e):null;uc=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{uc={}}return uc}function tl(){if(uc)try{localStorage.setItem(ic,JSON.stringify(uc))}catch{}}function nl(){uc={};try{localStorage.removeItem(ic)}catch{}}function rl(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=ad(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function il(e){if(!j(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function al(e){if(!j(e))return!1;let t=il(e);if(!t)return!1;if(j(t.icon)&&typeof cc?.isInlineDrawerOpen==`function`)try{return!!cc.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:j(t.content)?getComputedStyle(t.content).display!==`none`:!1}function ol(e,t){if(!j(e))return;let n=!!t,r=il(e);if(r){if(j(r.icon)&&typeof cc?.setInlineDrawerOpen==`function`)try{!!cc.isInlineDrawerOpen?.(e)!==n&&cc.setInlineDrawerOpen(e,n);return}catch{}j(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),j(r.content)&&(r.content.style.display=n?`block`:`none`)}}function sl(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function cl(){oe(document.body,`st-mob-fullscreen`,sl()),G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden&&G.els.mobMoreBtn&&rn(G.els.mobMoreMenu,G.els.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360})}function ll(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function ul(e,t){if(e){if(typeof cc?.setTopLevelDrawerOpen==`function`)try{cc.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var G={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},dl={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function K(e){if(ac[e])return ac[e];if(dl[e])return dl[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function eu(){let e=document.getElementById(`top-settings-holder`),t=[];if(o().showWorkspaceFavorites!==!1&&t.push({id:p,...ac[p]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&l.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...ac.worldinfo}):t.push({id:e,...K(e)}))}return t.push({id:`st-ui-settings`,...ac[`st-ui-settings`]}),t}function tu(e){if(!e)return;T(e),e.classList.remove(...sc),delete e.dataset.btuSecTitle;let t=sc.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...sc),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function nu(){return o().wsLayoutMode===`paged`?`paged`:`scroll`}function ru(){let e=G.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function iu(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&j(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function au(e){let t=G.subItems.findIndex(t=>t.id===e);if(t<0)return G.subItems[0]||null;if(G.subItems[t].kind!==`anchor-sub`)return G.subItems[t];for(let e=t-1;e>=0;e--)if(G.subItems[e].kind!==`anchor-sub`)return G.subItems[e];return G.subItems[t]}function ou(e){if(!j(e))return;let t=e,n=G.hosted?.node||G.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(M(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&ol(t,!0),t!==n);)t=t.parentElement}function su(e=G.activeSubId){let t=G.els?.stage;if(!t||G.activeModule===`st-ws-favorites`||(ru(),!(nu()===`paged`&&G.subItems.length>1)))return;let n=G.subItems.find(t=>t.id===e)||G.subItems[0];if(!n)return;let r=au(n.id)||n;if(G.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=G.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=G.hosted.mode;if(ou(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>j(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>j(r)&&r!==n&&r!==e&&r!==t),o=Y(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(j(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);iu(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);j(e)&&ol(e,!0)}return}let o=Y(r.el),s=e=>j(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of G.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(j(o)&&i.contains(o)){if(s(o))iu(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))j(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&ol(o,!0)}}function cu(e){let t=G.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`),n?rn(t.mobMoreMenu,t.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360}):i(t.mobMoreMenu)}function lu(){let e=G.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||cu(!1)}function uu(){let e=G.els?.layoutToggle;if(!e)return;let t=G.subItems.length>1&&G.activeModule!==`worldinfo`&&G.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=nu()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=G.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),G.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),lu()}function du(){let e=G.els?.stage;if(!e||G.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=new Map,n=G.hosted?.node||e,r=J(n,!0,t);return{drawers:[...n.querySelectorAll(`.inline-drawer`)].filter(e=>!j(e)||e.closest(`.st-ws-paged-hidden`)||!J(e,r,t)?!1:!!il(e)?.toggle),details:[...n.querySelectorAll(`details`)].filter(e=>!M(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!J(e,r,t)?!1:!!e.querySelector(`:scope > summary`))}}function q(){let e=G.els?.expandToggle;if(!e)return;let t=G.els?.mobMoreExpand;if(G.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),lu();return}let{drawers:n,details:r}=du(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){lu();return}let a=0;for(let e of n)al(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),lu()}function ed(){let{drawers:e,details:t}=du();if(e.length+t.length===0)return;let n=e.some(e=>!al(e))||t.some(e=>!e.open),r=el(),i=!1;for(let t of e){ol(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&tl(),q(),G.hosted?.node?cp():tp()}function td(e,t){if(!t)return getComputedStyle(e);let n=t.get(e);return n||(n=getComputedStyle(e),t.set(e,n)),n}function nd(e,t=null){if(!j(e))return!0;let n=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(n)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`||e.children.length===0&&e.textContent.trim().length===0)return!0;let r=td(e,t);return r.display===`none`||r.visibility===`hidden`}function J(e,t=!0,n=null){if(!j(e)||nd(e,n))return!1;if(!t||e.getClientRects().length>0)return!0;if(td(e,n).display!==`contents`)return!1;for(let t of e.children)if(j(t)&&J(t,!0,n))return!0;return!1}function Y(e){if(!j(e))return e;let t=e,n=0;for(;j(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>j(e)&&!nd(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>j(e)&&!nd(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function rd(e){let t=Y(e);return j(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function X(e,t=36){if(!j(e))return``;let n=e.cloneNode(!0);if(j(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function id(e,t=36){if(!j(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=X(e,t);if(n)return n}return``}function ad(e,t=`未命名分组`){if(!j(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=id(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=X(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=id(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=X(e,36);if(t)return t}return t}function od(){if(clearTimeout(G.refreshAnchorsTimer),G.refreshAnchorsTimer=0,G.hostedObserver&&(G.hostedObserver.disconnect(),G.hostedObserver=null),G.scrollSpyRaf&&(cancelAnimationFrame(G.scrollSpyRaf),G.scrollSpyRaf=0),G.activeModule===`worldinfo`&&G.onUnmountWorldInfo?.(),G.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=G.hosted;tu(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),ul(e,!1),ll(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),G.hosted=null}G.els&&(G.els.stage.innerHTML=``,G.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`),G.els.mobTabs&&delete G.els.mobTabs.dataset.btuTabSig),G.subItems=[],G.activeSubId=null,G.subQuery=``}function sd(e,t=J(e,!0)){return j(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!J(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=il(n);return!!(i?.toggle&&X(i.toggle))}):[]}function Z(e,t,{onlyNew:n=!1}={}){let r=sd(e),i=el();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=rl(t,e,r);e.dataset.btuDrawerKey=a,ol(e,i[a]!==!0)})}function cd(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!j(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?il(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!j(n)||n===e||a.has(n)||!J(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=Y(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=il(n);if(!e?.toggle)continue;d=X(e.toggle,36)}else if(M(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!J(e,t))continue;d=X(e,36)}else d=X(n,36);if(!d)continue;let f=d.toLowerCase();o.has(f)||(a.add(n),l&&a.add(l),o.add(f),i.push({label:d,el:u}))}return i}function ld(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=Y(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?cd(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ud(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>rd(e.primary.el).top-rd(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function dd(e,t=J(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>j(e)&&e!==o&&J(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&J(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),cd(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function ef(e,t=J(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&J(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),cd(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function tf(e,t=J(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);sd(e,t).forEach((e,n)=>{let o=ad(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),ld(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);j(o)&&J(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),ld(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!j(e)||!J(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=X(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),ld(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return ud(n,r,t)}function nf(e,t=J(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(J(e,t))for(let n of[...e.children]){if(!J(n,t))continue;let e=[...n.children].filter(e=>J(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=Y(n),r=ad(e,``)||ad(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),ld(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=Y(n),r=ad(e,``)||ad(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),ld(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function rf(e,t){let n=e?.parentElement;return!j(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function af(e,t,n=J(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=sd(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=ad(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),ld(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!j(r)||!J(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=M(r,`DETAILS`)?X(r.querySelector(`:scope > summary`),36):X(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=M(r,`DETAILS`)?r:rf(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),ld(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:ud(r,i,n)}function of(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=ad(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),cd(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function sf(e,t,n,r=!0){return n===`extensions`?nf(t,r):n===`user-settings`?dd(t,r):n===`formatting`?ef(t,r):n===`ai-config`?tf(t,r):n===`generic`?af(t,K(e).title,r):[]}function cf(e,t){if(!j(e)||!j(t)||up()&&!G.root?.classList.contains(`is-sub-drawer-open`))return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();n.height<=0||r.height<=0||(r.top<n.top?e.scrollTop=Math.max(0,e.scrollTop-(n.top-r.top)-6):r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6))}function lf(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=G.activeSubId!==e;G.activeSubId=e;let i=G.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&cf(i,n)}let a=G.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function uf(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),G.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);j(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);j(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function df(e){let t=G.subItems.find(t=>t.id===e);if(!t||!G.els?.stage)return;let n=G.hosted?.node;if(t.kind===`tt-assistant`){ru(),uf(n,!0),lf(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(uf(n,!1),Z(n,G.activeModule)),lf(e,{scrollSidebar:!0,scrollMobTabs:!0}),G.scrollSpyLockUntil=Date.now()+480;let r=G.els.stage,i=Y(t.el);if(j(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),ou(i),j(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);j(e)&&(t.hidden||t.groupHidden)&&ol(e,!0)}if(nu()===`paged`){if(su(e),j(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=rd(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;q();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),q();return}let a=r.getBoundingClientRect(),o=rd(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),q()}function ep(){if(G.scrollSpyRaf=0,!G.mounted||!G.els?.stage||G.subItems.length<2||G.activeModule===`st-ws-favorites`||nu()===`paged`||Date.now()<G.scrollSpyLockUntil||G.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=G.els.stage,t=G.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){lf(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){lf(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!J(e.el,!0))continue;let t=rd(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}lf(r,{scrollSidebar:!0,scrollMobTabs:!0})}function tp(){G.scrollSpyRaf||(G.scrollSpyRaf=requestAnimationFrame(ep))}function np(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function rp(){if(G.els?.stage&&G.activeModule!==`st-ws-favorites`&&G.activeModule!==`worldinfo`){if(G.activeModule===`st-ui-settings`){let e=G.els.stage.querySelector(`.st-set-page`);j(e)&&de({scope:e,mode:`custom-settings`,items:G.subItems,setDrawerOpen:ol})}else G.hosted?.node&&de({scope:G.hosted.node,mode:G.hosted.mode,items:G.subItems,setDrawerOpen:ol})}}function ip(e){let t=Y(e?.el);if(!j(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),M(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(j(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=el();e&&t[e]===!0||ol(n,!0)}}function ap({preserveScroll:e=!0}={}){if(G.activeModule===`st-ws-favorites`){im(),lp();return}let t=G.els?.stage,n=t?t.scrollTop:0,r=G.subItems.find(e=>e.id===G.activeSubId)?.el??null;if(G.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;if(T(i),t?.classList.contains(`is-paged-mode`)&&ru(),G.subItems=_(`st-ui-settings`,of(t)),rp(),r){let e=G.subItems.find(e=>e.el===r);e&&(G.activeSubId=e.id)}if(G.subItems.some(e=>e.id===G.activeSubId)||(G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null),im(),su(G.activeSubId),q(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}else if(G.hosted?.node){let i=G.hosted.node,a=G.hosted.mode;if(t?.classList.contains(`is-paged-mode`)&&ru(),T(i),G.subItems=_(G.activeModule,sf(G.activeModule,i,a,!0)),rp(),r){let e=G.subItems.find(e=>e.el===r);e&&(G.activeSubId=e.id)}if(G.subItems.some(e=>e.id===G.activeSubId)||(G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null),im(),su(G.activeSubId),q(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}}function op(){let e=G.hosted;if(!e?.node||!e.node.isConnected)return;if(G.activeModule===`st-ws-favorites`){G.activeFavKey&&ch(G.activeFavKey,{preserveHosted:!0,preserveScroll:!0});return}let t=G.els?.stage,n=t?t.scrollTop:0,r=e.node,i=e.mode,a=G.activeSubId,o=G.subItems.find(e=>e.id===a)?.el??null,s=!!t?.classList.contains(`is-paged-mode`);s&&ru(),i===`extensions`&&Z(r,G.activeModule,{onlyNew:!0});let c=_(G.activeModule,sf(G.activeModule,r,i,!0)),l=!np(G.subItems,c);if(G.subItems=c,o){let e=G.subItems.find(e=>e.el===o);e&&(G.activeSubId=e.id)}if(G.subItems.some(e=>e.id===G.activeSubId)||(G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null),(l||s)&&rp(),l&&im(),(s||l)&&su(G.activeSubId),t&&(s||l)){G.scrollSpyLockUntil=Math.max(G.scrollSpyLockUntil,Date.now()+200);let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}q(),l&&dc.delete(G.activeModule)}function sp(e){if(G.hostedObserver&&(G.hostedObserver.disconnect(),G.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(j);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||j(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(j(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{G.hosted?.node===e&&G.hosted.mode===`extensions`&&t.some(n)&&cp()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});G.hostedObserver=r}function cp(){clearTimeout(G.refreshAnchorsTimer),G.refreshAnchorsTimer=window.setTimeout(()=>{G.refreshAnchorsTimer=0,op()},140)}function lp(){let e=G.els?.modalRail;if(!e)return;let t=n();e.innerHTML=eu().map(e=>{let n=e.id===p,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===G.activeModule?` is-active`:``}" data-ws-mod="${k(e.id)}" title="${k(e.title)}">
                <i class="${k(e.icon)}"></i>
                <span>${k(e.title)}</span>
                ${r}
            </button>`}).join(``)}function Q(e){e&&cu(!1),G.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function up(){return window.innerWidth<=768}function dp(e,t={}){if(!up()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let r=o();return e===`st-ws-favorites`?r.mobWsFavAutoOpenSub!==!1&&n()>0&&!G.favPickerOpen:e!==`worldinfo`&&!!r.mobWsSettingsAutoOpenSub&&G.subItems.length>1}function $(){G.ctxMenuEl&&(G.ctxMenuEl.remove(),G.ctxMenuEl=null)}function em(e){let t=!!e;G.organizing!==t&&(G.organizing=t,t&&(G.hiddenSecOpen=!0),$(),im())}function tm(){let e=G.els;if(!e)return;let t=G.activeModule===p,r=t?n()>0:G.subItems.some(e=>!e.pinnedTop);if(!r&&G.organizing&&(G.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,G.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&G.favPickerOpen),e.favAddBtn.title=G.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=G.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!r,e.orgBtn.classList.toggle(`is-active`,G.organizing),e.orgBtn.title=G.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=G.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!G.organizing),e.orgReset){let n=!t&&ce(G.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=G.subQuery.trim()?`清空搜索后可拖动排序`:t?`按住拖动排序，点击减号移出收藏`:`按住拖动可调整顺序`)}function nm(e,{canDrag:t,isHiddenSection:n=!1}){let r=f(G.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===G.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=G.organizing&&t&&!o&&!n,l=!o,u=G.organizing&&!o&&!n&&!e.groupHidden,d=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${k(e.id)}"
             data-item-key="${k(e.key)}"
             data-drag-scope="${k(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${k(e.id)}" title="${k(e.label)}">
                <span class="st-ws-sub-label">${k(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${l?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${k(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${k(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${k(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function rm(){let e=G.els;if(!e)return;let t=on(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),uu(),q(),tm(),e.mobTabsWrap&&e.mobTabs){if(delete e.mobTabs.dataset.btuTabSig,e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!G.favPickerOpen&&e.key===G.activeFavKey?` is-active`:``}" data-fav-key="${k(e.key)}" role="tab" title="${k(e.label)}">
                    <span>${k(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(j(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=G.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=K(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=G.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=K(e.moduleId).title,n=!G.favPickerOpen&&e.key===G.activeFavKey,r=G.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${k(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${k(e.key)}"
                           data-item-key="${k(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${k(e.key)}" title="${k(e.label)} · ${k(t)}">
                              <span class="st-ws-sub-label">${k(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${k(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function im(){let e=G.els;if(!e)return;if(G.activeModule===`st-ws-favorites`){rm();return}let t=G.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),uu(),q(),tm();let n=G.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=G.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:G.subItems;if(e.mobTabsWrap.hidden=!t,t){let t=r.map(e=>`${e.id}${e.kind}${e.label}`).join(``);if(e.mobTabs.dataset.btuTabSig===t)for(let t of e.mobTabs.querySelectorAll(`.st-ws-mob-tab`))t.classList.toggle(`is-active`,t.dataset.subId===G.activeSubId);else{let n=e.mobTabs.scrollLeft;e.mobTabs.dataset.btuTabSig=t,e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===G.activeSubId?` is-active`:``}" data-sub-id="${k(e.id)}" role="tab" title="${k(e.label)}">
                    <span>${k(e.label)}</span>
                </button>`).join(``);let i=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(j(i)){let t=i.offsetLeft-(e.mobTabs.clientWidth-i.offsetWidth)/2;e.mobTabs.scrollLeft=n>0?n:Math.max(0,t)}}}else delete e.mobTabs.dataset.btuTabSig,e.mobTabs.innerHTML=``}if(!t){Q(!1);return}let i=G.subQuery.trim().toLowerCase(),a=!i;if(i){let t=G.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>nm(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return nm(e.item,{canDrag:!1,isHiddenSection:!1});let t=G.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${k(e.primary.key)}">
                           ${e.subs.map(e=>nm(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${k(e.primary.key)}"
                     data-item-key="${k(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${nm(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=G.hiddenSecOpen||G.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>nm(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function am(e){let t=G.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(tt({moduleId:G.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),lp(),im())}function om(e){let t=G.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;ut(G.activeModule,t.key,n),n||ip(t),ap({preserveScroll:!0})}function sm(e){if(e===`fav`)return on().map(e=>e.key);if(e===`primary`)return G.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return G.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function cm(e,t){if(e===`fav`){d(t),rm();return}let n=[],r=new Map,i=[];for(let e of G.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}h(G.activeModule,n),ap({preserveScroll:!0})}function lm(e,t,n){let r=sm(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),cm(e,o)}function um(e,t,n){$();let r=G.activeModule===p,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=G.subItems.find(e=>e.id===a))||c.pinnedTop))return;let l=!G.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?sm(o):[],u=l.indexOf(s),d=u>0,ee=u>=0&&u<l.length-1,m=[];if(r)m.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),d&&m.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),ee&&m.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),m.push({act:`ctx-org`,icon:G.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:G.organizing?`完成整理`:`整理和排序`});else{let e=f(G.activeModule,c.key);m.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),d&&m.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),ee&&m.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||m.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),m.push({act:`ctx-org`,icon:G.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:G.organizing?`完成整理`:`整理和排序`})}let h=document.createElement(`div`);h.className=`st-ws-ctx-menu st-shell-root`,h.setAttribute(`role`,`menu`),h.innerHTML=m.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${k(e.label)}</span>
            </button>`).join(``),G.root.appendChild(h),G.ctxMenuEl=h;let g=window.innerWidth,_=window.innerHeight,v=h.getBoundingClientRect(),y=Math.max(8,Math.min(t,g-v.width-8)),b=Math.max(8,Math.min(n,_-v.height-8));h.style.left=`${y}px`,h.style.top=`${b}px`,h.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;$(),n===`ctx-fav`?am(a):n===`ctx-unfav`?lh(i):n===`ctx-hide`?om(a):n===`ctx-up`?lm(o,s,-1):n===`ctx-down`?lm(o,s,1):n===`ctx-org`&&em(!G.organizing)})}function dm(e){e.addEventListener(`pointerdown`,t=>{if(!G.organizing||G.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!j(i)||!j(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>j(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,f=!1,ee=0,p=0,m=c,h=0,g=0,_=0,v=null,y=null,b=e=>{d&&e.preventDefault()},te=e=>{if(!y)return;let t=e-h+_/2,n=[...a.children].filter(e=>j(e)&&e!==i&&e!==y&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){y.nextElementSibling!==e&&a.insertBefore(y,e);return}}let o=n[n.length-1];o.nextElementSibling!==y&&a.insertBefore(y,o.nextElementSibling)},x=()=>{if(p=0,!d||f)return;let t=e.getBoundingClientRect(),n=0;if(m<t.top+36?n=-Math.ceil((t.top+36-m)/36*9):m>t.bottom-36&&(n=Math.ceil((m-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&te(m)}p=requestAnimationFrame(x)},ne=t=>{if(d||f)return;d=!0,$();let n=i.getBoundingClientRect();h=t-n.top,g=n.top,_=n.height,y=document.createElement(`div`),y.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,y.style.height=`${Math.max(30,Math.round(n.height))}px`,v=i.cloneNode(!0),v.classList.add(`st-ws-drag-ghost`),v.style.left=`${Math.round(n.left)}px`,v.style.top=`${Math.round(n.top)}px`,v.style.width=`${Math.round(n.width)}px`,v.style.height=`${Math.round(n.height)}px`,G.root.appendChild(v),a.insertBefore(y,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}p=requestAnimationFrame(x)},S=t=>{if(f||(f=!0,clearTimeout(ee),p&&(cancelAnimationFrame(p),p=0),window.removeEventListener(`pointermove`,C),window.removeEventListener(`pointerup`,w),window.removeEventListener(`pointercancel`,T),window.removeEventListener(`touchmove`,b,{passive:!1}),!d)||(G.suppressSubClickUntil=Date.now()+260,v?.remove(),v=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),y?.parentElement===a&&(t&&a.insertBefore(i,y),y.remove()),y=null,!t))return;let n=[...a.children].filter(e=>j(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&cm(r,n)},C=e=>{if(m=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&S(!1);return}if(t>=5)ne(e.clientY);else return}if(v){let t=e.clientY-h-g;v.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}te(e.clientY)},w=()=>S(!0),T=()=>S(!1);l&&(ee=window.setTimeout(()=>ne(m),160),window.addEventListener(`touchmove`,b,{passive:!1})),window.addEventListener(`pointermove`,C),window.addEventListener(`pointerup`,w),window.addEventListener(`pointercancel`,T)})}function eh(e){let t=K(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!j(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&G.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=sf(e,n,t.mode,!1);return _(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function th(){let e=G.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置`,subLabel:`主题、书架与阅读布局`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return nc(e,{}),_(`st-ui-settings`,of(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`子分组`:`界面设置`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=eh(e.id);if(t.length===0)continue;let r=K(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${e.label} · 子分组`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=eh(e);if(t.length===0)continue;let n=K(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function nh(){od();let e=G.els?.stage;if(!e)return;G.favPickerOpen=!0,G.els.subTitle.textContent=n()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=th();t.some(e=>e.id===G.favPickerTab)||(G.favPickerTab=t[0]?.id||`quick`);let r=G.favPickerQuery.trim().toLowerCase(),i=t.find(e=>e.id===G.favPickerTab)||t[0],a=e=>{let t=r?e.items.filter(e=>e.label.toLowerCase().includes(r)||String(e.subLabel||``).toLowerCase().includes(r)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${k(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=f(e.moduleId,e.itemKey),n=k(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${k(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${k(e.label)}</span>
                                    <span class="st-ws-fp-sub">${k(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},o=r?t.flatMap(e=>e.groups.map(a)).filter(Boolean).join(``):(i?.groups||[]).map(a).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选常用项加入收藏列表，方便快速打开。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${k(G.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!r&&e.id===G.favPickerTab?` is-active`:``}" data-fp-tab="${k(e.id)}" role="tab">
                        <i class="${k(e.icon)}" aria-hidden="true"></i>
                        <span>${k(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${o||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let s=e.querySelector(`.st-ws-fp-search`);s&&s.addEventListener(`input`,()=>{G.favPickerQuery=s.value;let e=s.selectionStart??s.value.length;nh();let t=G.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),rm(),q()}function rh(e){od();let t=G.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=K(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${k(r)}"></i></div>
            <h3>${k(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${k(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${k(e.toolSource||``)}" data-tool-key="${k(i)}" data-tool-label="${k(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${k(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,q()}function ih(e){let t=G.els?.stage;if(!t)return null;let n=K(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${k(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${k(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${k(e.moduleId)}" data-item-key="${k(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function ah(e){let t=G.els?.stage;if(!t)return;let n=K(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>暂未找到「${k(e.label)}」，对应功能可能未开启。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${k(e.moduleId)}" data-item-key="${k(e.itemKey)}">
                <i class="${k(n.icon)}"></i><span>前往${k(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${k(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function oh(e){let t=K(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return G.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},G.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),ul(r,!0),ll(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Z(r,e),sp(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Z(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&uf(r,!1),Z(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Z(r,e)):(r.classList.add(`st-ws-mode-flat`),Z(r,e)),r}function sh(e,t,n,r,{preserveScroll:i=!1}={}){let a=G.els?.stage;if(!a||!e||!n)return;let o=a.scrollTop;ru(),a.classList.add(`is-paged-mode`);let s=Y(n.el);ou(s);let c=e=>j(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),l=s,u=!1;if(n.kind===`anchor-sub`&&!c(s)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){l=Y(r[t].el),u=!0;break}}if(j(l)&&l!==e&&e.contains(l)){if(c(l))iu(e,l);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))j(t)&&!t.contains(l)&&t.classList.add(`st-ws-paged-hidden`);let t=l.classList.contains(`inline-drawer`)?l:l.querySelector(`:scope > .inline-drawer`)||l.querySelector(`.inline-drawer`);j(t)&&!l.classList.contains(`st-ws-sec-block`)&&ol(t,!0)}if(i){let e=Math.max(0,a.scrollHeight-a.clientHeight);a.scrollTop=Math.max(0,Math.min(o,e))}else if(u&&j(s)&&s!==e){let e=a.getBoundingClientRect(),t=rd(s);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}function ch(e,{preserveHosted:t=!1,preserveScroll:n=!1}={}){let r=on();if(r.length===0){G.activeFavKey=null,nh();return}G.favPickerOpen=!1;let i=r.find(t=>t.key===e)||r[0];if(G.activeFavKey=i.key,G.els.subTitle.textContent=i.label,tm(),G.els.subList)for(let e of G.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(G.els.mobTabs)for(let e of G.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=G.els.stage;if(G.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){rh(i);return}if(i.moduleId===`st-ui-settings`){od(),a.classList.add(`is-custom`),ih(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,a.appendChild(e);let t=i.kind===`module`,n=({preserveScroll:n=!1}={})=>{if(t){n||(a.scrollTop=0);return}let r=_(`st-ui-settings`,of(e)),o=r.find(e=>e.key===i.itemKey)||r.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!o){e.classList.add(`st-ws-paged-hidden`),ah(i);return}et(i.moduleId,i.itemKey,o.label);let s=o.el?.closest?.(`.st-set-card`)||o.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==s);if(!n){if(o.kind===`anchor-sub`&&j(o.el)){let e=a.getBoundingClientRect(),t=rd(o.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}};nc(e,{onSkinChange:()=>G.onSkinChange?.(),onRerender:n,onClearLocalCache:nl,onOpenModule:e=>sg(e,{forceOpen:!0})}),n(),q();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&G.hosted?.drawerId===i.moduleId&&G.hosted.node?.isConnected)ih(i),ru(),G.hosted.mode===`extensions`&&Z(G.hosted.node,i.moduleId,{onlyNew:!0});else{if(od(),ih(i),!oh(i.moduleId)){ah(i),q();return}i.moduleId===`WI-SP-button`&&C()}let o=G.hosted.node,s=G.hosted.mode,c=_(i.moduleId,sf(i.moduleId,o,s,!0)),l=c.find(e=>e.key===i.itemKey)||c.find(e=>e.label.toLowerCase()===i.label.toLowerCase());l?(et(i.moduleId,i.itemKey,l.label),sh(o,s,l,c,{preserveScroll:n}),q()):(o.classList.add(`st-ws-paged-hidden`),ah(i),q())}function lh(e){if(!e)return;let t=on().findIndex(t=>t.key===e);ue(e),lp();let n=on();n.length===0?(G.activeFavKey=null,G.organizing=!1,nh()):G.favPickerOpen?nh():G.activeFavKey===e?(G.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,rm(),ch(G.activeFavKey)):rm()}function uh(e={}){Q(!1),G.els.head.hidden=!1,G.favPickerQuery=``;let t=on();if(t.length===0||e.openPicker){G.activeFavKey=t[0]?.key??null,nh();return}G.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(G.activeFavKey&&t.some(e=>e.key===G.activeFavKey)?G.activeFavKey:null)||t[0].key;G.activeFavKey=n,rm(),ch(n)}function dh(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function eg(){let e=K(`st-ui-settings`),t=document.createElement(`div`);nc(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:oc[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=ad(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:X(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=X(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=X(a.querySelector(`.st-set-row-t`),48),o=X(a.querySelector(`.st-set-row-s`),90)||String(a.querySelector(`.st-set-info-btn`)?.dataset?.infoTip||``).trim();r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t,sheetId:a.dataset?.setSheet||``})}}for(let t of tc())n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t.cardTitle||``,subOutlineTitle:t.subOutlineTitle||``,title:t.title,desc:t.desc||``,level:`setting`,targetId:``,targetText:t.title,outlineText:t.subOutlineTitle||t.cardTitle||``,sheetId:t.sheetId||``});return n}function tg(e){let t=K(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:oc[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!j(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&G.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=sf(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=dh(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!j(n)||nd(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(M(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?X(t,48):n.getAttribute(`title`)||``}else M(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=X(n,48),!s&&M(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=dh(n,i),l=M(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?X(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function ng(){let e=[],t=eu();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(dc.has(n.id)){e.push(...dc.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:oc.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...tg(`WI-SP-button`))):t=n.id===`st-ui-settings`?eg():tg(n.id),dc.set(n.id,t),e.push(...t)}return e}function rg(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=ng(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function ig(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!j(e)||nd(e))continue;let t=(e.classList.contains(`st-set-row`)?X(e.querySelector(`.st-set-row-t`),60):X(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function ag(e){if(!G.mounted||!G.els?.stage||!e)return!1;let t=G.els.stage,n=G.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(uf(n,!1),Z(n,G.activeModule),op())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=G.subItems.find(e=>e.label.toLowerCase()===t)||G.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return df(n.id),!0}let r=e.sheetId?t.querySelector(`[data-set-sheet="${CSS.escape(e.sheetId)}"]`):null;if(r||(r=ig(t,e)),!r&&e.outlineText){let t=G.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return df(t.id),e.sheetId&&ec(e.sheetId),!0}if(!r)return!1;ou(r);let i=Y(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=G.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||G.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||G.subItems[0];nu()===`paged`&&a&&su(a.id),a&&lf(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),q(),G.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=rd(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),e.sheetId&&window.setTimeout(()=>ec(e.sheetId),120),!0}function og(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=ct();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function sg(e,t={}){if(!G.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!l.has(e))return;if(G.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){ug();return}if($(),ca(),B(),G.organizing=!1,G.hiddenSecOpen=!1,G.favPickerOpen=!1,e===`WI-SP-button`){if(od(),oe(document.body,`st-ws-open`,!0),tn(),cl(),G.root.classList.add(`is-open`),G.root.setAttribute(`aria-hidden`,`false`),cg(t),t.focusKey){let e=G.subItems.find(e=>e.key===t.focusKey);e&&df(e.id)}else t.target&&window.setTimeout(()=>ag(t.target),40);return}od(),G.activeModule=e;let n=K(e);if(G.els.modTitle.textContent=n.title,G.els.subTitle.textContent=n.title,G.els.subSearch.value=``,G.subQuery=``,cu(!1),oe(document.body,`st-ws-open`,!0),tn(),cl(),G.root.classList.add(`is-open`),G.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)uh(t),Q(dp(p,t));else if(e===`worldinfo`){G.els.subCol.hidden=!0,G.els.subToggle&&(G.els.subToggle.hidden=!0),G.els.mobTabsWrap&&(G.els.mobTabsWrap.hidden=!0),G.els.layoutToggle&&(G.els.layoutToggle.hidden=!0),G.els.head.classList.remove(`has-mob-tabs`),Q(!1),G.els.head.hidden=!0,G.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||og();G.onMountWorldInfo?.(G.els.stage,{bookName:e,onOpenLegacy:()=>cg(),onClose:()=>ug()})}else if(e===`st-ui-settings`){Q(!1),G.els.head.hidden=!1,G.els.stage.classList.add(`is-custom`);let e=({preserveScroll:e=!1}={})=>{e&&(G.scrollSpyLockUntil=Math.max(G.scrollSpyLockUntil,Date.now()+200));let t=G.activeSubId;G.subItems=_(`st-ui-settings`,of(G.els.stage)),rp(),G.activeSubId=G.subItems.some(e=>e.id===t)?t:G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null,im(),su(G.activeSubId)};nc(G.els.stage,{onSkinChange:()=>G.onSkinChange?.(),onRerender:e,onClearLocalCache:nl,onOpenModule:e=>sg(e,{forceOpen:!0})}),e(),G.els.stage.scrollTop=0,Q(dp(`st-ui-settings`,t))}else Q(!1),G.els.head.hidden=!1,lg(e,n.mode),Q(dp(e,t));if(lp(),q(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=G.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>df(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>ag(t.target),30);G.onStateChange?.(G.activeModule)}function cg(e={}){od(),G.activeModule=`WI-SP-button`,G.els.head.hidden=!1,G.els.modTitle.textContent=`世界书 · 全局设置`,G.els.subTitle.textContent=`世界书 · 全局设置`,lg(`WI-SP-button`,`generic`),Q(dp(`WI-SP-button`,e)),C(),lp(),G.onStateChange?.(`worldinfo`)}function lg(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);G.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},G.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),ul(r,!0),ll(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),Z(r,G.activeModule),o=nf(r),sp(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),Z(r,G.activeModule),o=dd(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?uf(r,!0):(r.classList.add(`st-ws-mode-formatting`),Z(r,G.activeModule)),o=ef(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),Z(r,G.activeModule),o=tf(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),Z(r,G.activeModule),o=af(r,K(G.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),G.subItems=_(G.activeModule,o),rp(),G.activeSubId=G.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??G.subItems[0]?.id??null,im(),su(G.activeSubId),q(),G.els.stage.scrollTop=0,dc.delete(G.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function ug(){G.mounted&&G.activeModule&&($(),G.organizing=!1,Q(!1),to(),ca(),B(),cu(!1),od(),G.activeModule=null,oe(document.body,`st-ws-open`,!1),tn(),G.root.classList.remove(`is-open`),G.root.setAttribute(`aria-hidden`,`true`),G.onStateChange?.(null))}function dg(){return G.activeModule}function e_(){return!!G.activeModule}function t_(){return!G.mounted||!G.activeModule?!1:G.ctxMenuEl?($(),!0):no()?!0:G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden?(cu(!1),!0):G.root?.classList.contains(`is-sub-drawer-open`)?G.organizing?(em(!1),!0):(Q(!1),!0):(G.activeModule===`worldinfo`&&e()||ug(),!0)}function n_(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return G.root&&G.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(o().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=o().wsSubWidth,s=e=>{a=n(e.clientX-i)},c=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),x(`wsSubWidth`,a)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)})}function r_({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:r,onSkinChange:i,getQuickTools:a,triggerQuickTool:s}={}){if(G.mounted||document.getElementById(rc))return;G.mounted=!0,D()||!rt()||cc||lc||(lc=ae(()=>import(`/scripts/drawers.js`).then(e=>{cc=e}),[],import.meta.url).catch(()=>{})),cl(),window.addEventListener(`tt-window-changed`,cl),window.addEventListener(`resize`,cl,{passive:!0}),G.onStateChange=e??null,G.onMountWorldInfo=t??null,G.onUnmountWorldInfo=r??null,G.onSkinChange=i??null,G.getQuickTools=a??null,G.triggerQuickTool=s??null;let c=document.createElement(`div`);c.id=rc,c.className=`st-shell-root`,c.setAttribute(`aria-hidden`,`true`),c.innerHTML=`
        <div class="st-ws-backdrop"></div>
        <div class="st-ws-shell" role="dialog" aria-label="设置">
            <aside class="st-ws-mrail" aria-label="功能模块切换"></aside>
            <div class="st-ws-sub-veil"></div>
            <aside class="st-ws-sub" hidden>
                <div class="st-ws-sub-head">
                    <div class="st-ws-sub-head-row">
                        <span class="st-ws-mod-title"></span>
                        <div class="st-ws-sub-head-acts">
                            <button type="button" class="st-ws-org-btn st-ws-fav-add-btn" data-act="toggle-fav-picker" title="添加更多收藏" hidden>
                                <i class="fa-solid fa-plus"></i>
                                <span>添加</span>
                            </button>
                            <button type="button" class="st-ws-org-btn" data-act="toggle-org" title="整理和排序目录" hidden>
                                <i class="fa-solid fa-sort"></i>
                                <span>整理和排序</span>
                            </button>
                            <button type="button" class="st-icon-btn st-ws-sub-close" data-act="close-sub" title="收起目录">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    </div>
                    <input type="search" class="st-ws-sub-search" placeholder="筛选分组…" autocomplete="off" spellcheck="false">
                    <div class="st-ws-org-bar" hidden>
                        <span class="st-ws-org-hint">拖动排序、收藏或隐藏</span>
                        <button type="button" class="st-ws-org-reset" data-act="reset-org" title="恢复当前页面默认顺序与显示" hidden>重置</button>
                    </div>
                </div>
                <div class="st-ws-sub-list"></div>
                <div class="st-col-resizer st-ws-sub-resizer" title="拖动调整目录宽度" aria-hidden="true"><span></span></div>
            </aside>
            <section class="st-ws-main">
                <header class="st-ws-head">
                    <div class="st-ws-head-left">
                        <button type="button" class="st-icon-btn st-ws-sub-toggle" data-act="toggle-sub" title="打开分组目录" hidden>
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <h2 class="st-ws-sub-title"></h2>
                        <div class="st-ws-mob-tabs-wrap" hidden>
                            <div class="st-ws-mob-tabs" role="tablist" aria-label="设置分组切换"></div>
                        </div>
                    </div>
                    <div class="st-ws-head-acts">
                        <button type="button" class="st-btn st-btn-ghost st-ws-layout-btn" data-act="toggle-layout" hidden>
                            <i class="fa-regular fa-clone"></i>
                            <span>分页</span>
                        </button>
                        <button type="button" class="st-btn st-btn-ghost st-ws-expand-btn" data-act="toggle-expand" hidden>
                            <i class="fa-solid fa-angles-down"></i>
                            <span class="st-ws-expand-txt">展开</span>
                        </button>
                        <div class="st-ws-mob-more-wrap" hidden>
                            <button type="button" class="st-icon-btn st-ws-mob-more-btn" data-act="toggle-mob-more" title="更多选项" aria-label="更多选项" aria-expanded="false">
                                <i class="fa-solid fa-ellipsis-vertical"></i>
                            </button>
                            <div class="st-ws-mob-more-menu" role="menu" hidden>
                                <button type="button" class="st-ws-mob-more-item st-ws-mob-layout-item" data-act="toggle-layout" role="menuitem" hidden>
                                    <i class="fa-regular fa-clone"></i>
                                    <span>切换为分页浏览</span>
                                </button>
                                <button type="button" class="st-ws-mob-more-item st-ws-mob-expand-item" data-act="toggle-expand" role="menuitem" hidden>
                                    <i class="fa-solid fa-angles-down"></i>
                                    <span>全部展开</span>
                                </button>
                            </div>
                        </div>
                        <button type="button" class="st-icon-btn st-ws-close-btn" data-act="close" title="关闭设置" aria-label="关闭设置">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </header>
                <div class="st-ws-stage"></div>
            </section>
        </div>`,document.body.appendChild(c),G.root=c,G.els={modalRail:c.querySelector(`.st-ws-mrail`),subCol:c.querySelector(`.st-ws-sub`),subVeil:c.querySelector(`.st-ws-sub-veil`),subToggle:c.querySelector(`.st-ws-sub-toggle`),modTitle:c.querySelector(`.st-ws-mod-title`),favAddBtn:c.querySelector(`.st-ws-fav-add-btn`),orgBtn:c.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:c.querySelector(`.st-ws-org-bar`),orgHint:c.querySelector(`.st-ws-org-hint`),orgReset:c.querySelector(`.st-ws-org-reset`),subSearch:c.querySelector(`.st-ws-sub-search`),subList:c.querySelector(`.st-ws-sub-list`),head:c.querySelector(`.st-ws-head`),subTitle:c.querySelector(`.st-ws-sub-title`),mobTabsWrap:c.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:c.querySelector(`.st-ws-mob-tabs`),layoutToggle:c.querySelector(`.st-ws-layout-btn`),expandToggle:c.querySelector(`.st-ws-expand-btn`),mobMoreWrap:c.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:c.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:c.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:c.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:c.querySelector(`.st-ws-mob-expand-item`),closeBtn:c.querySelector(`.st-ws-close-btn`),stage:c.querySelector(`.st-ws-stage`)},n_(c.querySelector(`.st-ws-sub-resizer`),G.els.subCol),c.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>ug()),G.els.closeBtn?.addEventListener(`click`,()=>ug()),G.els.expandToggle?.addEventListener(`click`,()=>ed()),G.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),cu(!!G.els.mobMoreMenu?.hidden)}),G.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=nu()===`paged`?`scroll`:`paged`;cu(!1),x(`wsLayoutMode`,e)}),G.els.mobMoreExpand?.addEventListener(`click`,()=>{cu(!1),ed()}),G.outsidePointerHandler=e=>{!G.ctxMenuEl||it(e.target)&&G.ctxMenuEl.contains(e.target)||$(),G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden&&(it(e.target)&&G.els.mobMoreWrap?.contains(e.target)||cu(!1))},document.addEventListener(`pointerdown`,G.outsidePointerHandler,{passive:!0}),G.els.subToggle.addEventListener(`click`,()=>{Q(!G.root.classList.contains(`is-sub-drawer-open`))}),G.els.favAddBtn?.addEventListener(`click`,()=>{G.activeModule===`st-ws-favorites`&&(G.favPickerOpen&&n()>0?(ch(G.activeFavKey||on()[0]?.key),rm()):(G.favPickerQuery=``,nh(),up()&&Q(!1)))}),G.els.orgBtn?.addEventListener(`click`,()=>{em(!G.organizing)}),G.els.orgReset?.addEventListener(`click`,()=>{if(G.activeModule&&G.activeModule!==`st-ws-favorites`){for(let e of G.subItems)e.hidden&&ip(e);g(G.activeModule),G.hiddenSecOpen=!1,ap({preserveScroll:!1})}}),c.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Q(!1)),G.els.subVeil.addEventListener(`click`,()=>Q(!1)),G.unbindSwipe?.(),G.unbindSwipe=an(c.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!G.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>e_()&&!(!G.els?.subCol||G.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open, #st-settings-sheet-modal.is-open`),canClose:()=>e_(),onOpen:()=>Q(!0),onClose:()=>Q(!1)}),G.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&sg(t.dataset.wsMod,{forceOpen:!0})}),G.els.subList.addEventListener(`click`,e=>{if(Date.now()<G.suppressSubClickUntil)return;$();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){am(t.dataset.subId);return}if(e===`toggle-hide`){om(t.dataset.subId);return}if(e===`remove-fav`){lh(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){G.hiddenSecOpen=!G.hiddenSecOpen,im();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){ch(n.dataset.favKey),Q(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(df(r.dataset.subId),Q(!1))}),G.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),um(t,e.clientX,e.clientY))}),G.els.subList.addEventListener(`scroll`,$,{passive:!0}),dm(G.els.subList),G.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){ch(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&df(n.dataset.subId)}),G.els.layoutToggle?.addEventListener(`click`,()=>{let e=nu()===`paged`?`scroll`:`paged`;x(`wsLayoutMode`,e)}),G.els.subSearch.addEventListener(`input`,()=>{G.subQuery=G.els.subSearch.value,im()}),G.els.stage.addEventListener(`scroll`,tp,{passive:!0}),G.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){G.favPickerTab=t.dataset.fpTab,G.favPickerQuery=``,nh();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=tt(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),lp(),rm()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){G.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){sg(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){sg(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){lh(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}G.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&cp();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!G.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!j(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(q(),!u))return;let e=al(l),t=el();e?Object.hasOwn(t,u)&&(delete t[u],tl()):(t[u]=!0,tl())},45)}),G.els.stage.addEventListener(`toggle`,e=>{M(e.target,`DETAILS`)&&q()},!0),G.els.stage.addEventListener(`change`,e=>{G.hosted&&M(e.target,`SELECT`)&&cp()});let l=nu(),u=o().showWorkspaceFavorites!==!1;G.unsubPrefs=st(e=>{G.root&&Number.isFinite(e.wsSubWidth)&&G.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==u&&(u=t,e_()&&(lp(),!t&&G.activeModule===`st-ws-favorites`&&sg(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==l&&(l=n,e_()&&G.activeModule!==`worldinfo`)){if(uu(),su(G.activeSubId),n===`scroll`&&G.activeSubId){let e=G.subItems.find(e=>e.id===G.activeSubId);if(j(e?.el)&&e.el!==G.hosted?.node){let t=G.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(G.els.stage.scrollTop=0)}}),G.escHandler=e=>{if(e.key===`Escape`&&e_()){if(G.ctxMenuEl){$();return}if(no()||document.querySelector(`dialog[open], .popup[open]`))return;if(G.els?.mobMoreMenu&&!G.els.mobMoreMenu.hidden){cu(!1);return}if(G.organizing){em(!1);return}ug()}},document.addEventListener(`keydown`,G.escHandler)}function i_(){$(),window.removeEventListener(`tt-window-changed`,cl),window.removeEventListener(`resize`,cl),G.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,G.outsidePointerHandler),G.outsidePointerHandler=null),G.escHandler&&(document.removeEventListener(`keydown`,G.escHandler),G.escHandler=null),G.unsubPrefs?.(),G.unsubPrefs=null,G.unbindSwipe?.(),G.unbindSwipe=null,to(),ca(),B(),U?.remove(),U=null,H?.remove(),H=null,R?.remove(),R=null,document.body.classList.remove(`st-mob-fullscreen`),ug(),G.root?.remove(),G.root=null,G.els=null,G.mounted=!1}export{l as BUILTIN_DRAWER_IDS,p as FAVORITES_MODULE_ID,ug as closeWorkspace,ag as focusWorkspaceTarget,dg as getActiveWorkspaceModule,n as getFavoritesCount,t_ as handleWorkspaceBack,e_ as isWorkspaceOpen,r_ as mountWorkspace,O as onFavoritesChange,sg as openWorkspace,rg as searchWorkspaceEntries,i_ as unmountWorkspace};