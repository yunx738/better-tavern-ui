import{$t as e,A as t,B as n,C as r,Ct as i,D as a,F as o,G as s,H as c,Ht as l,I as u,J as d,Jt as f,K as p,Kt as m,L as h,M as g,N as _,O as v,P as y,R as b,S as x,St as ee,T as S,U as C,V as w,W as T,Wt as E,Xt as te,Yt as D,_t as ne,at as O,b as k,bt as re,ct as A,dt as ie,ft as ae,gt as oe,ht as se,it as ce,j as le,k as j,lt as M,mt as ue,n as N,nt as de,ot as et,pt as P,q as tt,st as F,t as nt,ut as rt,v as it,vt as at,w as ot,x as st,xt as ct,y as lt,yt as ut,z as dt}from"../index.js";var en=[`better-tavern-ui:`,`st-modern-ui:`],tn=`st-settings-confirm-modal`;function nn(e){let t=String(e??``);return en.some(e=>t.startsWith(e))}function rn(e){let t=Math.max(0,Number(e)||0);if(t<1024)return`${Math.round(t)} B`;if(t<1048576){let e=t/1024;return`${e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)} KB`}let n=t/1048576;return`${n>=10?n.toFixed(1):n.toFixed(2)} MB`}function an(e=globalThis.localStorage){if(!e)return{bytes:0,count:0,keys:[]};try{let t=[],n=0;for(let r=0;r<e.length;r+=1){let i=e.key(r);if(!i||!nn(i))continue;let a=e.getItem(i)??``;n+=(i.length+a.length)*2,t.push(i)}return{bytes:n,count:t.length,keys:t}}catch{return{bytes:0,count:0,keys:[]}}}function on({storage:e=globalThis.localStorage,clearMemory:t=!0,onAfterClear:n}={}){let r=an(e);if(e)for(let t of r.keys)try{e.removeItem(t)}catch{}if(t){try{d()}catch{}try{globalThis.dispatchEvent?.(new CustomEvent(`btu:local-cache-cleared`))}catch{}}try{n?.()}catch{}let i=an(e);return{clearedBytes:r.bytes,clearedCount:r.count,remainingBytes:i.bytes,remainingCount:i.count}}var I=null,sn=!1,cn=null;function ln(){return I&&document.body?.contains(I)||(I=document.createElement(`div`),I.id=tn,I.className=`st-shell-root`,I.setAttribute(`aria-hidden`,`true`),I.addEventListener(`click`,e=>{if(e.target===I){dn();return}let t=typeof e.target?.closest==`function`?e.target.closest(`[data-sc-act]`):null;if(!t)return;let n=t.dataset.scAct;if(n===`cancel`)dn();else if(n===`confirm`){let e=cn;dn(),e?.()}}),document.body.appendChild(I)),I}function un({title:e,lead:t,items:n=[],safeNote:r=``,confirmLabel:i=`确认`,onConfirm:a}={}){let o=ln();cn=typeof a==`function`?a:null,sn=!0;let s=n.length?`<ul class="st-sc-list">${n.map(e=>`<li>${l(e)}</li>`).join(``)}</ul>`:``,c=r?`<p class="st-sc-safe"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>${l(r)}</span></p>`:``;o.innerHTML=`
        <div class="st-sc-card" role="dialog" aria-modal="true" aria-label="${l(e||`确认操作`)}">
            <header class="st-sc-head">
                <div class="st-sc-title-wrap">
                    <span class="st-sc-ico"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></span>
                    <h3>${l(e||`确认操作`)}</h3>
                </div>
                <button type="button" class="st-icon-btn" data-sc-act="cancel" title="关闭">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </header>
            <div class="st-sc-body">
                ${t?`<p class="st-sc-lead">${l(t)}</p>`:``}
                ${s?`<div class="st-sc-warn-box">${s}</div>`:``}
                ${c}
            </div>
            <footer class="st-sc-foot">
                <button type="button" class="st-btn st-btn-ghost" data-sc-act="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-sc-act="confirm">${l(i)}</button>
            </footer>
        </div>`,o.classList.add(`is-open`),o.setAttribute(`aria-hidden`,`false`),o.querySelector(`[data-sc-act="cancel"]`)?.focus?.({preventScroll:!0})}function dn(){cn=null,sn=!1,I&&(I.classList.remove(`is-open`),I.setAttribute(`aria-hidden`,`true`))}function er(){return sn?(dn(),!0):!1}function tr(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function nr(e,t,n){return e.map(e=>{let r=tr(e,st(e,n?.[e.id])),i=e.id===t,a=r.style||`flat`;return`
                <button type="button" class="st-skin-card${i?` is-active`:``}" data-skin="${l(e.id)}" aria-pressed="${i?`true`:`false`}">
                    <span class="st-skin-preview is-${l(a)}" style="--pv-bg:${l(r.bg||`#232630`)};--pv-card:${l(r.card||`#ffffff`)};--pv-accent:${l(r.accent||`#4e94ff`)}" aria-hidden="true">
                        <span class="st-skin-pv-bar"></span>
                        <span class="st-skin-pv-body">
                            <span class="st-skin-pv-tile"></span>
                            <span class="st-skin-pv-tile"></span>
                        </span>
                    </span>
                    <span class="st-skin-card-meta">
                        <span class="st-skin-card-name">${l(e.label)}</span>
                        <i class="fa-solid fa-check st-skin-card-chk" aria-hidden="true"></i>
                    </span>
                </button>`}).join(``)}function rr(e,t){let n=t[e.key];if(e.type===`swatches`){let t=Array.isArray(e.items)?e.items:[];return`
            <div class="st-set-row st-skin-ctrl-stack">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${l(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${l(e.desc)}</span>`:``}
                </div>
                <div class="st-skin-swatches" data-skin-ctrl-swatches="${l(e.key)}">
                    ${t.map(t=>{let r=n===t.id,i=t.swatch||t.color||`#78b4ff`,a=t.accent||t.color||i;return`
                                <button type="button" class="st-skin-swatch${r?` is-active`:``}"
                                    data-skin-swatch-key="${l(e.key)}"
                                    data-skin-swatch-id="${l(t.id)}"
                                    aria-pressed="${r?`true`:`false`}"
                                    title="${l(t.title||t.label)}">
                                    <span class="st-skin-swatch-dot" style="--sw-bg:${l(i)};--sw-ring:${l(a)}" aria-hidden="true"></span>
                                    <span class="st-skin-swatch-name">${l(t.label)}</span>
                                </button>`}).join(``)}
                </div>
            </div>`}if(e.type===`color`){let t=String(n||`#78b4ff`);return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${l(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${l(e.desc)}</span>`:``}
                </div>
                <label class="st-skin-color-wrap">
                    <input type="color" class="st-skin-color-input" data-skin-color-key="${l(e.key)}" value="${l(t)}">
                    <span class="st-skin-color-hex" data-skin-color-hex="${l(e.key)}">${l(t.toUpperCase())}</span>
                </label>
            </div>`}if(e.type===`segment`){let t=Array.isArray(e.options)?e.options:[];return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${l(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${l(e.desc)}</span>`:``}
                </div>
                <div class="st-seg">
                    ${t.map(t=>`<button type="button" data-skin-seg-key="${l(e.key)}" data-skin-seg-val="${l(t.value)}"${n===t.value?` class="is-active"`:``}>${l(t.label)}</button>`).join(``)}
                </div>
            </div>`}if(e.type===`range`){let t=Number(n??e.min??0),r=e.unit||``;return`
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${l(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${l(e.desc)}</span>`:``}
                </div>
                <div class="st-set-range-wrap">
                    <input type="range" class="st-skin-range-input" data-skin-range-key="${l(e.key)}" data-skin-range-unit="${l(r)}" min="${e.min??0}" max="${e.max??100}" step="${e.step??1}" value="${t}">
                    <span class="st-set-range-val" data-skin-range-val="${l(e.key)}">${t}${l(r)}</span>
                </div>
            </div>`}return e.type===`toggle`?`
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">${l(e.label)}</span>
                    ${e.desc?`<span class="st-set-row-s">${l(e.desc)}</span>`:``}
                </div>
                <input type="checkbox" class="st-skin-toggle-input" data-skin-toggle-key="${l(e.key)}"${n?` checked`:``}>
            </label>`:``}function ir(e,t){if(!e||!t||typeof t!=`object`)return!1;let n=e.defaultOptions||{};for(let[e,r]of Object.entries(t))if(Object.hasOwn(n,e)&&r!==n[e])return!0;return!1}var ar=[`mobReadLayoutMode`,`mobReadSinglePos`,`mobReadAutoHide`,`mobReadScrollUpReveal`,`mobReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`mobReadTabSide`,`mobReadTabOffset`,`mobReadNavDir`,`mobReadNavV`,`mobReadNavH`,`mobReadSetDir`,`mobReadSetV`,`mobReadSetH`,`mobReadDoubleTap`],or=[`pcReadLayoutMode`,`pcReadSinglePos`,`pcReadAutoHide`,`pcReadScrollUpReveal`,`pcReadIdleHideSec`,`readBlankTapMode`,`readExitTwoStep`,`pcReadNavDir`,`pcReadNavV`,`pcReadNavH`,`pcReadSetDir`,`pcReadSetV`,`pcReadSetH`];function sr(e,t){let n=e===`pc`?t.pcReadAutoHide!==!1:t.mobReadAutoHide!==!1,r=e===`pc`?t.pcReadScrollUpReveal!==!1:t.mobReadScrollUpReveal!==!1,i=e===`pc`?t.pcReadIdleHideSec:t.mobReadIdleHideSec,a=Number.isFinite(Number(i))?Math.round(Number(i)):5,o=t.readBlankTapMode||`single`;return`
        <div class="st-set-group-list st-rl-single-opts">
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">下滑阅读时自动隐藏</span>
                    <span class="st-set-row-s">向下滑动正文时自动隐藏顶栏，并在右下角保留跳转按钮</span>
                </div>
                <input type="checkbox" class="st-set-rl-autohide" data-rl-single-dev="${e}"${n?` checked`:``}>
            </label>

            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">向上滚动时自动展开</span>
                    <span class="st-set-row-s">隐藏状态下向上滑动正文时自动展开顶栏与跳转按钮</span>
                </div>
                <input type="checkbox" class="st-set-rl-scrollup" data-rl-single-dev="${e}"${r?` checked`:``}>
            </label>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">无操作自动隐藏</span>
                    <span class="st-set-row-s">页面静止无操作达到设定时长后自动隐藏顶栏与跳转按钮</span>
                </div>
                <div class="st-seg">
                    ${[[0,`关闭`],[3,`3秒`],[5,`5秒`],[10,`10秒`],[15,`15秒`]].map(([t,n])=>`<button type="button" data-rl-idle-dev="${e}" data-rl-idle-sec="${t}"${a===t?` class="is-active"`:``}>${n}</button>`).join(``)}
                </div>
            </div>

            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">点击聊天空白处显隐</span>
                    <span class="st-set-row-s">轻点阅读区空白处快速切换顶栏与跳转按钮展开与隐藏</span>
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-blank-tap="single"${o===`single`?` class="is-active"`:``}>单击</button>
                    <button type="button" data-rl-blank-tap="double"${o===`double`?` class="is-active"`:``}>双击</button>
                    <button type="button" data-rl-blank-tap="off"${o===`off`?` class="is-active"`:``}>关闭</button>
                </div>
            </div>
        </div>`}function cr(e){let t=ct(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(re(e.readSetFolded)),i=e.showWorkspaceFavorites!==!1;return t.map((e,a)=>{let o=at.get(e);if(!o)return``;let s=r.has(e),c=e===`favorites`&&!i;return`
                <div class="st-rl-order-item${s&&n?` is-folded`:``}${c?` is-muted`:``}" data-order-id="${l(e)}">
                    <span class="st-rl-order-drag" title="拖动调整顺序" aria-hidden="true">
                        <i class="fa-solid fa-grip-vertical"></i>
                    </span>
                    <i class="${l(o.icon)} st-rl-order-ico" aria-hidden="true"></i>
                    <span class="st-rl-order-name">${l(o.label)}</span>
                    ${c?`<span class="st-rl-order-tag">已关闭</span>`:``}
                    <div class="st-rl-order-acts">
                        <button type="button" class="st-rl-move-btn" data-order-move="up" data-order-id="${l(e)}" title="上移" aria-label="上移"${a===0?` disabled`:``}>
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-rl-move-btn" data-order-move="down" data-order-id="${l(e)}" title="下移" aria-label="下移"${a===t.length-1?` disabled`:``}>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        ${n?`<button type="button" class="st-rl-fold-btn${s?` is-folded`:``}" data-order-fold="${l(e)}" title="${s?`点击放到主栏显示`:`点击收纳到更多弹层`}">
                                       ${s?`收进更多`:`主栏显示`}
                                   </button>`:``}
                    </div>
                </div>`}).join(``)}var lr={left:`左侧`,right:`右侧`,top:`顶部`,bottom:`底部`};function L(e,t){return`${(e/t*100).toFixed(2)}%`}function ur(e,t,n){let r=n.dir===`horizontal`?[[`top`,`顶部`],[`bottom`,`底部`]]:[[`top`,`偏上`],[`middle`,`居中`],[`bottom`,`靠下`]],i=n.dir===`horizontal`?[[`left`,`靠左`],[`center`,`居中`],[`right`,`靠右`]]:[[`left`,`左侧`],[`right`,`右侧`]];return`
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
        </div>`}function dr(e){let t=e.mobReadTabSide||`right`,n=Math.min(100,Math.max(0,Math.round(Number(e.mobReadTabOffset??50)))),r=t===`top`||t===`bottom`?[[6,`靠左`],[50,`居中`],[94,`靠右`]]:[[4,`靠上`],[50,`居中`],[92,`靠下`]];return`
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
        </div>`}function ei(e,t){if(!e)return;let n=t?`mob`:`pc`,r=`expanded`,a=document.querySelectorAll(`#top-settings-holder > .drawer`).length,o=Math.max(8,a>0?a+1:10),s=L(oe.sheldLeft,oe.width),c=L(oe.sheldRight-oe.sheldLeft,oe.width);e.innerHTML=`
        <header class="st-set-card-head">
            <div class="st-phone-card-head-row">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">阅读页工具栏布局</h3>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-phone-reset-btn">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                </button>
            </div>
            <p class="st-set-card-desc">分别调整电脑端与手机/窄屏阅读页的导航栏、设置栏位置与排布</p>
        </header>

        <div class="st-rl-dev-bar">
            <div class="st-seg st-rl-dev-tabs" role="tablist" aria-label="选择设备端">
                <button type="button" role="tab" data-rl-tab="pc">
                    <i class="fa-solid fa-desktop" aria-hidden="true"></i>
                    <span>电脑端</span>
                    ${t?``:`<span class="st-set-badge-now">当前</span>`}
                </button>
                <button type="button" role="tab" data-rl-tab="mob">
                    <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
                    <span>手机 / 窄屏端</span>
                    ${t?`<span class="st-set-badge-now">当前</span>`:``}
                </button>
            </div>
            <span class="st-rl-dev-hint"></span>
        </div>

        <div class="st-rl-pane st-rl-pane-pc">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">布局方式</span>
                        <span class="st-set-row-s">上下阅读栏将返回、头像详情与设置项置顶，消息顶/底小按钮置于输入框上方；侧边双栏保持经典磁吸</span>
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
                            <div class="st-pc-sheld" style="left:${s};width:${c}" aria-hidden="true">
                                <div class="st-phone-chat is-desktop">
                                    <div class="st-phone-bubble is-user">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                    <div class="st-phone-bubble is-char">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
                                    <div class="st-phone-bubble is-char">
                                        <span class="st-phone-line"></span>
                                        <span class="st-phone-line is-short"></span>
                                    </div>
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
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳转）</span>
                        </div>
                        <div class="st-phone-sec-body st-pc-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="pc-set">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">设置栏（预设 / API / 世界书等）</span>
                        </div>
                        <div class="st-phone-sec-body st-pc-set-body"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="st-rl-pane st-rl-pane-mob">
            <div class="st-set-group-list st-rl-mode-bar">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">布局方式</span>
                        <span class="st-set-row-s">上下阅读栏支持单击空白与上下滑动显隐；侧边双栏使用经典贴边按钮</span>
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
                <label class="st-set-row st-set-check-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">双击聊天区展开工具栏</span>
                        <span class="st-set-row-s">收起时双击聊天空白处即可快速展开</span>
                    </div>
                    <input type="checkbox" class="st-set-mob-dbltap">
                </label>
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
                                <div class="st-phone-bubble is-user">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                                <div class="st-phone-bubble is-char">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
                                <div class="st-phone-bubble is-char">
                                    <span class="st-phone-line"></span>
                                    <span class="st-phone-line is-short"></span>
                                </div>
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
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>贴边按钮 / 导航栏</span>
                        <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                    </div>
                    <div class="st-phone-sim-status st-mob-sim-status"></div>
                    <div class="st-phone-sim-tip">可点击预览中的按钮或屏幕测试展开/收起</div>
                </div>

                <div class="st-phone-ctrl-col">
                    <div class="st-phone-sec" data-sec="ear">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">贴边按钮（收起时显示）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-ear-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="mob-nav">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳转）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-nav-body"></div>
                    </div>
                    <div class="st-phone-sec" data-sec="mob-set">
                        <div class="st-phone-sec-head">
                            <span class="st-phone-sec-title">设置栏（预设 / API / 世界书等）</span>
                        </div>
                        <div class="st-phone-sec-body st-phone-set-body"></div>
                    </div>
                </div>
            </div>
            </div>
        </div>

        <div class="st-rl-order-section">
            <div class="st-set-row st-rl-theme-src-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">阅读栏配色来源</span>
                    <span class="st-set-row-s">选择阅读页顶栏与按钮跟随插件主题，或跟随酒馆当前主题</span>
                </div>
                <div class="st-seg">
                    <button type="button" data-rl-theme-src="plugin">插件主题</button>
                    <button type="button" data-rl-theme-src="tavern">酒馆主题</button>
                </div>
            </div>
            <div class="st-rl-order-head">
                <div class="st-rl-order-head-info">
                    <span class="st-set-row-t">设置项排序与折叠</span>
                    <span class="st-set-row-s">同时适用于上下阅读栏与侧边双栏，拖动或点击箭头即可调整顺序</span>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-rl-order-reset">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认排序
                </button>
            </div>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">阅读划词工具栏</span>
                    <span class="st-set-row-s">选中正文片段时显示编辑、高亮、笔记、搜词、引用与复制浮窗</span>
                </div>
                <input type="checkbox" class="st-set-rl-sel-toolbar">
            </label>
            <label class="st-set-row st-set-check-row st-rl-fold-toggle-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">折叠低频设置项到「更多」</span>
                    <span class="st-set-row-s">主栏仅保留常用项，其余设置与第三方顶栏入口收纳进「更多」弹层</span>
                </div>
                <input type="checkbox" class="st-set-rl-fold-enabled">
            </label>
            <div class="st-rl-order-list" role="list" aria-label="阅读页设置项顺序"></div>
        </div>`;let u=e.querySelector(`.st-rl-dev-hint`),d=e.querySelector(`.st-rl-pane-pc`),f=e.querySelector(`.st-rl-pane-mob`),p=e.querySelector(`.st-rl-pc-single-wrap`),m=e.querySelector(`.st-pc-editor`),h=e.querySelector(`.st-rl-mob-single-wrap`),g=e.querySelector(`.st-rl-mob-dual-wrap`),_=e.querySelector(`.st-set-rl-sel-toolbar`),v=e.querySelector(`.st-set-rl-fold-enabled`),y=e.querySelector(`.st-rl-order-list`),b=e.querySelector(`.st-pc-nav-body`),x=e.querySelector(`.st-pc-set-body`),S=e.querySelector(`.st-pc-nav`),C=e.querySelector(`.st-pc-set`),w=e.querySelector(`.st-pc-sim-status`),T=e.querySelector(`.st-set-mob-dbltap`),E=e.querySelector(`.st-phone-ear-body`),te=e.querySelector(`.st-phone-nav-body`),D=e.querySelector(`.st-phone-set-body`),O=e.querySelector(`.st-phone-ear`),k=e.querySelector(`.st-mob-nav`),A=e.querySelector(`.st-mob-set`),ie=e.querySelector(`.st-mob-sim-status`),ae=e.querySelector(`.st-phone-sim-tip`),ce=e.querySelector(`.st-phone-screen`),le=Array.from({length:o},(e,t)=>`<span class="st-phone-set-dot${t===o-1?` is-gear`:``}"></span>`).join(``);C&&(C.innerHTML=le),A&&(A.innerHTML=le);let j=()=>{let t=F();for(let t of e.querySelectorAll(`[data-rl-tab]`)){let e=t.dataset.rlTab===n;t.classList.toggle(`is-active`,e),t.setAttribute(`aria-selected`,e?`true`:`false`)}if(d&&(d.hidden=n!==`pc`),f&&(f.hidden=n!==`mob`),u){let e=t.pcReadLayoutMode===`single`?`single`:`dual`,r=t.mobReadLayoutMode===`dual`?`dual`:`single`;u.textContent=n===`pc`?e===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白即可显隐`:`宽屏时双栏常驻显示，窗口较窄时自动收起`:r===`single`?`顶部显示头像详情与设置项，输入框上方提供消息顶/底小按钮，单击空白或上下滑动显隐`:`手机或窄屏默认收起为贴边按钮，点击即可展开`}let a=t.pcReadLayoutMode===`single`,s=t.mobReadLayoutMode!==`dual`,c=t.readChromeThemeSource===`tavern`?`tavern`:`plugin`;for(let t of e.querySelectorAll(`[data-rl-theme-src]`))t.classList.toggle(`is-active`,t.dataset.rlThemeSrc===c);for(let t of e.querySelectorAll(`[data-rl-mode-dev]`)){let e=t.dataset.rlModeDev===`pc`?a?`single`:`dual`:s?`single`:`dual`;t.classList.toggle(`is-active`,t.dataset.rlMode===e)}p&&(p.hidden=!a),m&&(m.hidden=a),h&&(h.hidden=!s),g&&(g.hidden=s);let _=ee(t,oe,{navCount:5,setCount:o}),{width:v,height:y}=_.viewport;S&&(S.dataset.dir=_.nav.dir,S.style.left=L(_.nav.x,v),S.style.top=L(_.nav.y,y),S.style.width=L(_.nav.w,v),S.style.height=L(_.nav.h,y)),C&&(C.dataset.dir=_.set.dir,C.style.left=L(_.set.x,v),C.style.top=L(_.set.y,y),C.style.width=L(_.set.w,v),C.style.height=L(_.set.h,y)),w&&(w.classList.toggle(`is-adjusted`,_.adjusted),w.innerHTML=_.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${l(_.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`);let b=i(t,ne,{navCount:6,setCount:o}),{width:x,height:T}=b.viewport,E=r===`collapsed`;for(let t of e.querySelectorAll(`[data-sim-mode]`))t.classList.toggle(`is-active`,t.dataset.simMode===r);if(ce?.classList.toggle(`is-sim-collapsed`,E),O&&(O.hidden=!E,O.dataset.edgeSide=b.ear.side,O.style.left=L(b.ear.x,x),O.style.top=L(b.ear.y,T),O.style.width=L(b.ear.w,x),O.style.height=L(b.ear.h,T)),k&&(k.hidden=E,k.dataset.dir=b.nav.dir,k.style.left=L(b.nav.x,x),k.style.top=L(b.nav.y,T),k.style.width=L(b.nav.w,x),k.style.height=L(b.nav.h,T)),A&&(A.hidden=E,A.dataset.dir=b.set.dir,A.style.left=L(b.set.x,x),A.style.top=L(b.set.y,T),A.style.width=L(b.set.w,x),A.style.height=L(b.set.h,T)),ie){if(E){ie.classList.remove(`is-adjusted`);let e=lr[b.ear.side]||`右侧`;ie.innerHTML=`<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> 收起态：贴边按钮位于${e}（${b.ear.offset}%）`}else ie.classList.toggle(`is-adjusted`,b.adjusted),ie.innerHTML=b.adjusted?`<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${l(b.conflictNote)}`:`<i class="fa-solid fa-check" aria-hidden="true"></i> 布局正常，无重叠`}ae&&(ae.textContent=E?t.mobReadDoubleTap?`点击贴边按钮或双击屏幕可预览展开`:`点击贴边按钮可预览展开`:`点击空白处或收起按钮可预览收起`)},M=()=>{let e=F();_&&(_.checked=e.readSelectionToolbar!==!1),p&&(p.innerHTML=sr(`pc`,e)),h&&(h.innerHTML=sr(`mob`,e)),v&&(v.checked=e.readSetFoldEnabled!==!1),y&&(y.innerHTML=cr(e)),b&&(b.innerHTML=ur(`pc`,`nav`,ut(e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,`right`))),x&&(x.innerHTML=ur(`pc`,`set`,ut(e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,`right`))),T&&(T.checked=!!e.mobReadDoubleTap),E&&(E.innerHTML=dr(e)),te&&(te.innerHTML=ur(`mob`,`nav`,ut(e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,`right`))),D&&(D.innerHTML=ur(`mob`,`set`,ut(e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,`right`))),j()};if(M(),T?.addEventListener(`change`,()=>{P(`mobReadDoubleTap`,T.checked),j()}),_?.addEventListener(`change`,()=>{P(`readSelectionToolbar`,_.checked)}),v?.addEventListener(`change`,()=>{P(`readSetFoldEnabled`,v.checked),M()}),e.addEventListener(`change`,t=>{let n=t.target instanceof HTMLInputElement?t.target:null;if(n){if(n.classList.contains(`st-set-rl-autohide`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;P(e===`pc`?`pcReadAutoHide`:`mobReadAutoHide`,n.checked)}else if(n.classList.contains(`st-set-rl-scrollup`)){let e=n.dataset.rlSingleDev===`pc`?`pc`:`mob`;P(e===`pc`?`pcReadScrollUpReveal`:`mobReadScrollUpReveal`,n.checked)}else if(n.classList.contains(`st-set-rl-twostep`)){P(`readExitTwoStep`,n.checked);for(let t of e.querySelectorAll(`.st-set-rl-twostep`))t!==n&&(t.checked=n.checked)}}}),y){let e=null,t=()=>{if(!e)return;e.item.classList.remove(`is-dragging`),y.classList.remove(`is-reordering`);let t=[...y.querySelectorAll(`.st-rl-order-item`)].map(e=>e.dataset.orderId).filter(Boolean);e=null,t.length>0&&(P(`readSetOrder`,t),M())};y.addEventListener(`pointerdown`,t=>{let n=t.target instanceof Element?t.target.closest(`.st-rl-order-drag`):null;if(!n)return;let r=n.closest(`.st-rl-order-item`);if(r instanceof HTMLElement){t.preventDefault(),e={item:r,pointerId:t.pointerId},r.classList.add(`is-dragging`),y.classList.add(`is-reordering`);try{n.setPointerCapture?.(t.pointerId)}catch{}}}),y.addEventListener(`pointermove`,t=>{if(!e||t.pointerId!==e.pointerId)return;let n=[...y.querySelectorAll(`.st-rl-order-item:not(.is-dragging)`)],r=!1;for(let i of n){let n=i.getBoundingClientRect();if(t.clientY<n.top+n.height/2){y.insertBefore(e.item,i),r=!0;break}}r||y.appendChild(e.item)}),y.addEventListener(`pointerup`,n=>{e&&n.pointerId===e.pointerId&&t()}),y.addEventListener(`pointercancel`,n=>{e&&n.pointerId===e.pointerId&&t()})}e.addEventListener(`click`,e=>{let t=e.target instanceof HTMLElement?e.target:null;if(!t)return;let i=t.closest(`[data-rl-mode-dev]`);if(i){let e=i.dataset.rlModeDev===`pc`?`pc`:`mob`,t=i.dataset.rlMode===`single`?`single`:`dual`;P(e===`pc`?`pcReadLayoutMode`:`mobReadLayoutMode`,t),M();return}let a=t.closest(`[data-rl-single-pos]`);if(a){let e=a.dataset.rlSingleDev===`pc`?`pc`:`mob`,t=a.dataset.rlSinglePos;P(e===`pc`?`pcReadSinglePos`:`mobReadSinglePos`,t),M();return}let o=t.closest(`[data-rl-blank-tap]`);if(o){P(`readBlankTapMode`,o.dataset.rlBlankTap),M();return}let s=t.closest(`[data-rl-idle-sec]`);if(s){let e=s.dataset.rlIdleDev===`pc`?`pc`:`mob`;P(e===`pc`?`pcReadIdleHideSec`:`mobReadIdleHideSec`,Number(s.dataset.rlIdleSec)),M();return}let c=t.closest(`[data-rl-theme-src]`);if(c){P(`readChromeThemeSource`,c.dataset.rlThemeSrc),M();return}if(t.closest(`.st-rl-order-reset`)){P(`readSetOrder`,[...se]),P(`readSetFolded`,[...ue]),P(`readSetFoldEnabled`,et.readSetFoldEnabled),M();return}let l=t.closest(`[data-order-move]`);if(l){let e=l.dataset.orderId,t=l.dataset.orderMove,n=ct(F().readSetOrder),r=n.indexOf(e),i=t===`up`?r-1:r+1;if(r>=0&&i>=0&&i<n.length){let[e]=n.splice(r,1);n.splice(i,0,e),P(`readSetOrder`,n),M()}return}let u=t.closest(`[data-order-fold]`);if(u){let e=u.dataset.orderFold,t=new Set(re(F().readSetFolded));t.has(e)?t.delete(e):t.add(e),P(`readSetFolded`,[...t]),M();return}let d=t.closest(`[data-rl-tab]`);if(d){n=d.dataset.rlTab===`mob`?`mob`:`pc`,j();return}let f=t.closest(`[data-sim-mode]`);if(f){r=f.dataset.simMode===`collapsed`?`collapsed`:`expanded`,j();return}if(t.closest(`.st-phone-ear`)){r=`expanded`,j();return}if(t.closest(`.st-phone-nav-chip.is-collapse`)){r=`collapsed`,j();return}if(t.closest(`.st-phone-reset-btn`)){let e=n===`pc`?or:ar;for(let t of e)P(t,et[t]);M();return}let p=t.closest(`[data-mob-tab-side]`);if(p){P(`mobReadTabSide`,p.dataset.mobTabSide),r=`collapsed`,M();return}let m=t.closest(`[data-mob-tab-preset]`);if(m){let e=Number(m.dataset.mobTabPreset);P(`mobReadTabOffset`,e),r=`collapsed`,M();return}let h=t.closest(`[data-rl-bar]`);if(h){let e=h.dataset.rlDev===`pc`?`pc`:`mob`,t=h.dataset.rlBar===`nav`,n=e===`pc`?`pcRead`:`mobRead`,i=t?`Nav`:`Set`,a=`${n}${i}Dir`,o=`${n}${i}V`,s=`${n}${i}H`,c=t?`left`:`right`;if(h.dataset.rlDir){let e=h.dataset.rlDir,t=F(),n=ut(e,t[o],t[s],c);P(a,n.dir),P(o,n.v),P(s,n.hAlign)}else h.dataset.rlV?P(o,h.dataset.rlV):h.dataset.rlH&&P(s,h.dataset.rlH);e===`mob`&&(r=`expanded`),M()}}),e.addEventListener(`input`,t=>{let n=t.target instanceof HTMLInputElement&&t.target.classList.contains(`st-mob-tab-offset`)?t.target:null;if(!n)return;let i=Number(n.value);P(`mobReadTabOffset`,i);let a=e.querySelector(`.st-mob-tab-offset-val`);a&&(a.textContent=`${i}%`);for(let t of e.querySelectorAll(`[data-mob-tab-preset]`))t.classList.toggle(`is-active`,Math.abs(i-Number(t.dataset.mobTabPreset))<=2);r=`collapsed`,j()}),ce?.addEventListener(`click`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||r===`expanded`&&(r=`collapsed`,j())}),ce?.addEventListener(`dblclick`,e=>{e.target.closest(`.st-phone-ear, .st-phone-nav, .st-phone-set`)||F().mobReadDoubleTap&&r===`collapsed`&&(r=`expanded`,j())})}function ti(e,{onSkinChange:t,onRerender:n,onClearLocalCache:i}={}){if(!e)return;let a=F(),o=window.innerWidth<=768,s=lt(),c=k(a.skin),u=st(c,a.skinOptions?.[c.id]),d=Array.isArray(c.controls)&&c.controls.length>0,f=d&&ir(c,a.skinOptions?.[c.id]),p=!!c?.capabilities?.reader,m=a.skinScope===`shell`?`shell`:`all`,h=a.wsLayoutMode===`paged`?`paged`:`scroll`,g=a.mobHubLayout===`list`?`list`:`grid`,_=a.shelfMobToolbarMode===`button`||a.shelfMobToolbarMode===`fixed`?a.shelfMobToolbarMode:`scroll`,y=c?.description||`跟随酒馆当前主题与自定义样式`,b=c?.label||`当前主题`,ee=c?.optionsTitle||`${b}选项`;e.innerHTML=`
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与主题</h3>
                    </div>
                    <p class="st-set-card-desc">选择书架与界面外观，部分主题支持自定义配色或同步至聊天页</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row st-skin-ctrl-stack">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">界面主题</span>
                            <span class="st-set-row-s">${l(y)}</span>
                        </div>
                        <div class="st-skin-grid" role="group" aria-label="选择界面主题">
                            ${nr(s,c.id,a.skinOptions)}
                        </div>
                    </div>
                    ${p?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">${l(b)}生效范围</span>
                            <span class="st-set-row-s">选择仅应用于书架与设置页，或同时应用于聊天页</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${m===`shell`?` class="is-active"`:``}>仅书架</button>
                            <button type="button" data-skin-scope="all"${m===`all`?` class="is-active"`:``}>全部界面</button>
                        </div>
                    </div>`:``}
                    ${d?`<div class="st-skin-opts-box">
                        <div class="st-skin-opts-head">
                            <span class="st-skin-opts-title">${l(ee)}</span>
                            ${f?`<button type="button" class="st-btn st-btn-ghost st-skin-opts-reset">
                                           <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认
                                       </button>`:``}
                        </div>
                        <div class="st-set-group-list">
                            ${c.controls.map(e=>rr(e,u)).join(``)}
                        </div>
                    </div>`:``}
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">同步当前主题的边栏样式与图标</span>
                            <span class="st-set-row-s">保留当前酒馆主题的边栏外观与自定义图标</span>
                        </div>
                        <input type="checkbox" class="st-set-sync-theme-chrome"${a.syncThemeChrome===!1?``:` checked`}>
                    </label>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-table-columns" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">设置页与导航</h3>
                    </div>
                    <p class="st-set-card-desc">调整设置页浏览方式与手机端底栏菜单样式</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">设置页浏览方式</span>
                            <span class="st-set-row-s">选择整页滚动浏览，或每次仅显示一个分组</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${h===`scroll`?` class="is-active"`:``}>平铺滚动</button>
                            <button type="button" data-ws-layout="paged"${h===`paged`?` class="is-active"`:``}>分页浏览</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示设置收藏栏</span>
                            <span class="st-set-row-s">在导航栏与设置页顶部显示「收藏」入口，集中访问常用设置与快捷工具</span>
                        </div>
                        <input type="checkbox" class="st-set-ws-favorites"${a.showWorkspaceFavorites===!1?``:` checked`}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端打开收藏页默认展开目录</span>
                            <span class="st-set-row-s">在手机端进入设置收藏页时自动展开左侧目录栏</span>
                        </div>
                        <input type="checkbox" class="st-set-mob-fav-auto-sub"${a.mobWsFavAutoOpenSub===!1?``:` checked`}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端打开设置页默认展开目录</span>
                            <span class="st-set-row-s">在手机端进入其他设置页时自动展开左侧大纲目录栏</span>
                        </div>
                        <input type="checkbox" class="st-set-mob-ws-auto-sub"${a.mobWsSettingsAutoOpenSub?` checked`:``}>
                    </label>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端「酒馆」菜单样式</span>
                            <span class="st-set-row-s">选择底栏「酒馆」按钮展开后的排布方式</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-hub="grid"${g===`grid`?` class="is-active"`:``}>网格图标</button>
                            <button type="button" data-mob-hub="list"${g===`list`?` class="is-active"`:``}>纵向列表</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">角色卡书架</h3>
                    </div>
                    <p class="st-set-card-desc">自定义书架默认视图、卡片大小与显示内容</p>
                </header>
                <div class="st-set-subhead">视图与卡片大小</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认视图</span>
                            <span class="st-set-row-s">可在书架右上角随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-view="cover"${a.view===`cover`?` class="is-active"`:``}>封面墙</button>
                            <button type="button" data-view="grid"${a.view===`grid`?` class="is-active"`:``}>详情网格</button>
                            <button type="button" data-view="list"${a.view===`list`?` class="is-active"`:``}>列表</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                电脑端卡片宽度
                                ${o?``:`<span class="st-set-badge-now">当前设备</span>`}
                            </span>
                            <span class="st-set-row-s">宽屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-pc" min="124" max="260" step="4" value="${a.cardWidthDesktop}">
                            <span class="st-set-range-val st-val-pc">${a.cardWidthDesktop}px</span>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                手机端卡片宽度
                                ${o?`<span class="st-set-badge-now">当前设备</span>`:``}
                            </span>
                            <span class="st-set-row-s">手机与窄屏下封面墙每张卡片的最小宽度</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-width-mob" min="86" max="186" step="4" value="${a.cardWidthMobile}">
                            <span class="st-set-range-val st-val-mob">${a.cardWidthMobile}px</span>
                        </div>
                    </div>
                </div>

                <div class="st-set-subhead">点击与显示</div>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">点击角色卡</span>
                            <span class="st-set-row-s">选择点击卡片时直接进入对话，或先查看存档与详情</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-click="open"${a.clickAction===`open`?` class="is-active"`:``}>直接进入对话</button>
                            <button type="button" data-click="detail"${a.clickAction===`detail`?` class="is-active"`:``}>打开详情与存档</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端工具栏</span>
                            <span class="st-set-row-s">下滑找卡时自动收起操作与标签栏，留出更大视野</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-toolbar="scroll"${_===`scroll`?` class="is-active"`:``}>下滑隐藏</button>
                            <button type="button" data-mob-toolbar="button"${_===`button`?` class="is-active"`:``}>按键收起</button>
                            <button type="button" data-mob-toolbar="fixed"${_===`fixed`?` class="is-active"`:``}>始终显示</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示角色标签</span>
                            <span class="st-set-row-s">在书架卡片上显示角色绑定的标签</span>
                        </div>
                        <input type="checkbox" class="st-set-badge"${a.showBadge?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示最近阅读时间</span>
                            <span class="st-set-row-s">在卡片底部显示上次聊天时间</span>
                        </div>
                        <input type="checkbox" class="st-set-time"${a.showTime?` checked`:``}>
                    </label>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-atlas" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">世界书</h3>
                    </div>
                    <p class="st-set-card-desc">设置世界书书库与编辑器的默认显示方式</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">书库默认视图</span>
                            <span class="st-set-row-s">可在世界书顶栏随时切换</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-wiview="grid"${a.wiBookView===`list`?``:` class="is-active"`}>卡片网格</button>
                            <button type="button" data-wiview="list"${a.wiBookView===`list`?` class="is-active"`:``}>紧凑列表</button>
                        </div>
                    </div>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认隐藏角色绑定世界书</span>
                            <span class="st-set-row-s">打开书库时优先显示未绑定角色的独立世界书</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-hide-bound"${a.wiHideBound?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">按注入位置分组显示条目</span>
                            <span class="st-set-row-s">按条目在提示词中的注入位置分类显示</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-group-pos"${a.wiGroupByPos?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认展开长条目正文</span>
                            <span class="st-set-row-s">打开长条目时直接显示完整正文</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-expand-default"${a.wiExpandContentByDefault?` checked`:``}>
                    </label>
                </div>
            </section>

            <section class="st-set-card st-set-reader-layout-card st-set-mob-layout-card"></section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                    <p class="st-set-card-desc">默认关闭，按需开启进阶或兼容实验项</p>
                </header>
                <div class="st-set-group-list">
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                自动整理扩展悬浮按钮
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">将其他扩展的悬浮按钮整齐停靠在阅读页边缘，避免遮挡内容</span>
                        </div>
                        <input type="checkbox" class="st-set-manage-floats"${a.manageFloatingWidgets?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                极速批量导入
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">大幅加快大批量导入角色卡的速度</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-batch-importer"${a.experimentalBatchImporter?` checked`:``}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                更好的模糊
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">用轻量预模糊替代酒馆原生实时模糊，显著降低聊天滚动与生成时的卡顿</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-fast-blur"${a.experimentalFastBlur?` checked`:``}>
                    </label>
                    ${a.experimentalFastBlur?`<div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">聊天区模糊强度</span>
                            <span class="st-set-row-s">调节聊天窗口背后的壁纸模糊柔和度，开启酒馆「禁用模糊效果」时同样生效</span>
                        </div>
                        <div class="st-set-range-wrap">
                            <input type="range" class="st-set-fast-blur-strength" min="2" max="28" step="1" value="${v(a.fastBlurStrength)}">
                            <span class="st-set-range-val st-val-fast-blur">${v(a.fastBlurStrength)}px</span>
                        </div>
                    </div>`:``}
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`,ei(e.querySelector(`.st-set-reader-layout-card`),o);let C=e.querySelector(`.st-set-upd-card`),w=e=>{if(!C||!C.isConnected)return;let t=e||r(),n=`v${String(t.localVersion||`0.5.1`).replace(/^v/i,``)}`,a=t.status===`checking`?`正在检查更新…`:t.hasUpdate?`发现新版本 ${t.remoteVersion===`新提交`?`（最新版）`:`v${String(t.remoteVersion).replace(/^v/i,``)}`}`:t.status===`latest`?`当前已是最新版本`:t.status===`error`?t.error||`检查更新失败，请稍后重试`:`定期自动检查更新`,o=an(),s=rn(o.bytes),c=o.count>0?`保存游玩时长、字数统计、分组折叠记忆等本机缓存数据`:`当前浏览器暂无本机缓存数据`;C.innerHTML=`
            <header class="st-set-card-head">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">版本与同步</h3>
                </div>
                <p class="st-set-card-desc">界面设置与世界书分组会随酒馆配置自动跨设备同步</p>
            </header>
            <div class="st-set-group-list">
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            BetterTavern UI · ${l(n)}
                            ${t.hasUpdate?`<span class="st-set-badge-now">有新版本</span>`:``}
                        </span>
                        <span class="st-set-row-s">${l(a)}</span>
                    </div>
                    <div class="st-set-upd-acts">
                        <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${t.status===`checking`?` disabled`:``}>
                            <i class="fa-solid ${t.status===`checking`?`fa-spinner fa-spin`:`fa-rotate`}"></i>
                            ${t.status===`checking`?`检查中…`:`检查更新`}
                        </button>
                        ${t.hasUpdate?`<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                       <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                                   </button>`:``}
                    </div>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            浏览器本地缓存
                            <span class="st-set-storage-pill">${l(s)}</span>
                        </span>
                        <span class="st-set-row-s">${l(c)}</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-clear-cache"${o.count===0?` disabled`:``}>清除缓存</button>
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">恢复默认设置</span>
                        <span class="st-set-row-s">将本插件的所有界面设置重置为默认值</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认</button>
                </div>
            </div>`,C.querySelector(`.st-set-check-upd`)?.addEventListener(`click`,()=>{x({force:!0}).then(e=>{e?.throttled&&globalThis.toastr?.info?.(`刚刚已检查过更新，请稍后再试`)})}),C.querySelector(`.st-set-do-upd`)?.addEventListener(`click`,()=>{S()}),C.querySelector(`.st-set-clear-cache`)?.addEventListener(`click`,()=>{let e=an();e.count===0?w(r()):un({title:`清除浏览器本地缓存`,lead:`确定要清除本插件在当前浏览器中保存的本地缓存吗？当前占用约 ${rn(e.bytes)}，清除后将清空以下内容：`,items:[`角色卡游玩时长与聊天字数统计缓存（游玩时长将归零，字数会在重新查看存档时自动统计）`,`设置页与书架折叠记忆、阅读提示已读记录与更新检查缓存`,`本机界面设置加速缓存`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及已同步的界面设置。`,confirmLabel:`确认清除`,onConfirm:()=>{on({onAfterClear:i}),w(r()),globalThis.toastr?.success?.(`已清除浏览器本地缓存`)}})}),C.querySelector(`.st-set-reset`)?.addEventListener(`click`,()=>{un({title:`恢复默认设置`,lead:`确定要将本插件的所有界面设置恢复为默认值吗？此操作无法撤销，将重置以下内容：`,items:[`外观主题、自定义配色与生效范围（若启用了内置阅读页主题，将还原回原酒馆主题）`,`书架视图、卡片宽度、点击行为与世界书默认选项`,`电脑端与手机端阅读页工具栏布局、贴边按钮位置与全部实验性功能开关`],safeNote:`不会删除角色卡、聊天记录、世界书、世界书分组及游玩统计。`,confirmLabel:`确认恢复默认`,onConfirm:()=>{let e=F().prevNativeTheme;ie(),E({prevNativeTheme:e}),globalThis.toastr?.success?.(`已恢复默认设置`)}})})};w(r());let T=()=>{ti(e,{onSkinChange:t,onRerender:n,onClearLocalCache:i}),n?.()};typeof e._btuUnsubUpdater==`function`&&(e._btuUnsubUpdater(),e._btuUnsubUpdater=null),e._btuUnsubUpdater=ot(t=>{!e.isConnected||!C?.isConnected?(e._btuUnsubUpdater?.(),e._btuUnsubUpdater=null):w(t)});let E=({prevNativeTheme:e=``}={})=>{nt({syncNative:!0,prevNativeTheme:e,onThemeReady:()=>t?.()}),t?.(),T()};for(let t of e.querySelectorAll(`[data-skin]`))t.addEventListener(`click`,()=>{P(`skin`,t.dataset.skin),E()});for(let t of e.querySelectorAll(`[data-skin-scope]`))t.addEventListener(`click`,()=>{P(`skinScope`,t.dataset.skinScope),E()});if(d){let n=new Map(c.controls.map(e=>[e.key,e])),r=t=>{let n=tr(c,t),r=e.querySelector(`.st-skin-card[data-skin='${c.id}'] .st-skin-preview`);r instanceof HTMLElement&&(r.style.setProperty(`--pv-bg`,n.bg||`#232630`),r.style.setProperty(`--pv-card`,n.card||`#ffffff`),r.style.setProperty(`--pv-accent`,n.accent||`#4e94ff`))};for(let r of e.querySelectorAll(`[data-skin-swatch-key]`))r.addEventListener(`click`,()=>{let e=r.dataset.skinSwatchKey,i=r.dataset.skinSwatchId,a=n.get(e)?.items?.find(e=>e.id===i);if(!a)return;let o=a.patch&&typeof a.patch==`object`?{[e]:a.id,...a.patch}:{[e]:a.id};rt(c.id,o),N(c.id),t?.(),T()});for(let r of e.querySelectorAll(`[data-skin-seg-key]`))r.addEventListener(`click`,()=>{let e=r.dataset.skinSegKey,i=r.dataset.skinSegVal,a=n.get(e),o=typeof a?.onChangePatch==`function`?a.onChangePatch(i,u):null;rt(c.id,{[e]:i,...o||null}),a?.syncNative&&c.capabilities?.reader?E():(N(c.id),t?.(),T())});for(let i of e.querySelectorAll(`.st-skin-color-input`)){let a=i.dataset.skinColorKey,o=n.get(a),s=e.querySelector(`[data-skin-color-hex='${a}']`),l=e=>{let t=typeof o?.onChangePatch==`function`?o.onChangePatch(e,A(c.id)):null;return{[a]:e,...t||null}};i.addEventListener(`input`,()=>{let t=String(i.value||``).toLowerCase();s&&(s.textContent=t.toUpperCase());let n=l(t),a=st(c,{...A(c.id),...n});N(c.id,a),r(a);for(let t of e.querySelectorAll(`.st-skin-swatch.is-active`))n.preset&&t.dataset.skinSwatchId!==n.preset&&(t.classList.remove(`is-active`),t.setAttribute(`aria-pressed`,`false`))}),i.addEventListener(`change`,()=>{let e=String(i.value||``).toLowerCase();rt(c.id,l(e)),N(c.id),t?.(),T()})}for(let n of e.querySelectorAll(`.st-skin-range-input`)){let i=n.dataset.skinRangeKey,a=n.dataset.skinRangeUnit||``,o=e.querySelector(`[data-skin-range-val='${i}']`);n.addEventListener(`input`,()=>{let e=Number(n.value);o&&(o.textContent=`${e}${a}`);let t=st(c,{...A(c.id),[i]:e});N(c.id,t),r(t)}),n.addEventListener(`change`,()=>{rt(c.id,{[i]:Number(n.value)}),N(c.id),t?.()})}for(let n of e.querySelectorAll(`.st-skin-toggle-input`))n.addEventListener(`change`,()=>{let e=n.dataset.skinToggleKey;rt(c.id,{[e]:n.checked}),N(c.id),t?.()});e.querySelector(`.st-skin-opts-reset`)?.addEventListener(`click`,()=>{ae(c.id),c.capabilities?.reader?E():(N(c.id),t?.(),T())})}for(let t of e.querySelectorAll(`[data-view]`))t.addEventListener(`click`,()=>{P(`view`,t.dataset.view),T()});for(let t of e.querySelectorAll(`[data-click]`))t.addEventListener(`click`,()=>{P(`clickAction`,t.dataset.click),T()});for(let t of e.querySelectorAll(`[data-mob-toolbar]`))t.addEventListener(`click`,()=>{P(`shelfMobToolbarMode`,t.dataset.mobToolbar),T()});for(let t of e.querySelectorAll(`[data-wiview]`))t.addEventListener(`click`,()=>{P(`wiBookView`,t.dataset.wiview),T()});for(let t of e.querySelectorAll(`[data-ws-layout]`))t.addEventListener(`click`,()=>{P(`wsLayoutMode`,t.dataset.wsLayout),T()});for(let t of e.querySelectorAll(`[data-mob-hub]`))t.addEventListener(`click`,()=>{P(`mobHubLayout`,t.dataset.mobHub),T()});let te=e.querySelector(`.st-set-width-pc`),D=e.querySelector(`.st-val-pc`);te?.addEventListener(`input`,()=>{let e=Number(te.value);D.textContent=`${e}px`,P(`cardWidthDesktop`,e)});let ne=e.querySelector(`.st-set-width-mob`),O=e.querySelector(`.st-val-mob`);ne?.addEventListener(`input`,()=>{let e=Number(ne.value);O.textContent=`${e}px`,P(`cardWidthMobile`,e)}),e.querySelector(`.st-set-ws-favorites`)?.addEventListener(`change`,e=>P(`showWorkspaceFavorites`,e.target.checked)),e.querySelector(`.st-set-mob-fav-auto-sub`)?.addEventListener(`change`,e=>P(`mobWsFavAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-mob-ws-auto-sub`)?.addEventListener(`change`,e=>P(`mobWsSettingsAutoOpenSub`,e.target.checked)),e.querySelector(`.st-set-sync-theme-chrome`)?.addEventListener(`change`,e=>P(`syncThemeChrome`,e.target.checked)),e.querySelector(`.st-set-badge`)?.addEventListener(`change`,e=>P(`showBadge`,e.target.checked)),e.querySelector(`.st-set-time`)?.addEventListener(`change`,e=>P(`showTime`,e.target.checked)),e.querySelector(`.st-set-wi-hide-bound`)?.addEventListener(`change`,e=>P(`wiHideBound`,e.target.checked)),e.querySelector(`.st-set-wi-group-pos`)?.addEventListener(`change`,e=>P(`wiGroupByPos`,e.target.checked)),e.querySelector(`.st-set-wi-expand-default`)?.addEventListener(`change`,e=>P(`wiExpandContentByDefault`,e.target.checked)),e.querySelector(`.st-set-manage-floats`)?.addEventListener(`change`,e=>P(`manageFloatingWidgets`,e.target.checked)),e.querySelector(`.st-set-exp-batch-importer`)?.addEventListener(`change`,e=>P(`experimentalBatchImporter`,e.target.checked)),e.querySelector(`.st-set-exp-fast-blur`)?.addEventListener(`change`,e=>{P(`experimentalFastBlur`,e.target.checked),T()});let re=e.querySelector(`.st-set-fast-blur-strength`),oe=e.querySelector(`.st-val-fast-blur`);re?.addEventListener(`input`,()=>{let e=v(re.value);oe&&(oe.textContent=`${e}px`),j({enabled:!0,radius:e})}),re?.addEventListener(`change`,()=>{P(`fastBlurStrength`,v(re.value))})}var ni=`st-workspace`,ri=`better-tavern-ui:ws-drawer-collapsed:v1`,ii={"st-ws-favorites":{title:`收藏`,icon:`fa-solid fa-star`,mode:`favorites`},worldinfo:{title:`世界书`,icon:`fa-solid fa-book-atlas`,mode:`custom-wi`},"ai-config-button":{title:`AI 响应配置`,icon:`fa-solid fa-sliders`,mode:`ai-config`},"sys-settings-button":{title:`API 连接`,icon:`fa-solid fa-plug`,mode:`generic`},"advanced-formatting-button":{title:`AI 回复格式化`,icon:`fa-solid fa-font`,mode:`formatting`},"user-settings-button":{title:`用户设置`,icon:`fa-solid fa-user-cog`,mode:`user-settings`},"backgrounds-button":{title:`背景图片`,icon:`fa-solid fa-panorama`,mode:`generic`},"extensions-settings-button":{title:`扩展程序`,icon:`fa-solid fa-cubes`,mode:`extensions`},"persona-management-button":{title:`用户设定`,icon:`fa-solid fa-face-smile`,mode:`generic`},rightNavHolder:{title:`角色管理`,icon:`fa-solid fa-address-card`,mode:`generic`},"st-ui-settings":{title:`界面设置`,icon:`fa-solid fa-gear`,mode:`custom-settings`}},ai={worldinfo:`世界书 Lorebook 词条 全局激活 扫描 递归 绑定`,"WI-SP-button":`世界书 全局设置 扫描深度 预算 token 递归`,"ai-config-button":`AI 响应配置 预设 温度 Temperature 采样 提示词 Prompt Manager Logit Bias 流式`,"sys-settings-button":`API 连接 OpenAI Claude Gemini DeepSeek NovelAI Text Completion 密钥 模型 Endpoint`,"advanced-formatting-button":`AI 回复格式化 上下文 Context Instruct 指令 系统提示词 推理 Tokenizer 停止词`,"user-settings-button":`用户设置 UI 主题 美化 自定义 CSS 快捷键 表情包 字体`,"backgrounds-button":`背景图片 壁纸 上传 背景适配`,"extensions-settings-button":`扩展程序 插件 图像描述 Caption 总结 Summarize Agent Regex 正则 Quick Reply 快速回复 TTS`,"persona-management-button":`用户设定 Persona 人设 头像 简介 绑定`,rightNavHolder:`角色管理 角色卡 编辑 描述 开场白 群聊`,"st-ui-settings":`界面设置 皮肤 主题 极简 纸质 液态玻璃 文库纸 暮色纸 书架 卡片 宽度 手机端工具栏 下滑隐藏 按键收起 始终显示 平铺 分页 收藏 目录 大纲 边栏 自动展开 手机 阅读页 顶栏 单栏 双栏 整合 折叠 排序 贴边按钮 耳标 布局 横向 纵向 双击 单击 防误触 模糊 缓存 清除 清理 存储 恢复默认 重置`},oi=[`st-ws-hosted`,`st-ws-mode-ext`,`st-ws-mode-user-settings`,`st-ws-mode-formatting`,`st-ws-mode-ai-config`,`st-ws-mode-flat`,`st-ws-mode-tt-assistant`,`st-ws-sec-block`,`st-ws-stack-cols`,`st-ws-anchor-flash`,`st-ws-paged-hidden`,`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`],R=null,si=null,ci=null,li=new Map;function ui(){if(ci)return ci;try{let e=localStorage.getItem(ri),t=e?JSON.parse(e):null;ci=t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{ci={}}return ci}function di(){if(ci)try{localStorage.setItem(ri,JSON.stringify(ci))}catch{}}function ea(){ci={};try{localStorage.removeItem(ri)}catch{}}function ta(e,t,n=0){let r=t.id||``,i=t.parentElement&&t.parentElement.id&&t.parentElement.id!==`extensions_settings`&&t.parentElement.id!==`extensions_settings2`?t.parentElement.id:``,a=Y(t,`drawer-${n}`);return`${e||`ws`}::${r||i||a}`}function na(e){if(!f(e))return null;let t=e.querySelector(`:scope > .inline-drawer-content`),n=[...e.querySelectorAll(`.inline-drawer-toggle`)].find(t=>t.closest(`.inline-drawer`)===e);return{content:t,toggle:n,icon:n?.matches(`.inline-drawer-icon`)?n:n?.querySelector(`.inline-drawer-icon`)}}function ra(e){if(!f(e))return!1;let t=na(e);if(!t)return!1;if(f(t.icon)&&typeof R?.isInlineDrawerOpen==`function`)try{return!!R.isInlineDrawerOpen(e)}catch{}return t.icon?.classList.contains(`up`)?!0:t.icon?.classList.contains(`down`)?!1:f(t.content)?getComputedStyle(t.content).display!==`none`:!1}function z(e,t){if(!f(e))return;let n=!!t,r=na(e);if(r){if(f(r.icon)&&typeof R?.setInlineDrawerOpen==`function`)try{!!R.isInlineDrawerOpen?.(e)!==n&&R.setInlineDrawerOpen(e,n);return}catch{}f(r.icon)&&(r.icon.classList.toggle(`up`,n),r.icon.classList.toggle(`down`,!n),r.icon.classList.contains(`fa-circle-chevron-down`)||r.icon.classList.contains(`fa-circle-chevron-up`))&&(r.icon.classList.toggle(`fa-circle-chevron-up`,n),r.icon.classList.toggle(`fa-circle-chevron-down`,!n)),f(r.content)&&(r.content.style.display=n?`block`:`none`)}}function ia(){try{let e=window.TauriTavernAndroidSystemUiBridge;if(typeof e?.isImmersiveFullscreenEnabled==`function`)return!!e.isImmersiveFullscreenEnabled()}catch{}return!1}function aa(){O(document.body,`st-mob-fullscreen`,ia())}function oa(e,t){let n=globalThis.__TAURITAVERN_PANEL_RUNTIME__,r=e?.dataset?.ttRuntimeSlotId;if(n&&r&&e?.isConnected)try{n.setVisible?.(r,!!t),t&&n.reconcile?.()}catch{}}function sa(e,t){if(e){if(typeof R?.setTopLevelDrawerOpen==`function`)try{R.setTopLevelDrawerOpen(e,!!t);return}catch{}e.classList.toggle(`openDrawer`,!!t),e.classList.toggle(`closedDrawer`,!t),t&&e.style.display===`none`&&e.style.removeProperty(`display`)}}var B={mounted:!1,root:null,els:null,activeModule:null,hosted:null,subItems:[],activeSubId:null,activeFavKey:null,subQuery:``,organizing:!1,hiddenSecOpen:!1,favPickerOpen:!1,favPickerTab:`quick`,favPickerQuery:``,suppressSubClickUntil:0,ctxMenuEl:null,scrollSpyRaf:0,scrollSpyLockUntil:0,refreshAnchorsTimer:0,hostedObserver:null,onStateChange:null,onMountWorldInfo:null,onUnmountWorldInfo:null,onSkinChange:null,getQuickTools:null,triggerQuickTool:null,outsidePointerHandler:null,escHandler:null,unsubPrefs:null,unsubFavs:null,unbindSwipe:null},ca={"st-quick-tt":{title:`TT 工具`,icon:`fa-solid fa-bolt`,mode:`quick-tool`},"st-quick-community":{title:`插件菜单`,icon:`fa-solid fa-wand-magic-sparkles`,mode:`quick-tool`},"st-quick-topbar":{title:`顶栏插件`,icon:`fa-solid fa-puzzle-piece`,mode:`quick-tool`}};function V(e){if(ii[e])return ii[e];if(ca[e])return ca[e];let t=document.getElementById(e),n=t?.querySelector(`:scope > .drawer-toggle .drawer-icon`);return{title:n?.getAttribute(`title`)||t?.querySelector(`:scope > .drawer-toggle`)?.getAttribute(`title`)||e,icon:[...n?.classList??[]].filter(e=>e.startsWith(`fa-`)).join(` `)||`fa-solid fa-puzzle-piece`,mode:`generic`}}function la(){let e=document.getElementById(`top-settings-holder`),t=[];if(F().showWorkspaceFavorites!==!1&&t.push({id:g,...ii[g]}),e)for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id;e&&le.has(e)&&(e===`WI-SP-button`?t.push({id:`worldinfo`,...ii.worldinfo}):t.push({id:e,...V(e)}))}return t.push({id:`st-ui-settings`,...ii[`st-ui-settings`]}),t}function ua(e){if(!e)return;y(e),e.classList.remove(...oi),delete e.dataset.btuSecTitle;let t=oi.map(e=>`.${e}`).join(`,`);for(let n of e.querySelectorAll(t))n.classList.remove(...oi),n.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`[data-btu-drawer-key]`))delete t.dataset.btuDrawerKey;for(let t of e.querySelectorAll(`[data-btu-sec-title]`))delete t.dataset.btuSecTitle}function H(){return F().wsLayoutMode===`paged`?`paged`:`scroll`}function da(){let e=B.els?.stage;if(e){e.classList.remove(`is-paged-mode`);for(let t of e.querySelectorAll(`.st-ws-paged-hidden`))t.classList.remove(`st-ws-paged-hidden`)}}function eo(e,t){let n=t;for(;n&&n!==e&&n.parentElement;){let e=n.parentElement;for(let t of[...e.children])t!==n&&f(t)&&t.classList.add(`st-ws-paged-hidden`);n=e}}function to(e){let t=B.subItems.findIndex(t=>t.id===e);if(t<0)return B.subItems[0]||null;if(B.subItems[t].kind!==`anchor-sub`)return B.subItems[t];for(let e=t-1;e>=0;e--)if(B.subItems[e].kind!==`anchor-sub`)return B.subItems[e];return B.subItems[t]}function no(e){if(!f(e))return;let t=e,n=B.hosted?.node||B.els?.stage;for(;t&&(!n||n.contains(t)||t===n)&&(D(t,`DETAILS`)&&!t.open&&(t.open=!0),t.classList?.contains(`inline-drawer`)&&z(t,!0),t!==n);)t=t.parentElement}function U(e=B.activeSubId){let t=B.els?.stage;if(!t||B.activeModule===`st-ws-favorites`||(da(),!(H()===`paged`&&B.subItems.length>1)))return;let n=B.subItems.find(t=>t.id===e)||B.subItems[0];if(!n)return;let r=to(n.id)||n;if(B.activeModule===`st-ui-settings`){t.classList.add(`is-paged-mode`);let e=n.el?.closest?.(`.st-set-card`)||r.el||n.el;for(let n of t.querySelectorAll(`.st-set-card`))n!==e&&n.classList.add(`st-ws-paged-hidden`);return}let i=B.hosted?.node;if(!i||i.classList.contains(`st-ws-mode-tt-assistant`))return;t.classList.add(`is-paged-mode`);let a=B.hosted.mode;if(no(n.el),a===`user-settings`){let e=i.querySelector(`#user-settings-block-content`),t=[i.querySelector(`#UI-Theme-Block`),i.querySelector(`#UI-Customization`),i.querySelector(`#power-user-options-block`)].filter(Boolean),a=[...i.children].filter(t=>f(t)&&t!==e);if(r.id===`us-top`)e&&e.classList.add(`st-ws-paged-hidden`);else{for(let e of a)e.classList.add(`st-ws-paged-hidden`);let e=t.find(e=>e===n.el||e.contains(n.el)||e===r.el)||t[0];for(let n of t)n!==e&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`formatting`){let e=[i.querySelector(`#ContextSettings`),i.querySelector(`#InstructSettingsColumn`),i.querySelector(`#SystemPromptColumn`)].filter(Boolean);if(n.kind!==`tt-assistant`){let t=e.find(e=>e===n.el||e.contains(n.el)||e===r.el)||e[0];for(let n of e)n!==t&&n.classList.add(`st-ws-paged-hidden`)}return}if(a===`extensions`){let e=i.querySelector(`#extensions_settings`),t=i.querySelector(`#extensions_settings2`),n=e?.parentElement&&e.parentElement!==i?e.parentElement:null,a=[...i.children].filter(r=>f(r)&&r!==n&&r!==e&&r!==t),o=q(r.el);if(r.id===`__top__`)n?n.classList.add(`st-ws-paged-hidden`):(e?.classList.add(`st-ws-paged-hidden`),t?.classList.add(`st-ws-paged-hidden`));else if(f(o)&&i.contains(o)){for(let e of a)e.classList.add(`st-ws-paged-hidden`);eo(i,o);let e=o.classList.contains(`inline-drawer`)?o:o.querySelector(`:scope > .inline-drawer`)||o.querySelector(`.inline-drawer`);f(e)&&z(e,!0)}return}let o=q(r.el),s=e=>f(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`));if(r.id===`__top__`||r.kind===`anchor-top`)for(let e of B.subItems)e.kind!==`anchor-sub`&&e.id!==r.id&&e.el&&e.el!==i&&s(e.el)&&(e.el.contains(o||i)||e.el.classList.add(`st-ws-paged-hidden`));else if(f(o)&&i.contains(o)){if(s(o))eo(i,o);else for(let e of i.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))f(e)&&!e.contains(o)&&e.classList.add(`st-ws-paged-hidden`);o.classList.contains(`inline-drawer`)&&z(o,!0)}}function W(e){let t=B.els;if(!t?.mobMoreMenu||!t?.mobMoreBtn)return;let n=!!e&&!t.mobMoreWrap?.hidden;t.mobMoreMenu.hidden=!n,t.mobMoreBtn.classList.toggle(`is-open`,n),t.mobMoreBtn.setAttribute(`aria-expanded`,n?`true`:`false`)}function ro(){let e=B.els;if(!e?.mobMoreWrap)return;let t=!!(e.layoutToggle&&!e.layoutToggle.hidden||e.expandToggle&&!e.expandToggle.hidden);e.mobMoreWrap.hidden=!t,t||W(!1)}function io(){let e=B.els?.layoutToggle;if(!e)return;let t=B.subItems.length>1&&B.activeModule!==`worldinfo`&&B.activeModule!==`st-ws-favorites`;e.hidden=!t;let n=H()===`paged`;t&&(e.classList.toggle(`is-active`,n),e.title=n?`切换为平铺滚动`:`切换为分页浏览`,e.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>平铺</span>`:`<i class="fa-regular fa-clone"></i><span>分页</span>`);let r=B.els?.mobMoreLayout;r&&(r.hidden=!t,t&&(r.classList.toggle(`is-active`,n),r.innerHTML=n?`<i class="fa-solid fa-bars-staggered"></i><span>切换为平铺滚动</span>`:`<i class="fa-regular fa-clone"></i><span>切换为分页浏览</span>`)),B.els?.mobMoreBtn?.classList.toggle(`has-active`,t&&n),ro()}function ao(){let e=B.els?.stage;if(!e||B.activeModule===`worldinfo`)return{drawers:[],details:[]};let t=new Map,n=B.hosted?.node||e,r=K(n,!0,t);return{drawers:[...n.querySelectorAll(`.inline-drawer`)].filter(e=>!f(e)||e.closest(`.st-ws-paged-hidden`)||!K(e,r,t)?!1:!!na(e)?.toggle),details:[...n.querySelectorAll(`details`)].filter(e=>!D(e,`DETAILS`)||e.closest(`.st-ws-paged-hidden`)||!K(e,r,t)?!1:!!e.querySelector(`:scope > summary`))}}function G(){let e=B.els?.expandToggle;if(!e)return;let t=B.els?.mobMoreExpand;if(B.activeModule===`worldinfo`){e.hidden=!0,t&&(t.hidden=!0),ro();return}let{drawers:n,details:r}=ao(),i=n.length+r.length;if(e.hidden=i===0,t&&(t.hidden=i===0),i===0){ro();return}let a=0;for(let e of n)ra(e)||(a+=1);for(let e of r)e.open||(a+=1);let o=a===0;e.classList.toggle(`is-active`,o),e.title=o?`全部折叠`:`全部展开`,e.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>展开</span>`,t&&(t.classList.toggle(`is-active`,o),t.innerHTML=o?`<i class="fa-solid fa-angles-up"></i><span>全部折叠</span>`:`<i class="fa-solid fa-angles-down"></i><span>全部展开</span>`),ro()}function oo(){let{drawers:e,details:t}=ao();if(e.length+t.length===0)return;let n=e.some(e=>!ra(e))||t.some(e=>!e.open),r=ui(),i=!1;for(let t of e){z(t,n);let e=t.dataset.btuDrawerKey;e&&(n?Object.hasOwn(r,e)&&(delete r[e],i=!0):(r[e]=!0,i=!0))}for(let e of t)e.open=n;i&&di(),G(),B.hosted?.node?el():ac()}function so(e,t){if(!t)return getComputedStyle(e);let n=t.get(e);return n||(n=getComputedStyle(e),t.set(e,n)),n}function co(e,t=null){if(!f(e))return!0;let n=e.tagName.toUpperCase();if([`TEMPLATE`,`SCRIPT`,`STYLE`,`LINK`,`META`,`BR`,`HR`].includes(n)||e.hidden||/_template$/i.test(e.id||``)||e.style.display===`none`||e.children.length===0&&e.textContent.trim().length===0)return!0;let r=so(e,t);return r.display===`none`||r.visibility===`hidden`}function K(e,t=!0,n=null){if(!f(e)||co(e,n))return!1;if(!t||e.getClientRects().length>0)return!0;if(so(e,n).display!==`contents`)return!1;for(let t of e.children)if(f(t)&&K(t,!0,n))return!0;return!1}function q(e){if(!f(e))return e;let t=e,n=0;for(;f(t)&&n<5&&getComputedStyle(t).display===`contents`;){let e=[...t.children].find(e=>f(e)&&!co(e)&&e.classList.contains(`inline-drawer`))||[...t.children].find(e=>f(e)&&!co(e)&&(e.getClientRects().length>0||getComputedStyle(e).display===`contents`));if(!e)break;t=e,n+=1}return t}function lo(e){let t=q(e);return f(t)?t.getBoundingClientRect():{top:0,bottom:0,left:0,right:0}}function J(e,t=36){if(!f(e))return``;let n=e.cloneNode(!0);if(f(n))for(let e of n.querySelectorAll(`.inline-drawer-content, .inline-drawer-icon, button, .menu_button, .right_menu_button, .notes-link, .fa, i, svg, select, input, textarea`))e.remove();let r=String(n.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim();return r||(r=String(e.textContent??``).replace(/\s+/g,` `).replace(/[:：]\s*$/,``).trim()),r?r.slice(0,t):``}function uo(e,t=36){if(!f(e))return``;let n=[e.querySelector(`b`),e.querySelector(`strong`),e.querySelector(`h3, h4`),e.querySelector(`span:not(.inline-drawer-icon)`),e];for(let e of n){if(!e)continue;let n=J(e,t);if(n)return n}return``}function Y(e,t=`未命名分组`){if(!f(e))return t;let n=e.querySelector(`:scope > .inline-drawer-toggle`);if(n){let e=uo(n,36);if(e)return e}let r=[e.querySelector(`:scope > summary`),e.querySelector(`:scope > .st-set-card-head .st-set-card-h`),e.querySelector(`.st-set-card-h`),e.querySelector(`.st-modern-card-title`),e.querySelector(`:scope > .standoutHeader, :scope > .title_restorable`),e.querySelector(`:scope > h3, :scope > h4`)];for(let e of r){if(!e)continue;let t=J(e,36);if(t)return t}let i=e.querySelector(`.inline-drawer-toggle`);if(i&&i!==n){let e=uo(i,36);if(e)return e}let a=[e.querySelector(`summary`),e.querySelector(`.standoutHeader, h3, h4`)];for(let e of a){if(!e)continue;let t=J(e,36);if(t)return t}return t}function es(){if(clearTimeout(B.refreshAnchorsTimer),B.refreshAnchorsTimer=0,B.hostedObserver&&(B.hostedObserver.disconnect(),B.hostedObserver=null),B.scrollSpyRaf&&(cancelAnimationFrame(B.scrollSpyRaf),B.scrollSpyRaf=0),B.activeModule===`worldinfo`&&B.onUnmountWorldInfo?.(),B.hosted){let{node:e,origParent:t,origNextSibling:n,iconEl:r,wasPinned:i}=B.hosted;ua(e),i||e.classList.remove(`pinnedOpen`),t&&(n&&n.parentElement===t?t.insertBefore(e,n):t.appendChild(e)),sa(e,!1),oa(e,!1),r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`)),B.hosted=null}B.els&&(B.els.stage.innerHTML=``,B.els.stage.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`)),B.subItems=[],B.activeSubId=null,B.subQuery=``}function ts(e,t=K(e,!0)){return f(e)?[...e.querySelectorAll(`.inline-drawer`)].filter(n=>{if(!K(n,t))return!1;let r=n.parentElement?.closest(`.inline-drawer`);if(r&&e.contains(r))return!1;let i=na(n);return!!(i?.toggle&&J(i.toggle))}):[]}function X(e,t,{onlyNew:n=!1}={}){let r=ts(e),i=ui();r.forEach((e,r)=>{if(n&&e.dataset.btuDrawerKey)return;let a=ta(t,e,r);e.dataset.btuDrawerKey=a,z(e,i[a]!==!0)})}function ns(e,{scopeVisible:t=!0,parentLabel:n=``,maxItems:r=24}={}){if(!f(e))return[];let i=[],a=new Set,o=new Set;n&&o.add(n.toLowerCase());let s=(e.classList.contains(`inline-drawer`)?na(e):null)?.toggle||null,c=e.querySelectorAll(`.inline-drawer, details, .standoutHeader, .title_restorable, .st-set-subhead, h3, h4`);for(let n of c){if(i.length>=r)break;if(!f(n)||n===e||a.has(n)||!K(n,t)||s&&s.contains(n))continue;let c=n.closest(`.inline-drawer`);if(c&&c!==e&&e.contains(c)){if(n!==c)continue;let t=c.parentElement?.closest(`.inline-drawer`);if(t&&t!==e&&e.contains(t))continue}if(n.closest(`button, .menu_button, .right_menu_button, .popup, .st-set-card-head`)||n.classList.contains(`inline-drawer-toggle`))continue;if(!n.classList.contains(`inline-drawer`)){let e=n.closest(`.inline-drawer-toggle`);if(e&&e!==s)continue}let l=n.matches(`h3, h4`)?n.closest(`.standoutHeader, .title_restorable`):null;if(l&&e.contains(l)&&a.has(l)||!n.matches(`.inline-drawer, details, .standoutHeader, .st-set-subhead`)&&n.closest(`.range-block-range`))continue;let u=q(n),d=``;if(n.classList.contains(`inline-drawer`)){let e=na(n);if(!e?.toggle)continue;d=J(e.toggle,36)}else if(D(n,`DETAILS`)){let e=n.querySelector(`:scope > summary`);if(!e||!K(e,t))continue;d=J(e,36)}else d=J(n,36);if(!d)continue;let p=d.toLowerCase();o.has(p)||(a.add(n),l&&a.add(l),o.add(p),i.push({label:d,el:u}))}return i}function rs(e,{id:t,label:n,kind:r=`anchor`,el:i,scopeVisible:a=!0,withSubs:o=!0}){let s=q(i);e.push({primary:{id:t,label:n,kind:r,el:s},subs:o?ns(s,{scopeVisible:a,parentLabel:n}).map((e,n)=>({id:`${t}-sub-${n}`,label:e.label,kind:`anchor-sub`,el:e.el})):[]})}function is(e,t,n=!0){t.length>1&&n&&t.sort((e,t)=>lo(e.primary.el).top-lo(t.primary.el).top);let r=e?[e]:[];for(let e of t)r.push(e.primary,...e.subs);return r}function as(e,t=K(e,!0)){let n=[],r=e.querySelector(`#UI-Theme-Block`),i=e.querySelector(`#UI-Customization`),a=e.querySelector(`#power-user-options-block`),o=e.querySelector(`#user-settings-block-content`),s=[...e.children].filter(e=>f(e)&&e!==o&&K(e,t));if(s.length>0){let t=!!e.querySelector(`#tauritavern_settings_button`);n.push({id:`us-top`,label:t?`TauriTavern 设置与语言`:`语言、账号与搜索`,kind:`anchor-top`,el:s[0]})}let c=[{el:r,id:`us-theme`,label:`UI 主题与外观`},{el:i,id:`us-char`,label:`角色与其他设置`},{el:a,id:`us-chat`,label:`聊天与消息处理`}];for(let e of c)e.el&&K(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ns(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-d${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function os(e,t=K(e,!0)){let n=[],r=e.querySelector(`:scope > #tt-assistant`);r&&n.push({id:`af-tt-assistant`,label:`应用助手 (TauriTavern)`,kind:`tt-assistant`,el:r});let i=[{el:e.querySelector(`#ContextSettings`),id:`af-ctx`,label:`上下文模板`},{el:e.querySelector(`#InstructSettingsColumn`),id:`af-inst`,label:`指令模式`},{el:e.querySelector(`#SystemPromptColumn`),id:`af-sys`,label:`系统提示词与停止词`}];i[0].el&&i[0].el.parentElement?.classList.add(`st-ws-stack-cols`);for(let e of i)e.el&&K(e.el,t)&&(e.el.classList.add(`st-ws-sec-block`),e.el.dataset.btuSecTitle=e.label,n.push({id:e.id,label:e.label,kind:`anchor`,el:e.el}),ns(e.el,{scopeVisible:t,parentLabel:e.label}).forEach((t,r)=>{n.push({id:`${e.id}-sub${r}`,label:t.label,kind:`anchor-sub`,el:t.el})}));return n}function ss(e,t=K(e,!0)){let n={id:`__top__`,label:`预设与采样参数`,kind:`anchor-top`,el:e},r=[],i=new Set,a=new Set([`预设与采样参数`]);ts(e,t).forEach((e,n)=>{let o=Y(e,`高级参数 ${n+1}`);i.add(e),a.add(o.toLowerCase()),rs(r,{id:`ai-sec-${n}`,label:o,el:e,scopeVisible:t})});let o=e.querySelector(`#completion_prompt_manager`);f(o)&&K(o,t)&&(o.classList.add(`st-ws-sec-block`),o.dataset.btuSecTitle=`提示词列表`,i.add(o),a.add(`提示词列表`),rs(r,{id:`ai-prompts`,label:`提示词列表`,el:o,scopeVisible:t,withSubs:!1}));let s=e.querySelectorAll(`h4, .standoutHeader`),c=0;for(let e of s){if(!f(e)||!K(e,t)||e.closest(`.inline-drawer, #respective-presets-block, #completion_prompt_manager, #range_block_openai, button, .menu_button, .range-block-range`))continue;let n=J(e,36);n&&!a.has(n.toLowerCase())&&(i.has(e)||(i.add(e),a.add(n.toLowerCase()),rs(r,{id:`ai-blk-${++c}`,label:n,el:e,scopeVisible:t,withSubs:!1})))}return is(n,r,t)}function cs(e,t=K(e,!0)){let n={id:`__top__`,label:`扩展管理与总览`,kind:`anchor-top`,el:e},r=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(Boolean);r[0]?.parentElement&&r[0].parentElement!==e&&r[0].parentElement.classList.add(`st-ws-stack-cols`);let i=[],a=new Set,o=0;for(let e of r)if(K(e,t))for(let n of[...e.children]){if(!K(n,t))continue;let e=[...n.children].filter(e=>K(e,t)&&(e.classList.contains(`inline-drawer`)||!!e.querySelector(`:scope > .inline-drawer`)));if((n.classList.contains(`extension_container`)||n.hasAttribute(`script_id`))&&e.length>1)for(let n of e){let e=q(n),r=Y(e,``)||Y(n,``);if(!r)continue;let s=r.toLowerCase();a.has(s)||(a.add(s),rs(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t}))}else{let e=q(n),r=Y(e,``)||Y(n,``);if(!r)continue;let s=r.toLowerCase();if(a.has(s))continue;a.add(s),rs(i,{id:`ext-${++o}`,label:r,el:e,scopeVisible:t})}}let s=[n];for(let e of i)s.push(e.primary,...e.subs);return s}function ls(e,t){let n=e?.parentElement;return!f(n)||n===t||!t.contains(n)||n.matches(`form, .drawer-content, .flexFlowColumn.drawer-content`)?e:n.classList.contains(`inline-drawer`)||n.classList.contains(`st-set-card`)||n.querySelectorAll(`:scope > h3, :scope > h4, :scope > .standoutHeader, :scope > .inline-drawer`).length===1&&n.children.length<=6?n:e}function us(e,t,n=K(e,!0)){let r={id:`__top__`,label:t,kind:`anchor-top`,el:e},i=[],a=ts(e,n),o=new Set([String(t||``).toLowerCase()]),s=new Set;a.forEach((e,t)=>{let r=Y(e,`分组 ${t+1}`);s.add(e),o.add(r.toLowerCase()),rs(i,{id:`gen-sec-${t}`,label:r,el:e,scopeVisible:n})});let c=0,l=e.querySelectorAll(`details, .standoutHeader, .title_restorable, h3, h4`);for(let r of l){if(!f(r)||!K(r,n)||r.closest(`.inline-drawer, button, .menu_button, .right_menu_button, .popup, .range-block-range`)||a.some(e=>e.contains(r)))continue;if(r.matches(`h3, h4`)){let e=r.closest(`.standoutHeader, .title_restorable`);if(e&&s.has(e))continue}let l=D(r,`DETAILS`)?J(r.querySelector(`:scope > summary`),36):J(r,36);if(!l)continue;let u=l.toLowerCase();if(o.has(u)||u===`api`&&t===`API 连接`)continue;let d=D(r,`DETAILS`)?r:ls(r,e);s.has(d)||(s.add(r),s.add(d),o.add(u),rs(i,{id:`gen-blk-${++c}`,label:l,el:d,scopeVisible:n,withSubs:d!==r&&!d.matches(`h3, h4`)}))}return i.length===0?[]:is(r,i,n)}function ds(e){let t=[...e.querySelectorAll(`.st-set-card`)],n=[];return t.forEach((e,t)=>{let r=Y(e,`设置分组 ${t+1}`),i=`set-sec-${t}`;n.push({id:i,label:r,kind:t===0?`anchor-top`:`anchor`,el:e}),ns(e,{scopeVisible:!0,parentLabel:r}).forEach((e,t)=>{n.push({id:`${i}-sub-${t}`,label:e.label,kind:`anchor-sub`,el:e.el})})}),n}function ec(e,t,n,r=!0){return n===`extensions`?cs(t,r):n===`user-settings`?as(t,r):n===`formatting`?os(t,r):n===`ai-config`?ss(t,r):n===`generic`?us(t,V(e).title,r):[]}function tc(e,{scrollSidebar:t=!1,scrollMobTabs:n=!1}={}){if(!e)return;let r=B.activeSubId!==e;B.activeSubId=e;let i=B.els?.subList;if(i){let n=null;for(let t of i.querySelectorAll(`.st-ws-sub-row[data-sub-id]`)){let r=t.dataset.subId===e;t.classList.toggle(`is-active`,r),t.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,r),r&&(n=t)}t&&r&&n&&n.scrollIntoView?.({block:`nearest`,behavior:`auto`})}let a=B.els?.mobTabs;if(a&&!a.hidden){let t=null;for(let n of a.querySelectorAll(`.st-ws-mob-tab`)){let r=n.dataset.subId===e;n.classList.toggle(`is-active`,r),r&&(t=n)}if(n&&t){let e=t.offsetLeft-(a.clientWidth-t.offsetWidth)/2;a.scrollTo({left:Math.max(0,e),behavior:`smooth`})}}}function nc(e,t){if(e&&e.id===`AdvancedFormatting`){if(e.classList.toggle(`st-ws-mode-tt-assistant`,t),e.classList.toggle(`st-ws-mode-formatting`,!t),B.els?.stage?.classList.toggle(`is-tt-assistant`,t),t){if(e.dataset.ttAssistant!==`assistant`){let t=e.querySelector(`#tt-assistant .ttia-return`);f(t)?t.click():e.dataset.ttAssistant=`assistant`}}else if(e.dataset.ttAssistant===`assistant`){let t=e.querySelector(`#tt-assistant .ttia-advanced`);f(t)?t.click():e.dataset.ttAssistant=`advanced`}}}function rc(e){let t=B.subItems.find(t=>t.id===e);if(!t||!B.els?.stage)return;let n=B.hosted?.node;if(t.kind===`tt-assistant`){da(),nc(n,!0),tc(e,{scrollSidebar:!0,scrollMobTabs:!0});return}n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(nc(n,!1),X(n,B.activeModule)),tc(e,{scrollSidebar:!0,scrollMobTabs:!0}),B.scrollSpyLockUntil=Date.now()+480;let r=B.els.stage,i=q(t.el);if(f(i)&&(i.classList.remove(`st-ws-sec-collapsed`),i.closest?.(`.st-ws-sec-collapsed`)?.classList.remove(`st-ws-sec-collapsed`)),no(i),f(i)){let e=i.classList.contains(`inline-drawer`)?i:i.querySelector(`:scope > .inline-drawer`)||i.querySelector(`.inline-drawer`);f(e)&&(t.hidden||t.groupHidden)&&z(e,!0)}if(H()===`paged`){if(U(e),f(i)&&i!==n&&(t.kind===`anchor-sub`||i.matches(`h3, h4, .standoutHeader, .title_restorable`))){let e=r.getBoundingClientRect(),t=lo(i);r.scrollTop=Math.max(0,r.scrollTop+(t.top-e.top)-14)}else r.scrollTop=0;G();return}if(t.pinnedTop||!i||i===n){r.scrollTo({top:0,behavior:`smooth`}),G();return}let a=r.getBoundingClientRect(),o=lo(i),s=Math.max(0,r.scrollTop+(o.top-a.top)-14);r.scrollTo({top:s,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),900),G()}function ic(){if(B.scrollSpyRaf=0,!B.mounted||!B.els?.stage||B.subItems.length<2||B.activeModule===`st-ws-favorites`||H()===`paged`||Date.now()<B.scrollSpyLockUntil||B.hosted?.node?.classList.contains(`st-ws-mode-tt-assistant`))return;let e=B.els.stage,t=B.subItems.filter(e=>e.kind!==`tt-assistant`);if(t.length===0)return;if(e.scrollTop<=20){tc(t[0].id,{scrollSidebar:!0,scrollMobTabs:!0});return}if(e.scrollTop+e.clientHeight>=e.scrollHeight-24){tc(t[t.length-1].id,{scrollSidebar:!0,scrollMobTabs:!0});return}let n=e.getBoundingClientRect().top+96,r=t[0].id,i=-1/0;for(let e of t){if(!e.el?.isConnected||!K(e.el,!0))continue;let t=lo(e.el);t.top<=n&&t.top>=i&&(i=t.top,r=e.id)}tc(r,{scrollSidebar:!0,scrollMobTabs:!0})}function ac(){B.scrollSpyRaf||(B.scrollSpyRaf=requestAnimationFrame(ic))}function oc(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n].id!==t[n].id||e[n].key!==t[n].key||e[n].label!==t[n].label||e[n].kind!==t[n].kind||e[n].hidden!==t[n].hidden||e[n].el!==t[n].el)return!1;return!0}function sc(){if(B.els?.stage&&B.activeModule!==`st-ws-favorites`&&B.activeModule!==`worldinfo`){if(B.activeModule===`st-ui-settings`){let e=B.els.stage.querySelector(`.st-set-page`);f(e)&&p({scope:e,mode:`custom-settings`,items:B.subItems,setDrawerOpen:z})}else B.hosted?.node&&p({scope:B.hosted.node,mode:B.hosted.mode,items:B.subItems,setDrawerOpen:z})}}function cc(e){let t=q(e?.el);if(!f(t))return;if(t.classList.remove(`st-ws-sec-collapsed`),D(t,`DETAILS`)){t.open=!0;return}let n=t.classList.contains(`inline-drawer`)?t:t.querySelector(`:scope > .inline-drawer`)||t.querySelector(`.inline-drawer`);if(f(n)&&!t.classList.contains(`st-ws-sec-block`)){let e=n.dataset.btuDrawerKey,t=ui();e&&t[e]===!0||z(n,!0)}}function lc({preserveScroll:e=!0}={}){if(B.activeModule===`st-ws-favorites`){$(),tl();return}let t=B.els?.stage,n=t?t.scrollTop:0,r=B.subItems.find(e=>e.id===B.activeSubId)?.el??null;if(B.activeModule===`st-ui-settings`){let i=t?.querySelector(`.st-set-page`)||t;y(i);let a=!!t?.classList.contains(`is-paged-mode`);if(a&&da(),B.subItems=_(`st-ui-settings`,ds(t)),sc(),r){let e=B.subItems.find(e=>e.el===r);e&&(B.activeSubId=e.id)}B.subItems.some(e=>e.id===B.activeSubId)||(B.activeSubId=B.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??B.subItems[0]?.id??null),$(),U(B.activeSubId),G(),e&&t&&!a&&(t.scrollTop=n)}else if(B.hosted?.node){let i=B.hosted.node,a=B.hosted.mode,o=!!t?.classList.contains(`is-paged-mode`);if(o&&da(),y(i),B.subItems=_(B.activeModule,ec(B.activeModule,i,a,!0)),sc(),r){let e=B.subItems.find(e=>e.el===r);e&&(B.activeSubId=e.id)}B.subItems.some(e=>e.id===B.activeSubId)||(B.activeSubId=B.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??B.subItems[0]?.id??null),$(),U(B.activeSubId),G(),e&&t&&!o&&(t.scrollTop=n)}}function uc(){let e=B.hosted;if(!e?.node||!e.node.isConnected)return;if(B.activeModule===`st-ws-favorites`){B.activeFavKey&&du(B.activeFavKey,{preserveHosted:!0});return}let t=e.node,n=e.mode,r=B.activeSubId,i=B.subItems.find(e=>e.id===r)?.el??null,a=!!B.els?.stage?.classList.contains(`is-paged-mode`);a&&da(),n===`extensions`&&X(t,B.activeModule,{onlyNew:!0});let o=_(B.activeModule,ec(B.activeModule,t,n,!0)),s=!oc(B.subItems,o);if(B.subItems=o,i){let e=B.subItems.find(e=>e.el===i);e&&(B.activeSubId=e.id)}B.subItems.some(e=>e.id===B.activeSubId)||(B.activeSubId=B.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??B.subItems[0]?.id??null),sc(),s&&$(),(a||s)&&U(B.activeSubId),G(),s&&li.delete(B.activeModule)}function dc(e){if(B.hostedObserver&&(B.hostedObserver.disconnect(),B.hostedObserver=null),typeof MutationObserver!=`function`)return;let t=[e.querySelector(`#extensions_settings`),e.querySelector(`#extensions_settings2`)].filter(f);if(t.length===0)return;let n=e=>{if(t.includes(e.target)||f(e.target)&&(e.target.hasAttribute(`script_id`)||e.target.classList.contains(`extension_container`)))return!0;for(let t of[e.addedNodes,e.removedNodes])for(let e of t)if(f(e)&&(e.matches(`.inline-drawer, .inline-drawer-toggle, details, summary, h3, h4, .standoutHeader, [script_id]`)||e.querySelector?.(`.inline-drawer, details, h3, h4, .standoutHeader`)))return!0;return!1},r=new MutationObserver(t=>{B.hosted?.node===e&&B.hosted.mode===`extensions`&&t.some(n)&&el()});for(let e of t)r.observe(e,{childList:!0,subtree:!0});B.hostedObserver=r}function el(){clearTimeout(B.refreshAnchorsTimer),B.refreshAnchorsTimer=window.setTimeout(()=>{B.refreshAnchorsTimer=0,uc()},140)}function tl(){let e=B.els?.modalRail;if(!e)return;let t=u();e.innerHTML=la().map(e=>{let n=e.id===g,r=n&&t>0?`<em class="st-ws-mbtn-cnt">${t}</em>`:``;return`
            <button type="button" class="st-ws-mbtn${n?` is-fav-mod`:``}${e.id===B.activeModule?` is-active`:``}" data-ws-mod="${l(e.id)}" title="${l(e.title)}">
                <i class="${l(e.icon)}"></i>
                <span>${l(e.title)}</span>
                ${r}
            </button>`}).join(``)}function Z(e){e&&W(!1),B.root?.classList.toggle(`is-sub-drawer-open`,!!e)}function nl(){return window.innerWidth<=768}function rl(e,t={}){if(!nl()||t.target||t.focusKey||t.favKey||t.openPicker)return!1;let n=F();return e===`st-ws-favorites`?n.mobWsFavAutoOpenSub!==!1&&u()>0&&!B.favPickerOpen:e!==`worldinfo`&&!!n.mobWsSettingsAutoOpenSub&&B.subItems.length>1}function Q(){B.ctxMenuEl&&(B.ctxMenuEl.remove(),B.ctxMenuEl=null)}function il(e){let t=!!e;B.organizing!==t&&(B.organizing=t,t&&(B.hiddenSecOpen=!0),Q(),$())}function al(){let e=B.els;if(!e)return;let t=B.activeModule===g,n=t?u()>0:B.subItems.some(e=>!e.pinnedTop);if(!n&&B.organizing&&(B.organizing=!1),e.subCol?.classList.toggle(`is-organizing`,B.organizing),e.favAddBtn&&(e.favAddBtn.hidden=!t,e.favAddBtn.classList.toggle(`is-active`,t&&B.favPickerOpen),e.favAddBtn.title=B.favPickerOpen?`返回收藏项`:`添加更多收藏`,e.favAddBtn.innerHTML=B.favPickerOpen?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-plus"></i><span>添加</span>`),e.orgBtn&&(e.orgBtn.hidden=!n,e.orgBtn.classList.toggle(`is-active`,B.organizing),e.orgBtn.title=B.organizing?`完成整理和排序`:`整理和排序目录`,e.orgBtn.innerHTML=B.organizing?`<i class="fa-solid fa-check"></i><span>完成</span>`:`<i class="fa-solid fa-sort"></i><span>整理和排序</span>`),e.orgBar&&(e.orgBar.hidden=!B.organizing),e.orgReset){let n=!t&&h(B.activeModule);e.orgReset.hidden=!n}e.orgHint&&(e.orgHint.textContent=B.subQuery.trim()?`清空筛选后可按住拖动排序`:t?`按住条目拖动排序，点击减号移出收藏`:`按住条目拖动排序（子项在组内排序）`)}function ol(e,{canDrag:t,isHiddenSection:n=!1}){let r=b(B.activeModule,e.key),i=e.kind===`anchor-sub`,a=e.id===B.activeSubId,o=!!e.pinnedTop,s=i?`sub:${e.parentKey}`:`primary`,c=B.organizing&&t&&!o&&!n,u=!o,d=B.organizing&&!o&&!n&&!e.groupHidden,f=n&&!e.groupHidden;return`
        <div class="st-ws-sub-row${i?` is-sub`:``}${a?` is-active`:``}${o?` is-pinned`:``}${n?` is-hidden-item`:``}${r?` is-favorited`:``}${c?` is-draggable`:``}"
             data-sub-id="${l(e.id)}"
             data-item-key="${l(e.key)}"
             data-drag-scope="${l(s)}"${i&&c?` data-drag-item="1"`:``}>
            <button type="button" class="st-ws-sub-item${i?` is-sub`:``}${a?` is-active`:``}" data-sub-id="${l(e.id)}" title="${l(e.label)}">
                <span class="st-ws-sub-label">${l(e.label)}</span>
            </button>
            <div class="st-ws-sub-acts">
                ${u?`<button type="button" class="st-ws-row-act st-ws-act-star${r?` is-on`:``}" data-act="toggle-fav" data-sub-id="${l(e.id)}" title="${r?`取消收藏`:`收藏此分组`}" aria-label="${r?`取消收藏`:`收藏此分组`}">
                               <i class="${r?`fa-solid`:`fa-regular`} fa-star"></i>
                           </button>`:``}
                ${d?`<button type="button" class="st-ws-row-act st-ws-act-hide" data-act="toggle-hide" data-sub-id="${l(e.id)}" title="隐藏并移至底部" aria-label="隐藏并移至底部">
                               <i class="fa-regular fa-eye-slash"></i>
                           </button>`:``}
                ${f?`<button type="button" class="st-ws-row-act st-ws-act-restore" data-act="toggle-hide" data-sub-id="${l(e.id)}" title="恢复显示" aria-label="恢复显示">
                               <i class="fa-regular fa-eye"></i>
                           </button>`:``}
            </div>
        </div>`}function sl(){let e=B.els;if(!e)return;let t=o(),n=t.length>0;if(e.subCol.hidden=!1,e.subToggle&&(e.subToggle.hidden=!n),e.head?.classList.toggle(`has-mob-tabs`,n),io(),G(),al(),e.mobTabsWrap&&e.mobTabs){if(e.mobTabsWrap.hidden=!n,n){e.mobTabs.innerHTML=t.map(e=>`
                <button type="button" class="st-ws-mob-tab${!B.favPickerOpen&&e.key===B.activeFavKey?` is-active`:``}" data-fav-key="${l(e.key)}" role="tab" title="${l(e.label)}">
                    <span>${l(e.label)}</span>
                </button>`).join(``);let n=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(f(n)){let t=n.offsetLeft-(e.mobTabs.clientWidth-n.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,t)}}else e.mobTabs.innerHTML=``}if(!n){e.subList.innerHTML=`<div class="st-ws-sub-empty">暂无收藏项<br>可在右侧直接勾选添加</div>`;return}let r=B.subQuery.trim().toLowerCase(),i=r?t.filter(e=>{let t=V(e.moduleId).title.toLowerCase();return e.label.toLowerCase().includes(r)||t.includes(r)}):t,a=B.organizing&&!r;e.subList.innerHTML=i.length===0?`<div class="st-ws-sub-empty">没有匹配的收藏</div>`:i.map(e=>{let t=V(e.moduleId).title,n=!B.favPickerOpen&&e.key===B.activeFavKey,r=B.organizing?`<div class="st-ws-sub-acts">
                                 <button type="button" class="st-ws-row-act st-ws-act-unfav" data-act="remove-fav" data-fav-key="${l(e.key)}" title="移出收藏" aria-label="移出收藏">
                                     <i class="fa-solid fa-minus"></i>
                                 </button>
                             </div>`:``;return`
                      <div class="st-ws-sub-row is-fav-row is-favorited${n?` is-active`:``}${a?` is-draggable`:``}"
                           data-fav-key="${l(e.key)}"
                           data-item-key="${l(e.key)}"
                           data-drag-scope="fav"${a?` data-drag-item="1"`:``}>
                          <button type="button" class="st-ws-sub-item is-fav-item${n?` is-active`:``}" data-fav-key="${l(e.key)}" title="${l(e.label)} · ${l(t)}">
                              <span class="st-ws-sub-label">${l(e.label)}</span>
                              <span class="st-ws-sub-mod-tag">${l(t)}</span>
                          </button>
                          ${r}
                      </div>`}).join(``)}function $(){let e=B.els;if(!e)return;if(B.activeModule===`st-ws-favorites`){sl();return}let t=B.subItems.length>1;e.subCol.hidden=!t,e.subToggle&&(e.subToggle.hidden=!t),e.head?.classList.toggle(`has-mob-tabs`,t),io(),G(),al();let n=B.subItems.filter(e=>!e.hidden&&!e.groupHidden),r=B.subItems.filter(e=>e.hidden||e.groupHidden);if(e.mobTabsWrap&&e.mobTabs){let r=n.length>0?n:B.subItems;if(e.mobTabsWrap.hidden=!t,t){e.mobTabs.innerHTML=r.map(e=>`
                <button type="button" class="st-ws-mob-tab${e.kind===`anchor-sub`?` is-sub`:``}${e.id===B.activeSubId?` is-active`:``}" data-sub-id="${l(e.id)}" role="tab" title="${l(e.label)}">
                    <span>${l(e.label)}</span>
                </button>`).join(``);let t=e.mobTabs.querySelector(`.st-ws-mob-tab.is-active`);if(f(t)){let n=t.offsetLeft-(e.mobTabs.clientWidth-t.offsetWidth)/2;e.mobTabs.scrollLeft=Math.max(0,n)}}else e.mobTabs.innerHTML=``}if(!t){Z(!1);return}let i=B.subQuery.trim().toLowerCase(),a=!i;if(i){let t=B.subItems.filter(e=>e.label.toLowerCase().includes(i));e.subList.innerHTML=t.length===0?`<div class="st-ws-sub-empty">没有匹配项</div>`:t.map(e=>ol(e,{canDrag:!1,isHiddenSection:!!(e.hidden||e.groupHidden)})).join(``);return}let o=[],s=null;for(let e of n)e.pinnedTop?(o.push({type:`pinned`,item:e}),s=null):e.kind===`anchor-sub`&&s?s.subs.push(e):(s={type:`group`,primary:e,subs:[]},o.push(s));let c=o.map(e=>{if(e.type===`pinned`)return ol(e.item,{canDrag:!1,isHiddenSection:!1});let t=B.organizing&&a,n=e.subs.length>0?`<div class="st-ws-sub-children" data-parent-key="${l(e.primary.key)}">
                           ${e.subs.map(e=>ol(e,{canDrag:a,isHiddenSection:!1})).join(``)}
                       </div>`:``;return`
                <div class="st-ws-sub-group${e.subs.length>0?` has-subs`:``}"
                     data-group-key="${l(e.primary.key)}"
                     data-item-key="${l(e.primary.key)}"
                     data-drag-scope="primary"${t?` data-drag-item="1"`:``}>
                    ${ol(e.primary,{canDrag:a,isHiddenSection:!1})}
                    ${n}
                </div>`}).join(``);if(r.length>0){let e=r.filter(e=>!e.groupHidden).length,t=B.hiddenSecOpen||B.organizing;c+=`
            <div class="st-ws-hidden-sec${t?` is-open`:``}">
                <button type="button" class="st-ws-hidden-head" data-act="toggle-hidden-sec" aria-expanded="${t?`true`:`false`}">
                    <i class="fa-solid fa-chevron-right st-ws-hidden-arrow"></i>
                    <span>已隐藏</span>
                    <em class="st-ws-hidden-cnt">${e}</em>
                </button>
                <div class="st-ws-hidden-body"${t?``:` hidden`}>
                    ${r.map(e=>ol(e,{canDrag:!1,isHiddenSection:!0})).join(``)}
                </div>
            </div>`}e.subList.innerHTML=c||`<div class="st-ws-sub-empty">暂无目录项</div>`}function cl(e){let t=B.subItems.find(t=>t.id===e);t&&!t.pinnedTop&&(tt({moduleId:B.activeModule,itemKey:t.key,label:t.label,kind:t.kind,parentKey:t.parentKey||``}),tl(),$())}function ll(e){let t=B.subItems.find(t=>t.id===e);if(!t||t.pinnedTop||t.groupHidden)return;let n=!t.hidden;C(B.activeModule,t.key,n),n||cc(t),lc({preserveScroll:!0})}function ul(e){if(e===`fav`)return o().map(e=>e.key);if(e===`primary`)return B.subItems.filter(e=>!e.pinnedTop&&!e.hidden&&!e.groupHidden&&e.kind!==`anchor-sub`).map(e=>e.key);if(e.startsWith(`sub:`)){let t=e.slice(4);return B.subItems.filter(e=>!e.hidden&&!e.groupHidden&&e.kind===`anchor-sub`&&e.parentKey===t).map(e=>e.key)}return[]}function dl(e,t){if(e===`fav`){w(t),sl();return}let n=[],r=new Map,i=[];for(let e of B.subItems)e.pinnedTop||e.hidden||e.groupHidden||(e.kind===`anchor-sub`?(r.has(e.parentKey)||r.set(e.parentKey,[]),r.get(e.parentKey).push(e.key)):i.push(e.key));let a=e===`primary`?t:i;for(let i of a){n.push(i);let a=e===`sub:${i}`?t:r.get(i)||[];for(let e of a)n.push(e)}T(B.activeModule,n),lc({preserveScroll:!0})}function eu(e,t,n){let r=ul(e),i=r.indexOf(t),a=i+n;if(i<0||a<0||a>=r.length)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),dl(e,o)}function tu(e,t,n){Q();let r=B.activeModule===g,i=e.dataset.favKey||``,a=e.dataset.subId||``,o=e.dataset.dragScope||``,s=e.dataset.itemKey||``,c=null;if(!r&&(!(c=B.subItems.find(e=>e.id===a))||c.pinnedTop))return;let u=!B.subQuery.trim()&&!(c?.hidden||c?.groupHidden)?ul(o):[],d=u.indexOf(s),f=d>0,p=d>=0&&d<u.length-1,m=[];if(r)m.push({act:`ctx-unfav`,icon:`fa-solid fa-minus`,label:`移出收藏`}),f&&m.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),p&&m.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),m.push({act:`ctx-org`,icon:B.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:B.organizing?`完成整理`:`整理和排序`});else{let e=b(B.activeModule,c.key);m.push({act:`ctx-fav`,icon:e?`fa-solid fa-star`:`fa-regular fa-star`,label:e?`取消收藏`:`添加到收藏`}),f&&m.push({act:`ctx-up`,icon:`fa-solid fa-arrow-up`,label:`上移`}),p&&m.push({act:`ctx-down`,icon:`fa-solid fa-arrow-down`,label:`下移`}),c.groupHidden||m.push({act:`ctx-hide`,icon:c.hidden?`fa-regular fa-eye`:`fa-regular fa-eye-slash`,label:c.hidden?`恢复显示`:`隐藏并移至底部`}),m.push({act:`ctx-org`,icon:B.organizing?`fa-solid fa-check`:`fa-solid fa-sort`,label:B.organizing?`完成整理`:`整理和排序`})}let h=document.createElement(`div`);h.className=`st-ws-ctx-menu st-shell-root`,h.setAttribute(`role`,`menu`),h.innerHTML=m.map(e=>`
            <button type="button" class="st-ws-ctx-item" data-ctx-act="${e.act}" role="menuitem">
                <i class="${e.icon}"></i>
                <span>${l(e.label)}</span>
            </button>`).join(``),B.root.appendChild(h),B.ctxMenuEl=h;let _=window.innerWidth,v=window.innerHeight,y=h.getBoundingClientRect(),x=Math.max(8,Math.min(t,_-y.width-8)),ee=Math.max(8,Math.min(n,v-y.height-8));h.style.left=`${x}px`,h.style.top=`${ee}px`,h.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ctx-act]`);if(!t)return;let n=t.dataset.ctxAct;Q(),n===`ctx-fav`?cl(a):n===`ctx-unfav`?ed(i):n===`ctx-hide`?ll(a):n===`ctx-up`?eu(o,s,-1):n===`ctx-down`?eu(o,s,1):n===`ctx-org`&&il(!B.organizing)})}function nu(e){e.addEventListener(`pointerdown`,t=>{if(!B.organizing||B.subQuery.trim()||t.pointerType===`mouse`&&t.button!==0||t.target.closest?.(`.st-ws-row-act, .st-ws-hidden-sec`))return;let n=t.target.closest?.(`.st-ws-sub-row`);if(!n||n.classList.contains(`is-pinned`)||n.classList.contains(`is-hidden-item`))return;let r=n.dataset.dragScope||``;if(!r)return;let i=null,a=null;if(r===`fav`?(i=n,a=e):r===`primary`?(i=n.closest(`.st-ws-sub-group`),a=e):r.startsWith(`sub:`)&&(i=n,a=n.closest(`.st-ws-sub-children`)),!f(i)||!f(a)||!i.dataset.itemKey)return;let o=[...a.children].filter(e=>f(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(o.length<2)return;let s=t.clientX,c=t.clientY,l=t.pointerType!==`mouse`,u=r.startsWith(`sub:`)?a.closest(`.st-ws-sub-group`):null,d=!1,p=!1,m=0,h=0,g=c,_=0,v=0,y=0,b=null,x=null,ee=e=>{d&&e.preventDefault()},S=e=>{if(!x)return;let t=e-_+y/2,n=[...a.children].filter(e=>f(e)&&e!==i&&e!==x&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r);if(n.length===0)return;for(let e of n){let n=e.getBoundingClientRect();if(t<n.top+n.height/2){x.nextElementSibling!==e&&a.insertBefore(x,e);return}}let o=n[n.length-1];o.nextElementSibling!==x&&a.insertBefore(x,o.nextElementSibling)},C=()=>{if(h=0,!d||p)return;let t=e.getBoundingClientRect(),n=0;if(g<t.top+36?n=-Math.ceil((t.top+36-g)/36*9):g>t.bottom-36&&(n=Math.ceil((g-(t.bottom-36))/36*9)),n!==0){let t=e.scrollTop;e.scrollTop+=n,e.scrollTop!==t&&S(g)}h=requestAnimationFrame(C)},w=t=>{if(d||p)return;d=!0,Q();let n=i.getBoundingClientRect();_=t-n.top,v=n.top,y=n.height,x=document.createElement(`div`),x.className=`st-ws-drag-placeholder${r.startsWith(`sub:`)?` is-sub`:``}`,x.style.height=`${Math.max(30,Math.round(n.height))}px`,b=i.cloneNode(!0),b.classList.add(`st-ws-drag-ghost`),b.style.left=`${Math.round(n.left)}px`,b.style.top=`${Math.round(n.top)}px`,b.style.width=`${Math.round(n.width)}px`,b.style.height=`${Math.round(n.height)}px`,B.root.appendChild(b),a.insertBefore(x,i),i.classList.add(`is-drag-source-hidden`),e.classList.add(`is-drag-sorting`),u?.classList.add(`is-sub-sorting`);try{window.getSelection?.()?.removeAllRanges?.()}catch{}h=requestAnimationFrame(C)},T=t=>{if(p||(p=!0,clearTimeout(m),h&&(cancelAnimationFrame(h),h=0),window.removeEventListener(`pointermove`,E),window.removeEventListener(`pointerup`,te),window.removeEventListener(`pointercancel`,D),window.removeEventListener(`touchmove`,ee,{passive:!1}),!d)||(B.suppressSubClickUntil=Date.now()+260,b?.remove(),b=null,e.classList.remove(`is-drag-sorting`),u?.classList.remove(`is-sub-sorting`),i.classList.remove(`is-drag-source-hidden`),x?.parentElement===a&&(t&&a.insertBefore(i,x),x.remove()),x=null,!t))return;let n=[...a.children].filter(e=>f(e)&&e.dataset.dragItem===`1`&&e.dataset.dragScope===r).map(e=>e.dataset.itemKey).filter(Boolean),s=o.map(e=>e.dataset.itemKey).filter(Boolean);n.length===s.length&&n.some((e,t)=>e!==s[t])&&dl(r,n)},E=e=>{if(g=e.clientY,!d){let t=Math.hypot(e.clientX-s,e.clientY-c);if(l){t>10&&T(!1);return}if(t>=5)w(e.clientY);else return}if(b){let t=e.clientY-_-v;b.style.transform=`translate3d(0, ${Math.round(t)}px, 0)`}S(e.clientY)},te=()=>T(!0),D=()=>T(!1);l&&(m=window.setTimeout(()=>w(g),160),window.addEventListener(`touchmove`,ee,{passive:!1})),window.addEventListener(`pointermove`,E),window.addEventListener(`pointerup`,te),window.addEventListener(`pointercancel`,D)})}function ru(e){let t=V(e),n=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!f(n))return[];let r=globalThis.__TAURITAVERN_PANEL_RUNTIME__,i=n.dataset?.ttRuntimeSlotId,a=!!(n.isConnected&&i&&r&&B.hosted?.drawerId!==e&&!n.classList.contains(`openDrawer`));if(a)try{r.setVisible?.(i,!0),r.reconcile?.()}catch{}try{let r=ec(e,n,t.mode,!1);return _(e,r).filter(e=>!e.pinnedTop)}finally{if(a)try{r.setVisible?.(i,!1),r.reconcile?.()}catch{}}}function iu(){let e=B.getQuickTools?.()||{tt:[],community:[],topbar:[]},t=[];e.tt.length>0&&t.push({title:`TT 快捷工具`,items:e.tt.map(e=>({moduleId:`st-quick-tt`,itemKey:`qt:tt:${e.key}`,label:e.label,subLabel:`TauriTavern 工具`,icon:e.icon||`fa-solid fa-bolt`,kind:`quick-tool`,toolSource:`tt`,rawToolKey:e.key}))}),e.community.length>0&&t.push({title:`插件快捷菜单`,items:e.community.map(e=>({moduleId:`st-quick-community`,itemKey:`qt:community:${e.key}`,label:e.label,subLabel:`扩展快捷菜单`,icon:e.icon||`fa-solid fa-wand-magic-sparkles`,kind:`quick-tool`,toolSource:`community`,rawToolKey:e.key}))}),e.topbar.length>0&&t.push({title:`第三方顶栏插件`,items:e.topbar.map(e=>({moduleId:`st-quick-topbar`,itemKey:`qt:topbar:${e.key}`,label:e.label,subLabel:`顶栏插件`,icon:e.icon||`fa-solid fa-puzzle-piece`,kind:`quick-tool`,toolSource:`topbar`,rawToolKey:e.key}))}),t.push({title:`快捷入口`,items:[{moduleId:`st-ui-settings`,itemKey:`mod:st-ui-settings`,label:`界面设置（完整页）`,subLabel:`主题、书架、布局与实验项`,icon:`fa-solid fa-gear`,kind:`module`},{moduleId:`worldinfo`,itemKey:`mod:worldinfo`,label:`世界书工作室`,subLabel:`管理世界书与条目`,icon:`fa-solid fa-book-atlas`,kind:`module`}]});let n=[{id:`quick`,label:`TT / 插件 / 快捷`,icon:`fa-solid fa-bolt`,groups:t},{id:`st-ui-settings`,label:`界面设置`,icon:`fa-solid fa-gear`,groups:[{title:`界面设置分组`,items:function(){let e=document.createElement(`div`);return ti(e,{}),_(`st-ui-settings`,ds(e)).filter(e=>!e.pinnedTop)}().map(e=>({moduleId:`st-ui-settings`,itemKey:e.key,label:e.label,subLabel:e.kind===`anchor-sub`?`二级子项`:`设置卡片`,icon:`fa-solid fa-gear`,kind:e.kind,parentKey:e.parentKey||``}))}]}];for(let e of[{id:`extensions-settings-button`,label:`扩展程序`},{id:`user-settings-button`,label:`用户设置`},{id:`ai-config-button`,label:`AI 响应配置`},{id:`sys-settings-button`,label:`API 连接`},{id:`advanced-formatting-button`,label:`AI 回复格式化`}]){let t=ru(e.id);if(t.length===0)continue;let r=V(e.id);n.push({id:e.id,label:e.label,icon:r.icon,groups:[{title:`${e.label}分组`,items:t.map(t=>({moduleId:e.id,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`二级子项`:e.label,icon:r.icon,kind:t.kind,parentKey:t.parentKey||``}))}]})}let r=[`backgrounds-button`,`persona-management-button`,`rightNavHolder`,`WI-SP-button`],i=[];for(let e of r){let t=ru(e);if(t.length===0)continue;let n=V(e);i.push({title:n.title,items:t.map(t=>({moduleId:e,itemKey:t.key,label:t.label,subLabel:t.kind===`anchor-sub`?`${n.title} · 子项`:n.title,icon:n.icon,kind:t.kind,parentKey:t.parentKey||``}))})}return i.length>0&&n.push({id:`others`,label:`其他设置`,icon:`fa-solid fa-ellipsis`,groups:i}),n}function au(){es();let e=B.els?.stage;if(!e)return;B.favPickerOpen=!0,B.els.subTitle.textContent=u()>0?`添加收藏项`:`收藏`,e.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let t=iu();t.some(e=>e.id===B.favPickerTab)||(B.favPickerTab=t[0]?.id||`quick`);let n=B.favPickerQuery.trim().toLowerCase(),r=t.find(e=>e.id===B.favPickerTab)||t[0],i=e=>{let t=n?e.items.filter(e=>e.label.toLowerCase().includes(n)||String(e.subLabel||``).toLowerCase().includes(n)):e.items;return t.length===0?``:`
            <div class="st-ws-fp-group">
                <div class="st-ws-fp-group-title">${l(e.title)}</div>
                <div class="st-ws-fp-grid">
                    ${t.map(e=>{let t=b(e.moduleId,e.itemKey),n=l(JSON.stringify({moduleId:e.moduleId,itemKey:e.itemKey,label:e.label,kind:e.kind,parentKey:e.parentKey||``,icon:e.icon||``,toolSource:e.toolSource||``}));return`
                            <button type="button" class="st-ws-fp-card${t?` is-faved`:``}${e.kind===`anchor-sub`?` is-sub`:``}" data-fp-toggle="${n}">
                                <i class="${l(e.icon)} st-ws-fp-ico" aria-hidden="true"></i>
                                <span class="st-ws-fp-info">
                                    <span class="st-ws-fp-name">${l(e.label)}</span>
                                    <span class="st-ws-fp-sub">${l(e.subLabel||``)}</span>
                                </span>
                                <span class="st-ws-fp-star"><i class="${t?`fa-solid`:`fa-regular`} fa-star"></i></span>
                            </button>`}).join(``)}
                </div>
            </div>`},a=n?t.flatMap(e=>e.groups.map(i)).filter(Boolean).join(``):(r?.groups||[]).map(i).filter(Boolean).join(``);e.innerHTML=`
        <div class="st-ws-fp-wrap">
            <div class="st-ws-fp-head">
                <div class="st-ws-fp-head-text">
                    <h3>选择要收藏的设置项与工具</h3>
                    <p>勾选后立即加入左侧「收藏」列表，随时直达；不需要时可在「界面设置」关闭收藏栏。</p>
                </div>
                <input type="search" class="st-ws-fp-search" placeholder="搜索可收藏的设置、扩展或工具…" value="${l(B.favPickerQuery)}" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-ws-fp-tabs" role="tablist">
                ${t.map(e=>`
                    <button type="button" class="st-ws-fp-tab${!n&&e.id===B.favPickerTab?` is-active`:``}" data-fp-tab="${l(e.id)}" role="tab">
                        <i class="${l(e.icon)}" aria-hidden="true"></i>
                        <span>${l(e.label)}</span>
                    </button>`).join(``)}
            </div>
            <div class="st-ws-fp-body">
                ${a||`<div class="st-ws-sub-empty">没有找到匹配的可收藏项</div>`}
            </div>
        </div>`;let o=e.querySelector(`.st-ws-fp-search`);o&&o.addEventListener(`input`,()=>{B.favPickerQuery=o.value;let e=o.selectionStart??o.value.length;au();let t=B.els?.stage?.querySelector(`.st-ws-fp-search`);if(t){t.focus();try{t.setSelectionRange(e,e)}catch{}}}),sl(),G()}function ou(e){es();let t=B.els?.stage;if(!t)return;t.classList.remove(`is-worldinfo`,`is-custom`,`is-tt-assistant`,`is-paged-mode`);let n=V(e.moduleId),r=e.icon||n.icon||`fa-solid fa-bolt`,i=e.itemKey.replace(/^qt:(tt|community|topbar):/,``),a=e.kind===`module`&&e.moduleId===`worldinfo`;t.innerHTML=`
        <div class="st-ws-fav-tool-card">
            <div class="st-ws-fav-tool-ico"><i class="${l(r)}"></i></div>
            <h3>${l(e.label)}</h3>
            <p>${a?`点击下方按钮直接打开世界书工作室`:`来自 ${l(n.title)}，点击立即打开对应面板或执行操作`}</p>
            <div class="st-ws-fav-empty-acts">
                ${a?`<button type="button" class="st-btn st-btn-primary" data-fav-jump="worldinfo">
                               <i class="fa-solid fa-book-atlas"></i><span>打开世界书</span>
                           </button>`:`<button type="button" class="st-btn st-btn-primary" data-act="fav-run-tool" data-tool-src="${l(e.toolSource||``)}" data-tool-key="${l(i)}" data-tool-label="${l(e.label)}">
                               <i class="fa-solid fa-arrow-up-right-from-square"></i><span>立即打开</span>
                           </button>`}
                <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${l(e.key)}">
                    <i class="fa-solid fa-minus"></i><span>移出收藏</span>
                </button>
            </div>
        </div>`,G()}function su(e){let t=B.els?.stage;if(!t)return null;let n=V(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-banner`);return r||(r=document.createElement(`div`),r.className=`st-ws-fav-banner`,t.prepend(r)),r.innerHTML=`
        <span class="st-ws-fav-origin">
            <i class="${l(n.icon)}" aria-hidden="true"></i>
            <span>来自 ${l(n.title)}</span>
        </span>
        <button type="button" class="st-btn st-btn-ghost st-ws-fav-goto" data-act="fav-goto-mod" data-mod-id="${l(e.moduleId)}" data-item-key="${l(e.itemKey)}">
            <span>查看完整页面</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>`,r}function cu(e){let t=B.els?.stage;if(!t)return;let n=V(e.moduleId),r=t.querySelector(`:scope > .st-ws-fav-missing`);r||(r=document.createElement(`div`),r.className=`st-ws-fav-missing`,t.appendChild(r)),r.innerHTML=`
        <p>当前未找到「${l(e.label)}」，所属扩展可能未启用或当前模式下暂不显示。</p>
        <div class="st-ws-fav-empty-acts">
            <button type="button" class="st-btn st-btn-ghost" data-act="fav-goto-mod" data-mod-id="${l(e.moduleId)}" data-item-key="${l(e.itemKey)}">
                <i class="${l(n.icon)}"></i><span>前往${l(n.title)}</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost" data-act="remove-fav" data-fav-key="${l(e.key)}">
                <i class="fa-solid fa-minus"></i><span>移出收藏</span>
            </button>
        </div>`}function lu(e){let t=V(e).mode,n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return null;let a=r.classList.contains(`pinnedOpen`);return B.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},B.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),sa(r,!0),oa(r,!0),t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,e),dc(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,e)):t===`formatting`?(r.classList.add(`st-ws-mode-formatting`),r.dataset.ttAssistant===`assistant`&&nc(r,!1),X(r,e)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,e)):(r.classList.add(`st-ws-mode-flat`),X(r,e)),r}function uu(e,t,n,r){let i=B.els?.stage;if(!i||!e||!n)return;da(),i.classList.add(`is-paged-mode`);let a=q(n.el);no(a);let o=e=>f(e)&&(e.matches(`.inline-drawer, details, .st-ws-sec-block, .st-set-card`)||e.id===`completion_prompt_manager`||!e.matches(`h3, h4, .standoutHeader, .title_restorable`)),s=a,c=!1;if(n.kind===`anchor-sub`&&!o(a)){let e=r.indexOf(n);for(let t=e-1;t>=0;t--)if(r[t].kind!==`anchor-sub`){s=q(r[t].el),c=!0;break}}if(f(s)&&s!==e&&e.contains(s)){if(o(s))eo(e,s);else for(let t of e.querySelectorAll(`.inline-drawer, details, .st-ws-sec-block, #completion_prompt_manager`))f(t)&&!t.contains(s)&&t.classList.add(`st-ws-paged-hidden`);let t=s.classList.contains(`inline-drawer`)?s:s.querySelector(`:scope > .inline-drawer`)||s.querySelector(`.inline-drawer`);f(t)&&!s.classList.contains(`st-ws-sec-block`)&&z(t,!0)}if(c&&f(a)&&a!==e){let e=i.getBoundingClientRect(),t=lo(a);i.scrollTop=Math.max(0,i.scrollTop+(t.top-e.top)-18)}else i.scrollTop=0}function du(e,{preserveHosted:n=!1}={}){let r=o();if(r.length===0){B.activeFavKey=null,au();return}B.favPickerOpen=!1;let i=r.find(t=>t.key===e)||r[0];if(B.activeFavKey=i.key,B.els.subTitle.textContent=i.label,al(),B.els.subList)for(let e of B.els.subList.querySelectorAll(`.st-ws-sub-row[data-fav-key]`)){let t=e.dataset.favKey===i.key;e.classList.toggle(`is-active`,t),e.querySelector(`.st-ws-sub-item`)?.classList.toggle(`is-active`,t)}if(B.els.mobTabs)for(let e of B.els.mobTabs.querySelectorAll(`.st-ws-mob-tab[data-fav-key]`))e.classList.toggle(`is-active`,e.dataset.favKey===i.key);let a=B.els.stage;if(B.els?.stage?.querySelector(`:scope > .st-ws-fav-missing`)?.remove(),i.kind===`quick-tool`||i.kind===`module`&&i.moduleId===`worldinfo`){ou(i);return}if(i.moduleId===`st-ui-settings`){es(),a.classList.add(`is-custom`),su(i);let e=document.createElement(`div`);e.className=`st-ws-fav-custom-host`,a.appendChild(e);let t=i.kind===`module`,n=()=>{if(t){a.scrollTop=0;return}let n=_(`st-ui-settings`,ds(e)),r=n.find(e=>e.key===i.itemKey)||n.find(e=>e.label.toLowerCase()===i.label.toLowerCase());if(!r){e.classList.add(`st-ws-paged-hidden`),cu(i);return}s(i.moduleId,i.itemKey,r.label);let o=r.el?.closest?.(`.st-set-card`)||r.el;for(let t of e.querySelectorAll(`.st-set-card`))t.classList.toggle(`st-ws-paged-hidden`,t!==o);if(r.kind===`anchor-sub`&&f(r.el)){let e=a.getBoundingClientRect(),t=lo(r.el);a.scrollTop=Math.max(0,a.scrollTop+(t.top-e.top)-18)}else a.scrollTop=0};ti(e,{onSkinChange:()=>B.onSkinChange?.(),onRerender:n,onClearLocalCache:ea}),n(),G();return}if(a.classList.remove(`is-custom`,`is-worldinfo`,`is-tt-assistant`),n&&B.hosted?.drawerId===i.moduleId&&B.hosted.node?.isConnected)su(i),da(),B.hosted.mode===`extensions`&&X(B.hosted.node,i.moduleId,{onlyNew:!0});else{if(es(),su(i),!lu(i.moduleId)){cu(i),G();return}i.moduleId===`WI-SP-button`&&t()}let c=B.hosted.node,l=B.hosted.mode,u=_(i.moduleId,ec(i.moduleId,c,l,!0)),d=u.find(e=>e.key===i.itemKey)||u.find(e=>e.label.toLowerCase()===i.label.toLowerCase());d?(s(i.moduleId,i.itemKey,d.label),uu(c,l,d,u),G()):(c.classList.add(`st-ws-paged-hidden`),cu(i),G())}function ed(e){if(!e)return;let t=o().findIndex(t=>t.key===e);n(e),tl();let r=o();r.length===0?(B.activeFavKey=null,B.organizing=!1,au()):B.favPickerOpen?au():B.activeFavKey===e?(B.activeFavKey=(r[Math.min(t,r.length-1)]||r[0]).key,sl(),du(B.activeFavKey)):sl()}function td(e={}){Z(!1),B.els.head.hidden=!1,B.favPickerQuery=``;let t=o();if(t.length===0||e.openPicker){B.activeFavKey=t[0]?.key??null,au();return}B.favPickerOpen=!1;let n=(e.favKey&&t.some(t=>t.key===e.favKey)?e.favKey:null)||(B.activeFavKey&&t.some(e=>e.key===B.activeFavKey)?B.activeFavKey:null)||t[0].key;B.activeFavKey=n,sl(),du(n)}function nd(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&(r.el===e||r.el.contains(e)))return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.el&&r.kind!==`anchor-top`&&r.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return r.kind===`anchor-sub`?{outline:t.slice(0,n).reverse().find(e=>e.kind!==`anchor-sub`)?.label||r.label,subOutline:r.label}:{outline:r.label,subOutline:``}}return{outline:t[0]?.label||``,subOutline:``}}function rd(){let e=V(`st-ui-settings`),t=document.createElement(`div`);ti(t,{});let n=[{moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:e.title,subOutlineTitle:``,title:e.title,desc:ai[`st-ui-settings`]||``,level:`module`,targetId:``,targetText:e.title,outlineText:``}];for(let r of t.querySelectorAll(`.st-set-card`)){let t=Y(r,``);t&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:``,title:t,desc:J(r.querySelector(`.st-set-card-desc`),80),level:`outline`,targetId:``,targetText:t,outlineText:t});let i=``;for(let a of r.querySelectorAll(`.st-set-subhead, .st-set-row`)){if(a.classList.contains(`st-set-subhead`)){(i=J(a,40))&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:i,desc:`${e.title} · ${t}`,level:`sub-outline`,targetId:``,targetText:i,outlineText:i});continue}let r=J(a.querySelector(`.st-set-row-t`),48),o=J(a.querySelector(`.st-set-row-s`),90);r&&n.push({moduleId:`st-ui-settings`,moduleTitle:e.title,moduleIcon:e.icon,outlineTitle:t,subOutlineTitle:i,title:r,desc:o,level:`setting`,targetId:``,targetText:r,outlineText:i||t})}}return n}function id(e){let t=V(e),n=[{moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:t.title,subOutlineTitle:``,title:t.title,desc:ai[e]||``,level:`module`,targetId:``,targetText:t.title,outlineText:``}],r=document.getElementById(e)?.querySelector(`:scope > .drawer-content`);if(!f(r))return n;let i=globalThis.__TAURITAVERN_PANEL_RUNTIME__,a=r.dataset?.ttRuntimeSlotId,o=!!(r.isConnected&&a&&i&&B.hosted?.drawerId!==e&&!r.classList.contains(`openDrawer`));if(o)try{i.setVisible?.(a,!0),i.reconcile?.()}catch{}try{let i=ec(e,r,t.mode,!1),a=new Set,o=e=>{let t=`${e.level}::${e.title.toLowerCase()}::${e.outlineTitle.toLowerCase()}`;a.has(t)||(a.add(t),n.push(e))};for(let n of i){if(!n.label||n.id===`__top__`)continue;let r=nd(n.el,i),a=n.kind===`anchor-sub`;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:a?r.outline||t.title:n.label,subOutlineTitle:a?n.label:``,title:n.label,desc:a?`${t.title} · ${r.outline}`:t.title,level:a?`sub-outline`:`outline`,targetId:n.el?.id||``,targetText:n.label,outlineText:n.label})}let s=r.querySelectorAll(`label.checkbox_label, label[for], .range-block-title, .inline-drawer-toggle, h3, h4, summary, select[id], .menu_button[id], button[id], input[placeholder]`);for(let n of s){if(!f(n)||co(n)||n.closest(`.popup, dialog`))continue;let a=``,s=n.id||``;if(D(n,`SELECT`)){let e=n.getAttribute(`aria-labelledby`),t=e?document.getElementById(e):null;a=t?J(t,48):n.getAttribute(`title`)||``}else D(n,`INPUT`)?a=n.getAttribute(`placeholder`)||n.getAttribute(`aria-label`)||n.getAttribute(`title`)||``:(a=J(n,48),!s&&D(n,`LABEL`)&&n.htmlFor&&(s=n.htmlFor));if(!(a=String(a||``).trim())||a.length<2||/^[\d\s.%+\-/*]+$/.test(a))continue;let c=nd(n,i),l=D(n,`LABEL`)&&n.htmlFor?r.querySelector(`[data-for="${CSS.escape(n.htmlFor)}"]`):null,u=l?J(l,90):``;o({moduleId:e,moduleTitle:t.title,moduleIcon:t.icon,outlineTitle:c.outline||t.title,subOutlineTitle:c.subOutline||``,title:a,desc:u,level:`setting`,targetId:s,targetText:a,outlineText:c.subOutline||c.outline||``})}}finally{if(o)try{i.setVisible?.(a,!1),i.reconcile?.()}catch{}}return n}function ad(){let e=[],t=la();for(let n of t){if(n.id===`st-ws-favorites`)continue;if(li.has(n.id)){e.push(...li.get(n.id));continue}let t;n.id===`worldinfo`?(t=[{moduleId:`worldinfo`,moduleTitle:n.title,moduleIcon:n.icon,outlineTitle:n.title,subOutlineTitle:``,title:n.title,desc:ai.worldinfo,level:`module`,targetId:``,targetText:n.title,outlineText:``}],document.getElementById(`WI-SP-button`)&&t.push(...id(`WI-SP-button`))):t=n.id===`st-ui-settings`?rd():id(n.id),li.set(n.id,t),e.push(...t)}return e}function od(e,t=12){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=n.split(/\s+/).filter(Boolean);if(r.length===0)return[];let i=ad(),a=[],o=new Set;for(let e of i){let t=e.title.toLowerCase(),i=`${e.outlineTitle} ${e.subOutlineTitle}`.toLowerCase(),s=e.moduleTitle.toLowerCase(),c=`${t} ${i} ${s} ${(e.desc||``).toLowerCase()}`;if(!r.every(e=>c.includes(e)))continue;let l=`${e.moduleId}::${t}::${e.outlineTitle.toLowerCase()}`;if(o.has(l))continue;o.add(l);let u=0;t===n?u+=160:t.startsWith(n)?u+=110:t.includes(n)?u+=80:r.every(e=>t.includes(e))?u+=55:i.includes(n)||s.includes(n)?u+=35:u+=15,e.level===`module`?u+=28:e.level===`outline`?u+=20:e.level===`sub-outline`&&(u+=14),a.push({item:e,score:u})}return a.sort((e,t)=>t.score-e.score||e.item.title.length-t.item.title.length),a.slice(0,t).map(e=>e.item)}function sd(e,t){if(!t||!e)return null;if(t.targetId){let n=document.getElementById(t.targetId);if(n&&e.contains(n))return n}let n=String(t.targetText||``).trim().toLowerCase();if(!n)return null;let r=e.querySelectorAll(`.st-set-row, .st-set-card-h, .st-set-subhead, .inline-drawer-toggle, .standoutHeader, .title_restorable, h3, h4, summary, label.checkbox_label, label[for], .range-block-title, .menu_button, button, select[aria-labelledby]`),i=null;for(let e of r){if(!f(e)||co(e))continue;let t=(e.classList.contains(`st-set-row`)?J(e.querySelector(`.st-set-row-t`),60):J(e,60)).toLowerCase();if(t){if(t===n)return e;!i&&t.includes(n)&&(i=e)}}return i}function cd(e){if(!B.mounted||!B.els?.stage||!e)return!1;let t=B.els.stage,n=B.hosted?.node;if(n?.id===`AdvancedFormatting`&&n.classList.contains(`st-ws-mode-tt-assistant`)&&(String(e.outlineText||e.targetText).includes(`应用助手`)||(nc(n,!1),X(n,B.activeModule),uc())),e.level===`outline`||e.level===`sub-outline`){let t=String(e.targetText||e.outlineText||``).toLowerCase(),n=B.subItems.find(e=>e.label.toLowerCase()===t)||B.subItems.find(e=>e.label.toLowerCase().includes(t));if(n)return rc(n.id),!0}let r=sd(t,e);if(!r&&e.outlineText){let t=B.subItems.find(t=>t.label.toLowerCase()===e.outlineText.toLowerCase());if(t)return rc(t.id),!0}if(!r)return!1;no(r);let i=q(r.closest(`.st-set-row, .range-block, .inline-drawer-toggle, .title_restorable, .standoutHeader`)||r),a=B.subItems.find(e=>e.el&&(e.el===i||e.el.contains(i)))||B.subItems.find(t=>e.outlineText&&t.label.toLowerCase()===e.outlineText.toLowerCase())||B.subItems[0];H()===`paged`&&a&&U(a.id),a&&tc(a.id,{scrollSidebar:!0,scrollMobTabs:!0}),G(),B.scrollSpyLockUntil=Date.now()+650;let o=t.getBoundingClientRect(),s=lo(i),c=Math.max(0,t.scrollTop+(s.top-o.top)-24);return t.scrollTo({top:c,behavior:`smooth`}),i.classList.remove(`st-ws-anchor-flash`),i.offsetWidth,i.classList.add(`st-ws-anchor-flash`),window.setTimeout(()=>i?.classList?.remove(`st-ws-anchor-flash`),1100),!0}function ld(){if(document.body.classList.contains(`st-shelf-open`))return``;let e=E();if(!e)return``;let t=Number(e.characterId),n=Number.isInteger(t)&&t>=0?e.characters?.[t]:null,r=String(n?.data?.extensions?.world??``).trim();if(r)return r;let i=String(e.chatMetadata?.world_info??``).trim();if(i)return i;let a=n?.avatar?String(n.avatar).replace(/\.[^.]+$/,``):``,o=e.worldInfo?.charLore;if(a&&Array.isArray(o)){let e=o.find(e=>e?.name===a),t=Array.isArray(e?.extraBooks)?String(e.extraBooks[0]??``).trim():``;if(t)return t}return``}function ud(e,t={}){if(!B.mounted||e!==`st-ws-favorites`&&e!==`worldinfo`&&e!==`st-ui-settings`&&!le.has(e))return;if(B.activeModule===e&&!t.forceOpen&&!t.bookName&&!t.target&&!t.favKey&&!t.focusKey){tf();return}if(Q(),B.organizing=!1,B.hiddenSecOpen=!1,B.favPickerOpen=!1,e===`WI-SP-button`){if(es(),O(document.body,`st-ws-open`,!0),ce(),aa(),B.root.classList.add(`is-open`),B.root.setAttribute(`aria-hidden`,`false`),dd(t),t.focusKey){let e=B.subItems.find(e=>e.key===t.focusKey);e&&rc(e.id)}else t.target&&window.setTimeout(()=>cd(t.target),40);return}es(),B.activeModule=e;let n=V(e);if(B.els.modTitle.textContent=n.title,B.els.subTitle.textContent=n.title,B.els.subSearch.value=``,B.subQuery=``,W(!1),O(document.body,`st-ws-open`,!0),ce(),aa(),B.root.classList.add(`is-open`),B.root.setAttribute(`aria-hidden`,`false`),e===`st-ws-favorites`)td(t),Z(rl(g,t));else if(e===`worldinfo`){B.els.subCol.hidden=!0,B.els.subToggle&&(B.els.subToggle.hidden=!0),B.els.mobTabsWrap&&(B.els.mobTabsWrap.hidden=!0),B.els.layoutToggle&&(B.els.layoutToggle.hidden=!0),B.els.head.classList.remove(`has-mob-tabs`),Z(!1),B.els.head.hidden=!0,B.els.stage.classList.add(`is-worldinfo`);let e=t.bookName||ld();B.onMountWorldInfo?.(B.els.stage,{bookName:e,onOpenLegacy:()=>dd(),onClose:()=>tf()})}else if(e===`st-ui-settings`){Z(!1),B.els.head.hidden=!1,B.els.stage.classList.add(`is-custom`);let e=()=>{let e=B.activeSubId;B.subItems=_(`st-ui-settings`,ds(B.els.stage)),sc(),B.activeSubId=B.subItems.some(t=>t.id===e)?e:B.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??B.subItems[0]?.id??null,$(),U(B.activeSubId)};ti(B.els.stage,{onSkinChange:()=>B.onSkinChange?.(),onRerender:e,onClearLocalCache:ea}),e(),B.els.stage.scrollTop=0,Z(rl(`st-ui-settings`,t))}else Z(!1),B.els.head.hidden=!1,ef(e,n.mode),Z(rl(e,t));if(tl(),G(),t.focusKey&&e!==`worldinfo`&&e!==`st-ws-favorites`){let e=B.subItems.find(e=>e.key===t.focusKey);e&&window.setTimeout(()=>rc(e.id),20)}else t.target&&e!==`worldinfo`&&e!==`st-ws-favorites`&&window.setTimeout(()=>cd(t.target),30);B.onStateChange?.(B.activeModule)}function dd(e={}){es(),B.activeModule=`WI-SP-button`,B.els.head.hidden=!1,B.els.modTitle.textContent=`世界书 · 全局设置`,B.els.subTitle.textContent=`世界书 · 全局设置`,ef(`WI-SP-button`,`generic`),Z(rl(`WI-SP-button`,e)),t(),tl(),B.onStateChange?.(`worldinfo`)}function ef(e,t){let n=document.getElementById(e),r=n?.querySelector(`:scope > .drawer-content`),i=n?.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!r)return;let a=r.classList.contains(`pinnedOpen`);B.hosted={drawerId:e,node:r,origParent:r.parentElement,origNextSibling:r.nextSibling,iconEl:i,wasPinned:a,mode:t},B.els.stage.appendChild(r),r.classList.add(`pinnedOpen`,`st-ws-hosted`),sa(r,!0),oa(r,!0),i&&(i.classList.remove(`closedIcon`),i.classList.add(`openIcon`));let o=[];t===`extensions`?(r.classList.add(`st-ws-mode-ext`),X(r,B.activeModule),o=cs(r),dc(r)):t===`user-settings`?(r.classList.add(`st-ws-mode-user-settings`),X(r,B.activeModule),o=as(r)):t===`formatting`?(r.querySelector(`:scope > #tt-assistant`)?nc(r,!0):(r.classList.add(`st-ws-mode-formatting`),X(r,B.activeModule)),o=os(r)):t===`ai-config`?(r.classList.add(`st-ws-mode-ai-config`),X(r,B.activeModule),o=ss(r)):t===`generic`?(r.classList.add(`st-ws-mode-flat`),X(r,B.activeModule),o=us(r,V(B.activeModule).title)):(r.classList.add(`st-ws-mode-flat`),o=[]),B.subItems=_(B.activeModule,o),sc(),B.activeSubId=B.subItems.find(e=>!e.hidden&&!e.groupHidden)?.id??B.subItems[0]?.id??null,$(),U(B.activeSubId),G(),B.els.stage.scrollTop=0,li.delete(B.activeModule),r.id===`right-nav-panel`&&r.querySelector(`#rm_print_characters_block`)?.dispatchEvent(new Event(`scroll`))}function tf(){B.mounted&&B.activeModule&&(Q(),B.organizing=!1,Z(!1),dn(),W(!1),es(),B.activeModule=null,O(document.body,`st-ws-open`,!1),ce(),B.root.classList.remove(`is-open`),B.root.setAttribute(`aria-hidden`,`true`),B.onStateChange?.(null))}function nf(){return B.activeModule}function rf(){return!!B.activeModule}function af(){return!B.mounted||!B.activeModule?!1:B.ctxMenuEl?(Q(),!0):er()?!0:B.els?.mobMoreMenu&&!B.els.mobMoreMenu.hidden?(W(!1),!0):B.root?.classList.contains(`is-sub-drawer-open`)?B.organizing?(il(!1),!0):(Z(!1),!0):(B.activeModule===`worldinfo`&&a()||tf(),!0)}function of(e,t){let n=e=>{let t=Math.max(176,Math.min(380,Math.round(e)));return B.root&&B.root.style.setProperty(`--st-ws-sub-w`,`${t}px`),t};n(F().wsSubWidth),e.addEventListener(`pointerdown`,r=>{r.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(r.pointerId);let i=t.getBoundingClientRect().left,a=F().wsSubWidth,o=e=>{a=n(e.clientX-i)},s=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,o),window.removeEventListener(`pointerup`,s),P(`wsSubWidth`,a)};window.addEventListener(`pointermove`,o),window.addEventListener(`pointerup`,s)})}function sf({onStateChange:t,onMountWorldInfo:n,onUnmountWorldInfo:r,onSkinChange:i,getQuickTools:a,triggerQuickTool:s}={}){if(B.mounted||document.getElementById(ni))return;B.mounted=!0,de()||!te()||R||si||(si=e(()=>import(`/scripts/drawers.js`).then(e=>{R=e}),[]).catch(()=>{})),aa(),window.addEventListener(`tt-window-changed`,aa),window.addEventListener(`resize`,aa,{passive:!0}),B.onStateChange=t??null,B.onMountWorldInfo=n??null,B.onUnmountWorldInfo=r??null,B.onSkinChange=i??null,B.getQuickTools=a??null,B.triggerQuickTool=s??null;let l=document.createElement(`div`);l.id=ni,l.className=`st-shell-root`,l.setAttribute(`aria-hidden`,`true`),l.innerHTML=`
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
        </div>`,document.body.appendChild(l),B.root=l,B.els={modalRail:l.querySelector(`.st-ws-mrail`),subCol:l.querySelector(`.st-ws-sub`),subVeil:l.querySelector(`.st-ws-sub-veil`),subToggle:l.querySelector(`.st-ws-sub-toggle`),modTitle:l.querySelector(`.st-ws-mod-title`),favAddBtn:l.querySelector(`.st-ws-fav-add-btn`),orgBtn:l.querySelector(`.st-ws-org-btn:not(.st-ws-fav-add-btn)`),orgBar:l.querySelector(`.st-ws-org-bar`),orgHint:l.querySelector(`.st-ws-org-hint`),orgReset:l.querySelector(`.st-ws-org-reset`),subSearch:l.querySelector(`.st-ws-sub-search`),subList:l.querySelector(`.st-ws-sub-list`),head:l.querySelector(`.st-ws-head`),subTitle:l.querySelector(`.st-ws-sub-title`),mobTabsWrap:l.querySelector(`.st-ws-mob-tabs-wrap`),mobTabs:l.querySelector(`.st-ws-mob-tabs`),layoutToggle:l.querySelector(`.st-ws-layout-btn`),expandToggle:l.querySelector(`.st-ws-expand-btn`),mobMoreWrap:l.querySelector(`.st-ws-mob-more-wrap`),mobMoreBtn:l.querySelector(`.st-ws-mob-more-btn`),mobMoreMenu:l.querySelector(`.st-ws-mob-more-menu`),mobMoreLayout:l.querySelector(`.st-ws-mob-layout-item`),mobMoreExpand:l.querySelector(`.st-ws-mob-expand-item`),closeBtn:l.querySelector(`.st-ws-close-btn`),stage:l.querySelector(`.st-ws-stage`)},of(l.querySelector(`.st-ws-sub-resizer`),B.els.subCol),l.querySelector(`.st-ws-backdrop`).addEventListener(`click`,()=>tf()),B.els.closeBtn?.addEventListener(`click`,()=>tf()),B.els.expandToggle?.addEventListener(`click`,()=>oo()),B.els.mobMoreBtn?.addEventListener(`click`,e=>{e.stopPropagation(),W(!!B.els.mobMoreMenu?.hidden)}),B.els.mobMoreLayout?.addEventListener(`click`,()=>{let e=H()===`paged`?`scroll`:`paged`;W(!1),P(`wsLayoutMode`,e)}),B.els.mobMoreExpand?.addEventListener(`click`,()=>{W(!1),oo()}),B.outsidePointerHandler=e=>{!B.ctxMenuEl||m(e.target)&&B.ctxMenuEl.contains(e.target)||Q(),B.els?.mobMoreMenu&&!B.els.mobMoreMenu.hidden&&(m(e.target)&&B.els.mobMoreWrap?.contains(e.target)||W(!1))},document.addEventListener(`pointerdown`,B.outsidePointerHandler,{passive:!0}),B.els.subToggle.addEventListener(`click`,()=>{Z(!B.root.classList.contains(`is-sub-drawer-open`))}),B.els.favAddBtn?.addEventListener(`click`,()=>{B.activeModule===`st-ws-favorites`&&(B.favPickerOpen&&u()>0?(du(B.activeFavKey||o()[0]?.key),sl()):(B.favPickerQuery=``,au(),nl()&&Z(!1)))}),B.els.orgBtn?.addEventListener(`click`,()=>{il(!B.organizing)}),B.els.orgReset?.addEventListener(`click`,()=>{if(B.activeModule&&B.activeModule!==`st-ws-favorites`){for(let e of B.subItems)e.hidden&&cc(e);c(B.activeModule),B.hiddenSecOpen=!1,lc({preserveScroll:!1})}}),l.querySelector(`[data-act="close-sub"]`)?.addEventListener(`click`,()=>Z(!1)),B.els.subVeil.addEventListener(`click`,()=>Z(!1)),B.unbindSwipe?.(),B.unbindSwipe=it(l.querySelector(`.st-ws-shell`),{maxWidth:768,extraExcludeSelector:`.st-ws-sub.is-organizing .st-ws-sub-list`,isOpen:()=>!!B.root?.classList.contains(`is-sub-drawer-open`),canOpen:()=>rf()&&!(!B.els?.subCol||B.els.subCol.hidden)&&!document.querySelector(`#st-settings-confirm-modal.is-open`),canClose:()=>rf(),onOpen:()=>Z(!0),onClose:()=>Z(!1)}),B.els.modalRail.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ws-mod]`);t&&ud(t.dataset.wsMod,{forceOpen:!0})}),B.els.subList.addEventListener(`click`,e=>{if(Date.now()<B.suppressSubClickUntil)return;Q();let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`toggle-fav`){cl(t.dataset.subId);return}if(e===`toggle-hide`){ll(t.dataset.subId);return}if(e===`remove-fav`){ed(t.dataset.favKey);return}if(e===`toggle-hidden-sec`){B.hiddenSecOpen=!B.hiddenSecOpen,$();return}}let n=e.target.closest(`.st-ws-sub-item[data-fav-key]`);if(n){du(n.dataset.favKey),Z(!1);return}let r=e.target.closest(`.st-ws-sub-item[data-sub-id]`);r&&(rc(r.dataset.subId),Z(!1))}),B.els.subList.addEventListener(`contextmenu`,e=>{let t=e.target.closest(`.st-ws-sub-row`);t&&!t.classList.contains(`is-pinned`)&&(e.preventDefault(),tu(t,e.clientX,e.clientY))}),B.els.subList.addEventListener(`scroll`,Q,{passive:!0}),nu(B.els.subList),B.els.mobTabs?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fav-key]`);if(t){du(t.dataset.favKey);return}let n=e.target.closest(`[data-sub-id]`);n&&rc(n.dataset.subId)}),B.els.layoutToggle?.addEventListener(`click`,()=>{let e=H()===`paged`?`scroll`:`paged`;P(`wsLayoutMode`,e)}),B.els.subSearch.addEventListener(`input`,()=>{B.subQuery=B.els.subSearch.value,$()}),B.els.stage.addEventListener(`scroll`,ac,{passive:!0}),B.els.stage.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fp-tab]`);if(t){B.favPickerTab=t.dataset.fpTab,B.favPickerQuery=``,au();return}let n=e.target.closest(`[data-fp-toggle]`);if(n){try{let e=JSON.parse(n.dataset.fpToggle||`{}`),t=tt(e);n.classList.toggle(`is-faved`,t);let r=n.querySelector(`.st-ws-fp-star i`);r&&(r.className=`${t?`fa-solid`:`fa-regular`} fa-star`),tl(),sl()}catch{}return}let r=e.target.closest(`[data-act="fav-run-tool"]`);if(r){B.triggerQuickTool?.(r.dataset.toolSrc||``,r.dataset.toolKey||``,r.dataset.toolLabel||``)||globalThis.toastr?.info?.(`当前未找到该快捷工具，请确认对应扩展已启用`);return}let i=e.target.closest(`[data-fav-jump]`);if(i){ud(i.dataset.favJump,{forceOpen:!0});return}let a=e.target.closest(`[data-act="fav-goto-mod"]`);if(a){ud(a.dataset.modId,{forceOpen:!0,focusKey:a.dataset.itemKey||``});return}let o=e.target.closest(`[data-act="remove-fav"]`);if(o){ed(o.dataset.favKey);return}let s=e.target.closest(`.st-ws-sec-collapsed`);if(s){s.classList.remove(`st-ws-sec-collapsed`);return}B.activeModule===`rightNavHolder`&&e.target.closest(`.character_select, .group_select, #rm_button_back_from_create`)&&el();let c=e.target.closest(`.inline-drawer-toggle`);if(!c||!B.hosted?.node)return;let l=c.closest(`.inline-drawer`);if(!f(l))return;let u=l.dataset.btuDrawerKey;window.setTimeout(()=>{if(!l.isConnected||(G(),!u))return;let e=ra(l),t=ui();e?Object.hasOwn(t,u)&&(delete t[u],di()):(t[u]=!0,di())},45)}),B.els.stage.addEventListener(`toggle`,e=>{D(e.target,`DETAILS`)&&G()},!0),B.els.stage.addEventListener(`change`,e=>{B.hosted&&D(e.target,`SELECT`)&&el()});let d=H(),p=F().showWorkspaceFavorites!==!1;B.unsubPrefs=M(e=>{B.root&&Number.isFinite(e.wsSubWidth)&&B.root.style.setProperty(`--st-ws-sub-w`,`${e.wsSubWidth}px`);let t=e.showWorkspaceFavorites!==!1;t!==p&&(p=t,rf()&&(tl(),!t&&B.activeModule===`st-ws-favorites`&&ud(`st-ui-settings`,{forceOpen:!0})));let n=e.wsLayoutMode===`paged`?`paged`:`scroll`;if(n!==d&&(d=n,rf()&&B.activeModule!==`worldinfo`)){if(io(),U(B.activeSubId),n===`scroll`&&B.activeSubId){let e=B.subItems.find(e=>e.id===B.activeSubId);if(f(e?.el)&&e.el!==B.hosted?.node){let t=B.els.stage;t.scrollTop=Math.max(0,t.scrollTop+(e.el.getBoundingClientRect().top-t.getBoundingClientRect().top)-14)}}else n===`paged`&&(B.els.stage.scrollTop=0)}}),B.escHandler=e=>{if(e.key===`Escape`&&rf()){if(B.ctxMenuEl){Q();return}if(er()||document.querySelector(`dialog[open], .popup[open]`))return;if(B.els?.mobMoreMenu&&!B.els.mobMoreMenu.hidden){W(!1);return}if(B.organizing){il(!1);return}tf()}},document.addEventListener(`keydown`,B.escHandler)}function cf(){Q(),window.removeEventListener(`tt-window-changed`,aa),window.removeEventListener(`resize`,aa),B.outsidePointerHandler&&(document.removeEventListener(`pointerdown`,B.outsidePointerHandler),B.outsidePointerHandler=null),B.escHandler&&(document.removeEventListener(`keydown`,B.escHandler),B.escHandler=null),B.unsubPrefs?.(),B.unsubPrefs=null,B.unbindSwipe?.(),B.unbindSwipe=null,dn(),I?.remove(),I=null,document.body.classList.remove(`st-mob-fullscreen`),tf(),B.root?.remove(),B.root=null,B.els=null,B.mounted=!1}export{le as BUILTIN_DRAWER_IDS,g as FAVORITES_MODULE_ID,tf as closeWorkspace,cd as focusWorkspaceTarget,nf as getActiveWorkspaceModule,u as getFavoritesCount,af as handleWorkspaceBack,rf as isWorkspaceOpen,sf as mountWorkspace,dt as onFavoritesChange,ud as openWorkspace,od as searchWorkspaceEntries,cf as unmountWorkspace};