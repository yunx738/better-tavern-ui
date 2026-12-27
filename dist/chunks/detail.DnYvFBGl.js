import{$ as e,$t as t,Bt as n,E as r,Gt as i,Ht as a,Q as o,Ut as s,Vt as c,Wt as l,X as u,Xt as d,Y as f,Z as p,Zt as ee,et as m,qt as h,rt as g,tt as te}from"../index.js";var ne=`st-detail`,re=[{id:`chats`,label:`存档与统计`},{id:`world`,label:`世界书`},{id:`personas`,label:`用户设定`},{id:`overview`,label:`概览`},{id:`greetings`,label:`开场白`},{id:`example`,label:`示例`},{id:`notes`,label:`作者注释`}],_=null,v=null,y=null,b=`chats`,x=[],S=!1,C=!1,w=``,T=null,E=``,D=!1,O=!1,k=null,A=null,j=null,M=null,N=0,ie=`idle`,ae=0,oe=Promise.resolve(),P=null,se=null,ce=null,le=null,F=null,ue=null,de=null,et=null,tt=null,nt=null;async function I(){return P||(P=await t(()=>import(`/scripts/world-info.js`),[])),P}async function rt(){return se||(se=await t(()=>import(`/scripts/tags.js`),[])),se}async function it(){return ce||(ce=await t(()=>import(`/scripts/personas.js`),[])),ce}async function L(){return le||(le=await t(()=>import(`/script.js`),[])),le}function R(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function z(){nt?.()}function B(){return y===null?null:l()?.characters?.[y]??null}function at(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}function V(e=y){let t=l()?.characterId;return t==null||t===``?!1:Number(t)===Number(e)}function H(e,t=l()){let n=e?.data??{},r=n.extensions?.depth_prompt&&typeof n.extensions.depth_prompt==`object`?n.extensions.depth_prompt:null,i=Number(r?.depth);return{name:e?.name??n.name??`未命名`,creator:n.creator??e?.creator??``,version:n.character_version??``,description:e?.description??n.description??``,personality:e?.personality??n.personality??``,scenario:e?.scenario??n.scenario??``,firstMes:e?.first_mes??n.first_mes??``,example:e?.mes_example??n.mes_example??``,notes:n.creator_notes??e?.creatorcomment??``,systemPrompt:n.system_prompt??``,postHistory:n.post_history_instructions??``,greetings:Array.isArray(n.alternate_greetings)?n.alternate_greetings:[],depthPrompt:{prompt:String(r?.prompt??``),depth:Number.isFinite(i)?i:4,role:String(r?.role||`system`)},tags:s(e,t),world:n.extensions?.world??``,characterBook:n.character_book??e?.character_book??null}}function ot(){return Array.isArray(P?.world_names)?P.world_names:[]}function st(){return Array.isArray(P?.world_names)}async function ct(e,t){let n=l(),r=n?.characters?.[e];if(!r||r.avatar!==t||!r.shallow)return!1;j=t;try{let r=await L();typeof r?.unshallowCharacter==`function`&&await r.unshallowCharacter(e);let i=l()?.characters?.[e];if(i&&i.avatar===t&&i.shallow){let r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:t})});if(i.ok){let n=await i.json();n&&typeof n==`object`&&l()?.characters?.[e]?.avatar===t&&(l().characters[e]=n)}}return!0}catch(e){return console.warn(`[BetterTavern UI] 加载完整角色卡数据失败:`,e),!1}finally{j===t&&(j=null)}}function U(e){let t=at(e),n=P?.world_info?.charLore;if(!Array.isArray(n)||!t)return[];let r=n.find(e=>e?.name===t);return Array.isArray(r?.extraBooks)?[...r.extraBooks]:[]}function lt(e,t){if(!e)return[];let n=l()?.characters??[],r=Array.isArray(P?.world_info?.charLore)?P.world_info.charLore:[],i=new Set;for(let t of r)t?.name&&Array.isArray(t.extraBooks)&&t.extraBooks.includes(e)&&i.add(t.name);let a=[];for(let r of n)r&&r.avatar!==t&&(r?.data?.extensions?.world===e||i.size>0&&i.has(at(r)))&&a.push(r.name||r.avatar);return a}async function W(e,t){let n=l(),r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:r,body:JSON.stringify({avatar:e,...t})});if(!i.ok)throw Error(`HTTP ${i.status}`)}function G(e,t=``){ie=e,clearTimeout(ae),ae=0;let n=v?.saveStatusEl;n&&(n.className=`st-d-save-status is-${e}`,e===`pending`?n.innerHTML=`<i class="fa-regular fa-pen-to-square"></i><span>待保存…</span>`:e===`saving`?n.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i><span>正在保存…</span>`:e===`saved`?(n.innerHTML=`<i class="fa-solid fa-check"></i><span>已自动保存</span>`,ae=window.setTimeout(()=>{ie===`saved`&&v?.saveStatusEl&&(v.saveStatusEl.className=`st-d-save-status is-idle`,v.saveStatusEl.innerHTML=``,ie=`idle`)},2400)):n.innerHTML=e===`error`?`<i class="fa-solid fa-triangle-exclamation"></i><span>保存失败${t?`（${a(t)}）`:``}</span>`:``)}function ut(e,t){if(!V())return;let n=(e,t)=>{if(t===void 0)return;let n=document.getElementById(e);(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&(n.value=String(t))},r=t.data??{};n(`description_textarea`,r.description),n(`personality_textarea`,r.personality),n(`scenario_pole`,r.scenario),n(`firstmessage_textarea`,r.first_mes),n(`mes_example_textarea`,r.mes_example),n(`creator_notes_textarea`,r.creator_notes),n(`system_prompt_textarea`,r.system_prompt),n(`post_history_instructions_textarea`,r.post_history_instructions),n(`creator_textarea`,r.creator),n(`character_version_textarea`,r.character_version);let i=r.extensions?.depth_prompt;i&&(n(`depth_prompt_prompt`,i.prompt),n(`depth_prompt_depth`,i.depth),n(`depth_prompt_role`,i.role));try{let t=l();t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:y,character:e}})}catch{}}function K(){clearTimeout(N),N=0;let e=M;if(!e)return oe;M=null;let t={...e.top};return(Object.keys(e.data).length>0||e.depthPrompt)&&(t.data={...e.data},e.depthPrompt&&(t.data.extensions={...t.data.extensions??{},depth_prompt:{...e.depthPrompt}})),G(`saving`),oe=oe.catch(()=>{}).then(async()=>{try{await W(e.avatar,t);let n=l()?.characters?.find(t=>t?.avatar===e.avatar);n&&ut(n,t),M||G(`saved`),z()}catch(e){console.warn(`[BetterTavern UI] 自动保存角色卡字段失败:`,e),G(`error`,e?.message||`网络异常`),R(`error`,`自动保存失败：${e?.message||e}`)}})}function q(e,t,{immediate:n=!1}={}){let r=B();if(r&&r.avatar){if(M&&M.avatar!==r.avatar&&K(),r.data=r.data||{},M||(M={avatar:r.avatar,idx:y,top:{},data:{},depthPrompt:null}),new Set([`description`,`personality`,`scenario`,`first_mes`,`mes_example`]).has(e)){let n=String(t??``);r[e]=n,r.data[e]=n,M.top[e]=n,M.data[e]=n}else if(e===`creator_notes`){let e=String(t??``);r.creatorcomment=e,r.data.creator_notes=e,M.top.creatorcomment=e,M.data.creator_notes=e}else if(e===`creator`){let e=String(t??``);r.creator=e,r.data.creator=e,M.data.creator=e,Q()}else if(e===`character_version`){let e=String(t??``);r.data.character_version=e,M.data.character_version=e,Q()}else if(e===`system_prompt`||e===`post_history_instructions`){let n=String(t??``);r.data[e]=n,M.data[e]=n}else if(e===`alternate_greetings`){let e=Array.isArray(t)?t.map(e=>String(e??``)):[];r.data.alternate_greetings=e,M.data.alternate_greetings=e}else if(e===`depth_prompt`){r.data.extensions=r.data.extensions||{};let e={...r.data.extensions.depth_prompt&&typeof r.data.extensions.depth_prompt==`object`?r.data.extensions.depth_prompt:{prompt:``,depth:4,role:`system`},...t};r.data.extensions.depth_prompt=e,M.depthPrompt={...e}}else return;n?K():(G(`pending`),clearTimeout(N),N=window.setTimeout(()=>{K()},650))}}async function dt(){let e=B();if(!e)return;let t=!h(e);try{if(await W(e.avatar,{fav:t}),e.fav=t,V()){let e=document.getElementById(`favorite_button`);e?.classList.toggle(`fav_on`,t),e?.classList.toggle(`fav_off`,!t)}Q(),z(),R(`success`,t?`已收藏「${e.name}」`:`已取消收藏「${e.name}」`)}catch(e){R(`error`,`切换收藏失败：${e.message}`)}}async function en(e,{silent:t=!1}={}){let n=B();if(n)try{await W(n.avatar,{data:{extensions:{world:e||``}}}),n.data=n.data||{},n.data.extensions=n.data.extensions||{},n.data.extensions.world=e||``,Q(),Z(),z(),t||R(`success`,e?`已绑定主世界书「${e}」`:`已解除主世界书绑定`)}catch(e){R(`error`,`绑定主世界书失败：${e.message}`)}}async function tn(){let e=B();if(!e)return;let t=l(),n=`${e.name||`角色`} 世界书`,r=``;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入要新建并绑定的世界书名称：`,t.POPUP_TYPE.INPUT,n,{okButton:`创建并绑定`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入要新建并绑定的世界书名称：`,n)??``).trim();if(r)try{let e=await I();typeof e.createNewWorldInfo==`function`&&await e.createNewWorldInfo(r,{interactive:!1}),typeof e.updateWorldInfoList==`function`&&await e.updateWorldInfoList(),await en(r)}catch(e){R(`error`,`新建世界书失败：${e.message}`)}}async function nn(e){let t=B();if(t)try{let n=await I(),r=at(t);typeof n.charSetAuxWorlds==`function`&&n.charSetAuxWorlds(r,e),Z(),z()}catch(e){R(`error`,`更新附加世界书失败：${e.message}`)}}async function rn(e){let t=l();if(t&&V())try{let n=(await I()).METADATA_KEY||`world_info`;e?(t.chatMetadata[n]=e,document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.add(`world_set`))):(delete t.chatMetadata[n],document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.remove(`world_set`))),await t.saveMetadata?.(),Q(),Z(),R(`success`,e?`已绑定当前聊天世界书「${e}」`:`已解除当前聊天世界书绑定`)}catch(e){R(`error`,`绑定聊天世界书失败：${e.message}`)}}async function an(e,t){let n=B();if(n&&e)try{let r=await rt();t?r.removeTagFromEntity?.(e,n.avatar):r.addTagsToEntity?.(e,n.avatar),Q(),X(),z()}catch(e){R(`error`,`更新标签失败：${e.message}`)}}async function on(e){let t=String(e??``).trim(),n=B(),r=l();if(!t||!n||!r||!Array.isArray(r.tags))return;let i=r.tags.find(e=>e?.name?.toLowerCase()===t.toLowerCase());i||(i={id:typeof r.uuidv4==`function`?r.uuidv4():`tag-${Date.now()}`,name:t,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...r.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()},r.tags.push(i));try{(await rt()).addTagsToEntity?.(i,n.avatar),r.saveSettingsDebounced?.(),E=``,Q(),X(),z(),R(`success`,`已添加标签「${i.name}」`)}catch(e){R(`error`,`创建标签失败：${e.message}`)}}async function sn(e){let t=B(),n=l();if(t&&n){Y(null);try{let r=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/export`,{method:`POST`,headers:r,body:JSON.stringify({format:e,avatar_url:t.avatar})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.blob(),o=t.avatar.replace(/\.png$/i,`.${e}`),s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=o,document.body.appendChild(s),s.click(),URL.revokeObjectURL(s.href),s.remove(),R(`success`,`已导出 ${o}`)}catch(e){R(`error`,`导出角色卡失败：${e.message}`)}}}async function cn(){let e=B();if(e)try{let t=await L();typeof t.duplicateCharacter==`function`&&(await t.duplicateCharacter({avatar:e.avatar}),z())}catch(e){R(`error`,`复制角色卡失败：${e.message}`)}}async function ln(){let e=B(),t=l();if(!e||!t)return;Y(null);let n=``;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let r=await t.callGenericPopup(`重命名角色「${e.name}」：`,t.POPUP_TYPE.INPUT,e.name,{okButton:`确认重命名`,cancelButton:`取消`});n=typeof r==`string`?r.trim():``}else n=String(window.prompt(`输入新角色名称：`,e.name)??``).trim();if(n&&n!==e.name)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/rename`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar,new_name:n})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.json(),o=await L();typeof o.getCharacters==`function`&&await o.getCharacters();let s=(l()?.characters??[]).findIndex(t=>t?.avatar===(a?.avatar||e.avatar));s>=0&&(y=s),Q(),Z(),z(),R(`success`,`已重命名为「${n}」`)}catch(e){R(`error`,`重命名失败：${e.message}`)}}async function un(){let e=B();if(!e)return;Y(null);let t=document.createElement(`input`);t.type=`file`,t.accept=`.png,.json,.charx,.yaml,.yml`,t.addEventListener(`change`,async()=>{let n=t.files?.[0];if(n)try{let t=await L(),r=new Map([[n,e.avatar]]);await t.processDroppedFiles([n],r),typeof t.getCharacters==`function`&&await t.getCharacters(),Q(),Z(),z(),R(`success`,`已用新文件替换「${e.name}」`)}catch(e){R(`error`,`替换角色卡失败：${e.message}`)}}),t.click()}async function dn(){let e=B(),t=l();if(!e||!t)return;Y(null);let n=er(e),r=``;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入用于替换或更新此角色卡的链接（保留现有聊天记录）：`,t.POPUP_TYPE.INPUT,n,{okButton:`替换更新`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入角色卡 URL：`,n)??``).trim();if(r)try{let t=await L();await t.importFromExternalUrl(r,{preserveFileName:e.avatar}),typeof t.getCharacters==`function`&&await t.getCharacters(),Q(),Z(),z()}catch(e){R(`error`,`通过 URL 替换失败：${e.message}`)}}function er(e){let t=e?.data?.extensions??{},n=t?.chub?.full_path;return n?`https://chub.ai/characters/${n}`:String(t?.source_url||t?.url||``).trim()}async function tr(){let e=B();if(e){Y(null);try{let t=await rt();typeof t.importTags==`function`&&(await t.importTags(e,{importSetting:t.tag_import_setting?.ASK??1}),Q(),z())}catch(e){R(`error`,`导入标签失败：${e.message}`)}}}async function nr(){let e=B(),n=l();if(!e||e.shallow&&y!==null&&(await ct(y,e.avatar),!(e=B())))return;let r=e?.data?.character_book??e?.character_book;if(!r||!r.entries||(Array.isArray(r.entries)?r.entries.length===0:Object.keys(r.entries).length===0))R(`info`,`该角色卡没有内嵌世界书。`);else{Y(null);try{let i=await I(),o=String(r.name||`${e.name} 内嵌世界书`).trim();if((Array.isArray(i.world_names)?i.world_names:[]).includes(o)){let e=!1;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let t=await n.callGenericPopup(`<p style="margin:0 0 6px;">已存在同名世界书 <strong>${a(o)}</strong>。</p><p style="margin:0;opacity:.75;">继续导入将覆盖同名世界书并绑定到当前角色，确定继续吗？</p>`,n.POPUP_TYPE.CONFIRM,``,{okButton:`覆盖并绑定`,cancelButton:`取消`});e=t===(n.POPUP_RESULT?.AFFIRMATIVE??1)||t===!0}else e=window.confirm(`已存在同名世界书「${o}」，是否覆盖并绑定到当前角色？`);if(!e)return}let s=Array.isArray(r.entries)?r:{...r,entries:Object.values(r.entries)},c=typeof i.convertCharacterBook==`function`?i.convertCharacterBook(s):{entries:{}};if(typeof i.saveWorldInfo==`function`){await i.saveWorldInfo(o,c,!0),await i.updateWorldInfoList?.(),await en(o,{silent:!0});try{let{accountStorage:n}=await t(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[]);n.setItem(`AlertWI_${e.avatar}`,`true`)}catch{}R(`success`,`已导入内嵌世界书「${o}」并绑定为主世界书`)}}catch(e){R(`error`,`导入内嵌世界书失败：${e.message}`)}}}async function rr(){let e=B();if(e){Y(null);try{let{accountStorage:n}=await t(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[]);n.getItem(`assistant`)===e.avatar?(n.removeItem(`assistant`),R(`info`,`已取消「${e.name}」的欢迎页助理`)):(n.setItem(`assistant`,e.avatar),R(`success`,`已将「${e.name}」设为欢迎页助理`)),dr()}catch(e){R(`error`,`设置欢迎页助理失败：${e.message}`)}}}async function ir(){let e=y;if(e!==null){Y(null);try{let t=await it();typeof t.convertCharacterToPersona==`function`&&(await t.convertCharacterToPersona(e),Z())}catch(e){R(`error`,`转换为用户设定失败：${e.message}`)}}}async function ar(e){let t=B(),n=l();if(!t||!n?.powerUserSettings)return;let r=n.powerUserSettings;r.persona_descriptions=r.persona_descriptions||{},r.persona_descriptions[e]=r.persona_descriptions[e]||{description:``,position:0,depth:2,role:0,lorebook:``,title:``,connections:[]};let i=Array.isArray(r.persona_descriptions[e].connections)?r.persona_descriptions[e].connections:[];i.some(e=>e?.type===`character`&&e?.id===t.avatar)?r.persona_descriptions[e].connections=i.filter(e=>e?.type!==`character`||e?.id!==t.avatar):r.persona_descriptions[e].connections=[...i,{type:`character`,id:t.avatar}],n.saveSettingsDebounced?.(),Z()}async function or(e){try{let t=await it();typeof t.setUserAvatar==`function`&&(await t.setUserAvatar(e),Z())}catch(e){R(`error`,`切换用户设定失败：${e.message}`)}}async function sr(e){let t=y,n=B();if(t!==null&&n){if(Y(null),e===`native-edit`)$(),V(t)?tt?.():(tt?.(),R(`info`,`可在角色管理中点击「${n.name}」进行完整编辑`));else if(e===`overrides`||e===`gallery`){let n=l();if(!V(t)){R(`info`,`「${e===`overrides`?`角色设置覆盖`:`展示图库`}」需先进入该角色对话`);return}if($(),e===`overrides`){let e=document.getElementById(`char-management-dropdown`),t=document.getElementById(`set_chat_character_settings`);e&&t&&(e.value=t.value,e.dispatchEvent(new Event(`change`,{bubbles:!0})))}else await n?.eventSource?.emit?.(n.eventTypes?.CHARACTER_MANAGEMENT_DROPDOWN,`gallery`)}}}function cr(){if(!v?.delOverlay)return;let e=!!v.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,t=[...v.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)];for(let e of v.delOverlay.querySelectorAll(`.st-del-opt`)){let t=e.querySelector(`input[type="checkbox"]`);e.classList.toggle(`is-checked`,!!t?.checked)}let n=[`角色卡`];e&&n.push(`全部聊天记录`),t.length>0&&n.push(`${t.length} 本绑定世界书`);let r=v.delOverlay.querySelector(`.st-del-scope`);r&&(r.innerHTML=n.map(e=>`<span class="st-del-scope-pill">${a(e)}</span>`).join(``));let i=v.delOverlay.querySelector(`[data-del-act="confirm"]`);if(i&&!O){let n=[`角色卡`];e&&n.push(`聊天记录`),t.length>0&&n.push(`${t.length}本世界书`);let r=n.length===1?`仅删角色卡`:n.join(` + `);i.innerHTML=`<i class="fa-solid fa-trash-can"></i> 确认删除（${a(r)}）`}}function J(){let e=B(),t=l();if(!v?.delOverlay)return;if(!D||!e){v.delOverlay.hidden=!0,v.delOverlay.innerHTML=``;return}let n=H(e),r=ot(),i=new Set,o=[],s=(t,n)=>{t&&!i.has(t)&&r.includes(t)&&(i.add(t),o.push({name:t,kind:n,sharedWith:lt(t,e.avatar)}))};s(n.world,`主世界书`);for(let t of U(e))s(t,`附加世界书`);V()&&s(String(t?.chatMetadata?.world_info??``).trim(),`当前聊天世界书`),v.delOverlay.hidden=!1,v.delOverlay.innerHTML=`
        <div class="st-del-card" role="alertdialog" aria-label="确认删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>删除角色卡「${a(n.name)}」？</h4>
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
                    ${o.length>0?o.map(e=>`
                        <label class="st-del-opt">
                            <input type="checkbox" name="del-world" value="${a(e.name)}">
                            <div>
                                <span class="st-del-opt-t">同步删除${e.kind}「${a(e.name)}」</span>
                                ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 注意：另有 ${e.sharedWith.length} 张角色卡（${a(e.sharedWith.slice(0,3).join(`、`))}${e.sharedWith.length>3?` 等`:``}）也绑定了此世界书</span>`:`<span class="st-del-opt-s">仅此角色使用 · 不勾选则保留</span>`}
                            </div>
                        </label>`).join(``):`<div class="st-del-note">该角色卡未绑定独立世界书。</div>`}
                </div>
            </div>

            <div class="st-del-summary">
                <span class="st-del-summary-lab">本次将删除：</span>
                <div class="st-del-scope"></div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-del-act="cancel"${O?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-danger" data-del-act="confirm"${O?` disabled`:``}>
                    <i class="fa-solid ${O?`fa-spinner fa-spin`:`fa-trash-can`}"></i>
                    ${O?`正在删除…`:`确认删除（仅删角色卡）`}
                </button>
            </div>
        </div>`,cr()}async function lr(){let e=B();if(!e||O)return;let t=!!v.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,n=[...v.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)].map(e=>e.value).filter(Boolean);O=!0;let i=v.delOverlay.querySelector(`[data-del-act="confirm"]`),a=v.delOverlay.querySelector(`[data-del-act="cancel"]`);i&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在删除…`),a&&(a.disabled=!0);try{let{deleted:a,failed:o}=await c([e.avatar],{deleteChats:t});if(a.length===0)throw Error(o[0]?.error||`删除失败，请稍后重试`);let s=0,l=0;if(n.length>0){let e=await r(n,{onProgress:(e,t)=>{i&&(i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在清理世界书 ${e+1} / ${t}…`)}});s=e.deleted.length,l=e.failed.length,e.failed.length>0&&console.warn(`[BetterTavern UI] 删除绑定世界书部分失败:`,e.failed),e.syncError&&console.warn(`[BetterTavern UI] 删除绑定世界书后同步失败:`,e.syncError)}let u=[];u.push(t?`已清理聊天记录`:`已保留聊天记录`),s>0&&u.push(`已删除 ${s} 本绑定世界书`),l>0&&u.push(`${l} 本绑定世界书删除失败`),R(l>0?`warning`:`success`,`已删除角色「${e.name}」（${u.join(`，`)}）`),D=O=!1,$(),z()}catch(e){O=!1,J(),R(`error`,`删除角色失败：${e.message}`)}}function ur(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,a=e.getBoundingClientRect(),o=Math.min(Math.max(a.width||184,168),r-16),s=Math.min(a.height||180,Math.round(i*.56)),c=n.left;c+o>r-8&&(c=Math.max(8,n.right-o)),c=Math.max(8,Math.min(r-o-8,c));let l=n.bottom+6;l+s>i-12&&n.top-s-6>=8&&(l=n.top-s-6),e.style.left=`${Math.round(c)}px`,e.style.top=`${Math.round(Math.max(8,l))}px`,e.style.right=`auto`,e.style.bottom=`auto`}function Y(e,t=null){if(T=e,!v)return;v.tagPop.hidden=e!==`tags`,v.exportPop.hidden=e!==`export`,v.morePop.hidden=e!==`more`,e===`tags`&&X(),e===`more`&&dr();let n=e===`export`?v.exportPop:e===`more`?v.morePop:null;n&&(window.innerWidth<=768?ur(n,t||v.head?.querySelector(`[data-head-act="${e}"]`)):(n.style.removeProperty(`left`),n.style.removeProperty(`top`),n.style.removeProperty(`right`),n.style.removeProperty(`bottom`)))}function X(){let e=B(),t=l();if(!e||!t||!v?.tagPop||v.tagPop.hidden)return;let n=Array.isArray(t.tags)?t.tags:[],r=new Set(Array.isArray(t.tagMap?.[e.avatar])?t.tagMap[e.avatar]:[]),i=E.trim().toLowerCase(),o=i?n.filter(e=>e?.name?.toLowerCase().includes(i)):n,s=i&&n.some(e=>e?.name?.toLowerCase()===i);v.tagPop.innerHTML=`
        <div class="st-tpop-head">
            <input type="search" class="st-tpop-in" placeholder="搜索或输入新标签名回车创建…" value="${a(E)}" autocomplete="off" spellcheck="false">
        </div>
        ${i&&!s?`<button type="button" class="st-tpop-create" data-create-tag="${a(E.trim())}">
                       <i class="fa-solid fa-plus"></i> 新建并添加标签「${a(E.trim())}」
                   </button>`:``}
        <div class="st-tpop-list">
            ${o.length===0?`<div class="st-tpop-empty">暂无标签，输入名称后按回车创建</div>`:o.map(e=>{let t=r.has(e.id);return`
                                <button type="button" class="st-tpop-item${t?` is-on`:``}" data-toggle-tag-id="${a(e.id)}">
                                    <span class="st-tpop-dot"${e.color?` style="background:${a(e.color)}"`:``}></span>
                                    <span class="st-tpop-name">${a(e.name)}</span>
                                    <i class="fa-solid ${t?`fa-check`:`fa-plus`} st-tpop-ico"></i>
                                </button>`}).join(``)}
        </div>`;let c=v.tagPop.querySelector(`.st-tpop-in`);c?.focus(),c?.setSelectionRange(c.value.length,c.value.length),c?.addEventListener(`input`,()=>{E=c.value,X()}),c?.addEventListener(`keydown`,e=>{e.key===`Enter`&&E.trim()&&(e.preventDefault(),on(E.trim()))})}function dr(){let e=B();if(!e||!v?.morePop||v.morePop.hidden)return;let t=e?.data?.character_book??e?.character_book,n=!!(t?.entries&&(Array.isArray(t.entries)?t.entries.length>0:Object.keys(t.entries).length>0)),r=er(e),a=i(e).length,o=V();v.morePop.innerHTML=`
        <button type="button" data-more-act="world-tab"><i class="fa-solid fa-globe"></i>关联世界书</button>
        <button type="button" data-more-act="personas-tab"><i class="fa-regular fa-face-smile"></i>关联用户设定</button>
        <button type="button" data-more-act="rename"><i class="fa-solid fa-pen"></i>重命名角色卡</button>
        <button type="button" data-more-act="duplicate"><i class="fa-regular fa-clone"></i>复制角色卡</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="replace-file"><i class="fa-solid fa-file-arrow-up"></i>替换 / 更新（本地文件）</button>
        <button type="button" data-more-act="replace-url"><i class="fa-solid fa-link"></i>替换 / 更新（外部链接）</button>
        <button type="button" data-more-act="convert-persona"><i class="fa-solid fa-user-plus"></i>转换为用户设定</button>
        <button type="button" data-more-act="import-tags"><i class="fa-solid fa-tags"></i>导入内嵌标签${a>0?`（${a}）`:``}</button>
        ${n?`<button type="button" data-more-act="import-lore"><i class="fa-solid fa-book-bookmark"></i>导入内嵌世界书</button>`:``}
        <button type="button" data-more-act="assistant"><i class="fa-solid fa-wand-magic-sparkles"></i>切换欢迎页助理</button>
        ${r?`<button type="button" data-more-act="source"><i class="fa-solid fa-arrow-up-right-from-square"></i>打开来源链接</button>`:``}
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="overrides"${o?``:` title="需先进入该角色对话"`}><i class="fa-solid fa-sliders"></i>角色设置覆盖${o?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="gallery"${o?``:` title="需先进入该角色对话"`}><i class="fa-regular fa-images"></i>展示图库${o?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="native-edit"><i class="fa-solid fa-address-card"></i>打开完整编辑</button>`}function ei(t){let n=e(t.avatar),r=p(n?.playSeconds)||`0分钟`,i=o(n?.totalChars)||`未统计`,s=n?.msgCount?`${n.msgCount} 条消息`:`—`,c=(n?.totalChars??0)>0,l=n?.charPct??0,u=n?.userPct??0;return`
        <div class="st-stats-box">
            <div class="st-stats-head">
                <span class="st-stats-title"><i class="fa-solid fa-chart-simple"></i> 游玩与字数统计</span>
                <button type="button" class="st-d-link" data-act="recalc-stats"${C?` disabled`:``}>
                    <i class="fa-solid fa-rotate${C?` fa-spin`:``}"></i>
                    ${C?`统计中…`:`扫描统计`}
                </button>
            </div>
            <div class="st-stats-kpis">
                <div class="st-kpi">
                    <span class="st-kpi-val">${a(r)}</span>
                    <span class="st-kpi-lab">累计游玩时长</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${a(i)}</span>
                    <span class="st-kpi-lab">聊天总字数</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${a(s)}</span>
                    <span class="st-kpi-lab">互动消息数</span>
                </div>
            </div>
            ${c?`
            <div class="st-ratio">
                <div class="st-ratio-bar" title="角色 ${l}% / 用户 ${u}%">
                    <span class="st-ratio-char" style="width:${l}%"></span>
                    <span class="st-ratio-user" style="width:${u}%"></span>
                </div>
                <div class="st-ratio-legend">
                    <span><i class="st-r-dot is-char"></i>角色 ${l}%（${a(o(n.charChars)||`0字`)}）</span>
                    <span><i class="st-r-dot is-user"></i>用户 ${u}%（${a(o(n.userChars)||`0字`)}）</span>
                </div>
            </div>`:`<div class="st-ratio-empty">点击右上角「扫描统计」或进入对话后，将自动汇总角色/用户消息字数与占比。</div>`}
        </div>`}function ti(e){if(e==null||e===``)return``;let t=String(e).trim();if(!t)return``;if(/^\d{10,13}$/.test(t)){let e=t.length===10?Number(t)*1e3:Number(t),n=ee(e);if(n)return n;try{return new Date(e).toLocaleString()}catch{return t}}return t}async function ni(e){let t=B(),n=l();if(!t||!e||k||A)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let i=``;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(`
        <h3 style="margin:0 0 8px;">输入聊天的新名称：</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">注意：与其他聊天记录重名会导致失败。</p>
        <p style="margin:0;opacity:.72;font-size:.88em;">此举会将此聊天与标记为“检查点”的聊天解绑（无需添加 .jsonl 后缀）。</p>`,n.POPUP_TYPE.INPUT,r,{okButton:`确定`,cancelButton:`取消`});i=typeof e==`string`?e:``}else i=String(window.prompt(`输入聊天的新名称（无需添加 .jsonl 后缀）：`,r)??``);let a=i.trim().replace(/\.jsonl$/i,``).trim();if(!a||a===r)return;if(r.localeCompare(a,void 0,{sensitivity:`base`})===0){R(`warning`,`新名称与原名称相同（忽略大小写），未作修改`);return}if(x.some(e=>e.fileName!==r&&e.fileName.localeCompare(a,void 0,{sensitivity:`base`})===0)){R(`warning`,`已存在名为「${a}」的聊天记录，请换一个名称`);return}let o=t.avatar,s=y,c=V(s),u=String(n?.chatId??``).replace(/\.jsonl$/i,``).trim(),f=c&&u===r,p=String(t.chat??``).replace(/\.jsonl$/i,``).trim()===r;A=r,b===`chats`&&Z();try{let e=await L(),i=``;if(d()&&typeof e?.renameGroupOrCharacterChat==`function`){let t=await e.renameGroupOrCharacterChat({characterId:s,groupId:null,oldFileName:r,newFileName:a,loader:!1});if(!t){A=null,y!==null&&b===`chats`&&Z();return}i=String(t).replace(/\.jsonl$/i,``).trim()}else{f&&typeof e?.saveChatConditional==`function`&&await e.saveChatConditional();let s=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},l=await fetch(`/api/chats/rename`,{method:`POST`,headers:s,body:JSON.stringify({is_group:!1,avatar_url:o,original_file:`${r}.jsonl`,renamed_file:`${a}.jsonl`})}),u=null;try{u=await l.json()}catch{u=null}if(!l.ok||u?.error)throw Error(u?.details||(typeof u?.error==`string`?u.error:`HTTP ${l.status}`));if(i=String(u?.sanitizedFileName||a).replace(/\.jsonl$/i,``).trim(),p){if(t.chat=i,c){let e=document.getElementById(`selected_chat_pole`);(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.value=i)}await W(o,{chat:i})}f&&typeof e?.reloadCurrentChat==`function`&&await e.reloadCurrentChat(),await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_RENAMED,{avatarId:o,groupId:null,oldFileName:`${r}.jsonl`,newFileName:`${i}.jsonl`})}te(o,r,i),A=null,R(`success`,`已将聊天记录重命名为「${i}」`);let l=B();l&&l.avatar===o&&(await di(l),Q(),Z()),z()}catch(e){A=null,y!==null&&b===`chats`&&Z(),R(`error`,`重命名聊天记录失败：${e?.message||e}`)}}async function ri(e){let t=B(),n=l();if(!t||!e||k||A)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let i=r===String(t.chat??``).replace(/\.jsonl$/i,``).trim(),o=`
        <p style="margin:0 0 6px;">确定要删除聊天记录 <strong>${a(r)}</strong> 吗？</p>
        <p style="margin:0;opacity:.72;">${i?`这是该角色当前的默认最新存档，删除后酒馆会自动切换到下一条存档或新建空白对话，此操作不可撤销。`:`删除后该聊天记录文件将被永久移除，此操作不可撤销。`}</p>`,s=!1;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(o,n.POPUP_TYPE.CONFIRM,``,{okButton:`确认删除`,cancelButton:`取消`});s=e===(n.POPUP_RESULT?.AFFIRMATIVE??1)||e===!0}else s=window.confirm(`确定要删除聊天记录「${r}」吗？此操作不可撤销。`);if(!s)return;let c=t.avatar,u=y;k=r,b===`chats`&&Z();try{let e=await L();if(typeof e?.deleteCharacterChat==`function`)await e.deleteCharacterChat(c,r);else if(typeof e?.deleteCharacterChatByName==`function`)await e.deleteCharacterChatByName(u,r);else{let e=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},t=await fetch(`/api/chats/delete`,{method:`POST`,headers:e,body:JSON.stringify({chatfile:`${r}.jsonl`,avatar_url:c})});if(!t.ok)throw Error(`HTTP ${t.status}`);await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_DELETED,r)}m(c,r),k=null,R(`success`,`已删除聊天记录「${r}」`);let t=B();t&&t.avatar===c&&(await di(t),x.length>0&&!C&&ea(t),Q(),Z()),z()}catch(e){k=null,y!==null&&b===`chats`&&Z(),R(`error`,`删除聊天记录失败：${e?.message||e}`)}}function ii(t){let n=String(t.chat??``).replace(/\.jsonl$/i,``),r=e(t.avatar),i=w.trim().toLowerCase(),s=i?x.filter(e=>e.fileName.toLowerCase().includes(i)||e.preview.toLowerCase().includes(i)):x,c=``;return c=S?`<div class="st-d-empty st-chats-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载历史聊天与分支…</div>`:s.length===0?`<div class="st-d-empty">${x.length===0?`该角色还没有保存的聊天记录，点击下方「进入最新对话」自动新建。`:`没有匹配的聊天记录。`}</div>`:s.map(e=>{let t=e.fileName===n,i=r?.chats?.[e.fileName],s=i?.totalChars?`<span>${a(o(i.totalChars))}</span>`:``,c=ti(e.lastMes),l=k===e.fileName,u=A===e.fileName,d=!!(k||A);return`
                    <div class="st-chat-item${t?` is-active`:``}" role="button" tabindex="0" data-chat-file="${a(e.fileName)}">
                        <div class="st-chat-top">
                            <span class="st-chat-name">
                                ${e.isBranch?`<i class="fa-solid fa-code-branch st-branch-ico" title="分支/检查点"></i>`:`<i class="fa-regular fa-comments st-chat-ico"></i>`}
                                <span>${a(e.fileName)}</span>
                            </span>
                            ${t?`<span class="st-chat-pill">默认最新</span>`:``}
                            ${e.isBranch?`<span class="st-chat-pill is-branch">分支</span>`:``}
                            <button type="button" class="st-chat-rename-btn" data-rename-chat="${a(e.fileName)}" title="重命名此聊天记录" aria-label="重命名聊天记录 ${a(e.fileName)}"${d?` disabled`:``}>
                                <i class="${u?`fa-solid fa-spinner fa-spin`:`fa-solid fa-pen`}"></i>
                            </button>
                            <button type="button" class="st-chat-del-btn" data-del-chat="${a(e.fileName)}" title="删除此聊天记录" aria-label="删除聊天记录 ${a(e.fileName)}"${d?` disabled`:``}>
                                <i class="${l?`fa-solid fa-spinner fa-spin`:`fa-regular fa-trash-can`}"></i>
                            </button>
                        </div>
                        ${e.preview?`<div class="st-chat-preview">${a(e.preview)}</div>`:``}
                        <div class="st-chat-meta">
                            <span>${e.messageCount} 条消息</span>
                            ${s}
                            ${e.fileSize?`<span>${a(e.fileSize)}</span>`:``}
                            ${c?`<span class="st-chat-date">${a(c)}</span>`:``}
                        </div>
                    </div>`}).join(``),`
        ${ei(t)}
        <section class="st-d-section st-chats-sec">
            <div class="st-chats-head">
                <h4 class="st-d-h">全部聊天记录 / 分支（${x.length}）</h4>
                <div class="st-chats-head-ops">
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="open-timeline" title="查看分支与存档时间线"${x.length===0&&!S?` disabled`:``}>
                        <i class="fa-solid fa-diagram-project"></i> 时间线
                    </button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-chat">
                        <i class="fa-solid fa-plus"></i> 新开对话
                    </button>
                </div>
            </div>
            ${x.length>3?`<input type="search" class="st-chat-search" placeholder="筛选存档名或消息预览…" value="${a(w)}">`:``}
            <div class="st-chat-list">${c}</div>
        </section>`}function ai(e){let t=H(e),n=l(),r=V(),i=r?String(n?.chatMetadata?.world_info??``):``,o=ot(),s=st(),c=U(e),u=o.filter(e=>!c.includes(e)&&e!==t.world),d=!(!t.world||s&&!o.includes(t.world)),f=!!(t.world&&s&&!o.includes(t.world)),p=!(!i||s&&!o.includes(i)),ee=!!(e.shallow&&j===e.avatar),m=Array.isArray(t.characterBook?.entries)?t.characterBook.entries.length:t.characterBook?.entries&&typeof t.characterBook.entries==`object`?Object.keys(t.characterBook.entries).length:0,h=e=>`<option value="">（未绑定）</option>`+(e&&s&&!o.includes(e)?`<option value="${a(e)}" selected>${a(e)}（世界书已不存在）</option>`:``)+o.map(t=>`<option value="${a(t)}"${t===e?` selected`:``}>${a(t)}</option>`).join(``),g=String(t.characterBook?.name||`未命名`).trim();return`
        <div class="st-d-world-wrap">
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-globe"></i> 角色主世界书</h4>
                        <span class="st-d-card-s">${f?`原绑定世界书已不存在，可重新选择或导入内嵌`:`对话时自动激活`}</span>
                    </div>
                    <div class="st-d-card-ops">
                        ${m>0?`<button type="button" class="st-btn ${d?`st-btn-ghost`:`st-btn-primary`} st-btn-xs" data-act="import-embed-lore" title="内嵌世界书「${a(g)}」（共 ${m} 条），点击导入并绑定为主世界书"><i class="fa-solid fa-download"></i> 导入内嵌</button>`:``}
                        ${d?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${a(t.world)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-primary-world"><i class="fa-solid fa-plus"></i> 新建并绑定</button>
                    </div>
                </div>
                <select class="st-d-select" data-bind="primary-world">
                    ${h(t.world)}
                </select>
                ${m>0?`<div class="st-d-embed-meta">
                               <i class="fa-solid fa-book-bookmark"></i>
                               <span>角色卡内嵌世界书：<strong>${a(g)}</strong> · 共 ${m} 条</span>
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
                ${c.length>0?`<div class="st-d-aux-chips">
                               ${c.map(e=>`
                               <span class="st-d-aux-chip">
                                   <button type="button" class="st-d-aux-open" data-open-world="${a(e)}" title="打开世界书">${a(e)}</button>
                                   <button type="button" class="st-d-aux-rm" data-rm-aux="${a(e)}" title="移除绑定"><i class="fa-solid fa-xmark"></i></button>
                               </span>`).join(``)}
                           </div>`:``}
                ${u.length>0?`<select class="st-d-select" data-bind="add-aux-world">
                               <option value="">+ 选择并添加一本附加世界书…</option>
                               ${u.map(e=>`<option value="${a(e)}">${a(e)}</option>`).join(``)}
                           </select>`:c.length===0?`<span class="st-d-empty-inline">暂未绑定附加世界书</span>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-passport"></i> 当前聊天世界书</h4>
                        <span class="st-d-card-s">仅对当前存档生效</span>
                    </div>
                    ${r&&p?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${a(i)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                </div>
                ${r?`<select class="st-d-select" data-bind="chat-world">${h(i)}</select>`:`<div class="st-d-inline-note">
                               <span>进入该角色对话后即可直接切换或解绑当前聊天世界书。</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="enter-for-chat-world">进入最新对话</button>
                           </div>`}
            </div>
        </div>`}function oi(e){let t=l(),n=t?.powerUserSettings,r=n?.personas&&typeof n.personas==`object`?Object.entries(n.personas):[],i=n?.persona_descriptions??{},o=t?.userAvatar||``;return r.length===0?`<div class="st-d-empty">还没有用户设定，可在「用户设定」中添加，或点击上方「更多 → 转换为用户设定」。</div>`:`
        <section class="st-d-section">
            <div class="st-chats-head">
                <h4 class="st-d-h">关联用户设定（关联后进入该角色对话将自动切换）</h4>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="convert-to-persona">
                    <i class="fa-solid fa-user-plus"></i> 转为新用户设定
                </button>
            </div>
            <div class="st-p-list">${r.map(([t,n])=>{let r=i[t]??{},s=(Array.isArray(r.connections)?r.connections:[]).some(t=>t?.type===`character`&&t?.id===e.avatar),c=t===o,l=r.title?` · ${r.title}`:``,u=String(r.description??``).trim();return`
                <div class="st-p-row${s?` is-linked`:``}">
                    <img class="st-p-avatar" src="/User Avatars/${encodeURIComponent(t)}" alt="" loading="lazy">
                    <div class="st-p-info">
                        <div class="st-p-name">
                            <span>${a(n)}${a(l)}</span>
                            ${c?`<span class="st-chat-pill">当前使用</span>`:``}
                            ${s?`<span class="st-chat-pill is-branch">已关联此卡</span>`:``}
                        </div>
                        ${u?`<div class="st-p-desc">${a(u)}</div>`:``}
                    </div>
                    <div class="st-p-ops">
                        <button type="button" class="st-btn ${s?`st-btn-primary`:`st-btn-ghost`} st-btn-xs" data-toggle-persona="${a(t)}">
                            ${s?`取消关联`:`关联到此卡`}
                        </button>
                        ${c?``:`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-use-persona="${a(t)}">立即使用</button>`}
                    </div>
                </div>`}).join(``)}</div>
        </section>`}function si(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <div class="st-d-meta-grid">
                <label class="st-d-field">
                    <span class="st-d-h">创作者（Creator）</span>
                    <input type="text" class="st-d-input" data-edit-field="creator" value="${a(t.creator)}" placeholder="作者名（可选）">
                </label>
                <label class="st-d-field">
                    <span class="st-d-h">版本号（Version）</span>
                    <input type="text" class="st-d-input" data-edit-field="character_version" value="${a(t.version)}" placeholder="如 1.0.0（可选）">
                </label>
            </div>
            <label class="st-d-field">
                <span class="st-d-h">角色描述（Description）</span>
                <textarea class="st-d-textarea" rows="7" data-edit-field="description" placeholder="输入角色的外貌、背景与人设描述…">${a(t.description)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">性格摘要（Personality）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="personality" placeholder="输入简短性格摘要（可选）…">${a(t.personality)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">情景（Scenario）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="scenario" placeholder="输入当前对话背景情景（可选）…">${a(t.scenario)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">系统提示词覆盖（System Prompt）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="system_prompt" placeholder="留空则使用全局预设系统提示词…">${a(t.systemPrompt)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">后置历史指令（Post-History Instructions）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="post_history_instructions" placeholder="插入在聊天历史之后的指令（可选）…">${a(t.postHistory)}</textarea>
            </label>
        </div>`}function ci(e){let t=H(e),n=t.greetings.length===0?`<div class="st-d-empty">暂无备选开场白，点击右上角「新增备选开场白」添加。</div>`:t.greetings.map((e,n)=>`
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
                    <textarea class="st-d-textarea" rows="4" data-alt-greeting-idx="${n}" placeholder="输入第 ${n+1} 条备选开场白…">${a(e)}</textarea>
                </div>`).join(``);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">默认开场白（First Message）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="first_mes" placeholder="输入角色的默认第一条开场白…">${a(t.firstMes)}</textarea>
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
        </div>`}function li(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">示例对话（Messages Example）</span>
                <textarea class="st-d-textarea is-code" rows="13" data-edit-field="mes_example" placeholder="<START>&#10;{{user}}: ...&#10;{{char}}: ...">${a(t.example)}</textarea>
            </label>
        </div>`}function ui(e){let t=H(e),n=t.depthPrompt;return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">创作者备注（Creator Notes，不发送给模型）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="creator_notes" placeholder="记录角色卡用法说明、推荐预设或游玩备注…">${a(t.notes)}</textarea>
            </label>
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-note-sticky"></i> 角色深度注释（Character's Note）</h4>
                        <span class="st-d-card-s">按指定深度注入上下文</span>
                    </div>
                </div>
                <textarea class="st-d-textarea" rows="4" data-edit-dp="prompt" placeholder="留空则不注入角色深度注释…">${a(n.prompt)}</textarea>
                <div class="st-d-dp-row">
                    <label class="st-d-dp-item">
                        <span>注入深度（Depth）</span>
                        <input type="number" class="st-d-input st-d-dp-num" min="0" max="999" step="1" data-edit-dp="depth" value="${a(n.depth)}">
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
        </div>`}function Z(){let e=B();if(!e||!v)return;let t={chats:ii,world:ai,personas:oi,overview:si,greetings:ci,example:li,notes:ui};v.body.innerHTML=(t[b]??ii)(e);for(let e of v.tabs)e.classList.toggle(`is-active`,e.dataset.tab===b);let n=v.body.querySelector(`.st-chat-search`);n&&n.addEventListener(`input`,()=>{w=n.value,Z();let e=v.body.querySelector(`.st-chat-search`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))})}function Q(){let e=l(),t=B();if(!t||!v)return;let r=H(t,e),i=h(t),o=[r.creator?`作者 ${r.creator}`:``,r.version?`v${r.version}`:``,ee(t.date_last_chat)].filter(Boolean).join(` · `);v.cover.innerHTML=`<img src="${a(n(t))}" alt="">`,v.title.textContent=r.name,v.sub.textContent=o||`未开始阅读`;let s=new Set(Array.isArray(e?.tagMap?.[t.avatar])?e.tagMap[t.avatar]:[]),c=r.tags.map(e=>{let t=s.has(e.id);return`<span class="st-d-tag"${e.color?` style="border-color:${a(e.color)}"`:``}>
                ${e.color?`<i class="st-d-tag-dot" style="background:${a(e.color)}"></i>`:``}
                <span>${a(e.name)}</span>
                ${t?`<button type="button" class="st-d-tag-rm" data-rm-tag-id="${a(e.id)}" title="移除标签"><i class="fa-solid fa-xmark"></i></button>`:``}
            </span>`}).join(``);v.tags.innerHTML=`${c}<button type="button" class="st-d-tag-add" data-head-act="tags"><i class="fa-solid fa-plus"></i> 标签</button>`,v.favBtn.classList.toggle(`is-fav`,i),v.favBtn.title=i?`取消收藏`:`加入收藏`,v.favBtn.innerHTML=`<i class="${i?`fa-solid`:`fa-regular`} fa-star"></i><span>${i?`已收藏`:`收藏`}</span>`;let u=ot(),d=st(),f=!(!r.world||d&&!u.includes(r.world)),p=V()?String(e?.chatMetadata?.world_info??``):``,m=!(!p||d&&!u.includes(p));v.worldBtn.classList.toggle(`is-bound`,f||m);let g=document.body.classList.contains(`st-shelf-open`);v.openBtn.textContent=g?`进入最新对话`:`返回阅读`}async function di(t){let n=t.avatar;S=!0,x=[],Z();try{let e=await u(t);if(B()?.avatar!==n)return;x=e}catch{x=[]}finally{S=!1,y!==null&&b===`chats`&&Z()}let r=e(n);(!r||r.totalChars===0)&&x.length>0&&!C&&await ea(t)}async function ea(e){if(!C&&e){C=!0,b===`chats`&&Z();try{await f(e,x.length?x:null)}finally{C=!1,y!==null&&b===`chats`&&Z()}}}async function ta(e,{tab:t=`chats`}={}){if(!v)return;let n=Number(e),r=l()?.characters?.[n];Number.isFinite(n)&&r&&(await K(),G(`idle`),y=n,b=t,E=w=``,O=D=!1,A=k=null,Y(null),J(),_.classList.add(`is-open`),_.setAttribute(`aria-hidden`,`false`),g(),j=r.shallow?r.avatar:null,Q(),Z(),r.shallow&&ct(n,r.avatar).then(()=>{y===n&&ra()&&(Q(),Z(),T===`more`&&dr())}),I().then(()=>{y===n&&ra()&&(Q(),b===`world`&&Z(),D&&J())}).catch(()=>{}),di(r))}function na(e={}){let t=Number(l()?.characterId);Number.isFinite(t)&&l()?.characters?.[t]&&ta(t,e)}function $(){_&&(K(),G(`idle`),Y(null),O=D=!1,j=A=k=null,J(),_.classList.remove(`is-open`),_.setAttribute(`aria-hidden`,`true`),g(),y=null)}function ra(){return!!_?.classList.contains(`is-open`)}function ia({onOpenChat:e,onNewChat:t,onOpenTimeline:n,onOpenWorldInfo:r,onOpenNativeChars:i,onChanged:a}={}){if(!(_||document.getElementById(ne))){F=e??null,ue=t??null,de=n??null,et=r??null,tt=i??null,nt=a??null,_=document.createElement(`div`),_.id=ne,_.className=`st-shell-root`,_.setAttribute(`aria-hidden`,`true`),_.innerHTML=`
        <div class="st-d-veil"></div>
        <div class="st-d-modal" role="dialog" aria-label="角色卡详情与管理">
            <header class="st-d-head">
                <div class="st-d-head-main">
                    <div class="st-d-cover"></div>
                    <div class="st-d-id">
                        <div class="st-d-title-row">
                            <h3 class="st-d-name"></h3>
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
                ${re.map(e=>`<button type="button" class="st-d-tab" data-tab="${e.id}">${e.label}</button>`).join(``)}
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
        </div>`,document.body.appendChild(_),v={modal:_.querySelector(`.st-d-modal`),head:_.querySelector(`.st-d-head`),body:_.querySelector(`.st-d-body`),cover:_.querySelector(`.st-d-cover`),title:_.querySelector(`.st-d-name`),sub:_.querySelector(`.st-d-sub`),tags:_.querySelector(`.st-d-tags`),favBtn:_.querySelector(`.st-d-fav-btn`),worldBtn:_.querySelector(`.st-d-world-btn`),tagPop:_.querySelector(`.st-d-tag-pop`),exportPop:_.querySelector(`.st-d-export-pop`),morePop:_.querySelector(`.st-d-more-pop`),tabs:[..._.querySelectorAll(`.st-d-tab`)],openBtn:_.querySelector(`[data-act="open-chat"]`),saveStatusEl:_.querySelector(`.st-d-save-status`),delOverlay:_.querySelector(`.st-del-overlay`)},_.querySelector(`.st-d-veil`).addEventListener(`click`,$),_.querySelector(`.st-d-close`).addEventListener(`click`,$),_.querySelector(`[data-act="close"]`).addEventListener(`click`,$),v.openBtn.addEventListener(`click`,async()=>{let e=y;await K(),$(),e!==null&&document.body.classList.contains(`st-shelf-open`)&&F?.(e,null)}),v.modal.addEventListener(`click`,e=>{T&&(e.target.closest(`.st-d-pop, [data-head-act="tags"], [data-head-act="export"], [data-head-act="more"]`)||Y(null))}),_.querySelector(`.st-d-head`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-tag-id]`);if(t){e.stopPropagation();let n=(l()?.tags??[]).find(e=>e?.id===t.dataset.rmTagId);n&&an(n,!0);return}let n=e.target.closest(`[data-head-act]`)?.dataset.headAct;if(n===`fav`)return void dt();if(n===`world-tab`)Y(null),b=`world`,Z();else if(n===`duplicate`)Y(null),cn();else if(n===`delete`)Y(null),D=!0,I().then(()=>J()).catch(()=>J());else if(n===`tags`||n===`export`||n===`more`){e.stopPropagation();let t=e.target.closest(`[data-head-act]`);Y(T===n?null:n,t)}}),v.head?.querySelector(`.st-d-actions`)?.addEventListener(`scroll`,()=>{(T===`export`||T===`more`)&&Y(null)},{passive:!0}),v.tagPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-create-tag]`);if(t){on(t.dataset.createTag);return}let n=e.target.closest(`[data-toggle-tag-id]`);if(n){let e=l(),t=B(),r=(e?.tags??[]).find(e=>e?.id===n.dataset.toggleTagId),i=!!e?.tagMap?.[t?.avatar]?.includes(n.dataset.toggleTagId);r&&an(r,i)}}),v.exportPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-export-fmt]`);t&&sn(t.dataset.exportFmt)}),v.morePop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-more-act]`)?.dataset.moreAct;if(t){if(t===`world-tab`)Y(null),b=`world`,Z();else if(t===`personas-tab`)Y(null),b=`personas`,Z();else if(t===`rename`)ln();else if(t===`duplicate`)Y(null),cn();else if(t===`replace-file`)un();else if(t===`replace-url`)dn();else if(t===`convert-persona`)ir();else if(t===`import-tags`)tr();else if(t===`import-lore`)nr();else if(t===`assistant`)rr();else if(t===`source`){let e=er(B());Y(null),e&&window.open(e,`_blank`,`noopener`)}else(t===`overrides`||t===`gallery`||t===`native-edit`)&&sr(t)}}),v.delOverlay.addEventListener(`change`,e=>{e.target.matches(`input[type="checkbox"]`)&&cr()}),v.delOverlay.addEventListener(`click`,e=>{if(e.target===v.delOverlay&&!O){D=!1,J();return}let t=e.target.closest(`[data-del-act]`)?.dataset.delAct;t===`cancel`&&!O?(D=!1,J()):t===`confirm`&&lr()});for(let e of v.tabs)e.addEventListener(`click`,()=>{b=e.dataset.tab,Z()});v.body.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rename-chat]`);if(t&&y!==null){e.stopPropagation(),ni(t.dataset.renameChat);return}let n=e.target.closest(`[data-del-chat]`);if(n&&y!==null){e.stopPropagation(),ri(n.dataset.delChat);return}let r=e.target.closest(`[data-chat-file]`);if(r&&y!==null){let e=y,t=r.dataset.chatFile;$(),F?.(e,t);return}let i=e.target.closest(`[data-open-world]`);if(i){let e=i.dataset.openWorld;$(),et?.(e);return}let a=e.target.closest(`[data-rm-aux]`);if(a){let e=B();e&&nn(U(e).filter(e=>e!==a.dataset.rmAux));return}let o=e.target.closest(`[data-toggle-persona]`);if(o){ar(o.dataset.togglePersona);return}let s=e.target.closest(`[data-use-persona]`);if(s){or(s.dataset.usePersona);return}let c=e.target.closest(`[data-alt-act]`);if(c){let e=B();if(!e)return;let t=c.dataset.altAct,n=[...H(e).greetings],r=Number(c.dataset.altIdx);if(t===`add`){n.push(``),q(`alternate_greetings`,n,{immediate:!0}),Z();let e=v.body.querySelectorAll(`[data-alt-greeting-idx]`);e[e.length-1]?.focus();return}if(!Number.isInteger(r)||r<0||r>=n.length)return;t===`delete`?n.splice(r,1):t===`up`&&r>0?[n[r-1],n[r]]=[n[r],n[r-1]]:t===`down`&&r<n.length-1&&([n[r],n[r+1]]=[n[r+1],n[r]]),q(`alternate_greetings`,n,{immediate:!0}),Z();return}let l=e.target.closest(`[data-act]`)?.dataset.act;if(l===`recalc-stats`&&y!==null){let e=B();e&&ea(e)}else if(l===`open-timeline`&&y!==null){let e=y;K().then(()=>{$(),de?.(e)})}else if(l===`new-chat`&&y!==null){let e=y;K().then(()=>{$(),ue?.(e)})}else if(l===`new-primary-world`)tn();else if(l===`import-embed-lore`)nr();else if(l===`enter-for-chat-world`&&y!==null){let e=y;K().then(()=>{$(),F?.(e,null)})}else l===`convert-to-persona`&&ir()}),v.body.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){if(t.dataset.editField)q(t.dataset.editField,t.value);else if(t.dataset.altGreetingIdx!==void 0){let e=B(),n=Number(t.dataset.altGreetingIdx);if(!e||!Number.isInteger(n)||n<0)return;let r=[...H(e).greetings];r[n]=t.value;let i=t.closest(`.st-d-alt-card`)?.querySelector(`.st-d-alt-len`);i&&(i.textContent=`${t.value.length} 字`),q(`alternate_greetings`,r)}else if(t.dataset.editDp===`prompt`)q(`depth_prompt`,{prompt:t.value});else if(t.dataset.editDp===`depth`){let e=Number(t.value);Number.isFinite(e)&&e>=0&&q(`depth_prompt`,{depth:Math.round(e)})}}}),v.body.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `||e.target.closest(`button, input, select, textarea, a`))return;let t=e.target.closest(`[data-chat-file]`);if(t&&y!==null){e.preventDefault();let n=y,r=t.dataset.chatFile;$(),F?.(n,r)}}),v.body.addEventListener(`change`,e=>{let t=e.target.closest(`[data-edit-dp="role"]`);if(t instanceof HTMLSelectElement){q(`depth_prompt`,{role:t.value},{immediate:!0});return}let n=e.target.closest(`[data-bind]`);if(!n)return;let r=n.dataset.bind;if(r===`primary-world`)en(n.value);else if(r===`add-aux-world`){let e=n.value,t=B();if(e&&t){let n=U(t);n.includes(e)||nn([...n,e])}}else r===`chat-world`&&rn(n.value)})}}function aa(){_?.remove(),_=null,g(),A=k=y=v=null,x=[]}export{$ as close,H as getField,ra as isOpen,ia as mount,ta as open,na as openCurrent,aa as unmount};