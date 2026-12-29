import{Dt as e,Nt as t,S as n,b as r,dn as i,n as a,t as o,x as s}from"../index.js";var c=`st-onboarding-modal`,l={open:!1,step:0,overlayEl:null,onDoneCb:null};function u(e,t){if(typeof e?.getPreview==`function`){let n=e.getPreview(t);if(n&&typeof n==`object`)return n}return e?.preview||{bg:`#232630`,card:`#2e3240`,accent:`#4e94ff`,style:`flat`}}function d(){let t=l.overlayEl;if(!t)return;let a=e(),o=r(),c=s(a.skin),d=!!c?.capabilities?.reader,f=l.step,p=``;if(f===0)p=`
            <div class="st-ob-hero">
                <div class="st-ob-badge"><i class="fa-solid fa-sparkles" aria-hidden="true"></i> 欢迎体验</div>
                <h2 class="st-ob-title">欢迎使用 BetterTavern UI</h2>
                <p class="st-ob-lead">为你重构酒馆的书架、世界书与阅读工作台，花 10 秒挑一个顺眼的风格即可开始。</p>
            </div>
            <div class="st-ob-features">
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-book-open"></i></span>
                    <div>
                        <strong>现代书架管理</strong>
                        <span>虚拟滚动万卡不卡，支持三视图切换、标签筛选与多存档直达</span>
                    </div>
                </div>
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-palette"></i></span>
                    <div>
                        <strong>统一主题架构</strong>
                        <span>一键切换风格与变体，不再在酒馆主题列表留下杂乱重复项</span>
                    </div>
                </div>
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-sliders"></i></span>
                    <div>
                        <strong>清爽阅读交互</strong>
                        <span>自由定制电脑与手机端单/双栏工具条、滑动隐藏与划线笔记</span>
                    </div>
                </div>
            </div>`;else if(f===1)p=`
            <div class="st-ob-step-head">
                <h2 class="st-ob-title">挑选界面外观</h2>
                <p class="st-ob-lead">点击即刻预览效果，之后可在「设置 · 外观与主题」细调配色与特效</p>
            </div>
            <div class="st-ob-skin-grid" role="group" aria-label="挑选界面外观">
                ${o.map(e=>{let t=u(e,n(e,a.skinOptions?.[e.id])),r=!!e.locked,o=!r&&e.id===c?.id,s=t.style||`flat`,l=r?` title="${i(e.lockedReason||`该主题尚未完成，敬请期待`)}" aria-disabled="true"`:``;return`
                            <button type="button" class="st-ob-skin-card${o?` is-active`:``}${r?` is-locked`:``}" data-ob-skin="${i(e.id)}"${l}>
                                <span class="st-skin-preview is-${i(s)}" style="--pv-bg:${i(t.bg||`#232630`)};--pv-card:${i(t.card||`#ffffff`)};--pv-accent:${i(t.accent||`#4e94ff`)}" aria-hidden="true">
                                    <span class="st-skin-pv-bar"></span>
                                    <span class="st-skin-pv-body">
                                        <span class="st-skin-pv-tile"></span>
                                        <span class="st-skin-pv-tile"></span>
                                    </span>
                                </span>
                                <span class="st-ob-skin-meta">
                                    <span class="st-ob-skin-name">${i(e.label)}</span>
                                    ${r?`<i class="fa-solid fa-lock st-ob-skin-lock" aria-hidden="true"></i>`:``}
                                </span>
                            </button>`}).join(``)}
            </div>
            ${d?`<label class="st-ob-toggle-row">
                           <div>
                               <strong>同时应用到酒馆阅读页</strong>
                               <span>使用单一「BetterTavern UI」托管槽位同步聊天区样式</span>
                           </div>
                           <input type="checkbox" class="st-ob-sync-reader"${a.skinScope===`shell`?``:` checked`}>
                       </label>`:`<p class="st-ob-note">当前主题「${i(c?.label||``)}」作用于书架与设置工作台，阅读区保留你原有的酒馆风格。</p>`}`;else{let e=a.fxLevel||`dynamic`;p=`
            <div class="st-ob-step-head">
                <h2 class="st-ob-title">顺手设定操作习惯</h2>
                <p class="st-ob-lead">确认两项高频偏好，立刻开启沉浸式阅读之旅</p>
            </div>
            <div class="st-ob-prefs">
                <div class="st-ob-pref-row">
                    <div>
                        <strong>点击角色卡时</strong>
                        <span>决定主书架点击封面后的默认响应</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ob-click="open"${a.clickAction===`open`?` class="is-active"`:``}>直接进对话</button>
                        <button type="button" data-ob-click="detail"${a.clickAction===`detail`?` class="is-active"`:``}>先看存档详情</button>
                    </div>
                </div>
                <div class="st-ob-pref-row">
                    <div>
                        <strong>书架氛围特效</strong>
                        <span>控制雨窗、雪花等背景动效（滚动时自动休眠节能）</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ob-fx="dynamic"${e===`dynamic`?` class="is-active"`:``}>动态特效</button>
                        <button type="button" data-ob-fx="static"${e===`static`?` class="is-active"`:``}>静态氛围</button>
                        <button type="button" data-ob-fx="off"${e===`off`?` class="is-active"`:``}>关闭</button>
                    </div>
                </div>
            </div>`}t.innerHTML=`
        <div class="st-ob-dialog st-shell-root" role="dialog" aria-modal="true" aria-label="BetterTavern UI 快速引导">
            <header class="st-ob-head">
                <div class="st-ob-dots" aria-label="引导进度">
                    ${[0,1,2].map(e=>`<span class="st-ob-dot${e===f?` is-active`:e<f?` is-done`:``}"></span>`).join(``)}
                </div>
                <button type="button" class="st-ob-skip" data-ob-act="skip">跳过引导</button>
            </header>
            <div class="st-ob-body">${p}</div>
            <footer class="st-ob-foot">
                ${f>0?`<button type="button" class="st-btn st-btn-ghost" data-ob-act="prev">上一步</button>`:`<span></span>`}
                <div class="st-ob-foot-right">
                    ${f<2?`<button type="button" class="st-btn st-btn-primary" data-ob-act="next">下一步 <i class="fa-solid fa-arrow-right"></i></button>`:`<button type="button" class="st-btn st-btn-primary" data-ob-act="finish"><i class="fa-solid fa-check"></i> 开始使用</button>`}
                </div>
            </footer>
        </div>`}function f(){t(`onboardingDone`,!0);let e=l.onDoneCb;g(),e?.()}function p(n){let r=n.target;if(!(r instanceof Element))return;if(r===l.overlayEl){f();return}let i=r.closest(`[data-ob-act]`);if(i){let e=i.dataset.obAct;e===`skip`||e===`finish`?f():e===`next`?(l.step=Math.min(2,l.step+1),d()):e===`prev`&&(l.step=Math.max(0,l.step-1),d());return}let c=r.closest(`[data-ob-skin]`);if(c){let e=s(c.dataset.obSkin,{includeLocked:!0});if(e?.locked){globalThis.toastr?.info?.(e.lockedReason||`该主题尚未完成，敬请期待`);return}t(`skin`,c.dataset.obSkin),o({syncNative:!0}),d();return}let u=r.closest(`[data-ob-click]`);if(u){t(`clickAction`,u.dataset.obClick),d();return}let p=r.closest(`[data-ob-fx]`);p&&(t(`fxLevel`,p.dataset.obFx),a(e().skin),d())}function m(e){let n=e.target;n instanceof HTMLInputElement&&n.classList.contains(`st-ob-sync-reader`)&&(t(`skinScope`,n.checked?`all`:`shell`),o({syncNative:!0}))}function h({step:e=0,onDone:t=null}={}){if(l.step=Math.max(0,Math.min(2,Number(e)||0)),l.onDoneCb=typeof t==`function`?t:null,!l.overlayEl||!l.overlayEl.isConnected){document.getElementById(c)?.remove();let e=document.createElement(`div`);e.id=c,e.addEventListener(`click`,p),e.addEventListener(`change`,m),document.body.appendChild(e),l.overlayEl=e}l.open=!0,d()}function g(){l.open=!1,l.onDoneCb=null,l.overlayEl&&(l.overlayEl.remove(),l.overlayEl=null)}function _(){return l.open?(f(),!0):!1}export{g as closeOnboardingModal,_ as handleOnboardingBack,h as openOnboardingModal};