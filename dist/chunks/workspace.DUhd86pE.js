import{$ as e,A as t,An as n,At as r,B as i,Bt as a,Cn as o,D as s,Dt as c,E as l,En as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as ee,J as te,Jt as v,K as y,Kt as b,L as x,Lt as ne,M as re,Mt as S,N as ie,Nt as C,O as ae,On as oe,Pt as se,Q as ce,R as le,Rt as w,S as T,T as ue,Tn as de,U as et,Ut as tt,V as E,Vt as nt,W as rt,Wt as it,X as at,Y as ot,Z as st,b as ct,et as lt,gn as D,j as ut,jt as dt,k as en,kt as tn,n as O,nt as nn,q as rn,qt as an,r as on,t as sn,tt as cn,vt as ln,wn as k,x as un,xn as dn,y as er,yn as tr,z as nr,zt as rr}from"../index.js";var ir=[`better-tavern-ui:`,`st-modern-ui:`],ar=`st-settings-confirm-modal`,or=`st-settings-sheet-modal`,sr=`st-settings-pop`,cr=`<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.2v3.6"/><circle cx="8" cy="4.9" r="0.55" fill="currentColor" stroke="none"/></svg>`,lr={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`},ur=[{value:`0`,label:`关闭`},{value:`3`,label:`3 秒`},{value:`5`,label:`5 秒`},{value:`10`,label:`10 秒`},{value:`15`,label:`15 秒`}],dr=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],ei=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`],ti=new Set,A={mobSimMode:`expanded`},j=null;function ni(e,t,n,r){let i=!e||typeof e.closest!=`function`?null:e.closest(`.st-ws-stage`)||e.closest(`.st-sh-body`)||e;if(!i||!i.isConnected){r();return}let a=i.scrollTop,o=null;t&&t.isConnected&&i.contains(t)&&t.getClientRects().length>0&&(o=t.getBoundingClientRect().top-i.getBoundingClientRect().top),r();let s=!1;if(o!==null&&n){let t=e.querySelector(n);if(t&&t.isConnected&&t.getClientRects().length>0){let e=t.getBoundingClientRect().top-i.getBoundingClientRect().top,n=i.scrollTop+(e-o),r=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(n,r)),s=!0}}if(!s){let e=Math.max(0,i.scrollHeight-i.clientHeight);i.scrollTop=Math.max(0,Math.min(a,e))}}function M(e,t){let n=e?.closest(`.st-seg`),r=n?n.querySelectorAll(`button`):e?.ownerDocument?.querySelectorAll(t)||[];for(let t of r)t.classList.toggle(`is-active`,t===e)}function ri(e,t=[]){if(!Array.isArray(e))return t;for(let n of e)n&&typeof n==`object`&&(n.type===`group`&&Array.isArray(n.items)?ri(n.items,t):n.key&&t.push(n));return t}function ii(e){let t=String(e??``);return ir.some(e=>t.startsWith(e))}function ai(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function oi(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!ii(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function si({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=oi(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{ln()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=oi(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}function ci(e){let t=String(e||``).trim();return t?`<button type="button" class="st-set-info-btn" data-info-tip="${D(t)}" aria-label="查看说明">${cr}</button>`:``}function N(e,{tip:t=``,badge:n=``}={}){return`<span class="st-set-row-t">${D(e)}${n?`<span class="st-set-badge-now">${D(n)}</span>`:``}${ci(t)}</span>`}function P({cls:e=``,attrs:t=``,checked:n=!1,label:r=``}={}){return`
        <label class="st-switch"${r?` aria-label="${D(r)}"`:``}>
            <input type="checkbox"${e?` class="${e}"`:``}${t?` ${t}`:``}${n?` checked`:``}>
            <span class="st-switch-track" aria-hidden="true"></span>
        </label>`}function li({label:e=``,cls:t=``,attrs:n=``,ariaLabel:r=``}={}){return`
        <button type="button" class="st-set-select-btn${t?` ${t}`:``}"${n?` ${n}`:``}${r?` aria-label="${D(r)}"`:``}>
            <span class="st-set-select-label">${D(e)}</span>
            <i class="fa-solid fa-chevron-down st-set-select-chev" aria-hidden="true"></i>
        </button>`}function ui({sheetId:e,title:t,summary:n=``,tip:r=``,badge:i=``}){return`
        <div class="st-set-row st-set-nav-row" role="button" tabindex="0" data-set-sheet="${D(e)}">
            <div class="st-set-row-info">
                ${N(t,{tip:r,badge:i})}
            </div>
            <div class="st-set-nav-right">
                <span class="st-set-nav-val" data-sheet-summary="${D(e)}">${D(n)}</span>
                <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
            </div>
        </div>`}function di(e){if(!(e instanceof HTMLInputElement))return;let t=Number(e.min||0),n=Number(e.max||100),r=Number(e.value||0),i=n>t?(r-t)/(n-t)*100:0;e.style.setProperty(`--range-pct`,`${Math.max(0,Math.min(100,i)).toFixed(2)}%`)}function ea(e,t){let n=e.getBoundingClientRect(),r=Number(e.min||0),i=Number(e.max||100),a=Number(e.step)||1;if(n.width<=0||i<=r)return Number(e.value||r);let o=r+Math.max(0,Math.min(1,(t-n.left)/n.width))*(i-r),s=r+Math.round((o-r)/a)*a,c=Math.max(r,Math.min(i,s)),l=String(a).includes(`.`)?String(a).split(`.`)[1].length:0;return l>0?Number(c.toFixed(l)):Math.round(c)}function ta(e,{valEl:t=null,unit:n=``,format:r=null,onPreview:i=null,onCommit:a=null}={}){if(!(e instanceof HTMLInputElement))return;let o=e=>typeof r==`function`?r(e):`${e}${n}`,s=n=>{e.value=String(n),di(e),t&&(t.textContent=o(n))};di(e),t&&(t.textContent=o(Number(e.value)));let c=null;e.addEventListener(`pointerdown`,t=>{c=t.pointerType===`touch`?{id:t.pointerId,startX:t.clientX,startY:t.clientY,startVal:Number(e.value),tappedVal:null,mode:`pending`}:null}),e.addEventListener(`pointermove`,t=>{if(!c||t.pointerId!==c.id)return;let n=Math.abs(t.clientX-c.startX),r=Math.abs(t.clientY-c.startY);if(c.mode===`pending`){if(r>8&&r>n*1.05){c.mode=`scroll`,s(c.startVal),i?.(c.startVal);return}if(n>7&&n>=r){c.mode=`drag`;try{e.setPointerCapture?.(t.pointerId)}catch{}}}if(c.mode===`drag`){let n=ea(e,t.clientX);n!==Number(e.value)&&(s(n),i?.(n))}});let l=(t,n=!1)=>{if(!c||t.pointerId!==c.id)return;let r=c;if(c=null,n||r.mode===`scroll`){s(r.startVal),i?.(r.startVal);return}if(r.mode===`drag`){let t=Number(e.value);di(e),a?.(t);return}let o=r.tappedVal===null?ea(e,t.clientX):r.tappedVal;s(o),i?.(o),o!==r.startVal&&a?.(o)};e.addEventListener(`pointerup`,e=>l(e,!1)),e.addEventListener(`pointercancel`,e=>l(e,!0)),e.addEventListener(`input`,()=>{if(c){if(c.mode===`pending`){c.tappedVal=Number(e.value),s(c.startVal);return}if(c.mode===`scroll`){s(c.startVal);return}}let n=Number(e.value);di(e),t&&(t.textContent=o(n)),i?.(n)}),e.addEventListener(`change`,()=>{if(c&&c.mode!==`drag`)return;let n=Number(e.value);di(e),t&&(t.textContent=o(n)),a?.(n)})}var F=null,I=null,na=!1;function ra(){I&&(I.hoverTimer&&(clearTimeout(I.hoverTimer),I.hoverTimer=null),I.leaveTimer&&(clearTimeout(I.leaveTimer),I.leaveTimer=null))}function ia(){return F&&document.body?.contains(F)||(F=document.createElement(`div`),F.id=sr,F.className=`st-shell-root`,F.setAttribute(`aria-hidden`,`true`),F.addEventListener(`pointerenter`,()=>{I?.kind===`info`&&I.leaveTimer&&(clearTimeout(I.leaveTimer),I.leaveTimer=null)}),F.addEventListener(`pointerleave`,()=>{I?.kind===`info`&&I.openedByHover&&aa()}),document.body.appendChild(F),na||(na=!0,document.addEventListener(`pointerdown`,e=>{if(!I||!F?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&(F.contains(t)||I.anchorEl&&I.anchorEl.contains(t)||L())},!0),document.addEventListener(`scroll`,e=>{if(!I||!F?.classList.contains(`is-open`))return;let t=e.target instanceof Element?e.target:null;t&&F.contains(t)||L()},!0),window.addEventListener(`resize`,()=>{I&&F?.classList.contains(`is-open`)&&(I.anchorEl?.isConnected?u(F,I.anchorEl,{preferBelow:I.kind!==`info`,gap:6,pad:10,mobileBottomPad:16}):L())}))),F}function aa(){I&&I.kind===`info`&&(I.leaveTimer&&clearTimeout(I.leaveTimer),I.leaveTimer=setTimeout(()=>{L()},150))}function L(){ra(),I?.anchorEl?.isConnected&&(I.anchorEl.classList.remove(`is-pop-open`),I.anchorEl.setAttribute(`aria-expanded`,`false`)),I=null,F&&(F.classList.remove(`is-open`,`is-kind-info`,`is-kind-select`,`is-kind-slider`),F.setAttribute(`aria-hidden`,`true`),F.innerHTML=``,oe(F))}function oa(e,t,n,{openedByHover:r=!1,preferBelow:i=!0}={}){if(!(t instanceof HTMLElement))return null;L();let a=ia();return a.className=`st-shell-root is-kind-${e}`,a.innerHTML=n,a.setAttribute(`aria-hidden`,`false`),a.classList.add(`is-open`),t.classList.add(`is-pop-open`),t.setAttribute(`aria-expanded`,`true`),I={kind:e,anchorEl:t,openedByHover:r,hoverTimer:null,leaveTimer:null},u(a,t,{preferBelow:i,gap:6,pad:10,mobileBottomPad:16}),a}function sa(e,t,{openedByHover:n=!1}={}){let r=String(t||``).trim();r&&oa(`info`,e,`<div class="st-sp-info" role="tooltip">${D(r)}</div>`,{openedByHover:n,preferBelow:!1})}function ca(e,t,n,r){let i=oa(`select`,e,`<div class="st-sp-menu" role="listbox">${t.map(e=>{let t=String(e.value)===String(n);return`
                <button type="button" class="st-sp-opt${t?` is-active`:``}" data-sp-val="${D(e.value)}" role="option" aria-selected="${t?`true`:`false`}">
                    <span class="st-sp-opt-label">${D(e.label)}</span>
                    <i class="fa-solid fa-check st-sp-opt-chk" aria-hidden="true"></i>
                </button>`}).join(``)}</div>`,{preferBelow:!0});i&&i.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-sp-val]`):null;if(!t)return;let n=t.dataset.spVal;L(),r?.(n)})}function la(e,{title:t,min:n,max:r,step:i=1,value:a,unit:o=``,onPreview:s,onCommit:c}){let l=oa(`slider`,e,`
        <div class="st-sp-slider">
            <div class="st-sp-slider-head">
                <span class="st-sp-slider-t">${D(t)}</span>
                <span class="st-set-range-val st-sp-slider-val">${D(a)}${D(o)}</span>
            </div>
            <input type="range" class="st-sp-slider-input" min="${n}" max="${r}" step="${i}" value="${a}">
        </div>`,{preferBelow:!0});l&&ta(l.querySelector(`.st-sp-slider-input`),{valEl:l.querySelector(`.st-sp-slider-val`),unit:o,onPreview:s,onCommit:c})}var R=null;function ua(e){e&&(e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&(e.preventDefault(),e.stopPropagation(),R&&(clearTimeout(R),R=null),I?.kind===`info`&&I.anchorEl===t&&!I.openedByHover?L():sa(t,t.dataset.infoTip,{openedByHover:!1}))}),function(){try{return!!window.matchMedia?.(`(hover: hover) and (pointer: fine)`)?.matches}catch{return!1}}()&&(e.addEventListener(`pointerenter`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(R&&clearTimeout(R),I?.kind===`info`&&I.anchorEl===t?ra():R=setTimeout(()=>{R=null,t.isConnected&&(I&&I.kind!==`info`||sa(t,t.dataset.infoTip,{openedByHover:!0}))},180))},!0),e.addEventListener(`pointerleave`,e=>{let t=e.target instanceof Element?e.target.closest(`.st-set-info-btn`):null;t&&e.pointerType===`mouse`&&(R&&(clearTimeout(R),R=null),I?.kind===`info`&&I.anchorEl===t&&I.openedByHover&&aa())},!0)))}var z=null,da=!1,eo=null;function to(){return z&&document.body?.contains(z)||(z=document.createElement(`div`),z.id=or,z.className=`st-shell-root`,z.setAttribute(`aria-hidden`,`true`),z.addEventListener(`click`,e=>{(e.target===z||e.target instanceof Element&&e.target.closest(`[data-sh-act="close"]`))&&io()}),ua(z),document.body.appendChild(z)),z}function no(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=null;t.addEventListener(`pointerdown`,r=>{if(!(window.innerWidth>768)&&!(r.target instanceof Element&&r.target.closest(`button, a, input`))){n={id:r.pointerId,startY:r.clientY,dy:0,startTime:Date.now()},e.style.transition=`none`;try{t.setPointerCapture?.(r.pointerId)}catch{}}}),t.addEventListener(`pointermove`,t=>{if(!n||t.pointerId!==n.id)return;let r=Math.max(0,t.clientY-n.startY);n.dy=r,e.style.transform=`translate3d(0, ${r}px, 0)`});let r=(t,r=!1)=>{if(!n||t.pointerId!==n.id)return;let i=n;n=null,e.style.transition=``;let a=Math.max(1,Date.now()-i.startTime),o=i.dy/a;!r&&(i.dy>72||i.dy>28&&o>.45)?(e.style.transform=``,io()):e.style.transform=``};t.addEventListener(`pointerup`,e=>r(e,!1)),t.addEventListener(`pointercancel`,e=>r(e,!0))}function ro({id:e=``,title:t=``,wide:n=!1,actionsHtml:r=``,bodyHtml:i=``,onMount:a=null,onClose:o=null}={}){L();let s=to();da=!0,eo=typeof o==`function`?o:null,s.innerHTML=`
        <div class="st-sh-card${n?` is-wide`:``}" role="dialog" aria-modal="true" aria-label="${D(t)}">
            <div class="st-sh-grab-zone">
                <span class="st-sh-grabber" aria-hidden="true"></span>
                <header class="st-sh-head">
                    <h3 class="st-sh-title">${D(t)}</h3>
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
        </div>`,s.classList.add(`is-open`),s.setAttribute(`aria-hidden`,`false`);let c=s.querySelector(`.st-sh-card`),l=s.querySelector(`.st-sh-grab-zone`),u=s.querySelector(`.st-sh-body`);no(c,l),a?.({modalEl:s,cardEl:c,bodyEl:u})}function io(){L();let e=eo;eo=null,da=!1,z&&(z.classList.remove(`is-open`),z.setAttribute(`aria-hidden`,`true`),z.innerHTML=``),e?.()}var B=null,ao=!1,oo=null;function so(){return B&&document.body?.contains(B)||(B=document.createElement(`div`),B.id=ar,B.className=`st-shell-root`,B.setAttribute(`aria-hidden`,`true`),B.addEventListener(`click`,e=>{if(e.target===B){lo();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)lo();else if(n===`confirm`){let e=oo;lo(),e?.()}}),document.body.appendChild(B)),B}function co({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){L();let o=so();oo=typeof a==`function`?a:null,ao=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${D(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${D(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${D(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${D(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${D(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${D(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function lo(){oo=null,ao=!1,B&&(B.classList.remove(`is-open`),B.setAttribute(`aria-hidden`,`true`))}function uo(){return ao?(lo(),!0):I&&F?.classList.contains(`is-open`)?(L(),!0):da?(io(),!0):!1}function es(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function ts(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}function ns(e,t){if(!e)return``;let n=[];if(Array.isArray(e.variants)&&e.variants.length>1){let r=e.variants.find(e=>e.id===t.variant)||e.variants[0];r?.label&&n.push(r.label)}let r=ri(e.controls);for(let e of r){if(n.length>=2)break;let r=t[e.key];if(e.type===`swatches`){let t=e.items?.find(e=>e.id===r);t?.label&&n.push(t.label)}else if(e.type===`segment`){let t=e.options?.find(e=>e.value===r);t?.label&&n.push(t.label)}}return n.join(` · `)||`自定义`}function rs(e,t){return(e===`pc`?t.pcReadLayoutMode===`single`:t.mobReadLayoutMode!==`dual`)?(e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1)?`上下阅读栏 · 自动隐藏`:`上下阅读栏`:e===`mob`?`侧边双栏 · ${lr[t.mobReadTabSide||`right`]||`右侧`}贴边`:`侧边双栏`}function is(e){let t=b(e.readSetOrder);if(e.readSetFoldEnabled===!1)return`全部展开（${t.length} 项）`;let n=m(e.readSetFolded).filter(e=>t.includes(e)),r=Math.max(0,t.length-n.length);return n.length>0?`主栏 ${r} · 更多 ${n.length}`:`主栏 ${t.length} 项`}function as(e){let t=e.mobHubLayout===`list`?`列表菜单`:`网格菜单`,n=(e.mobWsFavAutoOpenSub===!1?0:1)+ +!!e.mobWsSettingsAutoOpenSub;return n>0?`${t} · ${n} 项自动展开`:t}function os(e,t,n){return e.map(e=>{let r=es(e,T(e,n?.[e.id])),i=!!e.locked,a=!i&&e.id===t,o=r.style||`flat`,s=!i&&typeof e.badge==`string`?e.badge.trim():``,c=i?` title="${D(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                <button type="button" class="st-skin-card${a?` is-active`:``}${i?` is-locked`:``}" data-skin="${D(e.id)}" aria-pressed="${a?`true`:`false`}"${c}>
                    <span class="st-skin-preview is-${D(o)}" style="--pv-bg:${D(r.bg||`#232630`)};--pv-card:${D(r.card||`#ffffff`)};--pv-accent:${D(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${D(e.label)}</span>
                        ${s?`<span class="st-skin-card-badges"><span class="st-skin-pill">${D(s)}</span></span>`:``}
                        ${i?`<i class="fa-solid fa-lock st-skin-card-lock" aria-hidden="true"></i>`:`<i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>`}
                    </span>
                </button>`}).join(``)}function ss(e,t){if(!e)return``;let n=[],r=e.controls?.some(e=>e.key===`variant`);if(Array.isArray(e.variants)&&e.variants.length>1&&!r){let r=t.variant||e.variants[0]?.id;n.push(`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${N(`款式配色`,{tip:`切换该主题的不同配色风格`})}
                </div>
                <div class="st-skin-swatches">
                    ${e.variants.map(e=>{let t=r===e.id,n=e.swatch||e.preview?.bg||`#78b4ff`,i=e.preview?.accent||n;return`
                                <button type="button" class="st-skin-swatch${t?` is-active`:``}"
                                    data-skin-variant-opt="${D(e.id)}"
                                    aria-pressed="${t?`true`:`false`}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${D(n)};--sw-ring:${D(i)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${D(e.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`)}let i=e.controls?.some(e=>e.key===`fx`);if(Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!i){let r=t.fx??e.defaultFx??`none`,i=e.fxPresets.length>=4,a=e.fxPresets.find(e=>e.id===r)?.label||e.fxPresets[0]?.label||``;n.push(`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(`氛围特效`,{tip:`选择书架背景的动态效果`})}
                </div>
                ${i?li({label:a,attrs:`data-skin-fx-select="1"`,ariaLabel:`选择氛围特效`}):`<div class="st-seg">
                              ${e.fxPresets.map(e=>`<button type="button" data-skin-fx-opt="${D(e.id)}"${r===e.id?` class="is-active"`:``}>${D(e.label)}</button>`).join(``)}
                          </div>`}
            </div>`)}return n.join(``)}function cs(e,t,n=``){if(e.type===`group`){let r=Array.isArray(e.items)?e.items:[];if(!r.length)return``;let i=`${n}:${e.key||e.label||`adv`}`,a=ti.has(i);return`
            <details class="st-skin-adv-group" data-skin-group-id="${D(i)}"${a?` open`:``}>
                <summary class="st-skin-adv-sum">
                    <span class="st-skin-adv-sum-text">
                        ${N(e.label||`更多微调`,{tip:e.desc||``})}
                    </span>
                    <i class="fa-solid fa-chevron-down st-skin-adv-caret" aria-hidden="true"></i>
                </summary>
                <div class="st-skin-adv-body st-set-group-list">
                    ${r.map(e=>cs(e,t,n)).join(``)}
                </div>
            </details>`}let r=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    ${N(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${D(e.key)}">
                    ${t.map(t=>{let n=r===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${n?` is-active`:``}"
                                    data-skin-swatch-key="${D(e.key)}"
                                    data-skin-swatch-id="${D(t.id)}"
                                    aria-pressed="${n?`true`:`false`}"
                                    title="${D(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${D(i)};--sw-ring:${D(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${D(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(r||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(e.label,{tip:e.desc||``})}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${D(e.key)}" value="${D(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${D(e.key)}">${D(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[],n=t.length>=4,i=t.find(e=>e.value===r)?.label||t[0]?.label||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(e.label,{tip:e.desc||``})}
                </div>
                ${n?li({label:i,attrs:`data-skin-select-key="${D(e.key)}"`,ariaLabel:e.label}):`<div class="st-seg">
                              ${t.map(t=>`<button type="button" data-skin-seg-key="${D(e.key)}" data-skin-seg-val="${D(t.value)}"${r===t.value?` class="is-active"`:``}>${D(t.label)}</button>`).join(``)}
                          </div>`}
            </div>`}if(e.type===`range`){let t=Number(r??e.min??0),n=e.unit||``;return`
            <div class="st-set-row st-set-range-row">
                <div class="st-set-row-info">
                    ${N(e.label,{tip:e.desc||``})}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${D(e.key)}" data-skin-range-unit="${D(n)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${D(e.key)}">${t}${D(n)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(e.label,{tip:e.desc||``})}
                </div>
                ${P({cls:`st-skin-toggle-input`,attrs:`data-skin-toggle-key="${D(e.key)}"`,checked:!!r,label:e.label})}
            </div>`:``}function V(e,t){return`${(e/t*100).toFixed(2)}%`}function ls(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=ur.find(e=>Number(e.value)===a)?.label||`${a} 秒`,s=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(`下滑阅读时自动隐藏`,{tip:`向下滑动正文时自动收起阅读栏`})}
                </div>
                ${P({cls:`st-set-rl-autohide`,attrs:`data-rl-single-dev="${e}"`,checked:n,label:`下滑阅读时自动隐藏`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(`向上滚动时自动展开`,{tip:`向上滑动正文时重新显示阅读栏`})}
                </div>
                ${P({cls:`st-set-rl-scrollup`,attrs:`data-rl-single-dev="${e}"`,checked:r,label:`向上滚动时自动展开`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(`无操作自动隐藏`,{tip:`一段时间无操作后自动收起阅读栏`})}
                </div>
                ${li({label:o,attrs:`data-rl-idle-select="${e}"`,ariaLabel:`无操作自动隐藏时间`})}
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(`点击聊天空白处显隐`,{tip:`点击聊天空白处显示或隐藏阅读栏`})}
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${s===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${s===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${s===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function us(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function ds(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function ec(e){let t=b(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(m(e.readSetFolded)),i=e.showWorkspaceFavorites!==!1;return t.map((e,a)=>{let o=tt.get(e);if(!o)return``;let s=r.has(e),c=e===`favorites`&&!i;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${D(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${D(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${D(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${D(e)}" title="上移" aria-label="上移"${a===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${D(e)}" title="下移" aria-label="下移"${a===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${D(e)}" title="${s?`放到主栏显示`:`收进「更多」菜单`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}function tc(e){if(!e)return!1;let t=Array.isArray(e.variants)&&e.variants.length>1&&!e.controls?.some(e=>e.key===`variant`)||Array.isArray(e.fxPresets)&&e.fxPresets.length>0&&!e.controls?.some(e=>e.key===`fx`);return Array.isArray(e.controls)&&e.controls.length>0||t||!!e?.capabilities?.reader}function nc(e){let t=S(),n=ct(),r=un(t.skin),i=tc(r),a=r?.optionsTitle||`自定义`,o=r?.description||`跟随酒馆当前主题与自定义样式`;ro({id:`theme-gallery`,title:`界面主题`,actionsHtml:i?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-open-opts">
               <i class="fa-solid fa-sliders" aria-hidden="true"></i><span>${D(a)}</span>
           </button>`:``,bodyHtml:`
        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
            ${os(n,r.id,t.skinOptions)}
        </div>
        <p class="st-skin-gallery-desc">${D(o)}</p>`,onMount:({modalEl:t,bodyEl:n})=>{t.querySelector(`.st-skin-open-opts`)?.addEventListener(`click`,()=>{rc(j||e)});for(let t of n.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{let n=t.dataset.skin,r=un(n,{includeLocked:!0});r?.locked?globalThis.toastr?.info?.(r.lockedReason||`该主题尚未完成，敬请期待`):n!==S().skin&&(w(`skin`,n),e?.commitSkin?.(),nc(j||e))})}})}function rc(e){let t=S(),n=un(t.skin),r=T(n,t.skinOptions?.[n.id]),i=!!n?.capabilities?.reader,a=Array.isArray(n.variants)&&n.variants.length>1&&!n.controls?.some(e=>e.key===`variant`)||Array.isArray(n.fxPresets)&&n.fxPresets.length>0&&!n.controls?.some(e=>e.key===`fx`),o=(Array.isArray(n.controls)&&n.controls.length>0||a)&&ts(n,t.skinOptions?.[n.id]),s=`
        ${i?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-export-native" title="将当前配色与样式保存为酒馆独立主题">
                       <i class="fa-solid fa-file-export" aria-hidden="true"></i><span>导出主题</span>
                   </button>`:``}
        ${o?`<button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-skin-opts-reset">
                       <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
                   </button>`:``}`,c=`
        <div class="st-set-group-list">
            ${ss(n,r)}
            ${(n.controls||[]).map(e=>cs(e,r,n.id)).join(``)}
        </div>`;ro({id:`theme-opts`,title:n.optionsTitle||`${n.label||`主题`}自定义`,actionsHtml:s,bodyHtml:c,onMount:({modalEl:t,bodyEl:r})=>{let i=ri(n.controls),a=new Map(i.map(e=>[e.key,e])),o=t=>{e?.syncSkinPreview?.(n,t),e?.syncSummaries?.()},s=()=>{let t=r?.scrollTop||0;rc(e);let n=z?.querySelector(`.st-sh-body`);n&&(n.scrollTop=t),e?.syncSummaries?.()};t.querySelector(`.st-skin-export-native`)?.addEventListener(`click`,async()=>{let e=await on({skinId:n.id});e?.ok?globalThis.toastr?.success?.(`已保存独立酒馆主题「${e.name}」`):globalThis.toastr?.warning?.(e?.reason||`导出酒馆主题失败`)}),t.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{ne(n.id),n.capabilities?.reader?sn({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id))),s()});for(let e of r.querySelectorAll(`.st-skin-adv-group[data-skin-group-id]`))e.addEventListener(`toggle`,()=>{let t=e.dataset.skinGroupId;t&&(e.open?ti.add(t):ti.delete(t))});for(let t of r.querySelectorAll(`[data-skin-variant-opt]`))t.addEventListener(`click`,()=>{let r=t.dataset.skinVariantOpt;f(n.id,{variant:r}),n.capabilities?.reader&&S().skinScope!==`shell`?sn({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id))),s()});for(let t of r.querySelectorAll(`[data-skin-fx-opt]`))t.addEventListener(`click`,()=>{let r=t.dataset.skinFxOpt;f(n.id,{fx:r}),O(n.id),e?.onSkinChange?.(),M(t,`[data-skin-fx-opt]`),o(T(n,C(n.id)))});let c=r.querySelector(`[data-skin-fx-select]`);c?.addEventListener(`click`,()=>{let t=T(n,C(n.id)).fx??n.defaultFx??`none`;ca(c,n.fxPresets.map(e=>({value:e.id,label:e.label})),t,t=>{f(n.id,{fx:t}),O(n.id),e?.onSkinChange?.();let r=c.querySelector(`.st-set-select-label`),i=n.fxPresets.find(e=>e.id===t);r&&i&&(r.textContent=i.label),o(T(n,C(n.id)))})});for(let t of r.querySelectorAll(`[data-skin-swatch-key]`))t.addEventListener(`click`,()=>{let r=t.dataset.skinSwatchKey,i=t.dataset.skinSwatchId,c=a.get(r)?.items?.find(e=>e.id===i);if(!c)return;let l=c.patch&&typeof c.patch==`object`?{[r]:c.id,...c.patch}:{[r]:c.id};f(n.id,l),O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id))),s()});let l=(t,r)=>{let i=a.get(t),s=i?.options?.find(e=>e.value===r),c=T(n,C(n.id)),l=typeof i?.onChangePatch==`function`?i.onChangePatch(r,c):null;return f(n.id,{[t]:r,...l||null}),i?.syncNative&&n.capabilities?.reader?sn({syncNative:!0,onThemeReady:()=>e?.onSkinChange?.()}):O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id))),s?.openModule&&typeof e?.onOpenModule==`function`?(io(),e.onOpenModule(s.openModule),!0):!1};for(let e of r.querySelectorAll(`[data-skin-seg-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSegKey,n=e.dataset.skinSegVal;l(t,n)||(M(e,`[data-skin-seg-key="${t}"]`),s())});for(let e of r.querySelectorAll(`[data-skin-select-key]`))e.addEventListener(`click`,()=>{let t=e.dataset.skinSelectKey,r=a.get(t);if(!r)return;let i=T(n,C(n.id));ca(e,r.options||[],i[t],n=>{if(l(t,n))return;let i=e.querySelector(`.st-set-select-label`),a=r.options?.find(e=>e.value===n);i&&a&&(i.textContent=a.label),s()})});for(let t of r.querySelectorAll(`.st-skin-color-input`)){let i=t.dataset.skinColorKey,c=a.get(i),l=r.querySelector(`[data-skin-color-hex='${i}']`),u=e=>{let t=typeof c?.onChangePatch==`function`?c.onChangePatch(e,C(n.id)):null;return{[i]:e,...t||null}};t.addEventListener(`input`,()=>{let e=String(t.value||``).toLowerCase();l&&(l.textContent=e.toUpperCase());let r=u(e),i=T(n,{...C(n.id),...r});O(n.id,i),o(i)}),t.addEventListener(`change`,()=>{let r=String(t.value||``).toLowerCase();f(n.id,u(r)),O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id))),s()})}for(let t of r.querySelectorAll(`.st-skin-range-input`)){let i=t.dataset.skinRangeKey,a=t.dataset.skinRangeUnit||``;ta(t,{valEl:r.querySelector(`[data-skin-range-val='${i}']`),unit:a,onPreview:e=>{let t=T(n,{...C(n.id),[i]:e});O(n.id,t),o(t)},onCommit:t=>{f(n.id,{[i]:t}),O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id)))}})}for(let t of r.querySelectorAll(`.st-skin-toggle-input`))t.addEventListener(`change`,()=>{let r=t.dataset.skinToggleKey;f(n.id,{[r]:t.checked}),O(n.id),e?.onSkinChange?.(),o(T(n,C(n.id))),s()})}})}function ic(e){let t=S(),n=!(window.innerWidth<=768),r=n?`手机端卡片宽度`:`电脑端卡片宽度`,i=n?`cardWidthMobile`:`cardWidthDesktop`,a=n?86:124,o=n?186:260,s=n?t.cardWidthMobile:t.cardWidthDesktop;ro({id:`other-width`,title:r,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row st-set-range-row">
                    <div class="st-set-row-info">
                        ${N(r,{tip:n?`手机与窄屏下封面墙每张卡片的最小宽度`:`宽屏下封面墙每张卡片的最小宽度`})}
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-other-width-range" min="${a}" max="${o}" step="4" value="${s}">
                        <span class="st-set-range-val st-other-width-val">${s}px</span>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{ta(t.querySelector(`.st-other-width-range`),{valEl:t.querySelector(`.st-other-width-val`),unit:`px`,onCommit:t=>{w(i,t),e?.syncSummaries?.()}})}})}function ac(e,t){let n=e===`pc`,r=n?`电脑端阅读栏布局`:`手机端阅读栏布局`,i=document.querySelectorAll(`#top-settings-holder > .drawer`).length,a=Math.max(8,i>0?i+1:10),o=V(nt.sheldLeft,nt.width),s=V(nt.sheldRight-nt.sheldLeft,nt.width),c=n?`
        <div class="st-rl-sheet">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${N(`布局方式`,{tip:`上下阅读栏收纳在顶部；侧边双栏分列在页面两侧`})}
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
                            <div class="st-pc-sheld" style="left:${o};width:${s}" aria-hidden="true">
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
                        ${N(`布局方式`,{tip:`上下阅读栏可滑动或点空白处显隐；侧边双栏通过贴边按钮展开`})}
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
                            ${N(`双击聊天区展开工具栏`,{tip:`收起时双击聊天空白处即可快速展开`})}
                        </div>
                        ${P({cls:`st-set-mob-dbltap`,label:`双击聊天区展开工具栏`})}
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
        </div>`;ro({id:n?`reader-pc`:`reader-mob`,title:r,wide:!0,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-phone-reset-btn">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:c,onMount:({modalEl:e,bodyEl:r})=>{let i=Array.from({length:a},(e,t)=>`<span class="st-phone-set-dot${t===a-1?` is-gear`:``}"></span>`).join(``),o=r.querySelector(`.st-rl-pc-single-wrap`),s=r.querySelector(`.st-pc-editor`),c=r.querySelector(`.st-pc-nav-body`),l=r.querySelector(`.st-pc-set-body`),u=r.querySelector(`.st-pc-nav`),d=r.querySelector(`.st-pc-set`),f=r.querySelector(`.st-pc-sim-status`),p=r.querySelector(`.st-rl-mob-single-wrap`),m=r.querySelector(`.st-rl-mob-dual-wrap`),h=r.querySelector(`.st-set-mob-dbltap`),_=r.querySelector(`.st-phone-ear-body`),ee=r.querySelector(`.st-phone-nav-body`),te=r.querySelector(`.st-phone-set-body`),y=r.querySelector(`.st-phone-ear`),b=r.querySelector(`.st-mob-nav`),x=r.querySelector(`.st-mob-set`),ne=r.querySelector(`.st-mob-sim-status`),re=r.querySelector(`.st-phone-sim-tip`),ie=r.querySelector(`.st-phone-screen`);d&&(d.innerHTML=i),x&&(x.innerHTML=i);let C=()=>{let e=S(),i=n?e.pcReadLayoutMode===`single`:e.mobReadLayoutMode!==`dual`;for(let e of r.querySelectorAll(`[data-rl-mode-dev]`))e.classList.toggle(`is-active`,e.dataset.rlMode===(i?`single`:`dual`));if(n){o&&(o.hidden=!i),s&&(s.hidden=i);let t=an(e,nt,{navCount:5,setCount:a}),{width:n,height:r}=t.viewport;u&&(u.dataset.dir=t.nav.dir,u.style.left=V(t.nav.x,n),u.style.top=V(t.nav.y,r),u.style.width=V(t.nav.w,n),u.style.height=V(t.nav.h,r)),d&&(d.dataset.dir=t.set.dir,d.style.left=V(t.set.x,n),d.style.top=V(t.set.y,r),d.style.width=V(t.set.w,n),d.style.height=V(t.set.h,r)),f&&(f.classList.toggle(`is-adjusted`,t.adjusted),f.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${D(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`)}else{p&&(p.hidden=!i),m&&(m.hidden=i);let t=v(e,g,{navCount:6,setCount:a}),{width:n,height:o}=t.viewport,s=A.mobSimMode===`collapsed`;for(let e of r.querySelectorAll(`[data-sim-mode]`))e.classList.toggle(`is-active`,e.dataset.simMode===A.mobSimMode);if(ie?.classList.toggle(`is-sim-collapsed`,s),y&&(y.hidden=!s,y.dataset.edgeSide=t.ear.side,y.style.left=V(t.ear.x,n),y.style.top=V(t.ear.y,o),y.style.width=V(t.ear.w,n),y.style.height=V(t.ear.h,o)),b&&(b.hidden=s,b.dataset.dir=t.nav.dir,b.style.left=V(t.nav.x,n),b.style.top=V(t.nav.y,o),b.style.width=V(t.nav.w,n),b.style.height=V(t.nav.h,o)),x&&(x.hidden=s,x.dataset.dir=t.set.dir,x.style.left=V(t.set.x,n),x.style.top=V(t.set.y,o),x.style.width=V(t.set.w,n),x.style.height=V(t.set.h,o)),ne){if(s){ne.classList.remove(`is-adjusted`);let e=lr[t.ear.side]||`右侧`;ne.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${t.ear.offset}%）`}else ne.classList.toggle(`is-adjusted`,t.adjusted),ne.innerHTML=t.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${D(t.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}re&&(re.textContent=s?e.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)}t?.syncSummaries?.()},ae=()=>{let e=r.scrollTop,t=S();n?(o&&(o.innerHTML=ls(`pc`,t)),c&&(c.innerHTML=us(`pc`,`nav`,it(t.pcReadNavDir,t.pcReadNavV,t.pcReadNavH,`right`))),l&&(l.innerHTML=us(`pc`,`set`,it(t.pcReadSetDir,t.pcReadSetV,t.pcReadSetH,`right`)))):(p&&(p.innerHTML=ls(`mob`,t)),h&&(h.checked=!!t.mobReadDoubleTap),_&&(_.innerHTML=ds(t),ta(_.querySelector(`.st-mob-tab-offset`),{valEl:_.querySelector(`.st-mob-tab-offset-val`),unit:`%`,onPreview:e=>{w(`mobReadTabOffset`,e);for(let t of _.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(e-Number(t.dataset.mobTabPreset))<=2);A.mobSimMode=`collapsed`,C()},onCommit:e=>{w(`mobReadTabOffset`,e),A.mobSimMode=`collapsed`,C()}})),ee&&(ee.innerHTML=us(`mob`,`nav`,it(t.mobReadNavDir,t.mobReadNavV,t.mobReadNavH,`right`))),te&&(te.innerHTML=us(`mob`,`set`,it(t.mobReadSetDir,t.mobReadSetV,t.mobReadSetH,`right`)))),C(),r.scrollTop=Math.min(e,Math.max(0,r.scrollHeight-r.clientHeight))};ae(),e.querySelector(`.st-phone-reset-btn`)?.addEventListener(`click`,()=>{let e=n?ei:dr;for(let t of e)w(t,dt[t]);ae()}),h?.addEventListener(`change`,()=>{w(`mobReadDoubleTap`,h.checked),C()}),r.addEventListener(`change`,e=>{let r=e.target instanceof HTMLInputElement?e.target:null;r&&(r.classList.contains(`st-set-rl-autohide`)?(w(n?`pcReadAutoHide`:`mobReadAutoHide`,r.checked),t?.syncSummaries?.()):r.classList.contains(`st-set-rl-scrollup`)&&w(n?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,r.checked))}),r.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let r=t.closest(`[data-rl-mode-dev]`);if(r){let e=r.dataset.rlMode===`single`?`single`:`dual`;w(n?`pcReadLayoutMode`:`mobReadLayoutMode`,e),C();return}let i=t.closest(`[data-rl-idle-select]`);if(i){let e=S(),t=Number.isFinite(Number(n?e.pcReadIdleHideSec:e.mobReadIdleHideSec))?Math.round(Number(n?e.pcReadIdleHideSec:e.mobReadIdleHideSec)):5;ca(i,ur,String(t),e=>{let t=Number(e);w(n?`pcReadIdleHideSec`:`mobReadIdleHideSec`,t);let r=i.querySelector(`.st-set-select-label`),a=ur.find(t=>t.value===e);r&&a&&(r.textContent=a.label)});return}let a=t.closest(`[data-rl-blank-tap]`);if(a){w(`readBlankTapMode`,a.dataset.rlBlankTap),M(a,`[data-rl-blank-tap]`);return}let o=t.closest(`[data-sim-mode]`);if(o){A.mobSimMode=o.dataset.simMode===`collapsed`?`collapsed`:`expanded`,C();return}if(t.closest(`.st-phone-ear`)){A.mobSimMode=`expanded`,C();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){A.mobSimMode=`collapsed`,C();return}let s=t.closest(`[data-mob-tab-side]`);if(s){w(`mobReadTabSide`,s.dataset.mobTabSide),A.mobSimMode=`collapsed`,ae();return}let c=t.closest(`[data-mob-tab-preset]`);if(c){w(`mobReadTabOffset`,Number(c.dataset.mobTabPreset)),A.mobSimMode=`collapsed`,ae();return}let l=t.closest(`[data-rl-bar]`);if(l){let e=l.dataset.rlBar===`nav`,t=n?`pcRead`:`mobRead`,r=e?`Nav`:`Set`,i=`${t}${r}Dir`,a=`${t}${r}V`,o=`${t}${r}H`,s=e?`left`:`right`;if(l.dataset.rlDir){let e=S(),t=it(l.dataset.rlDir,e[a],e[o],s);w(i,t.dir),w(a,t.v),w(o,t.hAlign)}else l.dataset.rlV?w(a,l.dataset.rlV):l.dataset.rlH&&w(o,l.dataset.rlH);n||(A.mobSimMode=`expanded`),ae()}}),ie?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||A.mobSimMode===`expanded`&&(A.mobSimMode=`collapsed`,C())}),ie?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||S().mobReadDoubleTap&&A.mobSimMode===`collapsed`&&(A.mobSimMode=`expanded`,C())})}})}function oc(e){let t=S();ro({id:`reader-order`,title:`设置项排序与折叠`,actionsHtml:`
        <button type="button" class="st-btn st-btn-ghost st-sh-act-btn st-rl-order-reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>恢复默认</span>
        </button>`,bodyHtml:`
        <div class="st-set-group-list">
            <div class="st-set-row">
                <div class="st-set-row-info">
                    ${N(`折叠低频设置项到「更多」`,{tip:`仅在主栏保留常用项，其余收纳进「更多」菜单`})}
                </div>
                ${P({cls:`st-set-rl-fold-enabled`,checked:t.readSetFoldEnabled!==!1,label:`折叠低频设置项到「更多」`})}
            </div>
        </div>
        <div class="st-rl-order-hint">按住左侧拖柄拖动或点击箭头调整顺序</div>
        <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序">
            ${ec(t)}
        </div>`,onMount:({modalEl:t,bodyEl:n})=>{let r=n.querySelector(`.st-set-rl-fold-enabled`),i=n.querySelector(`.st-rl-order-list`),o=()=>{let t=S();r&&(r.checked=t.readSetFoldEnabled!==!1),i&&(i.innerHTML=ec(t)),e?.syncSummaries?.()};if(t.querySelector(`.st-rl-order-reset`)?.addEventListener(`click`,()=>{w(`readSetOrder`,[...a]),w(`readSetFolded`,[...rr]),w(`readSetFoldEnabled`,dt.readSetFoldEnabled),o()}),r?.addEventListener(`change`,()=>{w(`readSetFoldEnabled`,r.checked),o()}),i?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t)return;let n=t.closest(`[data-order-move]`);if(n){let e=n.dataset.orderId,t=n.dataset.orderMove,r=b(S().readSetOrder),i=r.indexOf(e),a=t===`up`?i-1:i+1;if(i>=0&&a>=0&&a<r.length){let[e]=r.splice(i,1);r.splice(a,0,e),w(`readSetOrder`,r),o()}return}let r=t.closest(`[data-order-fold]`);if(r){let e=r.dataset.orderFold,t=new Set(m(S().readSetFolded));t.has(e)?t.delete(e):t.add(e),w(`readSetFolded`,[...t]),o()}}),i){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),i.classList.remove(`is-reordering`);let t=[...i.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(w(`readSetOrder`,t),o())};i.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),i.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),i.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...i.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let a of n){let n=a.getBoundingClientRect();if(t.clientY<n.top+n.height/2){i.insertBefore(e.item,a),r=!0;break}}r||i.appendChild(e.item)}),i.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),i.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}}})}function sc(e){let t=S(),n=t.mobHubLayout===`list`?`list`:`grid`;ro({id:`mob-nav`,title:`手机端导航偏好`,bodyHtml:`
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${N(`进入收藏页默认展开目录`,{tip:`手机端进入「收藏」时自动展开左侧目录`})}
                    </div>
                    ${P({cls:`st-set-mob-fav-auto-sub`,checked:t.mobWsFavAutoOpenSub!==!1,label:`进入收藏页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${N(`进入设置页默认展开目录`,{tip:`手机端进入设置页时自动展开左侧目录`})}
                    </div>
                    ${P({cls:`st-set-mob-ws-auto-sub`,checked:!!t.mobWsSettingsAutoOpenSub,label:`进入设置页默认展开目录`})}
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        ${N(`底栏「酒馆」菜单样式`,{tip:`选择底栏「酒馆」按钮展开后的排布方式`})}
                    </div>
                    <div class="st-seg">
                        <button type="button" data-mob-hub="grid"${n===`grid`?` class="is-active"`:``}>网格图标</button>
                        <button type="button" data-mob-hub="list"${n===`list`?` class="is-active"`:``}>纵向列表</button>
                    </div>
                </div>
            </div>`,onMount:({bodyEl:t})=>{t.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,t=>{w(`mobWsFavAutoOpenSub`,t.target.checked),e?.syncSummaries?.()}),t.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,t=>{w(`mobWsSettingsAutoOpenSub`,t.target.checked),e?.syncSummaries?.()});for(let n of t.querySelectorAll(`[data-mob-hub]`))n.addEventListener(`click`,()=>{w(`mobHubLayout`,n.dataset.mobHub),M(n,`[data-mob-hub]`),e?.syncSummaries?.()})}})}function cc(e){if(!e||!j)return!1;switch(e){case`theme-gallery`:return nc(j),!0;case`theme-opts`:return rc(j),!0;case`other-width`:return ic(j),!0;case`reader-pc`:return ac(`pc`,j),!0;case`reader-mob`:return ac(`mob`,j),!0;case`reader-order`:return oc(j),!0;case`mob-nav`:return sc(j),!0;default:return!1}}function lc(){let e=S(),t=un(e.skin),n=[];for(let e of ri(t?.controls))e?.label&&n.push({cardTitle:`外观与主题`,subOutlineTitle:`主题与外观`,title:e.label,desc:e.desc||`${t.label||`主题`}自定义`,sheetId:`theme-opts`});let r=window.innerWidth<=768;return n.push({cardTitle:`书架与世界书`,subOutlineTitle:`角色卡书架`,title:r?`电脑端卡片宽度`:`手机端卡片宽度`,desc:r?`宽屏下封面墙每张卡片的最小宽度`:`手机与窄屏下封面墙每张卡片的最小宽度`,sheetId:`other-width`}),n.push({cardTitle:`阅读与交互`,subOutlineTitle:``,title:`下滑阅读时自动隐藏`,desc:`向下滑动正文时自动收起阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`向上滚动时自动展开`,desc:`向上滑动正文时重新显示阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`无操作自动隐藏`,desc:`一段时间无操作后自动收起阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`点击聊天空白处显隐`,desc:`点击聊天空白处显示或隐藏阅读栏`,sheetId:r?`reader-mob`:`reader-pc`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`双击聊天区展开工具栏`,desc:`收起时双击聊天空白处即可快速展开`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`贴边按钮位置`,desc:`调整手机端侧边双栏收起后的贴边按钮`,sheetId:`reader-mob`},{cardTitle:`阅读与交互`,subOutlineTitle:``,title:`折叠低频设置项到「更多」`,desc:`仅在主栏保留常用项，其余收纳进「更多」菜单`,sheetId:`reader-order`},{cardTitle:`实验性功能`,subOutlineTitle:``,title:`聊天区模糊强度`,desc:`模糊强度调整`,sheetId:``},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开收藏页默认展开目录`,desc:`手机端进入「收藏」时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端打开设置页默认展开目录`,desc:`手机端进入设置页时自动展开左侧目录`,sheetId:`mob-nav`},{cardTitle:`通用与维护`,subOutlineTitle:`导航与工作台`,title:`手机端「酒馆」菜单样式`,desc:`选择底栏「酒馆」按钮展开后的排布方式`,sheetId:`mob-nav`}),n}function uc(e,{onSkinChange:n,onRerender:r,onClearLocalCache:i,onOpenModule:a}={}){if(!e)return;let o=!!e.isConnected;o&&L();let c=S(),u=window.innerWidth<=768,d=un(c.skin),f=T(d,c.skinOptions?.[d.id]),p=tc(d),m=!!d?.capabilities?.reader,h=c.skinScope===`shell`?`shell`:`all`,g=c.fxLevel===`static`||c.fxLevel===`off`?c.fxLevel:`dynamic`,te=c.shelfMobToolbarMode===`button`||c.shelfMobToolbarMode===`fixed`?c.shelfMobToolbarMode:`scroll`,v=d?.description||`跟随酒馆当前主题与自定义样式`,y=d?.label||`当前主题`,b=d?.optionsTitle||`${y}自定义`,ne=_(c.fastBlurStrength),C=u?`手机端卡片宽度`:`电脑端卡片宽度`,oe=u?86:124,se=u?186:260,ce=u?c.cardWidthMobile:c.cardWidthDesktop,de=u?`电脑端卡片宽度`:`手机端卡片宽度`,et=u?c.cardWidthDesktop:c.cardWidthMobile,tt=document.createElement(`div`);tt.innerHTML=`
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
                            ${function(e,t){let n=es(e,t),r=n.style||`flat`;return`
        <span class="st-skin-preview st-skin-mini-pv is-${D(r)}" style="--pv-bg:${D(n.bg||`#232630`)};--pv-card:${D(n.card||`#ffffff`)};--pv-accent:${D(n.accent||`#4e94ff`)}" aria-hidden="true">
            <span class="st-skin-pv-bar"></span>
            <span class="st-skin-pv-body">
                <span class="st-skin-pv-tile"></span>
                <span class="st-skin-pv-tile"></span>
            </span>
        </span>`}(d,f)}
                            <div class="st-set-row-info">
                                ${N(`界面主题`,{tip:v})}
                            </div>
                        </div>
                        <div class="st-set-nav-right">
                            <span class="st-set-nav-val" data-sheet-summary="theme-gallery">${D(y)}</span>
                            <i class="fa-solid fa-chevron-right st-set-nav-chev" aria-hidden="true"></i>
                        </div>
                    </div>
                    ${m?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`${y}生效范围`,{tip:`选择仅美化书架，或同时应用到聊天阅读页`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${h===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${h===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${p?ui({sheetId:`theme-opts`,title:b,summary:ns(d,f)}):``}
                    ${d.id===`theme`?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`同步酒馆边栏外观`,{tip:`关闭后保持统一的深色边栏`})}
                        </div>
                        ${P({cls:`st-set-sync-theme-chrome`,checked:c.syncThemeChrome!==!1,label:`同步酒馆边栏外观`})}
                    </div>`:``}
                </div>

                <div class="st-set-subhead">氛围动效</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`书架氛围特效`,{tip:`控制书架背景的雨滴、飘雪等动态效果`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-fx-level="dynamic"${g===`dynamic`?` class="is-active"`:``}>动态</button>
                            <button type="button" data-fx-level="static"${g===`static`?` class="is-active"`:``}>静态</button>
                            <button type="button" data-fx-level="off"${g===`off`?` class="is-active"`:``}>关闭</button>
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
                            ${N(`默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${c.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${c.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${c.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row st-set-range-row">
                        <div class="st-set-row-info">
                            ${N(C)}
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-cur" min="${oe}" max="${se}" step="4" value="${ce}">
                            <span class="st-set-range-val st-val-cur">${ce}px</span>
                        </div>
                    </div>

                    ${ui({sheetId:`other-width`,title:de,summary:`${et}px`})}

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`点击角色卡`,{tip:`选择点击卡片时直接进入对话，或先查看详情与存档`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${c.clickAction===`open`?` class="is-active"`:``}>直接对话</button>
                            <button type="button" data-click="detail"${c.clickAction===`detail`?` class="is-active"`:``}>查看详情</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`手机端工具栏`,{tip:`下滑找卡时自动收起顶栏，留出更大视野`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${te===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${te===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${te===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`显示角色标签`)}
                        </div>
                        ${P({cls:`st-set-badge`,checked:!!c.showBadge,label:`显示角色标签`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`显示最近阅读时间`)}
                        </div>
                        ${P({cls:`st-set-time`,checked:!!c.showTime,label:`显示最近阅读时间`})}
                    </div>
                </div>

                <div class="st-set-subhead">世界书</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`书库默认视图`)}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${c.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${c.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`默认隐藏角色绑定世界书`,{tip:`打开书库时优先显示未绑定角色的独立世界书`})}
                        </div>
                        ${P({cls:`st-set-wi-hide-bound`,checked:!!c.wiHideBound,label:`默认隐藏角色绑定世界书`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`按注入位置分组显示条目`,{tip:`按条目在提示词中的注入位置分类显示`})}
                        </div>
                        ${P({cls:`st-set-wi-group-pos`,checked:!!c.wiGroupByPos,label:`按注入位置分组显示条目`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`默认展开长条目正文`)}
                        </div>
                        ${P({cls:`st-set-wi-expand-default`,checked:!!c.wiExpandContentByDefault,label:`默认展开长条目正文`})}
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
                            ${N(`阅读划词工具栏`,{tip:`选中正文时弹出菜单，方便高亮、记笔记或引用`})}
                        </div>
                        ${P({cls:`st-set-rl-sel-toolbar`,checked:c.readSelectionToolbar!==!1,label:`阅读划词工具栏`})}
                    </div>
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`自动隐藏快速回复栏`,{tip:`常态收起快速回复栏，点击输入框时再显示`})}
                        </div>
                        ${P({cls:`st-set-rl-qr-autohide`,checked:!!c.readQrAutoHide,label:`自动隐藏快速回复栏`})}
                    </div>
                    ${ui({sheetId:`reader-pc`,title:`电脑端阅读栏布局`,summary:rs(`pc`,c),badge:u?``:`当前`})}
                    ${ui({sheetId:`reader-mob`,title:`手机端阅读栏布局`,summary:rs(`mob`,c),badge:u?`当前`:``})}
                    ${ui({sheetId:`reader-order`,title:`设置项排序与折叠`,summary:is(c)})}
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-regular fa-bell" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">消息通知</h3>
                    </div>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`优化通知弹窗与通知中心`,{tip:`关闭后恢复酒馆原生通知样式`})}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-open-notif-center"${c.modernNotifications===!1?` hidden`:``} title="查看历史通知">
                                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                                <span>打开通知中心</span>
                            </button>
                            ${P({cls:`st-set-modern-notif`,checked:c.modernNotifications!==!1,label:`优化通知弹窗与通知中心`})}
                        </div>
                    </div>

                    <div class="st-set-row st-set-notif-sub"${c.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${N(`点击弹窗行为`,{tip:`点击消息弹窗时清除或打开通知中心查看`})}
                        </div>
                        ${li({cls:`st-set-notif-click-act`,label:en.find(e=>e.value===(c.notifClickAction||`dismiss`))?.label||`点击清除`,ariaLabel:`点击弹窗行为`})}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${c.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${N(`电脑端弹窗位置`,{tip:`与酒馆原生通知位置设置保持同步`})}
                        </div>
                        ${li({cls:`st-set-notif-pos`,label:t.find(e=>e.value===ut())?.label||`顶部居中`,ariaLabel:`电脑端弹窗位置`})}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${c.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${N(`未读红点提示`,{tip:`有遗漏通知时在图标上显示红点`})}
                        </div>
                        ${P({cls:`st-set-notif-badge`,checked:c.notifShowBadge!==!1,label:`未读红点提示`})}
                    </div>

                    <div class="st-set-row st-set-notif-sub"${c.modernNotifications===!1?` hidden`:``}>
                        <div class="st-set-row-info">
                            ${N(`免打扰模式`,{tip:`仅弹出错误通知，其余收入通知中心`})}
                        </div>
                        ${P({cls:`st-set-notif-dnd`,checked:!!c.notifDnd,label:`免打扰模式`})}
                    </div>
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
                            ${N(`自动整理扩展悬浮按钮`,{tip:`将其他扩展的悬浮按钮整齐停靠在阅读页边缘`})}
                        </div>
                        ${P({cls:`st-set-manage-floats`,checked:!!c.manageFloatingWidgets,attrs:c.sideRailFloatingWidgets?`disabled`:``,label:`自动整理扩展悬浮按钮`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`手动侧边收纳`,{tip:`从阅读页侧边耳标拾取指定悬浮按钮；开启时暂停自动整理`})}
                        </div>
                        ${P({cls:`st-set-side-rail`,checked:!!c.sideRailFloatingWidgets,label:`手动侧边收纳`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`极速批量导入`,{tip:`大幅加快大批量导入角色卡的速度`})}
                        </div>
                        ${P({cls:`st-set-exp-batch-importer`,checked:!!c.experimentalBatchImporter,label:`极速批量导入`})}
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`更好的模糊`,{tip:`替换酒馆原生模糊效果，性能更好`})}
                        </div>
                        <div class="st-set-inline-acts">
                            <button type="button" class="st-set-pill-btn st-set-fast-blur-btn"${c.experimentalFastBlur?``:` hidden`} title="模糊强度调整">
                                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                                <span class="st-val-fast-blur">${ne}px</span>
                            </button>
                            ${P({cls:`st-set-exp-fast-blur`,checked:!!c.experimentalFastBlur,label:`更好的模糊`})}
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;let E=tt.querySelector(`.st-set-upd-card`),nt=()=>{if(!e.isConnected)return;let t=S(),n=un(t.skin),r=T(n,t.skinOptions?.[n.id]),i=(t,n)=>{let r=e.querySelector(`[data-sheet-summary="${t}"]`);r&&(r.textContent=n)};i(`theme-gallery`,n.label||`当前主题`),i(`theme-opts`,ns(n,r)),i(`other-width`,`${u?t.cardWidthDesktop:t.cardWidthMobile}px`),i(`reader-pc`,rs(`pc`,t)),i(`reader-mob`,rs(`mob`,t)),i(`reader-order`,is(t)),i(`mob-nav`,as(t))},rt=(t,n)=>{if(!t)return;let r=es(t,n),i=[e.isConnected?e.querySelector(`.st-skin-mini-pv`):null,z?.querySelector(`.st-skin-card[data-skin='${t.id}'] .st-skin-preview`)||null];for(let e of i)e instanceof HTMLElement&&(e.style.setProperty(`--pv-bg`,r.bg||`#232630`),e.style.setProperty(`--pv-card`,r.card||`#ffffff`),e.style.setProperty(`--pv-accent`,r.accent||`#4e94ff`))},it=(t=null,o=``)=>{ni(e,t,o,()=>{uc(e,{onSkinChange:n,onRerender:r,onClearLocalCache:i,onOpenModule:a}),r?.({preserveScroll:!0})})},at=({prevNativeTheme:e=``,anchorEl:t=null,anchorSelector:r=``}={})=>{sn({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>n?.()}),n?.(),it(t,r)},ot=(t,{initial:n=!1}={})=>{if(!E||!n&&!E.isConnected)return;let r=()=>{let e=S(),n=e.wsLayoutMode===`paged`?`paged`:`scroll`,r=t||l(),a=`v${String(r.localVersion||`0.5.1`).replace(/^v/i,``)}`,o=r.status===`checking`?`检查中`:r.hasUpdate?`新版本 ${r.remoteVersion===`新提交`?``:`v${String(r.remoteVersion).replace(/^v/i,``)}`}`.trim():r.status===`latest`?`已是最新`:r.status===`error`?`检查失败`:``,s=oi(),c=ai(s.bytes);E.innerHTML=`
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
                            ${N(`设置页浏览方式`,{tip:`选择整页滚动浏览，或每次仅显示一个分组`})}
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${n===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${n===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`显示设置收藏栏`,{tip:`在导航栏显示「收藏」入口，快速打开常用设置`})}
                        </div>
                        ${P({cls:`st-set-ws-favorites`,checked:e.showWorkspaceFavorites!==!1,label:`显示设置收藏栏`})}
                    </div>

                    ${ui({sheetId:`mob-nav`,title:`手机端导航偏好`,summary:as(e)})}
                </div>

                <div class="st-set-subhead">版本与维护</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`使用向导`,{tip:`重新打开新手引导，快速配置外观与习惯`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-rerun-guide">
                            <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> 打开引导
                        </button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                BetterTavern UI · ${D(a)}
                                ${o?`<span class="st-set-badge-now${r.hasUpdate?` is-accent`:``}">${D(o)}</span>`:``}
                            </span>
                        </div>
                        <div class="st-set-upd-acts">
                            <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${r.status===`checking`?` disabled`:``}>
                                <i class="fa-solid ${r.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                                ${r.status===`checking`?`检查中…`:`检查更新`}
                            </button>
                            ${r.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                           <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                       </button>`:``}
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                浏览器本地缓存
                                <span class="st-set-storage-pill">${D(c)}</span>
                                ${ci(`保存游玩时长、字数统计、分组折叠记忆等本机数据`)}
                            </span>
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${s.count===0?` disabled`:``}>清除缓存</button>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            ${N(`恢复默认设置`,{tip:`将本插件的所有界面设置重置为默认值`})}
                        </div>
                        <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                    </div>
                </div>`;for(let e of E.querySelectorAll(`[data-ws-layout]`))e.addEventListener(`click`,()=>{w(`wsLayoutMode`,e.dataset.wsLayout),M(e,`[data-ws-layout]`)});E.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>{w(`showWorkspaceFavorites`,e.target.checked)}),E.querySelector(`.st-set-rerun-guide`)?.addEventListener(`click`,()=>{x({step:0,onDone:()=>it()})}),E.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{ue({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),E.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{ae()}),E.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=oi();e.count===0?ot(l()):co({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${ai(e.bytes)}，清除后将清空以下内容：`,items:[`游玩时长与字数统计（游玩时长会清零，字数将在下次查看存档时重新计算）`,`分组折叠状态、引导提示记录与更新检查记录`,`本机界面加载缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{si({onAfterClear:i}),ot(l()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),E.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{co({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`阅读页工具栏布局及实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=S().prevNativeTheme;ee(),at({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};n?r():ni(e,null,``,r)};ot(l(),{initial:!0}),e.replaceChildren(...tt.childNodes),o&&(j={host:e,onSkinChange:n,onOpenModule:a,commitSkin:at,syncSummaries:nt,syncSkinPreview:rt});let st=e.querySelector(`.st-set-page`);o&&ua(st),st?.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target:null;if(!t||t.closest(`.st-set-info-btn`))return;let n=t.closest(`[data-set-sheet]`);n&&cc(n.dataset.setSheet)}),st?.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target instanceof Element?e.target.closest(`[data-set-sheet]`):null;t&&!e.target.closest(`.st-set-info-btn`)&&(e.preventDefault(),cc(t.dataset.setSheet))}),typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),o&&(e._btuUnsubUpdater=s(t=>{!e.isConnected||!E?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):ot(t)}));for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{let e=t.dataset.skinScope;w(`skinScope`,e),at({anchorEl:t,anchorSelector:`[data-skin-scope="${e}"]`})});for(let t of e.querySelectorAll(`[data-fx-level]`))t.addEventListener(`click`,()=>{w(`fxLevel`,t.dataset.fxLevel),O(d.id),n?.(),M(t,`[data-fx-level]`)});e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>{w(`syncThemeChrome`,e.target.checked)});for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{w(`view`,t.dataset.view),M(t,`[data-view]`)});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{w(`clickAction`,t.dataset.click),M(t,`[data-click]`)});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{w(`shelfMobToolbarMode`,t.dataset.mobToolbar),M(t,`[data-mob-toolbar]`)});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{w(`wiBookView`,t.dataset.wiview),M(t,`[data-wiview]`)});ta(e.querySelector(`.st-set-width-cur`),{valEl:e.querySelector(`.st-val-cur`),unit:`px`,onCommit:e=>w(u?`cardWidthMobile`:`cardWidthDesktop`,e)}),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>w(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>w(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>w(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>w(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>w(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-side-rail`)?.addEventListener(`change`,t=>{w(`sideRailFloatingWidgets`,t.target.checked);let n=e.querySelector(`.st-set-manage-floats`);n&&(n.disabled=t.target.checked)}),e.querySelector(`.st-set-rl-sel-toolbar`)?.addEventListener(`change`,e=>{w(`readSelectionToolbar`,e.target.checked)}),e.querySelector(`.st-set-rl-qr-autohide`)?.addEventListener(`change`,e=>{w(`readQrAutoHide`,e.target.checked)});let ct=[...e.querySelectorAll(`.st-set-notif-sub`)],lt=e.querySelector(`.st-set-open-notif-center`);e.querySelector(`.st-set-modern-notif`)?.addEventListener(`change`,e=>{let t=e.target.checked;w(`modernNotifications`,t);for(let e of ct)e.hidden=!t;lt&&(lt.hidden=!t)}),lt?.addEventListener(`click`,()=>{re()});let dt=e.querySelector(`.st-set-notif-click-act`);dt?.addEventListener(`click`,()=>{let e=S().notifClickAction||`dismiss`;ca(dt,en,e,e=>{w(`notifClickAction`,e);let t=dt.querySelector(`.st-set-select-label`),n=en.find(t=>t.value===e);t&&n&&(t.textContent=n.label)})});let tn=e.querySelector(`.st-set-notif-pos`);tn?.addEventListener(`click`,()=>{let e=ut();ca(tn,t,e,e=>{ie(e);let n=tn.querySelector(`.st-set-select-label`),r=t.find(t=>t.value===e);n&&r&&(n.textContent=r.label)})}),e.querySelector(`.st-set-notif-badge`)?.addEventListener(`change`,e=>{w(`notifShowBadge`,e.target.checked)}),e.querySelector(`.st-set-notif-dnd`)?.addEventListener(`change`,e=>{w(`notifDnd`,e.target.checked)}),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>w(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>w(`experimentalBatchImporter`,e.target.checked));let nn=e.querySelector(`.st-set-exp-fast-blur`),rn=e.querySelector(`.st-set-fast-blur-btn`),an=e.querySelector(`.st-val-fast-blur`);nn?.addEventListener(`change`,e=>{let t=e.target.checked;w(`experimentalFastBlur`,t),rn&&(rn.hidden=!t),!t&&I?.kind===`slider`&&L()}),rn?.addEventListener(`click`,()=>{if(I?.kind===`slider`&&I.anchorEl===rn){L();return}let e=_(S().fastBlurStrength);la(rn,{title:`模糊强度调整`,min:2,max:28,step:1,value:e,unit:`px`,onPreview:e=>{let t=_(e);an&&(an.textContent=`${t}px`),le({enabled:!0,radius:t})},onCommit:e=>{let t=_(e);an&&(an.textContent=`${t}px`),w(`fastBlurStrength`,t)}})})}var dc=`st-workspace`,el=`better-tavern-ui:ws-drawer-collapsed:v1`,tl={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},nl={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 玻璃 液态玻璃 纸质 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 快速回复 QR 自动隐藏 半隐藏 实验性 悬浮按钮 批量导入 更好的模糊 模糊 缓存 清除 清理 存储 恢复默认 重置`},rl=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],il=null,al=null,ol=null,sl=new Map;function cl(){if(ol)return ol;try{let e=localStorage.getItem(el),t=e?JSON.parse(e):null;ol=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{ol={}}return ol}function ll(){if(ol)try{localStorage.setItem(el,JSON.stringify(ol))}catch{}}function ul(){ol={};try{localStorage.removeItem(el)}catch{}}function dl(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=dd(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function eu(e){if(!o(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function tu(e){if(!o(e))return!1;let t=eu(e);if(!t)return!1;if(o(t.icon)&&typeof il?.isInlineDrawerOpen==`function`)try{return!!il.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:o(t.content)?getComputedStyle(t.content).display!==`none`:!1}function H(e,t){if(!o(e))return;let n=!!t,r=eu(e);if(r){if(o(r.icon)&&typeof il?.setInlineDrawerOpen==`function`)try{!!il.isInlineDrawerOpen?.(e)!==n&&il.setInlineDrawerOpen(e,n);return}catch{}o(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),o(r.content)&&(r.content.style.display=n?`block`:`none`)}}function nu(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function ru(){r(document.body,`st-mob-fullscreen`,nu()),U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden&&U.els.mobMoreBtn&&u(U.els.mobMoreMenu,U.els.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360})}function iu(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function au(e,t){if(e){if(typeof il?.setTopLevelDrawerOpen==`function`)try{il.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var U={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ou={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function W(e){if(tl[e])return tl[e];if(ou[e])return ou[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function su(){let e=document.getElementById(`top-settings-holder`),t=[];if(S().showWorkspaceFavorites!==!1&&t.push({id:E,...tl[E]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&i.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...tl.worldinfo}):t.push({id:e,...W(e)}))}return t.push({id:`st-ui-settings`,...tl[`st-ui-settings`]}),t}function cu(e){if(!e)return;et(e),e.classList.remove(...rl),delete e.dataset.btuSecTitle;let t=rl.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...rl),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle;for(let t of e.querySelectorAll(`[data-btu-ext-item]`))delete t.dataset.btuExtItem}function lu(){return S().wsLayoutMode===`paged`?`paged`:`scroll`}function uu(){let e=U.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function du(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&o(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function ed(e){let t=U.subItems.findIndex(t=>t.id===e);if(t<0)return U.subItems[0]||null;if(U.subItems[t].kind!==`anchor-sub`)return U.subItems[t];for(let e=t-1;e>=0;e--)if(U.subItems[e].kind!==`anchor-sub`)return U.subItems[e];return U.subItems[t]}function td(e){if(!o(e))return;let t=e,n=U.hosted?.node||U.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(k(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&H(t,!0),t!==n);)t=t.parentElement}function nd(e=U.activeSubId){let t=U.els?.stage;if(!t||U.activeModule===`st-ws-favorites`||(uu(),!(lu()===`paged`&&U.subItems.length>1)))return;let n=U.subItems.find(t=>t.id===e)||U.subItems[0];if(!n)return;let r=ed(n.id)||n;if(U.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=U.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=U.hosted.mode;if(td(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>o(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>o(r)&&r!==n&&r!==e&&r!==t),s=J(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(o(s)&&i.contains(s)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);du(i,s);let e=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);o(e)&&H(e,!0)}return}let s=J(r.el),c=e=>o(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of U.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&c(e.el)&&(e.el.contains(s||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(o(s)&&i.contains(s)){if(c(s))du(i,s);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))o(e)&&!e.contains(s)&&e.classList.add(`st-ws-paged-hidden`);s.classList.contains(`inline-drawer`)&&H(s,!0)}}function G(e){let t=U.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`),n?u(t.mobMoreMenu,t.mobMoreBtn,{align:`end`,preferSide:`bottom`,gap:6,margin:8,safeBottom:66,maxHeight:360}):oe(t.mobMoreMenu)}function rd(){let e=U.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||G(!1)}function id(){let e=U.els?.layoutToggle;if(!e)return;let t=U.subItems.length>1&&U.activeModule!==`worldinfo`&&U.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=lu()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=U.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),U.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),rd()}function ad(){let e=U.els?.stage;if(!e||U.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=new Map,n=U.hosted?.node||e,r=q(n,!0,t);return{drawers:[...n.querySelectorAll(`.inline-drawer`)].filter(e=>!o(e)||e.closest(`.st-ws-paged-hidden`)||!q(e,r,t)?!1:!!eu(e)?.toggle),details:[...n.querySelectorAll(`details`)].filter(e=>!k(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!q(e,r,t)?!1:!!e.querySelector(`:scope > summary`))}}function K(){let e=U.els?.expandToggle;if(!e)return;let t=U.els?.mobMoreExpand;if(U.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),rd();return}let{drawers:n,details:r}=ad(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){rd();return}let a=0;for(let e of n)tu(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),rd()}function od(){let{drawers:e,details:t}=ad();if(e.length+t.length===0)return;let n=e.some(e=>!tu(e))||t.some(e=>!e.open),r=cl(),i=!1;for(let t of e){H(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&ll(),K(),U.hosted?.node?um():rm()}function sd(e,t){if(!t)return getComputedStyle(e);let n=t.get(e);return n||(n=getComputedStyle(e),t.set(e,n)),n}function cd(e,t=null){if(!o(e))return!0;let n=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(n)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`||e.children.length===0&&e.textContent.trim().length===0)return!0;let r=sd(e,t);return r.display===`none`||r.visibility===`hidden`}function q(e,t=!0,n=null){if(!o(e)||cd(e,n))return!1;if(!t||e.getClientRects().length>0)return!0;if(sd(e,n).display!==`contents`)return!1;for(let t of e.children)if(o(t)&&q(t,!0,n))return!0;return!1}function J(e){if(!o(e))return e;let t=e,n=0;for(;o(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>o(e)&&!cd(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>o(e)&&!cd(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function ld(e){let t=J(e);return o(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function Y(e,t=36){if(!o(e))return``;let n=e.cloneNode(!0);if(o(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function ud(e,t=36){if(!o(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=Y(e,t);if(n)return n}return``}function dd(e,t=`未命名分组`){if(!o(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=ud(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=Y(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=ud(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=Y(e,36);if(t)return t}return t}var ef=/[\p{L}\p{N}]/u,tf=`button, .menu_button, .right_menu_button, .inline-drawer-content, .popup, dialog, input, select, textarea, script, style, noscript, template, svg, i, .fa`;function nf(e,t=36){let n=String(e??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return n?n.slice(0,t):``}function rf(e,t,n){let r=e;for(;r&&r!==t;){if(o(r)&&(cd(r)||n&&r.getClientRects().length===0&&getComputedStyle(r).display!==`contents`))return!1;r=r.parentElement}return!0}function af(e){if(!o(e)||e.children.length<2)return!1;let t=0;for(let n of e.children){if(!o(n)||cd(n))continue;let e=getComputedStyle(n).display;if((e===`block`||e===`flex`||e===`grid`||e===`list-item`||e===`table`)&&(t+=1)>=2)return!0}return!1}function of(e,t,n){if(!e)return``;if(e!==t){let t=e.querySelector(`.inline-drawer-toggle`);if(t&&rf(t,e,n)){let e=ud(t,36);if(e)return e}for(let t of e.querySelectorAll(`summary, .standoutHeader, .title_restorable, h1, h2, h3, h4, h5, h6, legend`)){if(!o(t)||t.closest(tf)||!rf(t,e,n))continue;let r=Y(t,36);if(r&&ef.test(r))return r}}else for(let t of e.querySelectorAll(`h1, h2, h5, h6, legend`)){if(!o(t)||t.closest(tf)||!rf(t,e,n))continue;let r=Y(t,36);if(r&&ef.test(r))return r}let r=e.querySelectorAll(`[class*="title" i], [class*="heading" i], [class*="name" i], header, b, strong`);for(let i of r){if(!o(i)||i===t||i.closest(tf)||!rf(i,e,n))continue;let r=typeof i.className==`string`?i.className:``;if(/\bsub[-_]?title\b|subtitle/i.test(r)||af(i))continue;let a=Y(i,36);if(a&&ef.test(a))return a}let i=t.ownerDocument||document;if(typeof i.createTreeWalker==`function`){let r=i.createTreeWalker(e,NodeFilter.SHOW_TEXT),a=r.nextNode();for(;a;){let i=nf(a.nodeValue,60);if(i&&ef.test(i)){let r=a.parentElement;if(o(r)&&!r.closest(tf)&&rf(r,e,n)){if(r!==t&&!af(r)){let e=Y(r,36);if(e&&ef.test(e))return e}return i.slice(0,36)}}a=r.nextNode()}}return``}function sf(e,t=!0){if(!o(e))return``;let n=dd(e,``);if(n)return n;let r=of(e,e,t);if(r)return r;if(e.shadowRoot){let n=of(e.shadowRoot,e,t);if(n)return n}let i=nf(e.getAttribute(`aria-label`)||e.getAttribute(`title`),36);if(i&&ef.test(i))return i;let a=e.shadowRoot?[e,e.shadowRoot]:[e];for(let n of a){let r=n.querySelector?.(`img[alt]`);if(o(r)&&rf(r,n,t)){let e=nf(r.getAttribute(`alt`),36);if(e&&ef.test(e))return e}let i=n===e&&e.matches(`button, .menu_button, a`)?e:n.querySelector?.(`button, .menu_button, a`);if(o(i)&&rf(i,n,t)){let e=i.cloneNode(!0);if(o(e))for(let t of e.querySelectorAll(`i, .fa, svg`))t.remove();let t=nf(e.textContent||i.getAttribute(`aria-label`)||i.getAttribute(`title`),36);if(t&&ef.test(t))return t}}return``}function cf(){if(clearTimeout(U.refreshAnchorsTimer),U.refreshAnchorsTimer=0,U.hostedObserver&&(U.hostedObserver.disconnect(),U.hostedObserver=null),U.scrollSpyRaf&&(cancelAnimationFrame(U.scrollSpyRaf),U.scrollSpyRaf=0),U.activeModule===`worldinfo`&&U.onUnmountWorldInfo?.(),U.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=U.hosted;cu(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),au(e,!1),iu(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),U.hosted=null}U.els&&(U.els.stage.innerHTML=``,U.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`),U.els.mobTabs&&delete U.els.mobTabs.dataset.btuTabSig),U.subItems=[],U.activeSubId=null,U.subQuery=``}function lf(e,t=q(e,!0)){return o(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!q(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=eu(n);return!!(i?.toggle&&Y(i.toggle))}):[]}function X(e,t,{onlyNew:n=!1}={}){let r=lf(e),i=cl();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=dl(t,e,r);e.dataset.btuDrawerKey=a,H(e,i[a]!==!0)})}function uf(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!o(e))return[];let i=[],a=new Set,s=new Set;n&&s.add(n.toLowerCase());let c=(e.classList.contains(`inline-drawer`)?eu(e):null)?.toggle||null,l=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of l){if(i.length>=r)break;if(!o(n)||n===e||a.has(n)||!q(n,t)||c&&c.contains(n))continue;let l=n.closest(`.inline-drawer`);if(l&&l!==e&&e.contains(l)){if(n!==l)continue;let t=l.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==c)continue}let u=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(u&&e.contains(u)&&a.has(u)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let d=J(n),f=``;if(n.classList.contains(`inline-drawer`)){let e=eu(n);if(!e?.toggle)continue;f=Y(e.toggle,36)}else if(k(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!q(e,t))continue;f=Y(e,36)}else f=Y(n,36);if(!f)continue;let p=f.toLowerCase();s.has(p)||(a.add(n),u&&a.add(u),s.add(p),i.push({label:f,el:d}))}return i}function df(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=J(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?uf(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function ep(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>ld(e.primary.el).top-ld(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function tp(e,t=q(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),s=e.querySelector(`#user-settings-block-content`),c=[...e.children].filter(e=>o(e)&&e!==s&&q(e,t));if(c.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:c[0]})}let l=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of l)e.el&&q(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),uf(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function np(e,t=q(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&q(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),uf(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function rp(e,t=q(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);lf(e,t).forEach((e,n)=>{let o=dd(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),df(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let s=e.querySelector(`#completion_prompt_manager`);o(s)&&q(s,t)&&(s.classList.add(`st-ws-sec-block`),s.dataset.btuSecTitle=`提示词列表`,i.add(s),a.add(`提示词列表`),df(r,{id:`ai-prompts`,label:`提示词列表`,el:s,scopeVisible:t,withSubs:!1}));let c=e.querySelectorAll(`h4, .standoutHeader`),l=0;for(let e of c){if(!o(e)||!q(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=Y(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),df(r,{id:`ai-blk-${++l}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return ep(n,r,t)}function ip(e,t=!0){let n=[],r=(e,i=0)=>{if(q(e,t)){if(i<4&&getComputedStyle(e).display===`contents`){let a=[...e.children].filter(e=>q(e,t));if(a.length===0)return;if(a.length===1){r(a[0],i+1);return}let o=a.filter(e=>e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)),s=a.some(e=>e.matches(`h1, h2, h3, h4, h5, h6`));if(o.length>1||!s){for(let e of a)r(e,i+1);return}n.push(J(e))}else{if(e.hasAttribute(`script_id`)){let r=[...e.children].filter(e=>q(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if(r.length>1){for(let e of r)n.push(J(e));return}}n.push(e)}}};for(let t of[...e.children])r(t,0);return n}function ap(e,t=q(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=e.classList.contains(`st-ws-mode-ext`);if(i)for(let t of e.querySelectorAll(`[data-btu-ext-item]`))delete t.dataset.btuExtItem;let a=[],s=new Set,c=0;for(let e of r){if(!q(e,t))continue;let n=ip(e,t);for(let e of n){let n=J(e);if(!o(n)||s.has(n))continue;s.add(n),i&&(n.dataset.btuExtItem=`1`);let r=sf(n,t)||(e===n?``:sf(e,t));r&&df(a,{id:`ext-${++c}`,label:r,el:n,scopeVisible:t})}}let l=[n];for(let e of a)l.push(e.primary,...e.subs);return l}function op(e,t){let n=e?.parentElement;return!o(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function sp(e,t,n=q(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=lf(e,n),s=new Set([String(t||``).toLowerCase()]),c=new Set;a.forEach((e,t)=>{let r=dd(e,`分组 ${t+1}`);c.add(e),s.add(r.toLowerCase()),df(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let l=0,u=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of u){if(!o(r)||!q(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&c.has(e))continue}let u=k(r,`DETAILS`)?Y(r.querySelector(`:scope > summary`),36):Y(r,36);if(!u)continue;let d=u.toLowerCase();if(s.has(d)||d===`api`&&t===`API 连接`)continue;let f=k(r,`DETAILS`)?r:op(r,e);c.has(f)||(c.add(r),c.add(f),s.add(d),df(i,{id:`gen-blk-${++l}`,label:u,el:f,scopeVisible:n,withSubs:f!==r&&!f.matches(`h3, h4`)}))}return i.length===0?[]:ep(r,i,n)}function cp(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=dd(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),uf(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function lp(e,t,n,r=!0){return n===`extensions`?ap(t,r):n===`user-settings`?tp(t,r):n===`formatting`?np(t,r):n===`ai-config`?rp(t,r):n===`generic`?sp(t,W(e).title,r):[]}function up(e,t){if(!o(e)||!o(t)||eh()&&!U.root?.classList.contains(`is-sub-drawer-open`))return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();n.height<=0||r.height<=0||(r.top<n.top?e.scrollTop=Math.max(0,e.scrollTop-(n.top-r.top)-6):r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6))}function dp(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=U.activeSubId!==e;U.activeSubId=e;let i=U.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&up(i,n)}let a=U.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function em(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),U.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);o(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);o(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function tm(e){let t=U.subItems.find(t=>t.id===e);if(!t||!U.els?.stage)return;let n=U.hosted?.node;if(t.kind===`tt-assistant`){uu(),em(n,!0),dp(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(em(n,!1),X(n,U.activeModule)),dp(e,{scrollSidebar:!0,scrollMobTabs:!0}),U.scrollSpyLockUntil=Date.now()+480;let r=U.els.stage,i=J(t.el);if(o(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),td(i),o(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);o(e)&&(t.hidden||t.groupHidden)&&H(e,!0)}if(lu()===`paged`){if(nd(e),o(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=ld(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;K();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),K();return}let a=r.getBoundingClientRect(),s=ld(i),c=Math.max(0,r.scrollTop+(s.top-a.top)-14);r.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),K()}function nm(){if(U.scrollSpyRaf=0,!U.mounted||!U.els?.stage||U.subItems.length<2||U.activeModule===`st-ws-favorites`||lu()===`paged`||Date.now()<U.scrollSpyLockUntil||U.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=U.els.stage,t=U.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){dp(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){dp(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!q(e.el,!0))continue;let t=ld(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}dp(r,{scrollSidebar:!0,scrollMobTabs:!0})}function rm(){U.scrollSpyRaf||(U.scrollSpyRaf=requestAnimationFrame(nm))}function im(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function am(){if(U.els?.stage&&U.activeModule!==`st-ws-favorites`&&U.activeModule!==`worldinfo`){if(U.activeModule===`st-ui-settings`){let e=U.els.stage.querySelector(`.st-set-page`);o(e)&&cn({scope:e,mode:`custom-settings`,items:U.subItems,setDrawerOpen:H})}else U.hosted?.node&&cn({scope:U.hosted.node,mode:U.hosted.mode,items:U.subItems,setDrawerOpen:H})}}function om(e){let t=J(e?.el);if(!o(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),k(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(o(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=cl();e&&t[e]===!0||H(n,!0)}}function sm({preserveScroll:e=!0}={}){if(U.activeModule===`st-ws-favorites`){$(),dm();return}let t=U.els?.stage,n=t?t.scrollTop:0,r=U.subItems.find(e=>e.id===U.activeSubId)?.el??null;if(U.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;if(et(i),t?.classList.contains(`is-paged-mode`)&&uu(),U.subItems=h(`st-ui-settings`,cp(t)),am(),r){let e=U.subItems.find(e=>e.el===r);e&&(U.activeSubId=e.id)}if(U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),$(),nd(U.activeSubId),K(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}else if(U.hosted?.node){let i=U.hosted.node,a=U.hosted.mode;if(t?.classList.contains(`is-paged-mode`)&&uu(),et(i),U.subItems=h(U.activeModule,lp(U.activeModule,i,a,!0)),am(),r){let e=U.subItems.find(e=>e.el===r);e&&(U.activeSubId=e.id)}if(U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),$(),nd(U.activeSubId),K(),e&&t){let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}}}function cm(){let e=U.hosted;if(!e?.node||!e.node.isConnected)return;if(U.activeModule===`st-ws-favorites`){U.activeFavKey&&lg(U.activeFavKey,{preserveHosted:!0,preserveScroll:!0});return}let t=U.els?.stage,n=t?t.scrollTop:0,r=e.node,i=e.mode,a=U.activeSubId,o=U.subItems.find(e=>e.id===a)?.el??null,s=!!t?.classList.contains(`is-paged-mode`);s&&uu(),i===`extensions`&&X(r,U.activeModule,{onlyNew:!0});let c=h(U.activeModule,lp(U.activeModule,r,i,!0)),l=!im(U.subItems,c);if(U.subItems=c,o){let e=U.subItems.find(e=>e.el===o);e&&(U.activeSubId=e.id)}if(U.subItems.some(e=>e.id===U.activeSubId)||(U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null),(l||s)&&am(),l&&$(),(s||l)&&nd(U.activeSubId),t&&(s||l)){U.scrollSpyLockUntil=Math.max(U.scrollSpyLockUntil,Date.now()+200);let e=Math.max(0,t.scrollHeight-t.clientHeight);t.scrollTop=Math.max(0,Math.min(n,e))}K(),l&&sl.delete(U.activeModule)}function lm(e){if(U.hostedObserver&&(U.hostedObserver.disconnect(),U.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(o);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||o(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)||t.includes(e.target.parentElement)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(o(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{U.hosted?.node===e&&U.hosted.mode===`extensions`&&t.some(n)&&um()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});U.hostedObserver=r}function um(){clearTimeout(U.refreshAnchorsTimer),U.refreshAnchorsTimer=window.setTimeout(()=>{U.refreshAnchorsTimer=0,cm()},140)}function dm(){let e=U.els?.modalRail;if(!e)return;let t=p();e.innerHTML=su().map(e=>{let n=e.id===E,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===U.activeModule?` is-active`:``}" data-ws-mod="${D(e.id)}" title="${D(e.title)}">
                <i class="${D(e.icon)}"></i>
                <span>${D(e.title)}</span>
                ${r}
            </button>`}).join(``);try{window.dispatchEvent(new CustomEvent(`btu:ws-rail-rendered`))}catch{}}function Z(e){e&&G(!1),U.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function eh(){return window.innerWidth<=768}function th(e,t={}){if(!eh()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let n=S();return e===`st-ws-favorites`?n.mobWsFavAutoOpenSub!==!1&&p()>0&&!U.favPickerOpen:e!==`worldinfo`&&!!n.mobWsSettingsAutoOpenSub&&U.subItems.length>1}function Q(){U.ctxMenuEl&&(U.ctxMenuEl.remove(),U.ctxMenuEl=null)}function nh(e){let t=!!e;U.organizing!==t&&(U.organizing=t,t&&(U.hiddenSecOpen=!0),Q(),$())}function rh(){let e=U.els;if(!e)return;let t=U.activeModule===E,n=t?p()>0:U.subItems.some(e=>!e.pinnedTop);if(!n&&U.organizing&&(U.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,U.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&U.favPickerOpen),e.favAddBtn.title=U.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=U.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!n,e.orgBtn.classList.toggle(`is-active`,U.organizing),e.orgBtn.title=U.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=U.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!U.organizing),e.orgReset){let n=!t&&y(U.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=U.subQuery.trim()?`清空搜索后可拖动排序`:t?`按住拖动排序，点击减号移出收藏`:`按住拖动可调整顺序`)}function ih(e,{canDrag:t,isHiddenSection:n=!1}){let r=rn(U.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===U.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=U.organizing&&t&&!o&&!n,l=!o,u=U.organizing&&!o&&!n&&!e.groupHidden,d=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${D(e.id)}"
             data-item-key="${D(e.key)}"
             data-drag-scope="${D(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${D(e.id)}" title="${D(e.label)}">
                <span class="st-ws-sub-label">${D(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${l?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${D(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${D(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${D(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function ah(){let e=U.els;if(!e)return;let t=rt(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),id(),K(),rh(),e.mobTabsWrap&&e.mobTabs){if(delete e.mobTabs.dataset.btuTabSig,e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!U.favPickerOpen&&e.key===U.activeFavKey?` is-active`:``}" data-fav-key="${D(e.key)}" role="tab" title="${D(e.label)}">
                    <span>${D(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(o(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=U.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=W(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=U.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=W(e.moduleId).title,n=!U.favPickerOpen&&e.key===U.activeFavKey,r=U.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${D(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${D(e.key)}"
                           data-item-key="${D(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${D(e.key)}" title="${D(e.label)} · ${D(t)}">
                              <span class="st-ws-sub-label">${D(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${D(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function $(){let e=U.els;if(!e)return;if(U.activeModule===`st-ws-favorites`){ah();return}let t=U.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),id(),K(),rh();let n=U.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=U.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:U.subItems;if(e.mobTabsWrap.hidden=!t,t){let t=r.map(e=>`${e.id}${e.kind}${e.label}`).join(``);if(e.mobTabs.dataset.btuTabSig===t)for(let t of e.mobTabs.querySelectorAll(`.st-ws-mob-tab`))t.classList.toggle(`is-active`,t.dataset.subId===U.activeSubId);else{let n=e.mobTabs.scrollLeft;e.mobTabs.dataset.btuTabSig=t,e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===U.activeSubId?` is-active`:``}" data-sub-id="${D(e.id)}" role="tab" title="${D(e.label)}">
                    <span>${D(e.label)}</span>
                </button>`).join(``);let i=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(o(i)){let t=i.offsetLeft-(e.mobTabs.clientWidth-i.offsetWidth)/2;e.mobTabs.scrollLeft=n>0?n:Math.max(0,t)}}}else delete e.mobTabs.dataset.btuTabSig,e.mobTabs.innerHTML=``}if(!t){Z(!1);return}let i=U.subQuery.trim().toLowerCase(),a=!i;if(i){let t=U.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>ih(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let s=[],c=null;for(let e of n)e.pinnedTop?(s.push({type:`pinned`,item:e}),c=null):e.kind===`anchor-sub`&&c?c.subs.push(e):(c={type:`group`,primary:e,subs:[]},s.push(c));let l=s.map(e=>{if(e.type===`pinned`)return ih(e.item,{canDrag:!1,isHiddenSection:!1});let t=U.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${D(e.primary.key)}">
                           ${e.subs.map(e=>ih(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${D(e.primary.key)}"
                     data-item-key="${D(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${ih(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=U.hiddenSecOpen||U.organizing;l+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>ih(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=l||`<div class="st-ws-sub-empty">暂无目录项</div>`}function oh(e){let t=U.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(nn({moduleId:U.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),dm(),$())}function sh(e){let t=U.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;ce(U.activeModule,t.key,n),n||om(t),sm({preserveScroll:!0})}function ch(e){if(e===`fav`)return rt().map(e=>e.key);if(e===`primary`)return U.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return U.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function lh(t,n){if(t===`fav`){at(n),ah();return}let r=[],i=new Map,a=[];for(let e of U.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(i.has(e.parentKey)||i.set(e.parentKey,[]),i.get(e.parentKey).push(e.key)):a.push(e.key));let o=t===`primary`?n:a;for(let e of o){r.push(e);let a=t===`sub:${e}`?n:i.get(e)||[];for(let e of a)r.push(e)}e(U.activeModule,r),sm({preserveScroll:!0})}function uh(e,t,n){let r=ch(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),lh(e,o)}function dh(e,t,n){Q();let r=U.activeModule===E,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=U.subItems.find(e=>e.id===a))||c.pinnedTop))return;let l=!U.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?ch(o):[],u=l.indexOf(s),d=u>0,f=u>=0&&u<l.length-1,p=[];if(r)p.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),d&&p.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&p.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),p.push({act:`ctx-org`,icon:U.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:U.organizing?`完成整理`:`整理和排序`});else{let e=rn(U.activeModule,c.key);p.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),d&&p.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),f&&p.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||p.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),p.push({act:`ctx-org`,icon:U.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:U.organizing?`完成整理`:`整理和排序`})}let m=document.createElement(`div`);m.className=`st-ws-ctx-menu st-shell-root`,m.setAttribute(`role`,`menu`),m.innerHTML=p.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${D(e.label)}</span>
            </button>`).join(``),U.root.appendChild(m),U.ctxMenuEl=m;let h=window.innerWidth,g=window.innerHeight,_=m.getBoundingClientRect(),ee=Math.max(8,Math.min(t,h-_.width-8)),te=Math.max(8,Math.min(n,g-_.height-8));m.style.left=`${ee}px`,m.style.top=`${te}px`,m.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Q(),n===`ctx-fav`?oh(a):n===`ctx-unfav`?ug(i):n===`ctx-hide`?sh(a):n===`ctx-up`?uh(o,s,-1):n===`ctx-down`?uh(o,s,1):n===`ctx-org`&&nh(!U.organizing)})}function eg(e){e.addEventListener(`pointerdown`,t=>{if(!U.organizing||U.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!o(i)||!o(a)||!i.dataset.itemKey)return;let s=[...a.children].filter(e=>o(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(s.length<2)return;let c=t.clientX,l=t.clientY,u=t.pointerType!==`mouse`,d=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,f=!1,p=!1,m=0,h=0,g=l,_=0,ee=0,te=0,v=null,y=null,b=e=>{f&&e.preventDefault()},x=e=>{if(!y)return;let t=e-_+te/2,n=[...a.children].filter(e=>o(e)&&e!==i&&e!==y&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){y.nextElementSibling!==e&&a.insertBefore(y,e);return}}let s=n[n.length-1];s.nextElementSibling!==y&&a.insertBefore(y,s.nextElementSibling)},ne=()=>{if(h=0,!f||p)return;let t=e.getBoundingClientRect(),n=0;if(g<t.top+36?n=-Math.ceil((t.top+36-g)/36*9):g>t.bottom-36&&(n=Math.ceil((g-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&x(g)}h=requestAnimationFrame(ne)},re=t=>{if(f||p)return;f=!0,Q();let n=i.getBoundingClientRect();_=t-n.top,ee=n.top,te=n.height,y=document.createElement(`div`),y.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,y.style.height=`${Math.max(30,Math.round(n.height))}px`,v=i.cloneNode(!0),v.classList.add(`st-ws-drag-ghost`),v.style.left=`${Math.round(n.left)}px`,v.style.top=`${Math.round(n.top)}px`,v.style.width=`${Math.round(n.width)}px`,v.style.height=`${Math.round(n.height)}px`,U.root.appendChild(v),a.insertBefore(y,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),d?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}h=requestAnimationFrame(ne)},S=t=>{if(p||(p=!0,clearTimeout(m),h&&(cancelAnimationFrame(h),h=0),window.removeEventListener(`pointermove`,ie),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,ae),window.removeEventListener(`touchmove`,b,{passive:!1}),!f)||(U.suppressSubClickUntil=Date.now()+260,v?.remove(),v=null,e.classList.remove(`is-drag-sorting`),d?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),y?.parentElement===a&&(t&&a.insertBefore(i,y),y.remove()),y=null,!t))return;let n=[...a.children].filter(e=>o(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),c=s.map(e=>e.dataset.itemKey).filter(Boolean);n.length===c.length&&n.some((e,t)=>e!==c[t])&&lh(r,n)},ie=e=>{if(g=e.clientY,!f){let t=Math.hypot(e.clientX-c,e.clientY-l);if(u){t>10&&S(!1);return}if(t>=5)re(e.clientY);else return}if(v){let t=e.clientY-_-ee;v.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}x(e.clientY)},C=()=>S(!0),ae=()=>S(!1);u&&(m=window.setTimeout(()=>re(g),160),window.addEventListener(`touchmove`,b,{passive:!1})),window.addEventListener(`pointermove`,ie),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,ae)})}function tg(e){let t=W(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!o(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&U.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=lp(e,n,t.mode,!1);return h(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function ng(){let e=U.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置`,subLabel:`主题、书架与阅读布局`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return uc(e,{}),h(`st-ui-settings`,cp(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`子分组`:`界面设置`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=tg(e.id);if(t.length===0)continue;let r=W(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${e.label} · 子分组`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=tg(e);if(t.length===0)continue;let n=W(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function rg(){cf();let e=U.els?.stage;if(!e)return;U.favPickerOpen=!0,U.els.subTitle.textContent=p()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=ng();t.some(e=>e.id===U.favPickerTab)||(U.favPickerTab=t[0]?.id||`quick`);let n=U.favPickerQuery.trim().toLowerCase(),r=t.find(e=>e.id===U.favPickerTab)||t[0],i=e=>{let t=n?e.items.filter(e=>e.label.toLowerCase().includes(n)||String(e.subLabel||``).toLowerCase().includes(n)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${D(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=rn(e.moduleId,e.itemKey),n=D(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${D(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${D(e.label)}</span>
                                    <span class="st-ws-fp-sub">${D(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},a=n?t.flatMap(e=>e.groups.map(i)).filter(Boolean).join(``):(r?.groups||[]).map(i).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选常用项加入收藏列表，方便快速打开。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${D(U.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!n&&e.id===U.favPickerTab?` is-active`:``}" data-fp-tab="${D(e.id)}" role="tab">
                        <i class="${D(e.icon)}" aria-hidden="true"></i>
                        <span>${D(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${a||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let o=e.querySelector(`.st-ws-fp-search`);o&&o.addEventListener(`input`,()=>{U.favPickerQuery=o.value;let e=o.selectionStart??o.value.length;rg();let t=U.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),ah(),K()}function ig(e){cf();let t=U.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=W(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${D(r)}"></i></div>
            <h3>${D(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${D(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${D(e.toolSource||``)}" data-tool-key="${D(i)}" data-tool-label="${D(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${D(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,K()}function ag(e){let t=U.els?.stage;if(!t)return null;let n=W(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${D(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${D(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${D(e.moduleId)}" data-item-key="${D(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function og(e){let t=U.els?.stage;if(!t)return;let n=W(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>暂未找到「${D(e.label)}」，对应功能可能未开启。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${D(e.moduleId)}" data-item-key="${D(e.itemKey)}">
                <i class="${D(n.icon)}"></i><span>前往${D(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${D(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function sg(e){let t=W(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return U.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},U.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),au(r,!0),iu(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,e),lm(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&em(r,!1),X(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,e)):(r.classList.add(`st-ws-mode-flat`),X(r,e)),r}function cg(e,t,n,r,{preserveScroll:i=!1}={}){let a=U.els?.stage;if(!a||!e||!n)return;let s=a.scrollTop;uu(),a.classList.add(`is-paged-mode`);let c=J(n.el);td(c);let l=e=>o(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),u=c,d=!1;if(n.kind===`anchor-sub`&&!l(c)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){u=J(r[t].el),d=!0;break}}if(o(u)&&u!==e&&e.contains(u)){if(l(u))du(e,u);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))o(t)&&!t.contains(u)&&t.classList.add(`st-ws-paged-hidden`);let t=u.classList.contains(`inline-drawer`)?u:u.querySelector(`:scope > .inline-drawer`)||u.querySelector(`.inline-drawer`);o(t)&&!u.classList.contains(`st-ws-sec-block`)&&H(t,!0)}if(i){let e=Math.max(0,a.scrollHeight-a.clientHeight);a.scrollTop=Math.max(0,Math.min(s,e))}else if(d&&o(c)&&c!==e){let e=a.getBoundingClientRect(),t=ld(c);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}function lg(e,{preserveHosted:t=!1,preserveScroll:n=!1}={}){let r=rt();if(r.length===0){U.activeFavKey=null,rg();return}U.favPickerOpen=!1;let i=r.find(t=>t.key===e)||r[0];if(U.activeFavKey=i.key,U.els.subTitle.textContent=i.label,rh(),U.els.subList)for(let e of U.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(U.els.mobTabs)for(let e of U.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=U.els.stage;if(U.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){ig(i);return}if(i.moduleId===`st-ui-settings`){cf(),a.classList.add(`is-custom`),ag(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,a.appendChild(e);let t=i.kind===`module`,n=({preserveScroll:n=!1}={})=>{if(t){n||(a.scrollTop=0);return}let r=h(`st-ui-settings`,cp(e)),s=r.find(e=>e.key===i.itemKey)||r.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!s){e.classList.add(`st-ws-paged-hidden`),og(i);return}lt(i.moduleId,i.itemKey,s.label);let c=s.el?.closest?.(`.st-set-card`)||s.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==c);if(!n){if(s.kind===`anchor-sub`&&o(s.el)){let e=a.getBoundingClientRect(),t=ld(s.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0}};uc(e,{onSkinChange:()=>U.onSkinChange?.(),onRerender:n,onClearLocalCache:ul,onOpenModule:e=>c_(e,{forceOpen:!0})}),n(),K();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),t&&U.hosted?.drawerId===i.moduleId&&U.hosted.node?.isConnected)ag(i),uu(),U.hosted.mode===`extensions`&&X(U.hosted.node,i.moduleId,{onlyNew:!0});else{if(cf(),ag(i),!sg(i.moduleId)){og(i),K();return}i.moduleId===`WI-SP-button`&&nr()}let s=U.hosted.node,c=U.hosted.mode,l=h(i.moduleId,lp(i.moduleId,s,c,!0)),u=l.find(e=>e.key===i.itemKey)||l.find(e=>e.label.toLowerCase()===i.label.toLowerCase());u?(lt(i.moduleId,i.itemKey,u.label),cg(s,c,u,l,{preserveScroll:n}),K()):(s.classList.add(`st-ws-paged-hidden`),og(i),K())}function ug(e){if(!e)return;let t=rt().findIndex(t=>t.key===e);ot(e),dm();let n=rt();n.length===0?(U.activeFavKey=null,U.organizing=!1,rg()):U.favPickerOpen?rg():U.activeFavKey===e?(U.activeFavKey=(n[Math.min(t,n.length-1)]||n[0]).key,ah(),lg(U.activeFavKey)):ah()}function dg(e={}){Z(!1),U.els.head.hidden=!1,U.favPickerQuery=``;let t=rt();if(t.length===0||e.openPicker){U.activeFavKey=t[0]?.key??null,rg();return}U.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(U.activeFavKey&&t.some(e=>e.key===U.activeFavKey)?U.activeFavKey:null)||t[0].key;U.activeFavKey=n,ah(),lg(n)}function e_(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function t_(){let e=W(`st-ui-settings`),t=document.createElement(`div`);uc(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:nl[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=dd(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:Y(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=Y(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=Y(a.querySelector(`.st-set-row-t`),48),o=Y(a.querySelector(`.st-set-row-s`),90)||String(a.querySelector(`.st-set-info-btn`)?.dataset?.infoTip||``).trim();r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t,sheetId:a.dataset?.setSheet||``})}}for(let t of lc())n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t.cardTitle||``,subOutlineTitle:t.subOutlineTitle||``,title:t.title,desc:t.desc||``,level:`setting`,targetId:``,targetText:t.title,outlineText:t.subOutlineTitle||t.cardTitle||``,sheetId:t.sheetId||``});return n}function n_(e){let t=W(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:nl[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!o(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,s=!!(r.isConnected&&a&&i&&U.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(s)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=lp(e,r,t.mode,!1),a=new Set,s=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=e_(n.el,i),a=n.kind===`anchor-sub`;s({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let c=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of c){if(!o(n)||cd(n)||n.closest(`.popup, dialog`))continue;let a=``,c=n.id||``;if(k(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?Y(t,48):n.getAttribute(`title`)||``}else k(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=Y(n,48),!c&&k(n,`LABEL`)&&n.htmlFor&&(c=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let l=e_(n,i),u=k(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,d=u?Y(u,90):``;s({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:l.outline||t.title,subOutlineTitle:l.subOutline||``,title:a,desc:d,level:`setting`,targetId:c,targetText:a,outlineText:l.subOutline||l.outline||``})}}finally{if(s)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function r_(){let e=[],t=su();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(sl.has(n.id)){e.push(...sl.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:nl.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...n_(`WI-SP-button`))):t=n.id===`st-ui-settings`?t_():n_(n.id),sl.set(n.id,t),e.push(...t)}return e}function i_(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=r_(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function a_(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!o(e)||cd(e))continue;let t=(e.classList.contains(`st-set-row`)?Y(e.querySelector(`.st-set-row-t`),60):Y(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function o_(e){if(!U.mounted||!U.els?.stage||!e)return!1;let t=U.els.stage,n=U.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(em(n,!1),X(n,U.activeModule),cm())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=U.subItems.find(e=>e.label.toLowerCase()===t)||U.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return tm(n.id),!0}let r=e.sheetId?t.querySelector(`[data-set-sheet="${CSS.escape(e.sheetId)}"]`):null;if(r||(r=a_(t,e)),!r&&e.outlineText){let t=U.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return tm(t.id),e.sheetId&&cc(e.sheetId),!0}if(!r)return!1;td(r);let i=J(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=U.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||U.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||U.subItems[0];lu()===`paged`&&a&&nd(a.id),a&&dp(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),K(),U.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=ld(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),e.sheetId&&window.setTimeout(()=>cc(e.sheetId),120),!0}function s_(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=tr();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function c_(e,t={}){if(!U.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!i.has(e))return;if(U.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){d_();return}if(Q(),io(),L(),U.organizing=!1,U.hiddenSecOpen=!1,U.favPickerOpen=!1,e===`WI-SP-button`){if(cf(),r(document.body,`st-ws-open`,!0),tn(),ru(),U.root.classList.add(`is-open`),U.root.setAttribute(`aria-hidden`,`false`),l_(t),t.focusKey){let e=U.subItems.find(e=>e.key===t.focusKey);e&&tm(e.id)}else t.target&&window.setTimeout(()=>o_(t.target),40);return}cf(),U.activeModule=e;let n=W(e);if(U.els.modTitle.textContent=n.title,U.els.subTitle.textContent=n.title,U.els.subSearch.value=``,U.subQuery=``,G(!1),r(document.body,`st-ws-open`,!0),tn(),ru(),U.root.classList.add(`is-open`),U.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)dg(t),Z(th(E,t));else if(e===`worldinfo`){U.els.subCol.hidden=!0,U.els.subToggle&&(U.els.subToggle.hidden=!0),U.els.mobTabsWrap&&(U.els.mobTabsWrap.hidden=!0),U.els.layoutToggle&&(U.els.layoutToggle.hidden=!0),U.els.head.classList.remove(`has-mob-tabs`),Z(!1),U.els.head.hidden=!0,U.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||s_();U.onMountWorldInfo?.(U.els.stage,{bookName:e,onOpenLegacy:()=>l_(),onClose:()=>d_()})}else if(e===`st-ui-settings`){Z(!1),U.els.head.hidden=!1,U.els.stage.classList.add(`is-custom`);let e=({preserveScroll:e=!1}={})=>{e&&(U.scrollSpyLockUntil=Math.max(U.scrollSpyLockUntil,Date.now()+200));let t=U.activeSubId;U.subItems=h(`st-ui-settings`,cp(U.els.stage)),am(),U.activeSubId=U.subItems.some(e=>e.id===t)?t:U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null,$(),nd(U.activeSubId)};uc(U.els.stage,{onSkinChange:()=>U.onSkinChange?.(),onRerender:e,onClearLocalCache:ul,onOpenModule:e=>c_(e,{forceOpen:!0})}),e(),U.els.stage.scrollTop=0,Z(th(`st-ui-settings`,t))}else Z(!1),U.els.head.hidden=!1,u_(e,n.mode),Z(th(e,t));if(dm(),K(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=U.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>tm(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>o_(t.target),30);U.onStateChange?.(U.activeModule)}function l_(e={}){cf(),U.activeModule=`WI-SP-button`,U.els.head.hidden=!1,U.els.modTitle.textContent=`世界书 · 全局设置`,U.els.subTitle.textContent=`世界书 · 全局设置`,u_(`WI-SP-button`,`generic`),Z(th(`WI-SP-button`,e)),nr(),dm(),U.onStateChange?.(`worldinfo`)}function u_(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);U.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},U.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),au(r,!0),iu(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,U.activeModule),o=ap(r),lm(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,U.activeModule),o=tp(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?em(r,!0):(r.classList.add(`st-ws-mode-formatting`),X(r,U.activeModule)),o=np(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,U.activeModule),o=rp(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),X(r,U.activeModule),o=sp(r,W(U.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),U.subItems=h(U.activeModule,o),am(),U.activeSubId=U.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??U.subItems[0]?.id??null,$(),nd(U.activeSubId),K(),U.els.stage.scrollTop=0,sl.delete(U.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function d_(){U.mounted&&U.activeModule&&(Q(),U.organizing=!1,Z(!1),lo(),io(),L(),G(!1),cf(),U.activeModule=null,r(document.body,`st-ws-open`,!1),tn(),U.root.classList.remove(`is-open`),U.root.setAttribute(`aria-hidden`,`true`),U.onStateChange?.(null))}function e1(){return U.activeModule}function t1(){return!!U.activeModule}function n1(){return!U.mounted||!U.activeModule?!1:U.ctxMenuEl?(Q(),!0):uo()?!0:U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden?(G(!1),!0):U.root?.classList.contains(`is-sub-drawer-open`)?U.organizing?(nh(!1),!0):(Z(!1),!0):(U.activeModule===`worldinfo`&&d()||d_(),!0)}function r1(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return U.root&&U.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(S().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=S().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),w(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function i1({onStateChange:e,onMountWorldInfo:t,onUnmountWorldInfo:r,onSkinChange:i,getQuickTools:a,triggerQuickTool:s}={}){if(U.mounted||document.getElementById(dc))return;U.mounted=!0,c()||!de()||il||al||(al=n(()=>import(`/scripts/drawers.js`).then(e=>{il=e}),[],import.meta.url).catch(()=>{})),ru(),window.addEventListener(`tt-window-changed`,ru),window.addEventListener(`resize`,ru,{passive:!0}),U.onStateChange=e??null,U.onMountWorldInfo=t??null,U.onUnmountWorldInfo=r??null,U.onSkinChange=i??null,U.getQuickTools=a??null,U.triggerQuickTool=s??null;let l=document.createElement(`div`);l.id=dc,l.className=`st-shell-root`,l.setAttribute(`aria-hidden`,`true`),l.innerHTML=`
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
        </div>`,document.body.appendChild(l),U.root=l,U.els={modalRail:l.querySelector(`.st-ws-mrail`),subCol:l.querySelector(`.st-ws-sub`),subVeil:l.querySelector(`.st-ws-sub-veil`),subToggle:l.querySelector(`.st-ws-sub-toggle`),modTitle:l.querySelector(`.st-ws-mod-title`),favAddBtn:l.querySelector(`.st-ws-fav-add-btn`),orgBtn:l.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:l.querySelector(`.st-ws-org-bar`),orgHint:l.querySelector(`.st-ws-org-hint`),orgReset:l.querySelector(`.st-ws-org-reset`),subSearch:l.querySelector(`.st-ws-sub-search`),subList:l.querySelector(`.st-ws-sub-list`),head:l.querySelector(`.st-ws-head`),subTitle:l.querySelector(`.st-ws-sub-title`),mobTabsWrap:l.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:l.querySelector(`.st-ws-mob-tabs`),layoutToggle:l.querySelector(`.st-ws-layout-btn`),expandToggle:l.querySelector(`.st-ws-expand-btn`),mobMoreWrap:l.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:l.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:l.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:l.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:l.querySelector(`.st-ws-mob-expand-item`),closeBtn:l.querySelector(`.st-ws-close-btn`),stage:l.querySelector(`.st-ws-stage`)},r1(l.querySelector(`.st-ws-sub-resizer`),U.els.subCol),l.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>d_()),U.els.closeBtn?.addEventListener(`click`,()=>d_()),U.els.expandToggle?.addEventListener(`click`,()=>od()),U.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),G(!!U.els.mobMoreMenu?.hidden)}),U.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=lu()===`paged`?`scroll`:`paged`;G(!1),w(`wsLayoutMode`,e)}),U.els.mobMoreExpand?.addEventListener(`click`,()=>{G(!1),od()}),U.outsidePointerHandler=e=>{!U.ctxMenuEl||dn(e.target)&&U.ctxMenuEl.contains(e.target)||Q(),U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden&&(dn(e.target)&&U.els.mobMoreWrap?.contains(e.target)||G(!1))},document.addEventListener(`pointerdown`,U.outsidePointerHandler,{passive:!0}),U.els.subToggle.addEventListener(`click`,()=>{Z(!U.root.classList.contains(`is-sub-drawer-open`))}),U.els.favAddBtn?.addEventListener(`click`,()=>{U.activeModule===`st-ws-favorites`&&(U.favPickerOpen&&p()>0?(lg(U.activeFavKey||rt()[0]?.key),ah()):(U.favPickerQuery=``,rg(),eh()&&Z(!1)))}),U.els.orgBtn?.addEventListener(`click`,()=>{nh(!U.organizing)}),U.els.orgReset?.addEventListener(`click`,()=>{if(U.activeModule&&U.activeModule!==`st-ws-favorites`){for(let e of U.subItems)e.hidden&&om(e);st(U.activeModule),U.hiddenSecOpen=!1,sm({preserveScroll:!1})}}),l.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Z(!1)),U.els.subVeil.addEventListener(`click`,()=>Z(!1)),U.unbindSwipe?.(),U.unbindSwipe=er(l.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!U.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>t1()&&!(!U.els?.subCol||U.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open, #st-settings-sheet-modal.is-open`),canClose:()=>t1(),onOpen:()=>Z(!0),onClose:()=>Z(!1)}),U.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&c_(t.dataset.wsMod,{forceOpen:!0})}),U.els.subList.addEventListener(`click`,e=>{if(Date.now()<U.suppressSubClickUntil)return;Q();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){oh(t.dataset.subId);return}if(e===`toggle-hide`){sh(t.dataset.subId);return}if(e===`remove-fav`){ug(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){U.hiddenSecOpen=!U.hiddenSecOpen,$();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){lg(n.dataset.favKey),Z(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(tm(r.dataset.subId),Z(!1))}),U.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),dh(t,e.clientX,e.clientY))}),U.els.subList.addEventListener(`scroll`,Q,{passive:!0}),eg(U.els.subList),U.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){lg(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&tm(n.dataset.subId)}),U.els.layoutToggle?.addEventListener(`click`,()=>{let e=lu()===`paged`?`scroll`:`paged`;w(`wsLayoutMode`,e)}),U.els.subSearch.addEventListener(`input`,()=>{U.subQuery=U.els.subSearch.value,$()}),U.els.stage.addEventListener(`scroll`,rm,{passive:!0}),U.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){U.favPickerTab=t.dataset.fpTab,U.favPickerQuery=``,rg();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=nn(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),dm(),ah()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){U.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){c_(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){c_(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let s=e.target.closest(`[data-act="remove-fav"]`);if(s){ug(s.dataset.favKey);return}let c=e.target.closest(`.st-ws-sec-collapsed`);if(c){c.classList.remove(`st-ws-sec-collapsed`);return}U.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&um();let l=e.target.closest(`.inline-drawer-toggle`);if(!l||!U.hosted?.node)return;let u=l.closest(`.inline-drawer`);if(!o(u))return;let d=u.dataset.btuDrawerKey;window.setTimeout(()=>{if(!u.isConnected||(K(),!d))return;let e=tu(u),t=cl();e?Object.hasOwn(t,d)&&(delete t[d],ll()):(t[d]=!0,ll())},45)}),U.els.stage.addEventListener(`toggle`,e=>{k(e.target,`DETAILS`)&&K()},!0),U.els.stage.addEventListener(`change`,e=>{U.hosted&&k(e.target,`SELECT`)&&um()});let u=lu(),d=S().showWorkspaceFavorites!==!1;U.unsubPrefs=se(e=>{U.root&&Number.isFinite(e.wsSubWidth)&&U.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==d&&(d=t,t1()&&(dm(),!t&&U.activeModule===`st-ws-favorites`&&c_(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==u&&(u=n,t1()&&U.activeModule!==`worldinfo`)){if(id(),nd(U.activeSubId),n===`scroll`&&U.activeSubId){let e=U.subItems.find(e=>e.id===U.activeSubId);if(o(e?.el)&&e.el!==U.hosted?.node){let t=U.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(U.els.stage.scrollTop=0)}}),U.escHandler=e=>{if(e.key===`Escape`&&t1()){if(U.ctxMenuEl){Q();return}if(uo()||document.querySelector(`dialog[open], .popup[open]`))return;if(U.els?.mobMoreMenu&&!U.els.mobMoreMenu.hidden){G(!1);return}if(U.organizing){nh(!1);return}d_()}},document.addEventListener(`keydown`,U.escHandler)}function a1(){Q(),window.removeEventListener(`tt-window-changed`,ru),window.removeEventListener(`resize`,ru),U.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,U.outsidePointerHandler),U.outsidePointerHandler=null),U.escHandler&&(document.removeEventListener(`keydown`,U.escHandler),U.escHandler=null),U.unsubPrefs?.(),U.unsubPrefs=null,U.unbindSwipe?.(),U.unbindSwipe=null,lo(),io(),L(),B?.remove(),B=null,z?.remove(),z=null,F?.remove(),F=null,document.body.classList.remove(`st-mob-fullscreen`),d_(),U.root?.remove(),U.root=null,U.els=null,U.mounted=!1}export{i as BUILTIN_DRAWER_IDS,E as FAVORITES_MODULE_ID,d_ as closeWorkspace,o_ as focusWorkspaceTarget,e1 as getActiveWorkspaceModule,p as getFavoritesCount,n1 as handleWorkspaceBack,t1 as isWorkspaceOpen,i1 as mountWorkspace,te as onFavoritesChange,c_ as openWorkspace,i_ as searchWorkspaceEntries,a1 as unmountWorkspace};