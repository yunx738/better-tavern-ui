import{$ as e,Cn as t,Ct as n,_n as r,_t as i,bn as a,bt as o,cn as s,dn as c,dt as l,fn as u,ft as d,gt as f,hn as ee,ht as p,k as m,ln as h,mn as g,mt as te,pn as ne,sn as re,un as ie,ut as ae,vt as oe,xn as se,xt as ce,yt as le}from"../index.js";var ue=`st-detail`,de=[{id:`chats`,label:`存档与统计`},{id:`world`,label:`世界书`},{id:`personas`,label:`用户设定`},{id:`overview`,label:`概览`},{id:`greetings`,label:`开场白`},{id:`example`,label:`示例`},{id:`notes`,label:`作者注释`}],_=null,v=null,y=null,b=`chats`,x=[],et=!1,S=!1,tt=``,C=null,w=``,T=!1,E=!1,D=null,O=null,k=!1,A=!1,j=null,M=null,N=null,P=null,nt=0,rt=`idle`,it=0,at=Promise.resolve(),F=null,ot=null,st=null,ct=null,I=null,lt=null,ut=null,dt=null,en=null,tn=null;async function L(){return F||(F=await t(()=>import(`/scripts/world-info.js`),[],import.meta.url)),F}async function nn(){return ot||(ot=await t(()=>import(`/scripts/tags.js`),[],import.meta.url)),ot}async function rn(){return st||(st=await t(()=>import(`/scripts/personas.js`),[],import.meta.url)),st}async function an(){return ct||(ct=await t(()=>import(`/script.js`),[],import.meta.url)),ct}function R(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function z(){tn?.()}function B(){return y===null?null:g()?.characters?.[y]??null}function on(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}function V(e=y){let t=g()?.characterId;return t==null||t===``?!1:Number(t)===Number(e)}function H(e,t=g()){let n=e?.data??{},r=n.extensions?.depth_prompt&&typeof n.extensions.depth_prompt==`object`?n.extensions.depth_prompt:null,i=Number(r?.depth);return{name:e?.name??n.name??`未命名`,creator:n.creator??e?.creator??``,version:n.character_version??``,description:e?.description??n.description??``,personality:e?.personality??n.personality??``,scenario:e?.scenario??n.scenario??``,firstMes:e?.first_mes??n.first_mes??``,example:e?.mes_example??n.mes_example??``,notes:n.creator_notes??e?.creatorcomment??``,systemPrompt:n.system_prompt??``,postHistory:n.post_history_instructions??``,greetings:Array.isArray(n.alternate_greetings)?n.alternate_greetings:[],depthPrompt:{prompt:String(r?.prompt??``),depth:Number.isFinite(i)?i:4,role:String(r?.role||`system`)},tags:ne(e,t),world:n.extensions?.world??``,characterBook:n.character_book??e?.character_book??null}}function sn(){return Array.isArray(F?.world_names)?F.world_names:[]}function cn(){return Array.isArray(F?.world_names)}async function ln(e,t){let n=g(),r=n?.characters?.[e];if(!r||r.avatar!==t||!r.shallow)return!1;N=t;try{let r=await an();typeof r?.unshallowCharacter==`function`&&await r.unshallowCharacter(e);let i=g()?.characters?.[e];if(i&&i.avatar===t&&i.shallow){let r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:t})});if(i.ok){let n=await i.json();n&&typeof n==`object`&&g()?.characters?.[e]?.avatar===t&&(g().characters[e]=n)}}return!0}catch(e){return console.warn(`[BetterTavern UI] 加载完整角色卡数据失败:`,e),!1}finally{N===t&&(N=null)}}function un(e){let t=on(e),n=F?.world_info?.charLore;if(!Array.isArray(n)||!t)return[];let r=n.find(e=>e?.name===t);return Array.isArray(r?.extraBooks)?[...r.extraBooks]:[]}function dn(e,t){if(!e)return[];let n=g()?.characters??[],r=Array.isArray(F?.world_info?.charLore)?F.world_info.charLore:[],i=new Set;for(let t of r)t?.name&&Array.isArray(t.extraBooks)&&t.extraBooks.includes(e)&&i.add(t.name);let a=[];for(let r of n)r&&r.avatar!==t&&(r?.data?.extensions?.world===e||i.size>0&&i.has(on(r)))&&a.push(r.name||r.avatar);return a}async function er(e,t){let n=g(),r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:r,body:JSON.stringify({avatar:e,...t})});if(!i.ok)throw Error(`HTTP ${i.status}`)}function U(e,t=``){rt=e,clearTimeout(it),it=0;let n=v?.saveStatusEl;n&&(n.className=`st-d-save-status is-${e}`,e===`pending`?n.innerHTML=`<i class="fa-regular fa-pen-to-square"></i><span>待保存…</span>`:e===`saving`?n.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i><span>正在保存…</span>`:e===`saved`?(n.innerHTML=`<i class="fa-solid fa-check"></i><span>已自动保存</span>`,it=window.setTimeout(()=>{rt===`saved`&&v?.saveStatusEl&&(v.saveStatusEl.className=`st-d-save-status is-idle`,v.saveStatusEl.innerHTML=``,rt=`idle`)},2400)):n.innerHTML=e===`error`?`<i class="fa-solid fa-triangle-exclamation"></i><span>保存失败${t?`（${c(t)}）`:``}</span>`:``)}function tr(e,t){if(!V())return;let n=(e,t)=>{if(t===void 0)return;let n=document.getElementById(e);(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&(n.value=String(t))},r=t.data??{};n(`description_textarea`,r.description),n(`personality_textarea`,r.personality),n(`scenario_pole`,r.scenario),n(`firstmessage_textarea`,r.first_mes),n(`mes_example_textarea`,r.mes_example),n(`creator_notes_textarea`,r.creator_notes),n(`system_prompt_textarea`,r.system_prompt),n(`post_history_instructions_textarea`,r.post_history_instructions),n(`creator_textarea`,r.creator),n(`character_version_textarea`,r.character_version);let i=r.extensions?.depth_prompt;i&&(n(`depth_prompt_prompt`,i.prompt),n(`depth_prompt_depth`,i.depth),n(`depth_prompt_role`,i.role));try{let t=g();t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:y,character:e}})}catch{}}function W(){clearTimeout(nt),nt=0;let e=P;if(!e)return at;P=null;let t={...e.top};return(Object.keys(e.data).length>0||e.depthPrompt)&&(t.data={...e.data},e.depthPrompt&&(t.data.extensions={...t.data.extensions??{},depth_prompt:{...e.depthPrompt}})),U(`saving`),at=at.catch(()=>{}).then(async()=>{try{await er(e.avatar,t);let n=g()?.characters?.find(t=>t?.avatar===e.avatar);n&&tr(n,t),P||U(`saved`),z()}catch(e){console.warn(`[BetterTavern UI] 自动保存角色卡字段失败:`,e),U(`error`,e?.message||`网络异常`),R(`error`,`自动保存失败：${e?.message||e}`)}})}function G(e,t,{immediate:n=!1}={}){let r=B();if(r&&r.avatar){if(P&&P.avatar!==r.avatar&&W(),r.data=r.data||{},P||(P={avatar:r.avatar,idx:y,top:{},data:{},depthPrompt:null}),new Set([`description`,`personality`,`scenario`,`first_mes`,`mes_example`]).has(e)){let n=String(t??``);r[e]=n,r.data[e]=n,P.top[e]=n,P.data[e]=n}else if(e===`creator_notes`){let e=String(t??``);r.creatorcomment=e,r.data.creator_notes=e,P.top.creatorcomment=e,P.data.creator_notes=e}else if(e===`creator`){let e=String(t??``);r.creator=e,r.data.creator=e,P.data.creator=e,Q()}else if(e===`character_version`){let e=String(t??``);r.data.character_version=e,P.data.character_version=e,Q()}else if(e===`system_prompt`||e===`post_history_instructions`){let n=String(t??``);r.data[e]=n,P.data[e]=n}else if(e===`alternate_greetings`){let e=Array.isArray(t)?t.map(e=>String(e??``)):[];r.data.alternate_greetings=e,P.data.alternate_greetings=e}else if(e===`depth_prompt`){r.data.extensions=r.data.extensions||{};let e={...r.data.extensions.depth_prompt&&typeof r.data.extensions.depth_prompt==`object`?r.data.extensions.depth_prompt:{prompt:``,depth:4,role:`system`},...t};r.data.extensions.depth_prompt=e,P.depthPrompt={...e}}else return;n?W():(U(`pending`),clearTimeout(nt),nt=window.setTimeout(()=>{W()},650))}}async function nr(){let e=B();if(!e)return;let t=!r(e);try{if(await er(e.avatar,{fav:t}),e.fav=t,V()){let e=document.getElementById(`favorite_button`);e?.classList.toggle(`fav_on`,t),e?.classList.toggle(`fav_off`,!t)}Q(),z(),R(`success`,t?`已收藏「${e.name}」`:`已取消收藏「${e.name}」`)}catch(e){R(`error`,`切换收藏失败：${e.message}`)}}async function rr(e,{silent:t=!1}={}){let n=B();if(n)try{await er(n.avatar,{data:{extensions:{world:e||``}}}),n.data=n.data||{},n.data.extensions=n.data.extensions||{},n.data.extensions.world=e||``,Q(),Z(),z(),t||R(`success`,e?`已绑定主世界书「${e}」`:`已解除主世界书绑定`)}catch(e){R(`error`,`绑定主世界书失败：${e.message}`)}}async function ir(){let e=B();if(!e)return;let t=g(),n=`${e.name||`角色`} 世界书`,r=``;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入要新建并绑定的世界书名称：`,t.POPUP_TYPE.INPUT,n,{okButton:`创建并绑定`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入要新建并绑定的世界书名称：`,n)??``).trim();if(r)try{let e=await L();typeof e.createNewWorldInfo==`function`&&await e.createNewWorldInfo(r,{interactive:!1}),typeof e.updateWorldInfoList==`function`&&await e.updateWorldInfoList(),await rr(r)}catch(e){R(`error`,`新建世界书失败：${e.message}`)}}async function ar(e){let t=B();if(t)try{let n=await L(),r=on(t);typeof n.charSetAuxWorlds==`function`&&n.charSetAuxWorlds(r,e),Z(),z()}catch(e){R(`error`,`更新附加世界书失败：${e.message}`)}}async function or(e){let t=g();if(t&&V())try{let n=(await L()).METADATA_KEY||`world_info`;e?(t.chatMetadata[n]=e,document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.add(`world_set`))):(delete t.chatMetadata[n],document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.remove(`world_set`))),await t.saveMetadata?.(),Q(),Z(),R(`success`,e?`已绑定当前聊天世界书「${e}」`:`已解除当前聊天世界书绑定`)}catch(e){R(`error`,`绑定聊天世界书失败：${e.message}`)}}async function sr(e,t){let n=B();if(n&&e)try{let r=await nn();t?r.removeTagFromEntity?.(e,n.avatar):r.addTagsToEntity?.(e,n.avatar),Q(),sa(),z()}catch(e){R(`error`,`更新标签失败：${e.message}`)}}async function cr(e){let t=String(e??``).trim(),n=B(),r=g();if(!t||!n||!r||!Array.isArray(r.tags))return;let i=r.tags.find(e=>e?.name?.toLowerCase()===t.toLowerCase());i||(i={id:typeof r.uuidv4==`function`?r.uuidv4():`tag-${Date.now()}`,name:t,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...r.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()},r.tags.push(i));try{(await nn()).addTagsToEntity?.(i,n.avatar),r.saveSettingsDebounced?.(),w=``,Q(),sa(),z(),R(`success`,`已添加标签「${i.name}」`)}catch(e){R(`error`,`创建标签失败：${e.message}`)}}async function lr(e){let t=B(),n=g();if(t&&n){X(null);try{let r=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/export`,{method:`POST`,headers:r,body:JSON.stringify({format:e,avatar_url:t.avatar})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.blob(),o=t.avatar.replace(/\.png$/i,`.${e}`),s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=o,document.body.appendChild(s),s.click(),URL.revokeObjectURL(s.href),s.remove(),R(`success`,`已导出 ${o}`)}catch(e){R(`error`,`导出角色卡失败：${e.message}`)}}}async function ur(){let e=B();if(e)try{let t=await an();typeof t.duplicateCharacter==`function`&&(await t.duplicateCharacter({avatar:e.avatar}),z())}catch(e){R(`error`,`复制角色卡失败：${e.message}`)}}function K(){let e=B();if(!v?.renOverlay)return;if(!D||!e){v.renOverlay.hidden=!0,v.renOverlay.innerHTML=``;return}let t=!!D.busy;if(v.renOverlay.hidden=!1,v.renOverlay.innerHTML=`
        <div class="st-del-dialog st-ren-dialog" role="dialog" aria-label="重命名角色卡">
            <header class="st-del-head">
                <i class="fa-solid fa-pen"></i>
                <h4>重命名角色卡</h4>
            </header>
            <div class="st-del-body">
                <div class="st-ren-field">
                    <label class="st-ren-label" for="st-ren-name-input">新角色名称</label>
                    <input type="text" id="st-ren-name-input" class="st-ren-input" name="ren-name" value="${c(D.name)}" placeholder="输入新的角色名称" autocomplete="off" spellcheck="false"${t?` disabled`:``}>
                    ${D.error?`<div class="st-ren-err">${c(D.error)}</div>`:``}
                </div>
                <label class="st-del-opt">
                    <input type="checkbox" name="ren-chats"${D.renameChats?` checked`:``}${t?` disabled`:``}>
                    <span>
                        <strong>同步更新历史聊天中的角色名称</strong>
                        <em>仅更新历史消息里的角色署名，不改动聊天内容与世界书。</em>
                    </span>
                </label>
            </div>
            <footer class="st-del-foot">
                <button type="button" class="st-btn st-btn-ghost" data-ren-act="cancel"${t?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-primary" data-ren-act="confirm"${t?` disabled`:``}>
                    ${t?`<i class="fa-solid fa-spinner fa-spin"></i> 重命名中…`:`<i class="fa-solid fa-check"></i> 确认重命名`}
                </button>
            </footer>
        </div>`,!t){let e=v.renOverlay.querySelector(`input[name="ren-name"]`);e instanceof HTMLInputElement&&requestAnimationFrame(()=>{e.focus(),e.select()})}}async function dr(e,t,n,r){let i=g();if(!i||!e)return{total:0,failed:0};let a=await p(e);if(!Array.isArray(a)||a.length===0)return{total:0,failed:0};let o=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},s=0;for(let e of a){let a=String(e?.fileName??``).replace(/\.jsonl$/i,``).trim();if(a)try{let e=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:r,file_name:a,avatar_url:n}),cache:`no-cache`});if(!e.ok)throw Error(`HTTP ${e.status}`);let s=await e.json();if(!Array.isArray(s)||s.length===0)continue;for(let e of s)e&&typeof e==`object`&&(`chat_metadata`in e&&!(`mes`in e)||e.is_user||e.is_system||e.extra?.type===`narrator`||e.name!==void 0&&(e.name=r));i.eventSource?.emit&&i.eventTypes?.CHARACTER_RENAMED_IN_PAST_CHAT&&await i.eventSource.emit(i.eventTypes.CHARACTER_RENAMED_IN_PAST_CHAT,s,t,n);let c=await fetch(`/api/chats/save`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:r,file_name:a,chat:s,avatar_url:n}),cache:`no-cache`});if(!c.ok)throw Error(`HTTP ${c.status}`)}catch(e){s+=1,console.warn(`[BetterTavern UI] 更新历史聊天署名失败 (${a}):`,e)}}return{total:a.length,failed:s}}async function ei(){let n=B(),r=g();if(!n||!r||!D||D.busy)return;let i=String(D.name??``).trim();if(!i){D.error=`请输入新的角色名称`,K();return}if(i===n.name){D=null,K();return}let a=await an(),c=V();if(c&&(a?.is_send_press||r?.streamingProcessor)){R(`warning`,`当前正在生成回复，请等待完成后再重命名`);return}D.busy=!0,D.error=``,K();let l=n.avatar,u=on(n),d=c?String(g()?.chatId||n.chat||``).trim():``,f=!!D.renameChats,ee=e();try{await W();let e=typeof r.getRequestHeaders==`function`?r.getRequestHeaders():{"Content-Type":`application/json`},n=await fetch(`/api/characters/rename`,{method:`POST`,headers:e,body:JSON.stringify({avatar_url:l,new_name:i})});if(!n.ok)throw Error(`HTTP ${n.status}`);let ee=await n.json(),p=String(ee?.avatar||``).trim();if(!p)throw Error(`未返回新的角色文件名`);let m=p.replace(/\.[^.]+$/,``);try{let e=await nn();typeof e?.renameTagKey==`function`&&e.renameTagKey(l,p)}catch{}l!==p&&r.tagMap&&Object.prototype.hasOwnProperty.call(r.tagMap,l)&&(r.tagMap[p]||(r.tagMap[p]=r.tagMap[l]),delete r.tagMap[l],r.saveSettingsDebounced?.());try{let e=(await L())?.world_info?.charLore?.find(e=>e?.name===u);e&&u!==m&&(e.name=m,r.saveSettingsDebounced?.())}catch{}try{let e=r.extensionSettings?.note?.chara?.find(e=>e?.name===u);e&&u!==m&&(e.name=m,r.saveSettingsDebounced?.())}catch{}if(o(l,p,i),r.eventSource?.emit&&r.eventTypes?.CHARACTER_RENAMED)try{await r.eventSource.emit(r.eventTypes.CHARACTER_RENAMED,l,p)}catch{}c&&typeof a.setCharacterId==`function`&&a.setCharacterId(void 0),typeof a.getCharacters==`function`&&await a.getCharacters();let h=(g()?.characters??[]).findIndex(e=>e?.avatar===p);if(h>=0&&(y=h),c&&h>=0&&typeof a.selectCharacterById==`function`){await a.selectCharacterById(h);let e=String(g()?.chatId||``).trim();d&&e!==d&&typeof a.openCharacterChat==`function`&&await a.openCharacterChat(d)}try{let e=await t(()=>import(`/scripts/group-chats.js`),[],import.meta.url);typeof e?.renameGroupMember==`function`&&await e.renameGroupMember(l,p,i)}catch{}let te=B(),ne=null;f&&te&&(ne=await dr(te,l,p,i),c&&typeof a.reloadCurrentChat==`function`&&await a.reloadCurrentChat()),s(p),D=null,K(),Q(),Z(),te&&co(te),z(),ne?ne.failed>0?R(`warning`,`已重命名为「${i}」，有 ${ne.failed} 条历史聊天署名更新失败`):R(`success`,`已重命名为「${i}」并更新历史聊天署名`):R(`success`,`已重命名为「${i}」`)}catch(e){D&&(D.busy=!1,D.error=`重命名失败：${e?.message||e}`,K()),R(`error`,`重命名失败：${e?.message||e}`)}finally{ee()}}async function ti(){{let e=B();e&&(X(null),D={name:String(e.name??``),renameChats:!1,busy:!1,error:``},K())}}function ni(e,t){let n=g(),r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let a=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(a)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}function q(){let e=B();if(!v?.avatarOverlay)return;if(!k||!e){v.avatarOverlay.hidden=!0,v.avatarOverlay.innerHTML=``;return}let t=H(e),n=u(e),r=h(e);v.avatarOverlay.hidden=!1,v.avatarOverlay.innerHTML=`
        <div class="st-av-dialog" role="dialog" aria-label="查看角色头像">
            <div class="st-av-stage">
                <img class="st-av-img" src="${c(n)}" alt="${c(t.name)}">
            </div>
            <div class="st-av-bar">
                <span class="st-av-title">${c(t.name)}</span>
                <div class="st-av-acts">
                    <button type="button" class="st-btn st-btn-primary" data-av-act="replace"${A?` disabled`:``}>
                        <i class="fa-solid ${A?`fa-spinner fa-spin`:`fa-camera`}"></i>
                        <span>${A?`上传中…`:`更换头像`}</span>
                    </button>
                    <button type="button" class="st-btn st-btn-ghost" data-av-act="close">关闭</button>
                </div>
            </div>
        </div>`;let i=v.avatarOverlay.querySelector(`.st-av-img`);i instanceof HTMLImageElement&&r&&r!==n&&i.addEventListener(`error`,()=>{i.dataset.fallbackUsed||(i.dataset.fallbackUsed=`1`,i.src=r)},{once:!0})}function ri(){B()&&(X(null),k=!0,q())}function ii(){let e=B(),t=g();if(!e||!e.avatar||!t||A)return;X(null);let n=e.avatar,r=document.createElement(`input`);r.type=`file`,r.accept=`image/png,image/jpeg,image/webp,image/gif,image/avif,image/*`,r.addEventListener(`change`,async()=>{let e=r.files?.[0];if(e&&e.size!==0){A=!0,Q(),q();try{let r=new FormData;r.append(`avatar`,e,e.name),r.append(`avatar_url`,n);let i=await fetch(`/api/characters/edit-avatar`,{method:`POST`,headers:re(t),body:r,cache:`no-cache`});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=s(n);if(ni(n,a),V())try{t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:y,character:B()}})}catch{}Q(),q(),z(),R(`success`,`已更换角色头像`)}catch(e){R(`error`,`更换头像失败：${e?.message||e}`)}finally{A=!1,Q(),q()}}}),r.click()}function J(){let e=B();if(!v?.repOverlay)return;if(!O||!e){v.repOverlay.hidden=!0,v.repOverlay.innerHTML=``;return}let t=H(e),n=O.mode===`url`,r=!!O.busy,i=String(t.world||``).trim();if(v.repOverlay.hidden=!1,v.repOverlay.innerHTML=`
        <div class="st-del-card st-rep-card" role="dialog" aria-label="确认更新角色卡">
            <div class="st-del-head">
                <span class="st-del-ico st-rep-ico"><i class="fa-solid fa-arrows-rotate"></i></span>
                <div class="st-del-head-txt">
                    <h4>更新角色卡「${c(t.name)}」</h4>
                    <p>${n?`输入新版角色卡链接。聊天记录、标签、收藏与聊天世界书均会自动保留。`:`将使用 <strong>${c(O.file?.name||``)}</strong> 更新此卡。聊天记录、标签、收藏与聊天世界书均会自动保留。`}</p>
                </div>
            </div>

            <div class="st-del-opts">
                ${n?`<div class="st-del-group">
                               <div class="st-del-group-head">
                                   <span><i class="fa-solid fa-link"></i> 角色卡链接</span>
                               </div>
                               <input type="url" class="st-rep-url-input" name="rep-url" value="${c(O.url)}" placeholder="https://..." spellcheck="false"${r?` disabled`:``}>
                           </div>`:``}

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-shield-halved"></i> 旧版备份</span>
                        <em>推荐开启</em>
                    </div>
                    <label class="st-del-opt${O.backupOld?` is-checked`:``}">
                        <input type="checkbox" name="rep-backup"${O.backupOld?` checked`:``}${r?` disabled`:``}>
                        <div>
                            <span class="st-del-opt-t">备份旧版到「备份」标签</span>
                            <span class="st-del-opt-s">${O.backupOld?`旧卡与旧世界书会按时间改名留档至「备份」标签，下次导入不再重复检测`:`不备份旧版，点击确认后直接替换原卡`}</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 世界书处理</span>
                        <em>不覆盖旧书</em>
                    </div>
                    <label class="st-del-opt${O.worldPolicy===`import-new`?``:` is-checked`}">
                        <input type="radio" name="rep-world" value="keep"${O.worldPolicy===`import-new`?``:` checked`}${r?` disabled`:``}>
                        <div>
                            <span class="st-del-opt-t">保留旧卡原有世界书绑定</span>
                            <span class="st-del-opt-s">${i?`继续绑定「${c(i)}」，不改动书内条目`:`保持当前无绑定状态`}</span>
                        </div>
                    </label>
                    <label class="st-del-opt${O.worldPolicy===`import-new`?` is-checked`:``}">
                        <input type="radio" name="rep-world" value="import-new"${O.worldPolicy===`import-new`?` checked`:``}${r?` disabled`:``}>
                        <div>
                            <span class="st-del-opt-t">使用新版内嵌世界书</span>
                            <span class="st-del-opt-s">${O.backupOld&&i?`旧世界书「${c(i)}」改名备份至「备份」分组，新版沿用原名`:`如新卡含内嵌世界书则自动另存新名并绑定，绝不覆盖已有世界书`}</span>
                        </div>
                    </label>
                </div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-rep-act="cancel"${r?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-primary" data-rep-act="confirm"${r?` disabled`:``}>
                    <i class="fa-solid ${r?`fa-spinner fa-spin`:`fa-arrows-rotate`}"></i>
                    ${r?`正在更新…`:O.backupOld?`备份旧版并更新`:`直接替换更新`}
                </button>
            </div>
        </div>`,n&&!r){let e=v.repOverlay.querySelector(`.st-rep-url-input`);e instanceof HTMLInputElement&&(e.focus(),e.select())}}async function ai(){let e=B();if(!e||!O||O.busy)return;let t=O.mode===`url`;if(t){let e=v.repOverlay?.querySelector(`.st-rep-url-input`),t=String(e?.value??O.url??``).trim();if(!t){R(`warning`,`请输入有效的角色卡链接`);return}O.url=t}await W();let n=e.avatar,r=e.name||n;O.busy=!0,J();try{let n=t?await d({targetChar:e,url:O.url,backupOld:!!O.backupOld,worldPolicy:O.worldPolicy}):await l({targetChar:e,file:O.file,backupOld:!!O.backupOld,worldPolicy:O.worldPolicy}),i=(g()?.characters??[]).findIndex(e=>e?.avatar===n.avatar);i>=0&&(y=i),O=null,J(),Q(),Z(),z(),R(`success`,`已更新角色卡「${B()?.name||r}」${n.notes?.length?`（${n.notes.join(` · `)}）`:``}`)}catch(e){O&&(O.busy=!1,J()),R(`error`,`更新角色卡失败：${e?.message||e}`)}}async function oi(){if(!B())return;X(null);let e=document.createElement(`input`);e.type=`file`,e.accept=`.png,.json,.charx,.yaml,.yml,.byaf`,e.addEventListener(`change`,()=>{let t=e.files?.[0];t&&(O={mode:`file`,file:t,url:``,backupOld:!0,worldPolicy:`import-new`,busy:!1},J())}),e.click()}async function si(){let e=B();e&&(X(null),O={mode:`url`,file:null,url:ci(e),backupOld:!0,worldPolicy:`import-new`,busy:!1},J())}function ci(e){let t=e?.data?.extensions??{},n=t?.chub?.full_path;return n?`https://chub.ai/characters/${n}`:String(t?.source_url||t?.url||``).trim()}async function li(){let e=B();if(e){X(null);try{let t=await nn();typeof t.importTags==`function`&&(await t.importTags(e,{importSetting:t.tag_import_setting?.ASK??1}),Q(),z())}catch(e){R(`error`,`导入标签失败：${e.message}`)}}}async function ui(){let e=B();if(g(),!e||e.shallow&&y!==null&&(await ln(y,e.avatar),!(e=B())))return;let n=e?.data?.character_book??e?.character_book;if(!n||!n.entries||(Array.isArray(n.entries)?n.entries.length===0:Object.keys(n.entries).length===0))R(`info`,`该角色卡没有内嵌世界书。`);else{X(null);try{let r=await L(),i=String(n.name||`${e.name} 内嵌世界书`).trim(),a=Array.isArray(n.entries)?n:{...n,entries:Object.values(n.entries)},o=typeof r.convertCharacterBook==`function`?r.convertCharacterBook(a):{entries:{}};if(typeof r.saveWorldInfo==`function`){let n=await ae(i,o,{wiMod:r,updateList:!0});await rr(n,{silent:!0});try{let{accountStorage:n}=await t(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);n.setItem(`AlertWI_${e.avatar}`,`true`)}catch{}R(`success`,`已导入内嵌世界书「${n}」并绑定为主世界书${n===i?``:`（已自动避重另存，未覆盖旧书）`}`)}}catch(e){R(`error`,`导入内嵌世界书失败：${e.message}`)}}}async function di(){let e=B();if(e){X(null);try{let{accountStorage:n}=await t(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);n.getItem(`assistant`)===e.avatar?(n.removeItem(`assistant`),R(`info`,`已取消「${e.name}」的欢迎页助理`)):(n.setItem(`assistant`,e.avatar),R(`success`,`已将「${e.name}」设为欢迎页助理`)),ca()}catch(e){R(`error`,`设置欢迎页助理失败：${e.message}`)}}}async function ea(){let e=y;if(e!==null){X(null);try{let t=await rn();typeof t.convertCharacterToPersona==`function`&&(await t.convertCharacterToPersona(e),Z())}catch(e){R(`error`,`转换为用户设定失败：${e.message}`)}}}async function ta(e){let t=B(),n=g();if(!t||!n?.powerUserSettings)return;let r=n.powerUserSettings;r.persona_descriptions=r.persona_descriptions||{},r.persona_descriptions[e]=r.persona_descriptions[e]||{description:``,position:0,depth:2,role:0,lorebook:``,title:``,connections:[]};let i=Array.isArray(r.persona_descriptions[e].connections)?r.persona_descriptions[e].connections:[];i.some(e=>e?.type===`character`&&e?.id===t.avatar)?r.persona_descriptions[e].connections=i.filter(e=>e?.type!==`character`||e?.id!==t.avatar):r.persona_descriptions[e].connections=[...i,{type:`character`,id:t.avatar}],n.saveSettingsDebounced?.(),Z()}async function na(e){try{let t=await rn();typeof t.setUserAvatar==`function`&&(await t.setUserAvatar(e),Z())}catch(e){R(`error`,`切换用户设定失败：${e.message}`)}}async function ra(e){let t=y,n=B();if(t!==null&&n){if(X(null),e===`native-edit`)$(),V(t)?en?.():(en?.(),R(`info`,`可在角色管理中点击「${n.name}」进行完整编辑`));else if(e===`overrides`||e===`gallery`){let n=g();if(!V(t)){R(`info`,`「${e===`overrides`?`角色设置覆盖`:`展示图库`}」需先进入该角色对话`);return}if($(),e===`overrides`){let e=document.getElementById(`char-management-dropdown`),t=document.getElementById(`set_chat_character_settings`);e&&t&&(e.value=t.value,e.dispatchEvent(new Event(`change`,{bubbles:!0})))}else await n?.eventSource?.emit?.(n.eventTypes?.CHARACTER_MANAGEMENT_DROPDOWN,`gallery`)}}}function ia(){if(!v?.delOverlay)return;let e=!!v.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,t=[...v.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)];for(let e of v.delOverlay.querySelectorAll(`.st-del-opt`)){let t=e.querySelector(`input[type="checkbox"]`);e.classList.toggle(`is-checked`,!!t?.checked)}let n=[`角色卡`];e&&n.push(`全部聊天记录`),t.length>0&&n.push(`${t.length} 本绑定世界书`);let r=v.delOverlay.querySelector(`.st-del-scope`);r&&(r.innerHTML=n.map(e=>`<span class="st-del-scope-pill">${c(e)}</span>`).join(``));let i=v.delOverlay.querySelector(`[data-del-act="confirm"]`);if(i&&!E){let n=[`角色卡`];e&&n.push(`聊天记录`),t.length>0&&n.push(`${t.length}本世界书`);let r=n.length===1?`仅删角色卡`:n.join(` + `);i.innerHTML=`<i class="fa-solid fa-trash-can"></i> 确认删除（${c(r)}）`}}function Y(){let e=B(),t=g();if(!v?.delOverlay)return;if(!T||!e){v.delOverlay.hidden=!0,v.delOverlay.innerHTML=``;return}let n=H(e),r=sn(),i=new Set,a=[],o=(t,n)=>{t&&!i.has(t)&&r.includes(t)&&(i.add(t),a.push({name:t,kind:n,sharedWith:dn(t,e.avatar)}))};o(n.world,`主世界书`);for(let t of un(e))o(t,`附加世界书`);V()&&o(String(t?.chatMetadata?.world_info??``).trim(),`当前聊天世界书`),v.delOverlay.hidden=!1,v.delOverlay.innerHTML=`
        <div class="st-del-card" role="alertdialog" aria-label="确认删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>删除角色卡「${c(n.name)}」？</h4>
                    <p>默认仅删除角色卡。<strong>聊天记录</strong>与<strong>绑定世界书</strong>可按需分别勾选。</p>
                </div>
            </div>

            <div class="st-del-opts">
                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-regular fa-comments"></i> 聊天记录</span>
                        <em>可选</em>
                    </div>
                    <label class="st-del-opt">
                        <input type="checkbox" name="del-chats">
                        <div>
                            <span class="st-del-opt-t">同步删除该角色的全部聊天记录（${x.length} 个存档）</span>
                            <span class="st-del-opt-s">不勾选则保留全部聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 绑定的世界书</span>
                        <em>可选</em>
                    </div>
                    ${a.length>0?a.map(e=>`
                        <label class="st-del-opt">
                            <input type="checkbox" name="del-world" value="${c(e.name)}">
                            <div>
                                <span class="st-del-opt-t">同步删除${e.kind}「${c(e.name)}」</span>
                                ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 注意：另有 ${e.sharedWith.length} 张角色卡（${c(e.sharedWith.slice(0,3).join(`、`))}${e.sharedWith.length>3?` 等`:``}）也绑定了此世界书</span>`:`<span class="st-del-opt-s">仅此角色使用 · 不勾选则保留</span>`}
                            </div>
                        </label>`).join(``):`<div class="st-del-note">该角色卡未绑定独立世界书。</div>`}
                </div>
            </div>

            <div class="st-del-summary">
                <span class="st-del-summary-lab">本次将删除：</span>
                <div class="st-del-scope"></div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-del-act="cancel"${E?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-danger" data-del-act="confirm"${E?` disabled`:``}>
                    <i class="fa-solid ${E?`fa-spinner fa-spin`:`fa-trash-can`}"></i>
                    ${E?`正在删除…`:`确认删除（仅删角色卡）`}
                </button>
            </div>
        </div>`,ia()}async function aa(){let e=B();if(!e||E)return;let t=!!v.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,n=[...v.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)].map(e=>e.value).filter(Boolean);E=!0;let r=v.delOverlay.querySelector(`[data-del-act="confirm"]`),i=v.delOverlay.querySelector(`[data-del-act="cancel"]`);r&&(r.disabled=!0,r.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在删除…`),i&&(i.disabled=!0);try{let{deleted:i,failed:a}=await ie([e.avatar],{deleteChats:t});if(i.length===0)throw Error(a[0]?.error||`删除失败，请稍后重试`);let o=0,s=0;if(n.length>0){let e=await m(n,{onProgress:(e,t)=>{r&&(r.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在清理世界书 ${e+1} / ${t}…`)}});o=e.deleted.length,s=e.failed.length,e.failed.length>0&&console.warn(`[BetterTavern UI] 删除绑定世界书部分失败:`,e.failed),e.syncError&&console.warn(`[BetterTavern UI] 删除绑定世界书后同步失败:`,e.syncError)}let c=[];c.push(t?`已清理聊天记录`:`已保留聊天记录`),o>0&&c.push(`已删除 ${o} 本绑定世界书`),s>0&&c.push(`${s} 本绑定世界书删除失败`),R(s>0?`warning`:`success`,`已删除角色「${e.name}」（${c.join(`，`)}）`),T=E=!1,$(),z()}catch(e){E=!1,Y(),R(`error`,`删除角色失败：${e.message}`)}}function oa(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,a=e.getBoundingClientRect(),o=Math.min(Math.max(a.width||184,168),r-16),s=Math.min(a.height||180,Math.round(i*.56)),c=n.left;c+o>r-8&&(c=Math.max(8,n.right-o)),c=Math.max(8,Math.min(r-o-8,c));let l=n.bottom+6;l+s>i-12&&n.top-s-6>=8&&(l=n.top-s-6),e.style.left=`${Math.round(c)}px`,e.style.top=`${Math.round(Math.max(8,l))}px`,e.style.right=`auto`,e.style.bottom=`auto`}function X(e,t=null){if(C=e,!v)return;v.tagPop.hidden=e!==`tags`,v.exportPop.hidden=e!==`export`,v.morePop.hidden=e!==`more`,e===`tags`&&sa(),e===`more`&&ca();let n=e===`export`?v.exportPop:e===`more`?v.morePop:null;n&&(window.innerWidth<=768?oa(n,t||v.head?.querySelector(`[data-head-act="${e}"]`)):(n.style.removeProperty(`left`),n.style.removeProperty(`top`),n.style.removeProperty(`right`),n.style.removeProperty(`bottom`)))}function sa(){let e=B(),t=g();if(!e||!t||!v?.tagPop||v.tagPop.hidden)return;let n=Array.isArray(t.tags)?t.tags:[],r=new Set(Array.isArray(t.tagMap?.[e.avatar])?t.tagMap[e.avatar]:[]),i=w.trim().toLowerCase(),a=i?n.filter(e=>e?.name?.toLowerCase().includes(i)):n,o=i&&n.some(e=>e?.name?.toLowerCase()===i);v.tagPop.innerHTML=`
        <div class="st-tpop-head">
            <input type="search" class="st-tpop-in" placeholder="搜索或输入新标签名回车创建…" value="${c(w)}" autocomplete="off" spellcheck="false">
        </div>
        ${i&&!o?`<button type="button" class="st-tpop-create" data-create-tag="${c(w.trim())}">
                       <i class="fa-solid fa-plus"></i> 新建并添加标签「${c(w.trim())}」
                   </button>`:``}
        <div class="st-tpop-list">
            ${a.length===0?`<div class="st-tpop-empty">暂无标签，输入名称后按回车创建</div>`:a.map(e=>{let t=r.has(e.id);return`
                                <button type="button" class="st-tpop-item${t?` is-on`:``}" data-toggle-tag-id="${c(e.id)}">
                                    <span class="st-tpop-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                                    <span class="st-tpop-name">${c(e.name)}</span>
                                    <i class="fa-solid ${t?`fa-check`:`fa-plus`} st-tpop-ico"></i>
                                </button>`}).join(``)}
        </div>`;let s=v.tagPop.querySelector(`.st-tpop-in`);s?.focus(),s?.setSelectionRange(s.value.length,s.value.length),s?.addEventListener(`input`,()=>{w=s.value,sa()}),s?.addEventListener(`keydown`,e=>{e.key===`Enter`&&w.trim()&&(e.preventDefault(),cr(w.trim()))})}function ca(){let e=B();if(!e||!v?.morePop||v.morePop.hidden)return;let t=e?.data?.character_book??e?.character_book,n=!!(t?.entries&&(Array.isArray(t.entries)?t.entries.length>0:Object.keys(t.entries).length>0)),r=ci(e),i=ee(e).length,a=V();v.morePop.innerHTML=`
        <button type="button" data-more-act="view-avatar"><i class="fa-regular fa-eye"></i>查看原图头像</button>
        <button type="button" data-more-act="edit-avatar"><i class="fa-solid fa-camera"></i>更换角色头像</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="world-tab"><i class="fa-solid fa-globe"></i>关联世界书</button>
        <button type="button" data-more-act="personas-tab"><i class="fa-regular fa-face-smile"></i>关联用户设定</button>
        <button type="button" data-more-act="rename"><i class="fa-solid fa-pen"></i>重命名角色卡</button>
        <button type="button" data-more-act="duplicate"><i class="fa-regular fa-clone"></i>复制角色卡</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="replace-file"><i class="fa-solid fa-file-arrow-up"></i>替换 / 更新（本地文件）</button>
        <button type="button" data-more-act="replace-url"><i class="fa-solid fa-link"></i>替换 / 更新（外部链接）</button>
        <button type="button" data-more-act="convert-persona"><i class="fa-solid fa-user-plus"></i>转换为用户设定</button>
        <button type="button" data-more-act="import-tags"><i class="fa-solid fa-tags"></i>导入内嵌标签${i>0?`（${i}）`:``}</button>
        ${n?`<button type="button" data-more-act="import-lore"><i class="fa-solid fa-book-bookmark"></i>导入内嵌世界书</button>`:``}
        <button type="button" data-more-act="assistant"><i class="fa-solid fa-wand-magic-sparkles"></i>切换欢迎页助理</button>
        ${r?`<button type="button" data-more-act="source"><i class="fa-solid fa-arrow-up-right-from-square"></i>打开来源链接</button>`:``}
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="overrides"${a?``:` title="需先进入该角色对话"`}><i class="fa-solid fa-sliders"></i>角色设置覆盖${a?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="gallery"${a?``:` title="需先进入该角色对话"`}><i class="fa-regular fa-images"></i>展示图库${a?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="native-edit"><i class="fa-solid fa-address-card"></i>打开完整编辑</button>`}function la(e){let t=oe(e.avatar),n=f(t?.playSeconds)||`0分钟`,r=i(t?.totalChars)||`未统计`,a=t?.msgCount?`${t.msgCount} 条消息`:`—`,o=(t?.totalChars??0)>0,s=t?.charPct??0,l=t?.userPct??0;return`
        <div class="st-stats-box">
            <div class="st-stats-head">
                <span class="st-stats-title"><i class="fa-solid fa-chart-simple"></i> 游玩与字数统计</span>
                <button type="button" class="st-d-link" data-act="recalc-stats"${S?` disabled`:``}>
                    <i class="fa-solid fa-rotate${S?` fa-spin`:``}"></i>
                    ${S?`统计中…`:`扫描统计`}
                </button>
            </div>
            <div class="st-stats-kpis">
                <div class="st-kpi">
                    <span class="st-kpi-val">${c(n)}</span>
                    <span class="st-kpi-lab">累计游玩时长</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${c(r)}</span>
                    <span class="st-kpi-lab">聊天总字数</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${c(a)}</span>
                    <span class="st-kpi-lab">互动消息数</span>
                </div>
            </div>
            ${o?`
            <div class="st-ratio">
                <div class="st-ratio-bar" title="角色 ${s}% / 用户 ${l}%">
                    <span class="st-ratio-char" style="width:${s}%"></span>
                    <span class="st-ratio-user" style="width:${l}%"></span>
                </div>
                <div class="st-ratio-legend">
                    <span><i class="st-r-dot is-char"></i>角色 ${s}%（${c(i(t.charChars)||`0字`)}）</span>
                    <span><i class="st-r-dot is-user"></i>用户 ${l}%（${c(i(t.userChars)||`0字`)}）</span>
                </div>
            </div>`:`<div class="st-ratio-empty">点击右上角「扫描统计」或进入对话后，将自动汇总角色/用户消息字数与占比。</div>`}
        </div>`}function ua(e){if(e==null||e===``)return``;let t=String(e).trim();if(!t)return``;if(/^\d{10,13}$/.test(t)){let e=t.length===10?Number(t)*1e3:Number(t),n=se(e);if(n)return n;try{return new Date(e).toLocaleString()}catch{return t}}return t}async function da(e){let t=B(),n=g();if(!t||!e||j||M)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let i=``;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(`
        <h3 style="margin:0 0 8px;">输入聊天的新名称：</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">注意：与其他聊天记录重名会导致失败。</p>
        <p style="margin:0;opacity:.72;font-size:.88em;">此举会将此聊天与标记为“检查点”的聊天解绑（无需添加 .jsonl 后缀）。</p>`,n.POPUP_TYPE.INPUT,r,{okButton:`确定`,cancelButton:`取消`});i=typeof e==`string`?e:``}else i=String(window.prompt(`输入聊天的新名称（无需添加 .jsonl 后缀）：`,r)??``);let o=i.trim().replace(/\.jsonl$/i,``).trim();if(!o||o===r)return;if(r.localeCompare(o,void 0,{sensitivity:`base`})===0){R(`warning`,`新名称与原名称相同（忽略大小写），未作修改`);return}if(x.some(e=>e.fileName!==r&&e.fileName.localeCompare(o,void 0,{sensitivity:`base`})===0)){R(`warning`,`已存在名为「${o}」的聊天记录，请换一个名称`);return}let s=t.avatar,c=y,l=V(c),u=String(n?.chatId??``).replace(/\.jsonl$/i,``).trim(),d=l&&u===r,f=String(t.chat??``).replace(/\.jsonl$/i,``).trim()===r;M=r,b===`chats`&&Z();try{let e=await an(),i=``;if(a()&&typeof e?.renameGroupOrCharacterChat==`function`){let t=await e.renameGroupOrCharacterChat({characterId:c,groupId:null,oldFileName:r,newFileName:o,loader:!1});if(!t){M=null,y!==null&&b===`chats`&&Z();return}i=String(t).replace(/\.jsonl$/i,``).trim()}else{d&&typeof e?.saveChatConditional==`function`&&await e.saveChatConditional();let a=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},c=await fetch(`/api/chats/rename`,{method:`POST`,headers:a,body:JSON.stringify({is_group:!1,avatar_url:s,original_file:`${r}.jsonl`,renamed_file:`${o}.jsonl`})}),u=null;try{u=await c.json()}catch{u=null}if(!c.ok||u?.error)throw Error(u?.details||(typeof u?.error==`string`?u.error:`HTTP ${c.status}`));if(i=String(u?.sanitizedFileName||o).replace(/\.jsonl$/i,``).trim(),f){if(t.chat=i,l){let e=document.getElementById(`selected_chat_pole`);(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.value=i)}await er(s,{chat:i})}d&&typeof e?.reloadCurrentChat==`function`&&await e.reloadCurrentChat(),await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_RENAMED,{avatarId:s,groupId:null,oldFileName:`${r}.jsonl`,newFileName:`${i}.jsonl`})}ce(s,r,i),M=null,R(`success`,`已将聊天记录重命名为「${i}」`);let u=B();u&&u.avatar===s&&(await co(u),Q(),Z()),z()}catch(e){M=null,y!==null&&b===`chats`&&Z(),R(`error`,`重命名聊天记录失败：${e?.message||e}`)}}async function eo(e){let t=B(),n=g();if(!t||!e||j||M)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let i=r===String(t.chat??``).replace(/\.jsonl$/i,``).trim(),a=`
        <p style="margin:0 0 6px;">确定要删除聊天记录 <strong>${c(r)}</strong> 吗？</p>
        <p style="margin:0;opacity:.72;">${i?`这是该角色当前的默认最新存档，删除后酒馆会自动切换到下一条存档或新建空白对话，此操作不可撤销。`:`删除后该聊天记录文件将被永久移除，此操作不可撤销。`}</p>`,o=!1;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(a,n.POPUP_TYPE.CONFIRM,``,{okButton:`确认删除`,cancelButton:`取消`});o=e===(n.POPUP_RESULT?.AFFIRMATIVE??1)||e===!0}else o=window.confirm(`确定要删除聊天记录「${r}」吗？此操作不可撤销。`);if(!o)return;let s=t.avatar,l=y;j=r,b===`chats`&&Z();try{let e=await an();if(typeof e?.deleteCharacterChat==`function`)await e.deleteCharacterChat(s,r);else if(typeof e?.deleteCharacterChatByName==`function`)await e.deleteCharacterChatByName(l,r);else{let e=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},t=await fetch(`/api/chats/delete`,{method:`POST`,headers:e,body:JSON.stringify({chatfile:`${r}.jsonl`,avatar_url:s})});if(!t.ok)throw Error(`HTTP ${t.status}`);await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_DELETED,r)}le(s,r),j=null,R(`success`,`已删除聊天记录「${r}」`);let t=B();t&&t.avatar===s&&(await co(t),x.length>0&&!S&&lo(t),Q(),Z()),z()}catch(e){j=null,y!==null&&b===`chats`&&Z(),R(`error`,`删除聊天记录失败：${e?.message||e}`)}}function to(e){let t=String(e.chat??``).replace(/\.jsonl$/i,``),n=oe(e.avatar),r=tt.trim().toLowerCase(),a=r?x.filter(e=>e.fileName.toLowerCase().includes(r)||e.preview.toLowerCase().includes(r)):x,o=``;return o=et?`<div class="st-d-empty st-chats-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载历史聊天与分支…</div>`:a.length===0?`<div class="st-d-empty">${x.length===0?`该角色还没有保存的聊天记录，点击下方「进入最新对话」自动新建。`:`没有匹配的聊天记录。`}</div>`:a.map(e=>{let r=e.fileName===t,a=n?.chats?.[e.fileName],o=a?.totalChars?`<span>${c(i(a.totalChars))}</span>`:``,s=ua(e.lastMes),l=j===e.fileName,u=M===e.fileName,d=!!(j||M);return`
                    <div class="st-chat-item${r?` is-active`:``}" role="button" tabindex="0" data-chat-file="${c(e.fileName)}">
                        <div class="st-chat-top">
                            <span class="st-chat-name">
                                ${e.isBranch?`<i class="fa-solid fa-code-branch st-branch-ico" title="分支/检查点"></i>`:`<i class="fa-regular fa-comments st-chat-ico"></i>`}
                                <span>${c(e.fileName)}</span>
                            </span>
                            ${r?`<span class="st-chat-pill">默认最新</span>`:``}
                            ${e.isBranch?`<span class="st-chat-pill is-branch">分支</span>`:``}
                            <button type="button" class="st-chat-rename-btn" data-rename-chat="${c(e.fileName)}" title="重命名此聊天记录" aria-label="重命名聊天记录 ${c(e.fileName)}"${d?` disabled`:``}>
                                <i class="${u?`fa-solid fa-spinner fa-spin`:`fa-solid fa-pen`}"></i>
                            </button>
                            <button type="button" class="st-chat-del-btn" data-del-chat="${c(e.fileName)}" title="删除此聊天记录" aria-label="删除聊天记录 ${c(e.fileName)}"${d?` disabled`:``}>
                                <i class="${l?`fa-solid fa-spinner fa-spin`:`fa-regular fa-trash-can`}"></i>
                            </button>
                        </div>
                        ${e.preview?`<div class="st-chat-preview">${c(e.preview)}</div>`:``}
                        <div class="st-chat-meta">
                            <span>${e.messageCount} 条消息</span>
                            ${o}
                            ${e.fileSize?`<span>${c(e.fileSize)}</span>`:``}
                            ${s?`<span class="st-chat-date">${c(s)}</span>`:``}
                        </div>
                    </div>`}).join(``),`
        ${la(e)}
        <section class="st-d-section st-chats-sec">
            <div class="st-chats-head">
                <h4 class="st-d-h">全部聊天记录 / 分支（${x.length}）</h4>
                <div class="st-chats-head-ops">
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="open-timeline" title="查看分支与存档时间线"${x.length===0&&!et?` disabled`:``}>
                        <i class="fa-solid fa-diagram-project"></i> 时间线
                    </button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-chat">
                        <i class="fa-solid fa-plus"></i> 新开对话
                    </button>
                </div>
            </div>
            ${x.length>3?`<input type="search" class="st-chat-search" placeholder="筛选存档名或消息预览…" value="${c(tt)}">`:``}
            <div class="st-chat-list">${o}</div>
        </section>`}function no(e){let t=H(e),n=g(),r=V(),i=r?String(n?.chatMetadata?.world_info??``):``,a=sn(),o=cn(),s=un(e),l=a.filter(e=>!s.includes(e)&&e!==t.world),u=!(!t.world||o&&!a.includes(t.world)),d=!!(t.world&&o&&!a.includes(t.world)),f=!(!i||o&&!a.includes(i)),ee=!!(e.shallow&&N===e.avatar),p=Array.isArray(t.characterBook?.entries)?t.characterBook.entries.length:t.characterBook?.entries&&typeof t.characterBook.entries==`object`?Object.keys(t.characterBook.entries).length:0,m=e=>`<option value="">（未绑定）</option>`+(e&&o&&!a.includes(e)?`<option value="${c(e)}" selected>${c(e)}（世界书已不存在）</option>`:``)+a.map(t=>`<option value="${c(t)}"${t===e?` selected`:``}>${c(t)}</option>`).join(``),h=String(t.characterBook?.name||`未命名`).trim();return`
        <div class="st-d-world-wrap">
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-globe"></i> 角色主世界书</h4>
                        <span class="st-d-card-s">${d?`原绑定世界书已不存在，可重新选择或导入内嵌`:`对话时自动激活`}</span>
                    </div>
                    <div class="st-d-card-ops">
                        ${p>0?`<button type="button" class="st-btn ${u?`st-btn-ghost`:`st-btn-primary`} st-btn-xs" data-act="import-embed-lore" title="内嵌世界书「${c(h)}」（共 ${p} 条），点击导入并绑定为主世界书"><i class="fa-solid fa-download"></i> 导入内嵌</button>`:``}
                        ${u?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${c(t.world)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-primary-world"><i class="fa-solid fa-plus"></i> 新建并绑定</button>
                    </div>
                </div>
                <select class="st-d-select" data-bind="primary-world">
                    ${m(t.world)}
                </select>
                ${p>0?`<div class="st-d-embed-meta">
                               <i class="fa-solid fa-book-bookmark"></i>
                               <span>角色卡内嵌世界书：<strong>${c(h)}</strong> · 共 ${p} 条</span>
                           </div>`:ee?`<div class="st-d-embed-meta">
                                 <i class="fa-solid fa-spinner fa-spin"></i>
                                 <span>正在检查角色卡内嵌世界书…</span>
                             </div>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-layer-group"></i> 附加世界书</h4>
                        <span class="st-d-card-s">与主世界书同时生效，可多选</span>
                    </div>
                </div>
                ${s.length>0?`<div class="st-d-aux-chips">
                               ${s.map(e=>`
                               <span class="st-d-aux-chip">
                                   <button type="button" class="st-d-aux-open" data-open-world="${c(e)}" title="打开世界书">${c(e)}</button>
                                   <button type="button" class="st-d-aux-rm" data-rm-aux="${c(e)}" title="移除绑定"><i class="fa-solid fa-xmark"></i></button>
                               </span>`).join(``)}
                           </div>`:``}
                ${l.length>0?`<select class="st-d-select" data-bind="add-aux-world">
                               <option value="">+ 选择并添加一本附加世界书…</option>
                               ${l.map(e=>`<option value="${c(e)}">${c(e)}</option>`).join(``)}
                           </select>`:s.length===0?`<span class="st-d-empty-inline">暂未绑定附加世界书</span>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-passport"></i> 当前聊天世界书</h4>
                        <span class="st-d-card-s">仅对当前存档生效</span>
                    </div>
                    ${r&&f?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${c(i)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                </div>
                ${r?`<select class="st-d-select" data-bind="chat-world">${m(i)}</select>`:`<div class="st-d-inline-note">
                               <span>进入该角色对话后即可直接切换或解绑当前聊天世界书。</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="enter-for-chat-world">进入最新对话</button>
                           </div>`}
            </div>
        </div>`}function ro(e){let t=g(),n=t?.powerUserSettings,r=n?.personas&&typeof n.personas==`object`?Object.entries(n.personas):[],i=n?.persona_descriptions??{},a=t?.userAvatar||``;return r.length===0?`<div class="st-d-empty">还没有用户设定，可在「用户设定」中添加，或点击上方「更多 → 转换为用户设定」。</div>`:`
        <section class="st-d-section">
            <div class="st-chats-head">
                <h4 class="st-d-h">关联用户设定（关联后进入该角色对话将自动切换）</h4>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="convert-to-persona">
                    <i class="fa-solid fa-user-plus"></i> 转为新用户设定
                </button>
            </div>
            <div class="st-p-list">${r.map(([t,n])=>{let r=i[t]??{},o=(Array.isArray(r.connections)?r.connections:[]).some(t=>t?.type===`character`&&t?.id===e.avatar),s=t===a,l=r.title?` · ${r.title}`:``,u=String(r.description??``).trim();return`
                <div class="st-p-row${o?` is-linked`:``}">
                    <img class="st-p-avatar" src="/User Avatars/${encodeURIComponent(t)}" alt="" loading="lazy">
                    <div class="st-p-info">
                        <div class="st-p-name">
                            <span>${c(n)}${c(l)}</span>
                            ${s?`<span class="st-chat-pill">当前使用</span>`:``}
                            ${o?`<span class="st-chat-pill is-branch">已关联此卡</span>`:``}
                        </div>
                        ${u?`<div class="st-p-desc">${c(u)}</div>`:``}
                    </div>
                    <div class="st-p-ops">
                        <button type="button" class="st-btn ${o?`st-btn-primary`:`st-btn-ghost`} st-btn-xs" data-toggle-persona="${c(t)}">
                            ${o?`取消关联`:`关联到此卡`}
                        </button>
                        ${s?``:`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-use-persona="${c(t)}">立即使用</button>`}
                    </div>
                </div>`}).join(``)}</div>
        </section>`}function io(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <div class="st-d-meta-grid">
                <label class="st-d-field">
                    <span class="st-d-h">创作者（Creator）</span>
                    <input type="text" class="st-d-input" data-edit-field="creator" value="${c(t.creator)}" placeholder="作者名（可选）">
                </label>
                <label class="st-d-field">
                    <span class="st-d-h">版本号（Version）</span>
                    <input type="text" class="st-d-input" data-edit-field="character_version" value="${c(t.version)}" placeholder="如 1.0.0（可选）">
                </label>
            </div>
            <label class="st-d-field">
                <span class="st-d-h">角色描述（Description）</span>
                <textarea class="st-d-textarea" rows="7" data-edit-field="description" placeholder="输入角色的外貌、背景与人设描述…">${c(t.description)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">性格摘要（Personality）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="personality" placeholder="输入简短性格摘要（可选）…">${c(t.personality)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">情景（Scenario）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="scenario" placeholder="输入当前对话背景情景（可选）…">${c(t.scenario)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">系统提示词覆盖（System Prompt）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="system_prompt" placeholder="留空则使用全局预设系统提示词…">${c(t.systemPrompt)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">后置历史指令（Post-History Instructions）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="post_history_instructions" placeholder="插入在聊天历史之后的指令（可选）…">${c(t.postHistory)}</textarea>
            </label>
        </div>`}function ao(e){let t=H(e),n=t.greetings.length===0?`<div class="st-d-empty">暂无备选开场白，点击右上角「新增备选开场白」添加。</div>`:t.greetings.map((e,n)=>`
                <div class="st-d-alt-card">
                    <div class="st-d-alt-head">
                        <span class="st-d-alt-idx">备选开场白 #${n+1}</span>
                        <span class="st-d-alt-len">${String(e??``).length} 字</span>
                        <div class="st-d-alt-ops">
                            ${n>0?`<button type="button" class="st-icon-btn st-d-alt-btn" data-alt-act="up" data-alt-idx="${n}" title="上移"><i class="fa-solid fa-arrow-up"></i></button>`:``}
                            ${n<t.greetings.length-1?`<button type="button" class="st-icon-btn st-d-alt-btn" data-alt-act="down" data-alt-idx="${n}" title="下移"><i class="fa-solid fa-arrow-down"></i></button>`:``}
                            <button type="button" class="st-icon-btn st-d-alt-btn is-danger" data-alt-act="delete" data-alt-idx="${n}" title="删除此备选开场白">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                    <textarea class="st-d-textarea" rows="4" data-alt-greeting-idx="${n}" placeholder="输入第 ${n+1} 条备选开场白…">${c(e)}</textarea>
                </div>`).join(``);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">默认开场白（First Message）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="first_mes" placeholder="输入角色的默认第一条开场白…">${c(t.firstMes)}</textarea>
            </label>
            <div class="st-d-alt-section">
                <div class="st-chats-head">
                    <h4 class="st-d-h">备选开场白（${t.greetings.length}）</h4>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-alt-act="add">
                        <i class="fa-solid fa-plus"></i> 新增备选开场白
                    </button>
                </div>
                <div class="st-d-alt-list">${n}</div>
            </div>
        </div>`}function oo(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">示例对话（Messages Example）</span>
                <textarea class="st-d-textarea is-code" rows="13" data-edit-field="mes_example" placeholder="<START>&#10;{{user}}: ...&#10;{{char}}: ...">${c(t.example)}</textarea>
            </label>
        </div>`}function so(e){let t=H(e),n=t.depthPrompt;return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">创作者备注（Creator Notes，不发送给模型）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="creator_notes" placeholder="记录角色卡用法说明、推荐预设或游玩备注…">${c(t.notes)}</textarea>
            </label>
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-note-sticky"></i> 角色深度注释（Character's Note）</h4>
                        <span class="st-d-card-s">按指定深度注入上下文</span>
                    </div>
                </div>
                <textarea class="st-d-textarea" rows="4" data-edit-dp="prompt" placeholder="留空则不注入角色深度注释…">${c(n.prompt)}</textarea>
                <div class="st-d-dp-row">
                    <label class="st-d-dp-item">
                        <span>注入深度（Depth）</span>
                        <input type="number" class="st-d-input st-d-dp-num" min="0" max="999" step="1" data-edit-dp="depth" value="${c(n.depth)}">
                    </label>
                    <label class="st-d-dp-item">
                        <span>消息角色（Role）</span>
                        <select class="st-d-select st-d-dp-sel" data-edit-dp="role">
                            <option value="system"${n.role===`system`?` selected`:``}>System</option>
                            <option value="user"${n.role===`user`?` selected`:``}>User</option>
                            <option value="assistant"${n.role===`assistant`?` selected`:``}>Assistant</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>`}function Z(){let e=B();if(!e||!v)return;let t={chats:to,world:no,personas:ro,overview:io,greetings:ao,example:oo,notes:so};v.body.innerHTML=(t[b]??to)(e);for(let e of v.tabs)e.classList.toggle(`is-active`,e.dataset.tab===b);let n=v.body.querySelector(`.st-chat-search`);n&&n.addEventListener(`input`,()=>{tt=n.value,Z();let e=v.body.querySelector(`.st-chat-search`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))})}function Q(){let e=g(),t=B();if(!t||!v)return;let n=H(t,e),i=r(t),a=[n.creator?`作者 ${n.creator}`:``,n.version?`v${n.version}`:``,se(t.date_last_chat)].filter(Boolean).join(` · `);v.cover.innerHTML=`
        <div class="st-d-cover-wrap${A?` is-uploading`:``}">
            <button type="button" class="st-d-cover-btn" data-avatar-act="view" title="点击查看原图头像">
                <img src="${c(h(t))}" alt="${c(n.name)}">
                <span class="st-d-cover-zoom" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
            </button>
            <button type="button" class="st-d-cover-edit" data-avatar-act="replace" title="更换头像"${A?` disabled`:``}>
                <i class="fa-solid ${A?`fa-spinner fa-spin`:`fa-camera`}"></i>
            </button>
        </div>`,v.title.textContent=n.name,v.sub.textContent=a||`未开始阅读`;let o=new Set(Array.isArray(e?.tagMap?.[t.avatar])?e.tagMap[t.avatar]:[]),s=n.tags.map(e=>{let t=o.has(e.id);return`<span class="st-d-tag"${e.color?` style="border-color:${c(e.color)}"`:``}>
                ${e.color?`<i class="st-d-tag-dot" style="background:${c(e.color)}"></i>`:``}
                <span>${c(e.name)}</span>
                ${t?`<button type="button" class="st-d-tag-rm" data-rm-tag-id="${c(e.id)}" title="移除标签"><i class="fa-solid fa-xmark"></i></button>`:``}
            </span>`}).join(``);v.tags.innerHTML=`${s}<button type="button" class="st-d-tag-add" data-head-act="tags"><i class="fa-solid fa-plus"></i> 标签</button>`,v.favBtn.classList.toggle(`is-fav`,i),v.favBtn.title=i?`取消收藏`:`加入收藏`,v.favBtn.innerHTML=`<i class="${i?`fa-solid`:`fa-regular`} fa-star"></i><span>${i?`已收藏`:`收藏`}</span>`;let l=sn(),u=cn(),d=!(!n.world||u&&!l.includes(n.world)),f=V()?String(e?.chatMetadata?.world_info??``):``,ee=!(!f||u&&!l.includes(f));v.worldBtn.classList.toggle(`is-bound`,d||ee);let p=document.body.classList.contains(`st-shelf-open`);v.openBtn.textContent=p?`进入最新对话`:`返回阅读`}async function co(e){let t=e.avatar;et=!0,x=[],Z();try{let n=await p(e);if(B()?.avatar!==t)return;x=n}catch{x=[]}finally{et=!1,y!==null&&b===`chats`&&Z()}let n=oe(t);(!n||n.totalChars===0)&&x.length>0&&!S&&await lo(e)}async function lo(e){if(!S&&e){S=!0,b===`chats`&&Z();try{await te(e,x.length?x:null)}finally{S=!1,y!==null&&b===`chats`&&Z()}}}async function uo(e,{tab:t=`chats`}={}){if(!v)return;let r=Number(e),i=g()?.characters?.[r];Number.isFinite(r)&&i&&(await W(),U(`idle`),y=r,b=t,w=tt=``,E=T=!1,O=D=null,A=k=!1,M=j=null,X(null),Y(),K(),J(),q(),_.classList.add(`is-open`),_.setAttribute(`aria-hidden`,`false`),n(),N=i.shallow?i.avatar:null,Q(),Z(),i.shallow&&ln(r,i.avatar).then(()=>{y===r&&ns()&&(Q(),Z(),C===`more`&&ca())}),L().then(()=>{y===r&&ns()&&(Q(),b===`world`&&Z(),T&&Y())}).catch(()=>{}),co(i))}function es(e={}){let t=Number(g()?.characterId);Number.isFinite(t)&&g()?.characters?.[t]&&uo(t,e)}function $(){_&&(W(),U(`idle`),X(null),E=T=!1,O=D=null,A=k=!1,N=M=j=null,Y(),K(),J(),q(),_.classList.remove(`is-open`),_.setAttribute(`aria-hidden`,`true`),n(),y=null)}function ts(){return ns()?k?(k=!1,q(),!0):D&&!D.busy?(D=null,K(),!0):O&&!O.busy?(O=null,J(),!0):T&&!E?(T=!1,Y(),!0):C?(X(null),!0):($(),!0):!1}function ns(){return!!_?.classList.contains(`is-open`)}function rs({onOpenChat:e,onNewChat:t,onOpenTimeline:n,onOpenWorldInfo:r,onOpenNativeChars:i,onChanged:a}={}){if(!(_||document.getElementById(ue))){I=e??null,lt=t??null,ut=n??null,dt=r??null,en=i??null,tn=a??null,_=document.createElement(`div`),_.id=ue,_.className=`st-shell-root`,_.setAttribute(`aria-hidden`,`true`),_.innerHTML=`
        <div class="st-d-veil"></div>
        <div class="st-d-modal" role="dialog" aria-label="角色卡详情与管理">
            <header class="st-d-head">
                <div class="st-d-head-main">
                    <div class="st-d-cover"></div>
                    <div class="st-d-id">
                        <div class="st-d-title-row">
                            <div class="st-d-title-main">
                                <h3 class="st-d-name"></h3>
                                <button type="button" class="st-icon-btn st-d-rename-btn" data-head-act="rename" title="重命名角色卡" aria-label="重命名角色卡">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                            </div>
                            <button type="button" class="st-icon-btn st-d-close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="st-d-sub"></div>
                        <div class="st-d-tags-wrap">
                            <div class="st-d-tags"></div>
                            <div class="st-d-pop st-d-tag-pop" hidden></div>
                        </div>
                    </div>
                </div>

                <div class="st-d-actions">
                    <button type="button" class="st-d-act-btn st-d-fav-btn" data-head-act="fav" title="收藏角色卡">
                        <i class="fa-regular fa-star"></i><span>收藏</span>
                    </button>
                    <div class="st-d-actions-main">
                        <button type="button" class="st-d-act-btn st-d-world-btn" data-head-act="world-tab" title="管理关联世界书">
                            <i class="fa-solid fa-globe"></i><span>世界书</span>
                        </button>
                        <div class="st-d-pop-wrap">
                            <button type="button" class="st-d-act-btn" data-head-act="export" title="导出角色卡">
                                <i class="fa-solid fa-file-export"></i><span>导出</span><i class="fa-solid fa-chevron-down st-d-caret"></i>
                            </button>
                            <div class="st-d-pop st-d-export-pop" hidden>
                                <button type="button" data-export-fmt="png"><i class="fa-regular fa-image"></i>导出为 PNG 角色卡</button>
                                <button type="button" data-export-fmt="json"><i class="fa-solid fa-file-code"></i>导出为 JSON 角色卡</button>
                            </div>
                        </div>
                        <button type="button" class="st-d-act-btn" data-head-act="duplicate" title="复制角色卡">
                            <i class="fa-regular fa-clone"></i><span>复制</span>
                        </button>
                        <div class="st-d-pop-wrap">
                            <button type="button" class="st-d-act-btn" data-head-act="more" title="更多操作">
                                <i class="fa-solid fa-ellipsis"></i><span>更多</span><i class="fa-solid fa-chevron-down st-d-caret"></i>
                            </button>
                            <div class="st-d-pop st-d-more-pop" hidden></div>
                        </div>
                    </div>
                    <button type="button" class="st-d-act-btn is-danger" data-head-act="delete" title="删除角色卡">
                        <i class="fa-solid fa-trash-can"></i><span>删除</span>
                    </button>
                </div>
            </header>

            <nav class="st-d-tabs">
                ${de.map(e=>`<button type="button" class="st-d-tab" data-tab="${e.id}">${e.label}</button>`).join(``)}
            </nav>

            <div class="st-d-body"></div>

            <footer class="st-d-foot">
                <span class="st-d-save-status is-idle" aria-live="polite"></span>
                <div class="st-d-foot-acts">
                    <button type="button" class="st-btn st-btn-ghost" data-act="close">关闭</button>
                    <button type="button" class="st-btn st-btn-primary" data-act="open-chat">进入最新对话</button>
                </div>
            </footer>

            <div class="st-del-overlay" hidden></div>
            <div class="st-del-overlay st-ren-overlay" hidden></div>
            <div class="st-del-overlay st-rep-overlay" hidden></div>
        </div>
        <div class="st-d-avatar-overlay" hidden></div>`,document.body.appendChild(_),v={modal:_.querySelector(`.st-d-modal`),head:_.querySelector(`.st-d-head`),body:_.querySelector(`.st-d-body`),cover:_.querySelector(`.st-d-cover`),title:_.querySelector(`.st-d-name`),sub:_.querySelector(`.st-d-sub`),tags:_.querySelector(`.st-d-tags`),favBtn:_.querySelector(`.st-d-fav-btn`),worldBtn:_.querySelector(`.st-d-world-btn`),tagPop:_.querySelector(`.st-d-tag-pop`),exportPop:_.querySelector(`.st-d-export-pop`),morePop:_.querySelector(`.st-d-more-pop`),tabs:[..._.querySelectorAll(`.st-d-tab`)],openBtn:_.querySelector(`[data-act="open-chat"]`),saveStatusEl:_.querySelector(`.st-d-save-status`),delOverlay:_.querySelector(`.st-del-overlay:not(.st-rep-overlay):not(.st-ren-overlay)`),renOverlay:_.querySelector(`.st-ren-overlay`),repOverlay:_.querySelector(`.st-rep-overlay`),avatarOverlay:_.querySelector(`.st-d-avatar-overlay`)},_.querySelector(`.st-d-veil`).addEventListener(`click`,$),_.querySelector(`.st-d-close`).addEventListener(`click`,$),_.querySelector(`[data-act="close"]`).addEventListener(`click`,$),v.openBtn.addEventListener(`click`,async()=>{let e=y;await W(),$(),e!==null&&document.body.classList.contains(`st-shelf-open`)&&I?.(e,null)}),v.modal.addEventListener(`click`,e=>{C&&(e.target.closest(`.st-d-pop, [data-head-act="tags"], [data-head-act="export"], [data-head-act="more"]`)||X(null))}),_.querySelector(`.st-d-head`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-avatar-act]`)?.dataset.avatarAct;if(t===`view`){e.stopPropagation(),ri();return}if(t===`replace`){e.stopPropagation(),ii();return}let n=e.target.closest(`[data-rm-tag-id]`);if(n){e.stopPropagation();let t=(g()?.tags??[]).find(e=>e?.id===n.dataset.rmTagId);t&&sr(t,!0);return}let r=e.target.closest(`[data-head-act]`)?.dataset.headAct;if(r===`rename`)return void ti();if(r===`fav`)return void nr();if(r===`world-tab`)X(null),b=`world`,Z();else if(r===`duplicate`)X(null),ur();else if(r===`delete`)X(null),T=!0,L().then(()=>Y()).catch(()=>Y());else if(r===`tags`||r===`export`||r===`more`){e.stopPropagation();let t=e.target.closest(`[data-head-act]`);X(C===r?null:r,t)}}),v.head?.querySelector(`.st-d-actions`)?.addEventListener(`scroll`,()=>{(C===`export`||C===`more`)&&X(null)},{passive:!0}),v.tagPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-create-tag]`);if(t){cr(t.dataset.createTag);return}let n=e.target.closest(`[data-toggle-tag-id]`);if(n){let e=g(),t=B(),r=(e?.tags??[]).find(e=>e?.id===n.dataset.toggleTagId),i=!!e?.tagMap?.[t?.avatar]?.includes(n.dataset.toggleTagId);r&&sr(r,i)}}),v.exportPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-export-fmt]`);t&&lr(t.dataset.exportFmt)}),v.morePop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-more-act]`)?.dataset.moreAct;if(t){if(t===`view-avatar`)ri();else if(t===`edit-avatar`)ii();else if(t===`world-tab`)X(null),b=`world`,Z();else if(t===`personas-tab`)X(null),b=`personas`,Z();else if(t===`rename`)ti();else if(t===`duplicate`)X(null),ur();else if(t===`replace-file`)oi();else if(t===`replace-url`)si();else if(t===`convert-persona`)ea();else if(t===`import-tags`)li();else if(t===`import-lore`)ui();else if(t===`assistant`)di();else if(t===`source`){let e=ci(B());X(null),e&&window.open(e,`_blank`,`noopener`)}else(t===`overrides`||t===`gallery`||t===`native-edit`)&&ra(t)}}),v.delOverlay.addEventListener(`change`,e=>{e.target.matches(`input[type="checkbox"]`)&&ia()}),v.delOverlay.addEventListener(`click`,e=>{if(e.target===v.delOverlay&&!E){T=!1,Y();return}let t=e.target.closest(`[data-del-act]`)?.dataset.delAct;t===`cancel`&&!E?(T=!1,Y()):t===`confirm`&&aa()}),v.renOverlay.addEventListener(`input`,e=>{if(D&&!D.busy&&e.target.matches(`input[name="ren-name"]`)&&(D.name=e.target.value,D.error)){D.error=``;let e=v.renOverlay.querySelector(`.st-ren-err`);e&&e.remove()}}),v.renOverlay.addEventListener(`change`,e=>{D&&!D.busy&&e.target.matches(`input[name="ren-chats"]`)&&(D.renameChats=!!e.target.checked)}),v.renOverlay.addEventListener(`keydown`,e=>{D&&!D.busy&&e.key===`Enter`&&e.target.matches(`input[name="ren-name"]`)&&(e.preventDefault(),ei())}),v.renOverlay.addEventListener(`click`,e=>{if(e.target===v.renOverlay&&D&&!D.busy){D=null,K();return}let t=e.target.closest(`[data-ren-act]`)?.dataset.renAct;t===`cancel`&&D&&!D.busy?(D=null,K()):t===`confirm`&&ei()}),v.repOverlay.addEventListener(`change`,e=>{if(!O||O.busy)return;let t=e.target;t.matches(`input[name="rep-backup"]`)?(O.backupOld=!!t.checked,J()):t.matches(`input[name="rep-world"]`)&&(O.worldPolicy=t.value===`import-new`?`import-new`:`keep`,J())}),v.repOverlay.addEventListener(`input`,e=>{O&&!O.busy&&e.target.matches(`input[name="rep-url"]`)&&(O.url=e.target.value)}),v.repOverlay.addEventListener(`click`,e=>{if(e.target===v.repOverlay&&O&&!O.busy){O=null,J();return}let t=e.target.closest(`[data-rep-act]`)?.dataset.repAct;t===`cancel`&&O&&!O.busy?(O=null,J()):t===`confirm`&&ai()}),v.avatarOverlay.addEventListener(`click`,e=>{if(e.target===v.avatarOverlay){k=!1,q();return}let t=e.target.closest(`[data-av-act]`)?.dataset.avAct;t===`close`?(k=!1,q()):t===`replace`&&ii()});for(let e of v.tabs)e.addEventListener(`click`,()=>{b=e.dataset.tab,Z()});v.body.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rename-chat]`);if(t&&y!==null){e.stopPropagation(),da(t.dataset.renameChat);return}let n=e.target.closest(`[data-del-chat]`);if(n&&y!==null){e.stopPropagation(),eo(n.dataset.delChat);return}let r=e.target.closest(`[data-chat-file]`);if(r&&y!==null){let e=y,t=r.dataset.chatFile;$(),I?.(e,t);return}let i=e.target.closest(`[data-open-world]`);if(i){let e=i.dataset.openWorld;$(),dt?.(e);return}let a=e.target.closest(`[data-rm-aux]`);if(a){let e=B();e&&ar(un(e).filter(e=>e!==a.dataset.rmAux));return}let o=e.target.closest(`[data-toggle-persona]`);if(o){ta(o.dataset.togglePersona);return}let s=e.target.closest(`[data-use-persona]`);if(s){na(s.dataset.usePersona);return}let c=e.target.closest(`[data-alt-act]`);if(c){let e=B();if(!e)return;let t=c.dataset.altAct,n=[...H(e).greetings],r=Number(c.dataset.altIdx);if(t===`add`){n.push(``),G(`alternate_greetings`,n,{immediate:!0}),Z();let e=v.body.querySelectorAll(`[data-alt-greeting-idx]`);e[e.length-1]?.focus();return}if(!Number.isInteger(r)||r<0||r>=n.length)return;t===`delete`?n.splice(r,1):t===`up`&&r>0?[n[r-1],n[r]]=[n[r],n[r-1]]:t===`down`&&r<n.length-1&&([n[r],n[r+1]]=[n[r+1],n[r]]),G(`alternate_greetings`,n,{immediate:!0}),Z();return}let l=e.target.closest(`[data-act]`)?.dataset.act;if(l===`recalc-stats`&&y!==null){let e=B();e&&lo(e)}else if(l===`open-timeline`&&y!==null){let e=y;W().then(()=>{$(),ut?.(e)})}else if(l===`new-chat`&&y!==null){let e=y;W().then(()=>{$(),lt?.(e)})}else if(l===`new-primary-world`)ir();else if(l===`import-embed-lore`)ui();else if(l===`enter-for-chat-world`&&y!==null){let e=y;W().then(()=>{$(),I?.(e,null)})}else l===`convert-to-persona`&&ea()}),v.body.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){if(t.dataset.editField)G(t.dataset.editField,t.value);else if(t.dataset.altGreetingIdx!==void 0){let e=B(),n=Number(t.dataset.altGreetingIdx);if(!e||!Number.isInteger(n)||n<0)return;let r=[...H(e).greetings];r[n]=t.value;let i=t.closest(`.st-d-alt-card`)?.querySelector(`.st-d-alt-len`);i&&(i.textContent=`${t.value.length} 字`),G(`alternate_greetings`,r)}else if(t.dataset.editDp===`prompt`)G(`depth_prompt`,{prompt:t.value});else if(t.dataset.editDp===`depth`){let e=Number(t.value);Number.isFinite(e)&&e>=0&&G(`depth_prompt`,{depth:Math.round(e)})}}}),v.body.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `||e.target.closest(`button, input, select, textarea, a`))return;let t=e.target.closest(`[data-chat-file]`);if(t&&y!==null){e.preventDefault();let n=y,r=t.dataset.chatFile;$(),I?.(n,r)}}),v.body.addEventListener(`change`,e=>{let t=e.target.closest(`[data-edit-dp="role"]`);if(t instanceof HTMLSelectElement){G(`depth_prompt`,{role:t.value},{immediate:!0});return}let n=e.target.closest(`[data-bind]`);if(!n)return;let r=n.dataset.bind;if(r===`primary-world`)rr(n.value);else if(r===`add-aux-world`){let e=n.value,t=B();if(e&&t){let n=un(t);n.includes(e)||ar([...n,e])}}else r===`chat-world`&&or(n.value)})}}function is(){_?.remove(),_=null,n(),M=j=y=v=null,x=[]}export{$ as close,H as getField,ts as handleBack,ns as isOpen,rs as mount,uo as open,es as openCurrent,is as unmount};