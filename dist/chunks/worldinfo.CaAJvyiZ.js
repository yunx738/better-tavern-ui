import{$t as e,At as t,Bt as n,Dt as r,Et as i,Ft as a,Ht as o,It as s,Lt as c,Mt as l,Nt as u,Ot as d,Pt as f,Qt as p,Rt as m,Tt as h,Wt as g,Xt as _,jt as v,kt as y,lt as b,pt as x,st as S,v as C,wt as w,zt as ee}from"../index.js";var T=`st-wi-group-modal`,E=`st-wi-transfer-modal`,te=`st-wi-apply-order-modal`,ne=`st-wi-del-modal`,re=100,ie=420,ae=8,oe=360,se=150,ce=768,le=[{value:0,short:`定义前`,label:`角色定义之前`},{value:1,short:`定义后`,label:`角色定义之后`},{value:5,short:`示例前`,label:`示例消息之前`},{value:6,short:`示例后`,label:`示例消息之后`},{value:2,short:`作者前`,label:`作者注释之前`},{value:3,short:`作者后`,label:`作者注释之后`},{value:4,short:`@D`,label:`@D 指定聊天深度`},{value:7,short:`Outlet`,label:`Outlet 出口`}],ue=[{value:0,short:`系统`,label:`System (系统)`},{value:1,short:`用户`,label:`User (用户)`},{value:2,short:`角色`,label:`Assistant (角色)`}],de=[{value:0,label:`与任意`},{value:1,label:`不含全部`},{value:2,label:`不含任意`},{value:3,label:`与全部`}],et=[{value:`null`,label:`跟随全局`},{value:`true`,label:`是`},{value:`false`,label:`否`}],tt=[{id:`name_asc`,label:`名称 A → Z`},{id:`name_desc`,label:`名称 Z → A`},{id:`active`,label:`已开启优先`},{id:`bound`,label:`绑定角色优先`}],nt=[{id:`priority`,label:`按优先级`},{id:`custom`,label:`自定义（拖拽）`},{id:`title_asc`,label:`标题 A → Z`},{id:`title_desc`,label:`标题 Z → A`},{id:`length_asc`,label:`Token ↗`},{id:`length_desc`,label:`Token ↘`},{id:`depth_asc`,label:`深度 ↗`},{id:`depth_desc`,label:`深度 ↘`},{id:`order_asc`,label:`顺序 ↗`},{id:`order_desc`,label:`顺序 ↘`},{id:`uid_asc`,label:`UID ↗`},{id:`uid_desc`,label:`UID ↘`},{id:`prob_asc`,label:`触发概率 ↗`},{id:`prob_desc`,label:`触发概率 ↘`}],rt=[{id:`all`,label:`全部分类`},{id:`pos_0`,label:`角色定义前`},{id:`pos_1`,label:`角色定义后`},{id:`depth_0`,label:`深度 0 (@D0)`},{id:`pos_4`,label:`@D 全部深度`},{id:`an`,label:`作者注释前/后`},{id:`em`,label:`示例消息前/后`},{id:`pos_7`,label:`Outlet 出口`}],D=null;async function O(){return D||(D=await e(()=>import(`/scripts/world-info.js`),[])),D}var k={host:null,els:null,layer:`hub`,mobEdPane:`entries`,unbindSwipe:null,books:[],globalActive:new Set,lastClosedGlobalBooks:[],hubFilter:`all`,hubGroupId:null,hubGroupColorOpen:!1,groupGuideDismissed:!1,bookQuery:``,bookView:S().wiBookView===`list`?`list`:`grid`,hideBound:!!S().wiHideBound,bookSort:S().wiBookSort||`name_asc`,bookSelectMode:!1,selectedBooks:new Set,lastSelectedBook:null,draggingBooks:[],suppressBookClickUntil:0,groupSelectMode:!1,selectedGroupIds:new Set,lastSelectedGroupId:null,groupBatchColorOpen:!1,draggingGroupIds:[],suppressGroupClickUntil:0,groupModalEl:null,groupModalOpen:!1,groupModalMode:`assign-groups`,groupModalBooks:[],groupModalTargetGroupId:null,groupModalPickSet:new Set,groupModalPickHideBound:!1,groupModalQuery:``,groupModalChanges:new Map,transferModalEl:null,transferModalOpen:!1,transferMode:`copy`,transferUids:[],transferQuery:``,transferTargetBook:``,transferBusy:!1,applyOrderModalEl:null,applyOrderModalOpen:!1,applyOrderStart:100,applyOrderStep:1,applyOrderAsc:!1,delModalEl:null,delModalOpen:!1,delModalBusy:!1,delModalBooks:[],selectedBook:``,bookData:null,loadingBook:!1,savingSelfBook:``,entryQuery:``,entryFilter:`all`,posFilter:`all`,collapsedGroups:new Set,selectedUid:null,contentExpanded:!1,tokenCalcSeq:0,tokenCalcTimer:0,saveStatus:`saved`,saveTimer:0,entrySelectMode:!1,selectedEntryUids:new Set,lastSelectedEntryUid:null,entryBatchPosOpen:!1,entryDragCleanup:null,suppressEntryClickUntil:0,entryMeasureRaf:0,entryMeasuredContentH:0,entryListKeyCleanup:null,editorResizeObserver:null,bookSearchTimer:0,entrySearchTimer:0,unsubSyncStore:null,unsubPrefs:null,escHandler:null,winDragEndHandler:null,onOpenLegacy:null,onClose:null,onOpenBatchImport:null,onOpenCharDetail:null};function A(...e){console.log(`%c[BetterTavern UI / 世界书]`,`color:#4f8cff`,...e)}function j(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function it(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}function at(e,{selector:t,ignoreSelector:n=`button, input, a, label, select`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},ie))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>ae&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}async function ot(e,t=`确定`){let n=g();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(o(e),n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}async function st(e,t=``,n=`确定`){let r=g();if(typeof r?.callGenericPopup==`function`&&r.POPUP_TYPE){let i=await r.callGenericPopup(o(e),r.POPUP_TYPE.INPUT,t,{okButton:n,cancelButton:`取消`});return typeof i==`string`?i.trim():``}return String(window.prompt(e,t)??``).trim()}function ct(e){let t=String(e?.comment??``).trim();if(t)return t;let n=Array.isArray(e?.key)?e.key.filter(Boolean):[];return n.length?n.join(` / `):`条目 #${e?.uid??0}`}function lt(e){let t=Number(e?.position??0);if(t===4)return`@D${M(e?.depth,4)}·${function(e){return ue.find(t=>t.value===Number(e??0))?.short??`系统`}(e?.role)}`;if(t===7){let t=String(e?.outletName??``).trim();return t?`Outlet·${t.slice(0,12)}`:`Outlet`}return le.find(e=>e.value===t)?.short??`定义前`}function M(e,t){if(e==null||e===``)return t;let n=Number(e);return Number.isFinite(n)?n:t}function ut(e){return M(e?.displayIndex,M(e?.uid,0))}function dt(e){let t=-1;for(let n of Object.values(e??{})){if(!n||typeof n!=`object`)continue;let e=ut(n);e>t&&(t=e)}return t}function en(e){return e?.constant?`constant`:e?.vectorized?`vectorized`:`normal`}function tn(e){let t=en(e);return t===`constant`?{id:`constant`,lampClass:`is-blue`,label:`蓝灯 · 常驻`}:t===`vectorized`?{id:`vectorized`,lampClass:`is-purple`,label:`紫灯 · 向量化`}:{id:`normal`,lampClass:`is-green`,label:`绿灯 · 关键词`}}function N(e,t,n,r){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;let i=(n,r)=>{if(typeof D?.setWIOriginalDataValue==`function`){D.setWIOriginalDataValue(e,t,n,r);return}let i=e.originalData.entries.find(e=>e&&e.uid==t);if(!i)return;let a=String(n).split(`.`),o=i;for(let e=0;e<a.length-1;e++)o[a[e]]&&typeof o[a[e]]==`object`||(o[a[e]]={}),o=o[a[e]];o[a[a.length-1]]=r};if(n===`disable`){i(`enabled`,!r);return}if(n===`position`){i(`position`,Number(r)===0?`before_char`:`after_char`),i(`extensions.position`,Number(r));return}let a={displayIndex:`extensions.display_index`,order:`insertion_order`,comment:`comment`,content:`content`,constant:`constant`,vectorized:`extensions.vectorized`,role:`extensions.role`,depth:`extensions.depth`,probability:`extensions.probability`,key:`keys`,keysecondary:`secondary_keys`,selective:`selective`,selectiveLogic:`selectiveLogic`,group:`extensions.group`,groupOverride:`extensions.group_override`,groupWeight:`extensions.group_weight`,outletName:`extensions.outlet_name`,sticky:`extensions.sticky`,cooldown:`extensions.cooldown`,delay:`extensions.delay`,scanDepth:`extensions.scan_depth`,caseSensitive:`extensions.case_sensitive`,matchWholeWords:`extensions.match_whole_words`,useGroupScoring:`extensions.use_group_scoring`,excludeRecursion:`extensions.exclude_recursion`,preventRecursion:`extensions.prevent_recursion`,delayUntilRecursion:`extensions.delay_until_recursion`,ignoreBudget:`extensions.ignore_budget`}[n]??D?.originalWIDataKeyMap?.[n];a&&i(a,r)}function nn(e,t){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;if(typeof D?.deleteWIOriginalDataValue==`function`){D.deleteWIOriginalDataValue(e,t);return}let n=e.originalData.entries.findIndex(e=>e&&e.uid==t);n>=0&&e.originalData.entries.splice(n,1)}function rn(e,t,n){t&&(n===`constant`?(t.constant=!0,t.vectorized=!1):n===`vectorized`?(t.constant=!1,t.vectorized=!0):(t.constant=!1,t.vectorized=!1),N(e,t.uid,`constant`,t.constant),N(e,t.uid,`vectorized`,t.vectorized))}function an(e){let t=Number(e?.position??0);return t===0?{key:`pos_0`,label:`角色定义前`,rank:10}:t===1?{key:`pos_1`,label:`角色定义后`,rank:20}:t===5?{key:`pos_5`,label:`示例消息前`,rank:30}:t===6?{key:`pos_6`,label:`示例消息后`,rank:35}:t===2?{key:`pos_2`,label:`作者注释前`,rank:40}:t===3?{key:`pos_3`,label:`作者注释后`,rank:45}:t===4?{key:`pos_4`,label:`@D 指定深度`,rank:500}:t===7?{key:`pos_7`,label:`Outlet 出口`,rank:900}:{key:`pos_${t}`,label:`位置 ${t}`,rank:950}}function on(e,t){if(!t||t===`all`)return!0;let n=Number(e?.position??0);return t===`pos_0`?n===0:t===`pos_1`?n===1:t===`pos_4`?n===4:t===`pos_7`?n===7:t===`depth_0`?n===4&&M(e?.depth,4)===0:t===`an`?n===2||n===3:t!==`em`||n===5||n===6}function P(e,t=`priority`){let n=[...e],r=(e,t)=>M(t.order,100)-M(e.order,100),i=(e,t)=>M(e.order,100)-M(t.order,100),a=(e,t)=>M(e.uid,0)-M(t.uid,0),o=(e,t)=>r(e,t)||a(e,t),s=(e,t)=>p.compare(String(e.comment??``),String(t.comment??``)),c=(e,t)=>String(e.content??``).length-String(t.content??``).length,l=(e,t)=>M(e.depth,4)-M(t.depth,4),u=(e,t)=>M(e.probability,100)-M(t.probability,100),d=(e,t)=>ut(e)-ut(t),f=e=>e.disable?2:+!e.constant;switch(t){case`custom`:n.sort((e,t)=>d(e,t)||o(e,t));break;case`title_asc`:n.sort((e,t)=>s(e,t)||o(e,t));break;case`title_desc`:n.sort((e,t)=>-s(e,t)||o(e,t));break;case`length_asc`:n.sort((e,t)=>c(e,t)||o(e,t));break;case`length_desc`:n.sort((e,t)=>-c(e,t)||o(e,t));break;case`depth_asc`:n.sort((e,t)=>l(e,t)||o(e,t));break;case`depth_desc`:n.sort((e,t)=>-l(e,t)||o(e,t));break;case`order_asc`:n.sort((e,t)=>i(e,t)||a(e,t));break;case`order_desc`:n.sort((e,t)=>-i(e,t)||a(e,t));break;case`uid_asc`:n.sort(a);break;case`uid_desc`:n.sort((e,t)=>-a(e,t));break;case`prob_asc`:n.sort((e,t)=>u(e,t)||o(e,t));break;case`prob_desc`:n.sort((e,t)=>-u(e,t)||o(e,t));break;default:n.sort((e,t)=>f(e)-f(t)||o(e,t))}return n}function sn(e=S().wiSort,t=!!S().wiGroupByPos){let n=P(F(),e);if(!t)return n;let r=new Map;for(let e of n){let t=an(e);r.has(t.key)||r.set(t.key,{...t,items:[]}),r.get(t.key).items.push(e)}let i=[...r.values()].sort((e,t)=>e.rank-t.rank),a=[];for(let e of i)for(let t of e.items)a.push(t);return a}function F(){let e=k.bookData?.entries;return!e||typeof e!=`object`?[]:Object.values(e)}var cn=null;function ln(){cn=null}function I(){let e=g()?.characters??[],t=Array.isArray(D?.world_info?.charLore)?D.world_info.charLore:[];if(cn&&cn.charsRef===e&&cn.charsLen===e.length&&cn.charLoreRef===t&&cn.charLoreLen===t.length)return cn.map;let n=new Map,r=new Map,i=new Map;for(let e=0;e<t.length;e++){let n=t[e];n?.name&&Array.isArray(n.extraBooks)&&n.extraBooks.length>0&&i.set(n.name,n.extraBooks)}let a=(e,t,i)=>{if(!e)return;let a=n.get(e),o=r.get(e);a||(a=[],o=new Map,n.set(e,a),r.set(e,o));let s=o.get(t.idx);if(s)!i&&s.isAux&&(s.isAux=!1);else{let e={idx:t.idx,ch:t.ch,name:t.name,isAux:i};o.set(t.idx,e),a.push(e)}};for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let r={idx:t,ch:n,name:n.name??`未命名`},o=n?.data?.extensions?.world||n?.extensions?.world;if(o&&a(o,r,!1),i.size>0){let e=String(n.avatar??``),t=e.replace(/\.[^.]+$/,``),o=t&&i.get(t)||e&&i.get(e);if(o)for(let e=0;e<o.length;e++)a(o[e],r,!0)}}return cn={charsRef:e,charsLen:e.length,charLoreRef:t,charLoreLen:t.length,map:n},n}function un(e=v()){let t=new Map;for(let n=0;n<e.length;n++){let r=e[n],i=Array.isArray(r?.books)?r.books:[];for(let e=0;e<i.length;e++){let n=i[e],a=t.get(n);a||(a=[],t.set(n,a)),a.push(r)}}return t}var dn=null;function er(){return!!S().wiExpandContentByDefault}function tr(e){let t=String(e??``);if(!t)return 0;let n=0,r=0;for(let e of t){let t=e.charCodeAt(0);t>127?n+=1:t>32&&(r+=1)}return n===0&&r===0?0:Math.max(1,Math.round(2/3*n+r*.28))}async function nr(){let t=g();if(typeof t?.getTokenCountAsync==`function`)return t.getTokenCountAsync;dn||(dn=e(()=>import(`/scripts/tokenizers.js`),[]).catch(()=>null));let n=await dn;return typeof n?.getTokenCountAsync==`function`?n.getTokenCountAsync:null}function rr(){k.tokenCalcTimer&&(window.clearTimeout(k.tokenCalcTimer),k.tokenCalcTimer=0),k.tokenCalcSeq+=1}function ir(e,t,{immediate:n=!1}={}){rr();let r=String(t??``);if(e==null||!r.trim()||r.length>18e4)return;let i=k.tokenCalcSeq,a=k.selectedBook,o=async()=>{if(i===k.tokenCalcSeq&&k.selectedUid===e&&k.selectedBook===a)try{let t=await nr();if(!t)return;let n=await Promise.race([Promise.resolve().then(()=>t(r)),new Promise(e=>window.setTimeout(()=>e(null),3500))]);if(i!==k.tokenCalcSeq||k.selectedUid!==e||k.selectedBook!==a)return;let o=k.bookData?.entries?.[e];if(!o||String(o.content??``)!==r)return;if(typeof n==`number`&&Number.isFinite(n)&&n>=0){let e=Math.round(n),t=k.els?.editor?.querySelector(`.st-wi-content-stat`);t&&(t.textContent=`${r.length} 字 · ${e} Tokens`);let i=k.els?.editor?.querySelector(`.st-wi-expand-pill span`);i&&(i.textContent=`展开全文（共 ${r.length} 字 · ${e} Tokens）`)}}catch{}};n?o():k.tokenCalcTimer=window.setTimeout(()=>{k.tokenCalcTimer=0,o()},600)}function ar(e,t=new Set(k.books)){return e?e.books.filter(e=>t.has(e)):[]}function or(e,t=new Set(k.books)){let n=ar(e,t),r=0;for(let e of n)k.globalActive.has(e)&&(r+=1);let i=n.length;return{existing:n,activeCount:r,total:i,status:i===0?`empty`:r===0?`off`:r===i?`all`:`partial`}}function sr({ignoreHideBound:e=!1,boundMap:n=I(),groups:r=v(),bookGroupsMap:i=null}={}){let a=new Set;for(let e of r)for(let t of e.books)a.add(t);let o=i||un(r),s=k.hubFilter===`group`?t(k.hubGroupId):null;k.hubFilter===`group`&&!s&&(k.hubFilter=`all`,k.hubGroupId=null);let c=s?new Set(s.books):null,l=!e&&k.hideBound&&k.hubFilter!==`bound`,u=k.bookQuery.trim().toLowerCase(),d=[],f=0;for(let e=0;e<k.books.length;e++){let t=k.books[e];if(k.hubFilter===`active`&&!k.globalActive.has(t))continue;let r=n.get(t),i=!!(r&&r.length>0);if((k.hubFilter!==`bound`||i)&&!(k.hubFilter===`ungrouped`&&a.has(t))&&(!c||c.has(t))){if(u){let e=(o.get(t)??[]).map(e=>e.name),n=(r??[]).map(e=>e.name);if(![t,...e,...n].join(`
`).toLowerCase().includes(u))continue}l&&i?f+=1:d.push(t)}}let m=(e,t)=>p.compare(e,t);switch(k.bookSort){case`active`:d.sort((e,t)=>Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||m(e,t));break;case`name_desc`:d.sort((e,t)=>p.compare(t,e));break;case`bound`:d.sort((e,t)=>(n.get(t)?.length??0)-(n.get(e)?.length??0)||Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||m(e,t));break;default:d.sort(m)}return d.hiddenBoundCount=f,d}function L(){let e=F(),t=k.entryQuery.trim().toLowerCase();return P(e.filter(e=>!(k.entryFilter===`enabled`&&e.disable||k.entryFilter===`disabled`&&!e.disable||k.entryFilter===`constant`&&(e.disable||en(e)!==`constant`)||k.entryFilter===`keyword`&&(e.disable||en(e)!==`normal`)||k.entryFilter===`vectorized`&&(e.disable||en(e)!==`vectorized`)||!on(e,k.posFilter)||t&&![e.comment,...e.key??[],...e.keysecondary??[],e.content,e.group,e.outletName,String(e.uid??``)].filter(Boolean).join(`
`).toLowerCase().includes(t))),S().wiSort)}async function cr(){ln();try{let e=await O();k.books=Array.isArray(e.world_names)?[...e.world_names]:[],k.globalActive=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[])}catch{k.books=[...g()?.getWorldInfoNames?.()??[]],k.globalActive=new Set}let e=new Set(k.books);for(let t of[...k.selectedBooks])e.has(t)||k.selectedBooks.delete(t)}async function lr(){try{let e=await O(),t=document.getElementById(`world_info`);if(!(t instanceof HTMLSelectElement))return;let n=Array.isArray(e.world_names)?e.world_names:[],r=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[]),i=[];for(let e of t.options){if(e.value===``)continue;let t=Number(e.value),a=(Number.isInteger(t)&&t>=0&&t<n.length?n[t]:null)??e.text,o=r.has(a);e.selected=o,o&&i.push(e.value)}typeof window.jQuery==`function`&&window.jQuery(t).val(i).trigger(`change.select2`)}catch{}}async function R(e,t,{silentToast:n=!1}={}){let r=new Set(k.books),i=[...new Set((e??[]).filter(e=>r.has(e)))];if(i.length===0)return 0;let a=i.filter(e=>k.globalActive.has(e)!==!!t);if(a.length===0)return n||j(`info`,t?`所选世界书均已处于全局开启状态`:`所选世界书均已关闭`),0;let o=new Set(k.globalActive);for(let e of a)t?o.add(e):o.delete(e);let s=null;try{s=await O()}catch{s=null}let c=document.getElementById(`world_info`),l=!1,u=document.getElementById(`WorldInfo`),d=u?.dataset?.ttRuntimeSlotId||`panel:WorldInfo`,f=globalThis.__TAURITAVERN_PANEL_RUNTIME__;if(!(c instanceof HTMLSelectElement)&&f&&d)try{f.setVisible?.(d,!0),f.reconcile?.(),c=document.getElementById(`world_info`),l=!0}catch{}let p=[];if(c instanceof HTMLSelectElement){let e=Array.isArray(s?.world_names)?s.world_names:k.books,t=[...c.options].filter(e=>e.value!==``).length,n=new Set([...c.options].filter(e=>e.value!==``).map(t=>{let n=Number(t.value);return Number.isInteger(n)&&n>=0&&n<e.length?e[n]:t.text}));if(t===0||a.some(e=>!n.has(e)))try{await s?.updateWorldInfoList?.(),e=Array.isArray(s?.world_names)?s.world_names:k.books}catch{}p=[];for(let t of c.options){if(t.value===``)continue;let n=Number(t.value),r=(Number.isInteger(n)&&n>=0&&n<e.length?e[n]:null)??t.text,i=o.has(r);t.selected=i,i&&p.push(t.value)}typeof window.jQuery==`function`?window.jQuery(c).val(p).trigger(`change`):c.dispatchEvent(new Event(`change`,{bubbles:!0}))}try{let e=Array.isArray(s?.selected_world_info)?s.selected_world_info:null;!(e!==null&&e.length===o.size&&e.every(e=>o.has(e)))&&typeof s?.updateWorldInfoSettings==`function`&&(s.updateWorldInfoSettings({},[...o]),c instanceof HTMLSelectElement&&typeof window.jQuery==`function`&&window.jQuery(c).val(p).trigger(`change.select2`)),k.globalActive=Array.isArray(s?.selected_world_info)?new Set(s.selected_world_info):o}catch{k.globalActive=o}if(l&&f&&d&&!u?.classList.contains(`openDrawer`))try{f.setVisible?.(d,!1)}catch{}return t&&k.globalActive.size>0&&(k.lastClosedGlobalBooks=[]),$(),a.length}async function ur(e){let t=!k.globalActive.has(e);await R([e],t,{silentToast:!0})}async function dr(e,n=null){let r=t(e);if(!r)return;let i=or(r);if(i.total===0){j(`info`,`分组「${r.name}」里还没有世界书`);return}let a=n===null?i.status!==`all`:!!n,o=await R(i.existing,a,{silentToast:!0});o>0?j(`success`,a?`已开启分组「${r.name}」（新开启 ${o} 本，共 ${i.total} 本）`:`已关闭分组「${r.name}」（关闭 ${o} 本）`):j(`info`,a?`分组「${r.name}」已全部开启`:`分组「${r.name}」已全部关闭`)}async function ei(){let e=[...k.globalActive].filter(e=>k.books.includes(e));e.length!==0&&(k.lastClosedGlobalBooks=[...e],await R(e,!1,{silentToast:!0}),j(`info`,`已关闭全部 ${e.length} 本全局世界书（可点击「撤销关闭」恢复）`),rl())}async function ti(){let e=[...k.lastClosedGlobalBooks];e.length!==0&&(k.lastClosedGlobalBooks=[],j(`success`,`已恢复 ${await R(e,!0,{silentToast:!0})} 本全局世界书`))}function z(){let e=k.els?.studio;if(!e)return;e.dataset.layer=k.layer,e.dataset.mobEdPane=k.mobEdPane;for(let e of k.els.edMobTabs??[])e.classList.toggle(`is-active`,e.dataset.edMobPane===k.mobEdPane);let t=k.els?.edMobBack;if(t){let e=k.mobEdPane===`editor`;t.dataset.act=e?`back-entries`:`back-hub`,t.title=e?`返回世界书条目总览`:`返回世界书书库`,t.classList.toggle(`is-to-entries`,e),t.innerHTML=e?`<i class="fa-solid fa-arrow-left"></i><span>条目总览</span>`:`<i class="fa-solid fa-arrow-left"></i><span>书库</span>`}k.layer===`editor`&&k.mobEdPane===`editor`&&requestAnimationFrame(()=>el())}function ni(e){k.mobEdPane=e===`editor`?`editor`:`entries`,z()}function B(e){k.els?.studio?.classList.toggle(`is-gside-open`,!!e)}async function ri(){rr(),ul(),G(),K(),H(),uc(),k.saveTimer&&await V(),as(!1),k.layer=`hub`,B(!1),z(),Y()}async function ii(e){if(e){rr(),ul(),G(),K(),H(),uc(),k.saveTimer&&await V(),k.layer=`editor`,k.mobEdPane=`entries`,B(!1),as(!1),k.selectedBook=e,k.bookData=null,k.selectedUid=null,k.contentExpanded=er(),k.entryQuery=``,k.entryFilter=`all`,k.posFilter=`all`,k.saveStatus=`saved`,k.els?.entrySearch&&(k.els.entrySearch.value=``),k.els?.posSelect&&(k.els.posSelect.value=`all`),z(),X(),k.loadingBook=!0,Z({resetScroll:!0}),Q();try{let e=await(await O()).loadWorldInfo(k.selectedBook);k.bookData=e?structuredClone(e):{entries:{}},k.bookData.entries&&typeof k.bookData.entries==`object`||(k.bookData.entries={}),k.selectedUid=P(F(),S().wiSort)[0]?.uid??null}catch(e){A(`加载世界书失败:`,k.selectedBook,e),k.bookData={entries:{}}}finally{k.loadingBook=!1,X(),Z({resetScroll:!0}),Q()}}}function ai(){k.saveStatus=`dirty`,si(),k.saveTimer&&window.clearTimeout(k.saveTimer),k.saveTimer=window.setTimeout(()=>{k.saveTimer=0,V()},550)}async function V(){if(k.saveTimer&&(window.clearTimeout(k.saveTimer),k.saveTimer=0),!k.selectedBook||!k.bookData)return;let e=k.selectedBook;k.saveStatus=`saving`,k.savingSelfBook=e,si();try{let t=await O();await t.saveWorldInfo(e,structuredClone(k.bookData),!0);try{t.reloadEditor?.(e,!1)}catch{}k.saveStatus=`saved`}catch(e){A(`保存世界书失败:`,e),k.saveStatus=`error`}finally{k.savingSelfBook===e&&(k.savingSelfBook=``)}si()}function oi(e,t){k.els&&k.layer===`editor`&&e&&e===k.selectedBook&&k.savingSelfBook!==e&&(k.saveTimer||k.saveStatus===`dirty`||k.saveStatus===`saving`||t&&typeof t==`object`&&t.entries&&(k.bookData=structuredClone(t),k.selectedUid!==null&&!k.bookData.entries[k.selectedUid]&&(k.selectedUid=P(F(),S().wiSort)[0]?.uid??null),X(),Z(),Q(),k.applyOrderModalOpen&&sc()))}function si(){let e=k.els?.editor?.querySelector(`.st-wi-save-status`);e&&(e.textContent=k.saveStatus===`saving`?`保存中…`:k.saveStatus===`dirty`?`未保存`:k.saveStatus===`error`?`保存失败`:`已保存`,e.dataset.state=k.saveStatus)}async function ci(){let e=await st(`输入新世界书名称：`,``,`创建`);if(e)try{let t=await O();await t.createNewWorldInfo(e,{interactive:!1})!==!1&&(await t.updateWorldInfoList?.(),await cr(),k.hubFilter===`group`&&k.hubGroupId&&h(k.hubGroupId,[e]),j(`success`,`已创建世界书「${e}」`),await ii(e))}catch(e){A(`新建世界书失败:`,e),j(`error`,`新建世界书失败：${e.message}`)}}async function li(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length!==0)try{let e=await O(),n=0;for(let r of t){let i=r===k.selectedBook&&k.bookData?k.bookData:await e.loadWorldInfo(r);if(!i)continue;let a=new Blob([JSON.stringify(i,null,2)],{type:`application/json`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`${r}.json`,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1200),n+=1,t.length>1&&await new Promise(e=>window.setTimeout(e,140))}n>0&&j(`success`,n===1?`已导出「${t[0]}.json」`:`已导出 ${n} 本世界书`)}catch(e){j(`error`,`导出世界书失败：${e.message}`)}}function ui(e){let t=[...new Set((e??[]).filter(e=>k.books.includes(e)))];t.length!==0&&(k.delModalBusy||(k.delModalEl||ea(),k.delModalBooks=t,k.delModalOpen=!0,k.delModalEl.classList.add(`is-open`),k.delModalEl.setAttribute(`aria-hidden`,`false`),di()))}function di(){let e=k.delModalEl;if(!e||!k.delModalOpen)return;let t=k.delModalBooks,n=I(),r=t.filter(e=>(n.get(e)?.length??0)>0),i=t.slice(0,8),a=Math.max(0,t.length-i.length),s=t.length===1?`删除世界书「${o(t[0])}」？`:`确认删除 ${t.length} 本世界书？`,c=r.slice(0,3).join(`、`);e.innerHTML=`
        <div class="st-bd-card" role="alertdialog" aria-modal="true" aria-label="确认删除世界书">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>${s}</h4>
                    <p>此操作不可撤销。</p>
                </div>
            </div>

            <div class="st-bd-preview">
                ${i.map(e=>`<span class="st-bd-pill">${o(e)}</span>`).join(``)}
                ${a>0?`<span class="st-bd-pill is-more">+ 其余 ${a} 本</span>`:``}
            </div>

            ${r.length>0?`<div class="st-wi-del-warn"><i class="fa-solid fa-circle-exclamation"></i><span>其中 ${r.length} 本已绑定到角色卡（${o(c)}${r.length>3?` 等`:``}）。</span></div>`:``}

            <div class="st-del-acts">
                <span class="st-bd-progress" role="status" aria-live="polite"></span>
                <button type="button" class="st-btn st-btn-ghost" data-wid="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-wid="confirm">
                    <i class="fa-solid fa-trash-can"></i> 确认删除 ${t.length} 本
                </button>
            </div>
        </div>`}function H(){k.delModalEl&&!k.delModalBusy&&(k.delModalOpen=!1,k.delModalBooks=[],k.delModalEl.classList.remove(`is-open`),k.delModalEl.setAttribute(`aria-hidden`,`true`))}function ea(){document.getElementById(ne)?.remove();let e=document.createElement(`div`);e.id=ne,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),k.delModalEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return H();let n=t.target.closest(`[data-wid]`)?.dataset.wid;if(n===`cancel`)return H();if(n===`confirm`)return void aa()})}var ta=null;async function na(t,n){let r=await(_()?(ta||(ta=e(()=>import(`/scripts/world-info-persistence.js`),[]).catch(()=>null)),ta):Promise.resolve(null));if(typeof r?.deleteWorldInfoDocument==`function`){let e=await r.deleteWorldInfoDocument(t);return e&&n.worldInfoCache?.delete?.(t),e===!0}let i=g(),a=typeof i?.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`};return(await fetch(`/api/worldinfo/delete`,{method:`POST`,headers:a,body:JSON.stringify({name:t})})).ok?(n.worldInfoCache?.delete?.(t),!0):!1}async function ra(t,n){let r=new Set(n),i=Array.isArray(t.selected_world_info)?[...t.selected_world_info]:[],a=i.filter(e=>!r.has(e));a.length!==i.length&&typeof t.updateWorldInfoSettings==`function`&&t.updateWorldInfoSettings({},a),await t.updateWorldInfoList?.(),await cr();let o=globalThis.jQuery;if(typeof o==`function`){try{o(`#world_editor_select`).trigger(`change`)}catch(e){A(`刷新世界书编辑器选择失败:`,e)}try{if(r.has(String(o(`#character_world`).val()??``))){o(`#character_world`).val(``).trigger(`change`),t.setWorldInfoButtonClass?.(void 0,!1);let n=await e(()=>import(`/script.js`),[]);n.menu_type!==`create`&&n.saveCharacterDebounced?.()}}catch(e){A(`清理已删世界书的角色绑定失败:`,e)}}try{let e=g(),t=e?.powerUserSettings;if(t){let n=!1;r.has(String(t.persona_description_lorebook??``))&&(t.persona_description_lorebook=``,n=!0,typeof o==`function`&&o(`#persona_lore_button`).toggleClass(`world_set`,!1));let i=t.persona_descriptions;if(i&&typeof i==`object`)for(let e of Object.values(i))e&&r.has(String(e.lorebook??``))&&(e.lorebook=``,n=!0);n&&e.saveSettingsDebounced?.()}}catch(e){A(`清理已删世界书的 Persona 绑定失败:`,e)}u(n)}async function ia(e,{onProgress:t}={}){let n=[...new Set((e??[]).filter(Boolean))];if(n.length===0)return{deleted:[],failed:[],syncError:null};let r=await O(),i=[],a=[];for(let e=0;e<n.length;e++){let o=n[e];t?.(e,n.length,o);try{await na(o,r)?i.push(o):(a.push(o),A(`删除世界书失败:`,o))}catch(e){a.push(o),A(`删除世界书失败:`,o,e)}}let o=null;if(i.length>0)try{await ra(r,i)}catch(e){o=e,A(`批量删除世界书后同步失败:`,e)}return{deleted:i,failed:a,syncError:o}}async function aa(){let e=k.delModalEl;if(!e||k.delModalBusy)return;let t=[...k.delModalBooks];if(t.length===0)return H();k.delModalBusy=!0;let n=e.querySelector(`[data-wid="confirm"]`),r=e.querySelector(`[data-wid="cancel"]`),i=e.querySelector(`.st-bd-progress`);n&&(n.disabled=!0),r&&(r.disabled=!0);let a=[],o=[],s=``;try{let e=await ia(t,{onProgress:(e,t)=>{i&&(i.textContent=`正在删除世界书 ${e+1} / ${t}…`)}});a.push(...e.deleted),o.push(...e.failed);for(let t of e.deleted)k.selectedBooks.delete(t);e.syncError&&(s=e.syncError.message||String(e.syncError))}catch(e){s=e?.message||String(e),A(`批量删除世界书异常:`,e)}finally{k.delModalBusy=!1,H()}if(s)j(`error`,`批量删除世界书失败：${s}`);else if(a.length>0||o.length>0){let e=[];a.length>0&&e.push(a.length===1?`已删除世界书「${a[0]}」`:`已批量删除 ${a.length} 本世界书`),o.length>0&&e.push(`${o.length} 本删除失败`),j(o.length>0?`warning`:`success`,e.join(` · `))}a.length>0&&k.layer===`editor`&&a.includes(k.selectedBook)?(k.selectedBook=``,k.bookData=null,await ri()):(k.selectedBooks.size===0&&(k.bookSelectMode=!1),(a.length>0||o.length>0)&&$())}async function oa({attachBooks:e=[]}={}){let t=[...new Set((e??[]).filter(Boolean))],n=await st(t.length>1?`为选中的 ${t.length} 本世界书新建分组并加入：`:t.length===1?`为「${t[0]}」新建分组并加入：`:`输入新世界书分组名称：`,``,t.length>0?`创建并加入`:`创建分组`);if(!n)return;let i=r(n,{books:t});i?.group&&(j(`success`,t.length>0?`已将 ${t.length} 本世界书加入分组「${i.group.name}」`:i.created?`已创建世界书分组「${i.group.name}」`:`分组「${i.group.name}」已存在`),k.hubFilter=`group`,k.hubGroupId=i.group.id,B(!1),Y(),t.length===0&&i.created&&k.books.length>0&&cs(i.group.id))}async function sa(e){let n=t(e);if(!n)return;let r=await st(`重命名分组「${n.name}」：`,n.name,`保存`);if(!r||r===n.name)return;let i=s(e,r);i.ok?(j(`success`,`分组已重命名为「${r}」`),$()):i.reason===`duplicate`&&j(`warning`,`已存在同名分组「${r}」`)}async function ca(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;let n=v().filter(e=>t.includes(e.id));if(n.length===0||!await ot(n.length===1?`确定删除分组「${n[0].name}」吗？
仅移除分组分类，不会删除其中的任何世界书。`:`确定批量删除选中的 ${n.length} 个分组吗？
仅移除分组分类，不会删除其中的任何世界书。`,`删除分组`))return;let r=d(t);for(let e of t)k.selectedGroupIds.delete(e);k.hubFilter===`group`&&t.includes(k.hubGroupId)&&(k.hubFilter=`all`,k.hubGroupId=null),k.selectedGroupIds.size===0&&(k.groupSelectMode=!1),r>0&&j(`success`,r===1?`已删除分组「${n[0].name}」`:`已批量删除 ${r} 个分组`),$()}async function la(){let e=k.selectedBook;if(!e||!k.bookData)return;k.saveTimer&&await V();let t=await st(`重命名世界书「${e}」：`,e,`重命名`);if(t&&t!==e){if(t.toLowerCase()===e.toLowerCase())j(`warning`,`新名称与原名称仅大小写不同，请换一个名称`);else if(k.books.includes(t))j(`warning`,`已存在同名世界书「${t}」`);else try{let n=await O(),r=g(),i=k.globalActive.has(e),o=structuredClone(k.bookData);await n.saveWorldInfo(t,o,!0),await n.deleteWorldInfo(e),await n.updateWorldInfoList?.(),await cr(),a(e,t);let s=!1,c=n.world_info?.charLore;if(Array.isArray(c))for(let n of c)Array.isArray(n?.extraBooks)&&n.extraBooks.includes(e)&&(n.extraBooks=[...new Set(n.extraBooks.map(n=>n===e?t:n))],s=!0);r?.powerUserSettings?.persona_description_lorebook===e&&(r.powerUserSettings.persona_description_lorebook=t,s=!0);let l=r?.powerUserSettings?.persona_descriptions;if(l&&typeof l==`object`)for(let n of Object.values(l))n&&n.lorebook===e&&(n.lorebook=t,s=!0);s&&r?.saveSettingsDebounced?.(),r?.chatMetadata?.world_info===e&&(r.chatMetadata.world_info=t,await r.saveMetadata?.()),i&&await R([t],!0,{silentToast:!0});let u=(r?.characters??[]).filter(t=>t?.data?.extensions?.world===e&&t?.avatar);if(u.length>0&&await ot(`世界书已重命名为「${t}」。
有 ${u.length} 张角色卡将原书作为主世界书绑定，是否同步更新这些角色卡的主世界书绑定？`,`同步更新绑定`)){let e=typeof r?.getRequestHeaders==`function`?r.getRequestHeaders():{"Content-Type":`application/json`},n=0;for(let r of u)try{(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:e,body:JSON.stringify({avatar:r.avatar,data:{extensions:{world:t}}})})).ok&&(r.data?.extensions&&(r.data.extensions.world=t),n+=1)}catch(e){A(`更新角色主世界书绑定失败:`,r.name,e)}n>0&&(ln(),j(`success`,`已同步更新 ${n} 张角色卡的主世界书绑定`))}k.selectedBook=t,ln(),X(),Z(),j(`success`,`已重命名为「${t}」`)}catch(e){A(`重命名世界书失败:`,e),j(`error`,`重命名失败：${e.message}`)}}}async function ua(){let e=k.selectedBook;if(!e||!k.bookData)return;k.saveTimer&&await V();let t=`${e} (副本)`;try{let n=await O();typeof n.getFreeWorldName==`function`&&(t=n.getFreeWorldName(e))}catch{}let n=await st(`复制世界书「${e}」为新文件：`,t,`创建副本`);if(n){if(k.books.includes(n))j(`warning`,`已存在同名世界书「${n}」`);else try{let e=await O();await e.saveWorldInfo(n,structuredClone(k.bookData),!0),await e.updateWorldInfoList?.(),await cr(),j(`success`,`已复制世界书「${n}」`),await ii(n)}catch(e){A(`复制世界书失败:`,e),j(`error`,`复制世界书失败：${e.message}`)}}}async function da(){let e=k.selectedBook;if(!e)return;k.saveTimer&&await V();let t=k.selectedUid,n=k.els?.entryList?.scrollTop??0;k.loadingBook=!0,Z();try{let n=await O();n.worldInfoCache?.delete?.(e);let r=await n.loadWorldInfo(e);k.bookData=r?structuredClone(r):{entries:{}},k.bookData.entries&&typeof k.bookData.entries==`object`||(k.bookData.entries={}),k.selectedUid=t!==null&&k.bookData.entries[t]?t:P(F(),S().wiSort)[0]?.uid??null,j(`info`,`已重新加载当前世界书`)}catch(e){A(`刷新世界书失败:`,e),j(`error`,`刷新失败：${e.message}`)}finally{if(k.loadingBook=!1,X(),Z(),k.els?.entryList&&n>0){let e=Math.max(0,k.els.entryList.scrollHeight-k.els.entryList.clientHeight);k.els.entryList.scrollTop=Math.min(n,e)}Q()}}async function eo(){if(!k.selectedBook||!k.bookData?.entries)return;let e=0;for(let t of Object.values(k.bookData.entries)){if(!t||typeof t!=`object`)continue;let n=String(t.comment??``).trim().length>0,r=Array.isArray(t.key)?t.key.filter(Boolean):[];!n&&r.length>0&&(t.comment=r.join(`, `).slice(0,re),N(k.bookData,t.uid,`comment`,t.comment),e+=1)}e===0?j(`info`,`所有含主关键词的条目均已有标题，无需补全`):(Z(),Q(),await V(),j(`success`,`已用主关键词补全 ${e} 个条目的标题`))}async function to(e,t,n=`before`){if(!k.selectedBook||!k.bookData?.entries)return;let r=new Set((e??[]).map(Number).filter(e=>Number.isFinite(e)&&!!k.bookData.entries[e])),i=Number(t);if(r.size===0||!Number.isFinite(i)||r.has(i))return;let a=S(),o=a.wiSort||`priority`,s=sn(o,!!a.wiGroupByPos),c=s.filter(e=>r.has(Number(e.uid))),l=s.filter(e=>!r.has(Number(e.uid))),u=l.findIndex(e=>Number(e.uid)===i);if(c.length===0||u<0)return;let d=n===`after`?u+1:u;l.splice(d,0,...c),l.forEach((e,t)=>{e.displayIndex=t,N(k.bookData,e.uid,`displayIndex`,t)});let f=o!==`custom`;f&&x(`wiSort`,`custom`),Z(),await V(),f&&j(`info`,`已切换为「自定义（拖拽）」排序并保存顺序`)}async function no(){if(!k.selectedBook||!k.bookData)return;let e=await O(),t=dt(k.bookData.entries)+1,n=e.createWorldInfoEntry(k.selectedBook,k.bookData);n&&(n.comment=`新条目`,n.displayIndex=t,N(k.bookData,n.uid,`comment`,n.comment),N(k.bookData,n.uid,`displayIndex`,n.displayIndex),k.selectedUid=n.uid,k.contentExpanded=!0,X(),Z(),Q(),k.mobEdPane=`editor`,z(),nu(n.uid),await V(),k.els?.editor?.querySelector(`.st-wi-title-in`)?.focus())}async function ro(){if(!k.selectedBook||!k.bookData||k.selectedUid===null)return;let e=await O(),t=dt(k.bookData.entries)+1,n=e.duplicateWorldInfoEntry(k.bookData,k.selectedUid);n&&(n.displayIndex=t,N(k.bookData,n.uid,`displayIndex`,n.displayIndex),k.selectedUid=n.uid,k.contentExpanded=er(),X(),Z(),Q(),nu(n.uid),await V())}async function io(){if(!k.selectedBook||!k.bookData||k.selectedUid===null)return;let e=k.bookData.entries?.[k.selectedUid];if(!await ot(`确定删除条目「${e?ct(e):`#${k.selectedUid}`}」？`,`删除条目`))return;let t=k.selectedUid;await(await O()).deleteWorldInfoEntry(k.bookData,t,{silent:!0}),nn(k.bookData,t),k.selectedEntryUids.delete(t),k.selectedUid=P(F(),S().wiSort)[0]?.uid??null,k.contentExpanded=er(),X(),Z(),Q(),await V()}async function ao(e){if(!k.bookData?.entries)return;let t=[...k.selectedEntryUids];if(t.length===0)return;let n=0;for(let r of t){let t=k.bookData.entries[r];t&&(e===`enable`?(t.disable=!1,N(k.bookData,t.uid,`disable`,!1)):e===`disable`?(t.disable=!0,N(k.bookData,t.uid,`disable`,!0)):e===`constant`?(t.disable=!1,N(k.bookData,t.uid,`disable`,!1),rn(k.bookData,t,`constant`)):e===`keyword`?(t.disable=!1,N(k.bookData,t.uid,`disable`,!1),rn(k.bookData,t,`normal`)):e===`vectorized`&&(t.disable=!1,N(k.bookData,t.uid,`disable`,!1),rn(k.bookData,t,`vectorized`)),n+=1)}n>0&&(Z(),Q(),await V(),j(`success`,`已将 ${n} 个条目${{enable:`开启`,disable:`关闭`,constant:`设为蓝灯常驻`,keyword:`设为绿灯关键词`,vectorized:`设为紫灯向量化`}[e]||`更新`}`))}async function oo({position:e,depth:t,role:n,order:r}){if(!k.bookData?.entries)return;let i=[...k.selectedEntryUids];if(i.length===0)return;let a=0;for(let o of i){let i=k.bookData.entries[o];i&&(e!==null&&(i.position=e,N(k.bookData,i.uid,`position`,e),e!==4&&(i.role=null,N(k.bookData,i.uid,`role`,null))),i.position===4&&(t!==null&&(i.depth=t,N(k.bookData,i.uid,`depth`,t)),n!==null&&(i.role=n,N(k.bookData,i.uid,`role`,n))),r!==null&&(i.order=r,N(k.bookData,i.uid,`order`,r)),a+=1)}a>0&&(k.entryBatchPosOpen=!1,Z(),Q(),await V(),j(`success`,`已更新 ${a} 个条目的注入位置与参数`))}async function so(){if(!k.bookData?.entries)return;let e=[...k.selectedEntryUids];if(e.length===0)return;let t=await O(),n=dt(k.bookData.entries)+1,r=0;for(let i of e){if(!k.bookData.entries[i])continue;let e=t.duplicateWorldInfoEntry(k.bookData,i);e&&(e.displayIndex=n++,N(k.bookData,e.uid,`displayIndex`,e.displayIndex),r+=1)}r>0&&(X(),Z(),await V(),j(`success`,`已复制 ${r} 个条目`))}async function co(){if(!k.bookData?.entries)return;let e=[...k.selectedEntryUids].filter(e=>!!k.bookData.entries[e]);if(e.length===0||!await ot(`确定删除选中的 ${e.length} 个条目吗？此操作不可撤销。`,`删除 ${e.length} 条`))return;let t=await O();for(let n of e)await t.deleteWorldInfoEntry(k.bookData,n,{silent:!0}),nn(k.bookData,n),k.selectedEntryUids.delete(n);k.selectedUid!==null&&!k.bookData.entries[k.selectedUid]&&(k.selectedUid=P(F(),S().wiSort)[0]?.uid??null,k.contentExpanded=er()),k.selectedEntryUids.size===0&&(k.entrySelectMode=!1),X(),Z(),Q(),await V(),j(`success`,`已删除 ${e.length} 个条目`)}function lo(e=null){k.bookSelectMode=!0,e&&(k.selectedBooks.add(e),k.lastSelectedBook=e),J()}function uo(){(k.bookSelectMode||k.selectedBooks.size!==0)&&(k.bookSelectMode=!1,k.selectedBooks.clear(),k.lastSelectedBook=null,J())}function es(e,{shiftKey:t=!1}={}){if(e){if(k.bookSelectMode||(k.bookSelectMode=!0),t&&k.lastSelectedBook&&k.lastSelectedBook!==e){let t=sr(),n=t.indexOf(k.lastSelectedBook),r=t.indexOf(e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!k.selectedBooks.has(e);for(let e=i;e<=a;e++)o?k.selectedBooks.add(t[e]):k.selectedBooks.delete(t[e]);k.lastSelectedBook=e,J();return}}k.selectedBooks.has(e)?k.selectedBooks.delete(e):k.selectedBooks.add(e),k.lastSelectedBook=e,J()}}function ts(e=null){k.groupSelectMode=!0,k.groupBatchColorOpen=!1,e&&(k.selectedGroupIds.add(e),k.lastSelectedGroupId=e),q()}function ns(){(k.groupSelectMode||k.selectedGroupIds.size!==0)&&(k.groupSelectMode=!1,k.selectedGroupIds.clear(),k.lastSelectedGroupId=null,k.groupBatchColorOpen=!1,q())}function rs(e,{shiftKey:t=!1}={}){if(e){if(k.groupSelectMode||(k.groupSelectMode=!0),t&&k.lastSelectedGroupId&&k.lastSelectedGroupId!==e){let t=v(),n=t.findIndex(e=>e.id===k.lastSelectedGroupId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!k.selectedGroupIds.has(e);for(let e=i;e<=a;e++)o?k.selectedGroupIds.add(t[e].id):k.selectedGroupIds.delete(t[e].id);k.lastSelectedGroupId=e,q();return}}k.selectedGroupIds.has(e)?k.selectedGroupIds.delete(e):k.selectedGroupIds.add(e),k.lastSelectedGroupId=e,q()}}function is(e=null){k.entrySelectMode=!0,k.entryBatchPosOpen=!1,e!=null&&(k.selectedEntryUids.add(Number(e)),k.lastSelectedEntryUid=Number(e)),iu()}function as(e=!0){(k.entrySelectMode||k.selectedEntryUids.size!==0)&&(k.entrySelectMode=!1,k.selectedEntryUids.clear(),k.lastSelectedEntryUid=null,k.entryBatchPosOpen=!1,e&&iu())}function os(e,{shiftKey:t=!1}={}){let n=Number(e);if(Number.isFinite(n)){if(k.entrySelectMode||(k.entrySelectMode=!0),t&&k.lastSelectedEntryUid!==null&&k.lastSelectedEntryUid!==n){let e=L(),t=e.findIndex(e=>Number(e.uid)===k.lastSelectedEntryUid),r=e.findIndex(e=>Number(e.uid)===n);if(t>=0&&r>=0){let[i,a]=t<r?[t,r]:[r,t],o=!k.selectedEntryUids.has(n);for(let t=i;t<=a;t++){let n=Number(e[t].uid);o?k.selectedEntryUids.add(n):k.selectedEntryUids.delete(n)}k.lastSelectedEntryUid=n,iu();return}}k.selectedEntryUids.has(n)?k.selectedEntryUids.delete(n):k.selectedEntryUids.add(n),k.lastSelectedEntryUid=n,iu()}}function ss(e){let t=[...new Set((e??[]).filter(e=>k.books.includes(e)))];if(t.length===0)return;k.groupModalEl||ds(),k.groupModalOpen=!0,k.groupModalMode=`assign-groups`,k.groupModalBooks=t,k.groupModalTargetGroupId=null,k.groupModalPickSet.clear(),k.groupModalQuery=``,k.groupModalChanges.clear();let n=k.groupModalEl.querySelector(`.st-wigm-search`);n&&(n.value=``),k.groupModalEl.classList.add(`is-open`),k.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function cs(e){let n=t(e);if(!n)return;k.groupModalEl||ds(),k.groupModalOpen=!0,k.groupModalMode=`pick-books`,k.groupModalBooks=[],k.groupModalTargetGroupId=n.id,k.groupModalPickSet=new Set(ar(n)),k.groupModalPickHideBound=!!k.hideBound,k.groupModalQuery=``,k.groupModalChanges.clear();let r=k.groupModalEl.querySelector(`.st-wigm-search`);r&&(r.value=``),k.groupModalEl.classList.add(`is-open`),k.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function U(){k.groupModalEl&&(k.groupModalOpen=!1,k.groupModalBooks=[],k.groupModalTargetGroupId=null,k.groupModalPickSet.clear(),k.groupModalChanges.clear(),k.groupModalEl.classList.remove(`is-open`),k.groupModalEl.setAttribute(`aria-hidden`,`true`))}function ls(e,t){let n=0;for(let r of t)e.books.includes(r)&&(n+=1);return n===0?{state:`none`,count:n}:n===t.length?{state:`all`,count:n}:{state:`partial`,count:n}}function us(){let e=I(),t=k.groupModalQuery.trim().toLowerCase();return k.books.filter(n=>!(k.groupModalPickHideBound&&!k.groupModalPickSet.has(n)&&(e.get(n)?.length??0)>0||t&&![n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t))).sort((e,t)=>Number(k.groupModalPickSet.has(t))-Number(k.groupModalPickSet.has(e))||Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||p.compare(e,t))}function W(){let e=k.groupModalEl;if(!e||!k.groupModalOpen)return;let n=k.groupModalMode===`pick-books`;e.dataset.mode=k.groupModalMode;let r=e.querySelector(`.st-wigm-title`),i=e.querySelector(`.st-wigm-sub`),a=e.querySelector(`.st-wigm-create-row`),s=e.querySelector(`.st-wigm-pick-bar`),c=e.querySelector(`.st-wigm-search`),l=e.querySelector(`[data-wigm="apply"]`),u=e.querySelector(`.st-wigm-list`);if(!u)return;if(a&&(a.hidden=n),s&&(s.hidden=!n),n){let e=t(k.groupModalTargetGroupId);if(!e){U();return}let n=I(),a=us(),d=a.length>0&&a.every(e=>k.groupModalPickSet.has(e)),f=k.books.filter(e=>(n.get(e)?.length??0)>0).length;if(r&&(r.textContent=`添加世界书到分组`),i&&(i.textContent=`「${e.name}」 · 已选 ${k.groupModalPickSet.size} 本`),c&&(c.placeholder=`搜索世界书名称或绑定角色…`),s&&(s.innerHTML=`
                <button type="button" class="st-wi-filter-pill${k.groupModalPickHideBound?` is-active`:``}" data-wigm="toggle-pick-hide-bound">
                    <i class="fa-solid fa-link-slash"></i>
                    <span>隐藏角色绑定${f>0?` (${f})`:``}</span>
                </button>
                <div class="st-wigm-pick-links">
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-toggle-all">${d?`取消全选`:`全选(${a.length})`}</button>
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-clear">清空</button>
                </div>`),l&&(l.disabled=!1,l.textContent=`保存分组（${k.groupModalPickSet.size} 本）`),a.length===0){u.innerHTML=`<div class="st-wi-empty-sm">${k.books.length===0?`当前还没有世界书。`:k.groupModalPickHideBound?`没有匹配的独立世界书，可关闭上方「隐藏角色绑定」查看全部。`:`没有匹配的世界书。`}</div>`;return}u.innerHTML=a.map(e=>{let t=k.groupModalPickSet.has(e),r=k.globalActive.has(e),i=n.get(e)??[],a=i.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${o(i.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${o(i[0].name)}${i.length>1?` +${i.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立世界书</span>`;return`
                    <button type="button" class="st-wigm-row${t?` is-all`:``}" data-wigm-book="${o(e)}">
                        <span class="st-wigm-box">${t?`<i class="fa-solid fa-check"></i>`:``}</span>
                        <span class="st-wi-nav-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
                        <span class="st-wigm-name">${o(e)}</span>
                        ${a}
                    </button>`}).join(``);return}let d=k.groupModalBooks,f=v(),p=k.groupModalQuery.trim().toLowerCase(),m=p?f.filter(e=>e.name.toLowerCase().includes(p)):f;if(r&&(r.textContent=`设置世界书分组`),i&&(i.textContent=d.length===1?`「${d[0]}」`:`已选 ${d.length} 本世界书`),c&&(c.placeholder=`搜索分组…`),l){let e=k.groupModalChanges.size;l.disabled=e===0,l.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}u.innerHTML=m.length===0?`<div class="st-wi-empty-sm">${f.length===0?`还没有世界书分组，在上方输入名称回车即可新建并勾选。`:`没有匹配的分组。`}</div>`:m.map(e=>{let t=ls(e,d),n=k.groupModalChanges.get(e.id)||null,r=n===`add`?`all`:n===`remove`?`none`:t.state,i=n===`add`?`<span class="st-wigm-diff is-add">+ 加入分组</span>`:n===`remove`?`<span class="st-wigm-diff is-rm">- 移出分组</span>`:t.state===`partial`?`<span class="st-wigm-diff is-mix">${t.count}/${d.length} 已在</span>`:t.state===`all`?`<span class="st-wigm-diff is-done">已在组内</span>`:``;return`
                <button type="button" class="st-wigm-row${r===`all`?` is-all`:r===`partial`?` is-partial`:``}" data-wigm-gid="${o(e.id)}">
                    <span class="st-wigm-box">
                        ${r===`all`?`<i class="fa-solid fa-check"></i>`:r===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${o(e.color)}"`:``}></span>
                    <span class="st-wigm-name">${o(e.name)}</span>
                    ${i}
                </button>`}).join(``)}function ds(){document.getElementById(T)?.remove();let e=document.createElement(`div`);e.id=T,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-wigm-card" role="dialog" aria-label="管理世界书分组">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-folder-tree"></i>
                    <h3 class="st-wigm-title">设置世界书分组</h3>
                    <span class="st-wigm-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-wigm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wigm-toolbar">
                <div class="st-wigm-create-row">
                    <input type="text" class="st-wigm-new-in" placeholder="输入新分组名，按回车创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-wigm="create">
                        <i class="fa-solid fa-plus"></i> 新建
                    </button>
                </div>
                <input type="search" class="st-wigm-search" placeholder="搜索分组…" autocomplete="off" spellcheck="false">
                <div class="st-wigm-pick-bar" hidden></div>
            </div>
            <div class="st-wigm-list"></div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint">分组设置会自动跨设备同步</span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-wigm="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-wigm="apply" disabled>应用更改</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),k.groupModalEl=e;let n=e.querySelector(`.st-wigm-new-in`),a=()=>{let e=String(n?.value??``).trim();if(!e)return;let t=r(e);t?.group&&(n.value=``,k.groupModalChanges.set(t.group.id,`add`),W())};n?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),a())});let o=e.querySelector(`.st-wigm-search`);o?.addEventListener(`input`,()=>{k.groupModalQuery=o.value,W()}),e.addEventListener(`click`,n=>{if(n.target===e)return U();let r=n.target.closest(`[data-wigm]`)?.dataset.wigm;if(r===`close`)return U();if(r===`create`)return a();if(r===`toggle-pick-hide-bound`){k.groupModalPickHideBound=!k.groupModalPickHideBound,W();return}if(r===`pick-toggle-all`){let e=us();if(e.length>0&&e.every(e=>k.groupModalPickSet.has(e)))for(let t of e)k.groupModalPickSet.delete(t);else for(let t of e)k.groupModalPickSet.add(t);W();return}if(r===`pick-clear`){k.groupModalPickSet.clear(),W();return}if(r===`apply`){if(k.groupModalMode===`pick-books`){let e=k.groupModalTargetGroupId,n=t(e),r=m(e,[...k.groupModalPickSet]);U(),r&&j(`success`,`已更新分组「${n?.name??``}」的书目`),$();return}let e=[],n=[];for(let[t,r]of k.groupModalChanges.entries())r===`add`?e.push(t):r===`remove`&&n.push(t);let r=i(k.groupModalBooks,{addGroupIds:e,removeGroupIds:n});U(),r&&j(`success`,`世界书分组已更新`),$();return}let o=n.target.closest(`[data-wigm-book]`);if(o&&k.groupModalMode===`pick-books`){let e=o.dataset.wigmBook;e&&(k.groupModalPickSet.has(e)?k.groupModalPickSet.delete(e):k.groupModalPickSet.add(e),W());return}let s=n.target.closest(`[data-wigm-gid]`);if(s){let e=s.dataset.wigmGid,n=t(e);if(!n)return;let r=ls(n,k.groupModalBooks),i=k.groupModalChanges.get(e)||null;i===`add`?r.state===`none`?k.groupModalChanges.delete(e):k.groupModalChanges.set(e,`remove`):i===`remove`?r.state===`all`?k.groupModalChanges.delete(e):k.groupModalChanges.set(e,`add`):r.state===`all`?k.groupModalChanges.set(e,`remove`):k.groupModalChanges.set(e,`add`),W()}})}function ec(e){let t=e?.entries||{};for(let e=0;e<1e6;e++)if(!(e in t))return e;return Date.now()}function tc(e,t){if(!k.selectedBook||!k.bookData?.entries)return;let n=[...new Set((t??[]).map(Number).filter(e=>Number.isFinite(e)&&!!k.bookData.entries[e]))];if(n.length===0)return;if(k.books.filter(e=>e!==k.selectedBook).length===0){j(`info`,`当前没有其他世界书，请先新建一本再操作`);return}k.transferModalEl||ac(),k.transferModalOpen=!0,k.transferMode=e===`move`?`move`:`copy`,k.transferUids=n,k.transferQuery=``,k.transferTargetBook=``,k.transferBusy=!1;let r=k.transferModalEl.querySelector(`.st-witm-search`);r&&(r.value=``),k.transferModalEl.classList.add(`is-open`),k.transferModalEl.setAttribute(`aria-hidden`,`false`),rc(),r?.focus()}function G(){k.transferModalEl&&(k.transferModalOpen=!1,k.transferUids=[],k.transferTargetBook=``,k.transferBusy=!1,k.transferModalEl.classList.remove(`is-open`),k.transferModalEl.setAttribute(`aria-hidden`,`true`))}function nc(){let e=I(),t=k.transferQuery.trim().toLowerCase();return k.books.filter(n=>n===k.selectedBook?!1:!t||[n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t)).sort((e,t)=>Number(k.globalActive.has(t))-Number(k.globalActive.has(e))||p.compare(e,t))}function rc(){let e=k.transferModalEl;if(!e||!k.transferModalOpen)return;let t=k.transferMode===`move`,n=k.transferUids,r=e.querySelector(`.st-witm-ico`),i=e.querySelector(`.st-witm-title`),a=e.querySelector(`.st-witm-sub`),s=e.querySelector(`.st-witm-hint`),c=e.querySelector(`[data-witm="apply"]`),l=e.querySelector(`[data-witm="close-btn"]`),u=e.querySelector(`.st-witm-list`);if(!u)return;if(r&&(r.className=`fa-solid ${t?`fa-right-from-bracket`:`fa-file-export`} st-witm-ico`),i&&(i.textContent=t?`移动到其他世界书`:`复制到其他世界书`),a){if(n.length===1){let e=k.bookData?.entries?.[n[0]];a.textContent=e?`「${ct(e)}」`:`1 个条目`}else a.textContent=`已选 ${n.length} 个条目`}if(s&&(s.textContent=t?`移动后将从当前世界书移除原条目`:`复制后当前世界书中的原条目保持不变`),c){let e=k.transferTargetBook;c.disabled=k.transferBusy||!e,c.textContent=k.transferBusy?t?`正在移动…`:`正在复制…`:e?`${t?`移动到`:`复制到`}「${e}」`:`请选择目标世界书`}l&&(l.disabled=k.transferBusy);let d=I(),f=nc();u.innerHTML=f.length===0?`<div class="st-wi-empty-sm">${k.books.length<=1?`没有其他可选的世界书。`:`没有匹配的目标世界书。`}</div>`:f.map(e=>{let t=e===k.transferTargetBook,n=k.globalActive.has(e),r=d.get(e)??[],i=r.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${o(r.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${o(r[0].name)}${r.length>1?` +${r.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立书</span>`;return`
                <button type="button" class="st-wigm-row st-witm-row${t?` is-all`:``}" data-witm-book="${o(e)}">
                    <span class="st-wigm-box st-witm-radio">${t?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-nav-lamp${n?` is-on`:``}" title="${n?`全局已开启`:`未全局开启`}"></span>
                    <span class="st-wigm-name">${o(e)}</span>
                    ${i}
                </button>`}).join(``)}async function ic(){if(k.transferBusy)return;let e=k.transferTargetBook,t=k.transferMode,n=[...k.transferUids];if(e&&e!==k.selectedBook&&n.length!==0&&k.bookData?.entries){k.transferBusy=!0,rc();try{k.saveTimer&&await V();let r=n.map(e=>({uid:e,data:k.bookData?.entries?.[e]})).filter(e=>!!e.data);if(r.length===0){G();return}let i=await O(),a=await i.loadWorldInfo(e),o=a&&typeof a==`object`?structuredClone(a):{entries:{}};o.entries&&typeof o.entries==`object`||(o.entries={});let s=dt(o.entries)+1,c=0;for(let t of r){let n=structuredClone(t.data);delete n.uid,n.displayIndex=s++;let r=null;if(typeof i.createWorldInfoEntry==`function`&&(r=i.createWorldInfoEntry(e,o)),r&&typeof r==`object`)Object.assign(r,n);else{let e=ec(o);o.entries[e]={...n,uid:e}}c+=1}await i.saveWorldInfo(e,o,!0);try{i.reloadEditor?.(e,!1)}catch{}if(t===`move`){for(let e of r)typeof i.deleteWorldInfoEntry==`function`?await i.deleteWorldInfoEntry(k.bookData,e.uid,{silent:!0}):delete k.bookData.entries[e.uid],nn(k.bookData,e.uid),k.selectedEntryUids.delete(e.uid);k.selectedUid!==null&&!k.bookData.entries[k.selectedUid]&&(k.selectedUid=P(F(),S().wiSort)[0]?.uid??null,k.contentExpanded=er()),k.selectedEntryUids.size===0&&(k.entrySelectMode=!1),await V(),X(),Z(),Q()}G(),j(`success`,`${t===`move`?`已移动`:`已复制`} ${c} 个条目到「${e}」`)}catch(e){A(`跨书传输条目失败:`,e),k.transferBusy=!1,rc(),j(`error`,`${t===`move`?`移动`:`复制`}条目失败，源条目未被改动`)}}}function ac(){document.getElementById(E)?.remove();let e=document.createElement(`div`);e.id=E,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-wigm-card" role="dialog" aria-label="转移世界书条目">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-file-export st-witm-ico"></i>
                    <h3 class="st-witm-title">复制到其他世界书</h3>
                    <span class="st-wigm-sub st-witm-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-witm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wigm-toolbar">
                <input type="search" class="st-wigm-search st-witm-search" placeholder="搜索目标世界书或关联角色…" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-wigm-list st-witm-list"></div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint st-witm-hint"></span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-witm="close-btn">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-witm="apply" disabled>请选择目标世界书</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),k.transferModalEl=e;let t=e.querySelector(`.st-witm-search`);t?.addEventListener(`input`,()=>{k.transferQuery=t.value,rc()}),e.addEventListener(`click`,t=>{if(k.transferBusy)return;if(t.target===e)return G();let n=t.target.closest(`[data-witm]`)?.dataset.witm;if(n===`close`||n===`close-btn`)return G();if(n===`apply`){ic();return}let r=t.target.closest(`[data-witm-book]`);if(r){let e=r.dataset.witmBook;e&&(k.transferTargetBook=e,rc())}})}function oc(){if(!k.selectedBook||!k.bookData?.entries)return;if(F().length===0){j(`info`,`当前世界书没有条目可设置顺序`);return}k.applyOrderModalEl||lc(),k.applyOrderModalOpen=!0,k.applyOrderStart=100,k.applyOrderStep=1,k.applyOrderAsc=!1;let e=k.applyOrderModalEl,t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t&&(t.value=String(k.applyOrderStart)),n&&(n.value=String(k.applyOrderStep)),r&&(r.checked=k.applyOrderAsc),e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`),sc(),t?.focus(),t?.select?.()}function K(){k.applyOrderModalEl&&(k.applyOrderModalOpen=!1,k.applyOrderModalEl.classList.remove(`is-open`),k.applyOrderModalEl.setAttribute(`aria-hidden`,`true`))}function sc(){let e=k.applyOrderModalEl;if(!e||!k.applyOrderModalOpen)return;let t=S(),n=nt.find(e=>e.id===t.wiSort)??nt[0],r=!!t.wiGroupByPos,i=sn(t.wiSort,r),a=i.length,s=Number(k.applyOrderStart),c=Number(k.applyOrderStep),l=!!k.applyOrderAsc,u=Number.isFinite(s)&&s>=0&&Number.isFinite(c)&&c>=1,d=e.querySelector(`.st-wiao-sub`),f=e.querySelector(`.st-wiao-mode`),p=e.querySelector(`.st-wiao-warn`),m=e.querySelector(`.st-wiao-preview`),h=e.querySelector(`[data-wiao="apply"]`);if(d&&(d.textContent=`共 ${a} 条`),f&&(f.textContent=`当前排序：${n.label}${r?`（按位置分组顺序）`:``}`),h&&(h.disabled=!u||a===0),!u||a===0){p&&(p.hidden=!1,p.textContent=`请输入有效的起始值（≥ 0）与步长（≥ 1）。`),m&&(m.innerHTML=``);return}let g=l?s+(a-1)*c:s-(a-1)*c;if(p){if(!l&&g<0){let e=(a-1)*c;p.hidden=!1,p.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i><span>按当前设置，部分末尾条目的顺序值会降为 <strong>0</strong> 并产生重复。建议将起始值调至至少 <strong>${e}</strong>。</span>`}else p.hidden=!0,p.innerHTML=``}if(m){let e=e=>l?s+e*c:Math.max(s-e*c,0),t=[];if(a<=4)for(let e=0;e<a;e++)t.push(e);else t.push(0,1,-1,a-2,a-1);m.innerHTML=t.map(t=>{if(t===-1)return`<div class="st-wiao-prev-ellipsis">… 中间省略 ${a-4} 条 …</div>`;let n=i[t],r=M(n.order,100),s=e(t);return`
                    <div class="st-wiao-prev-row">
                        <span class="st-wiao-prev-idx">#${t+1}</span>
                        <span class="st-wiao-prev-name">${o(ct(n))}</span>
                        <span class="st-wiao-prev-val">${r} → <strong>${s}</strong></span>
                    </div>`}).join(``)}}async function cc(){if(!k.selectedBook||!k.bookData?.entries)return;let e=Number(k.applyOrderStart),t=Number(k.applyOrderStep),n=!!k.applyOrderAsc;if(!Number.isFinite(e)||e<0){j(`error`,`起始值必须是大于或等于 0 的数字`);return}if(!Number.isFinite(t)||t<1){j(`error`,`步长必须是大于或等于 1 的数字`);return}let r=S(),i=sn(r.wiSort,!!r.wiGroupByPos),a=0;i.forEach((r,i)=>{let o=n?e+i*t:Math.max(e-i*t,0);r.order!==o&&(r.order=o,N(k.bookData,r.uid,`order`,o),a+=1)}),K(),a>0?(Z(),Q(),await V(),j(`success`,`已更新 ${a} 个条目的顺序 (Order)`)):j(`info`,`所有条目的顺序 (Order) 已是最新，无需修改`)}function lc(){document.getElementById(te)?.remove();let e=document.createElement(`div`);e.id=te,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-wigm-card st-wiao-card" role="dialog" aria-label="应用当前排序为顺序">
            <header class="st-wigm-head">
                <div class="st-wigm-title-wrap">
                    <i class="fa-solid fa-arrow-down-9-1"></i>
                    <h3>应用当前排序为顺序 (Order)</h3>
                    <span class="st-wigm-sub st-wiao-sub"></span>
                </div>
                <button type="button" class="st-icon-btn" data-wiao="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-wiao-body">
                <div class="st-wiao-danger-note">
                    <i class="fa-solid fa-circle-info"></i>
                    <div>
                        <strong>此操作会改写全部条目的 Order 值，影响提示词注入顺序与预算优先级。</strong>
                        <span>默认降序排列，排在前面的条目将获得更大的 Order 值。</span>
                    </div>
                </div>
                <div class="st-wiao-mode"></div>
                <div class="st-wiao-fields">
                    <label class="st-wi-field">
                        <span>起始值 (Starting value)</span>
                        <input type="number" class="st-wiao-start" min="0" step="1" value="100">
                    </label>
                    <label class="st-wi-field">
                        <span>步长 (Step)</span>
                        <input type="number" class="st-wiao-step" min="1" step="1" value="1">
                    </label>
                </div>
                <label class="st-wi-chk st-wiao-asc-row">
                    <input type="checkbox" class="st-wiao-asc">
                    <span>升序排列（勾选后首条获得最小 Order 值，依次递增）</span>
                </label>
                <div class="st-wiao-warn" hidden></div>
                <div class="st-wiao-preview-box">
                    <div class="st-wiao-preview-title">首尾顺序预览</div>
                    <div class="st-wiao-preview"></div>
                </div>
            </div>
            <footer class="st-wigm-foot">
                <span class="st-wigm-hint">确认后才会修改条目的 Order 值</span>
                <div class="st-wigm-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-wiao="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-wiao="apply">确认写入 Order</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),k.applyOrderModalEl=e;let t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t?.addEventListener(`input`,()=>{k.applyOrderStart=t.value===``?NaN:Number(t.value),sc()}),n?.addEventListener(`input`,()=>{k.applyOrderStep=n.value===``?NaN:Number(n.value),sc()}),r?.addEventListener(`change`,()=>{k.applyOrderAsc=!!r.checked,sc()}),e.addEventListener(`click`,t=>{if(t.target===e)return K();let n=t.target.closest(`[data-wiao]`)?.dataset.wiao;if(n===`close`)return K();n===`apply`&&cc()})}function uc(){if(typeof k.entryDragCleanup==`function`){let e=k.entryDragCleanup;k.entryDragCleanup=null,e()}}function dc(e){e&&e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`&&t.button!==0)return;let n=t.target.closest(`.st-wi-edrag`);if(!n)return;let r=n.closest(`.st-wi-eitem`);if(!r)return;let i=Number(r.dataset.uid);if(!Number.isFinite(i)||!k.bookData?.entries?.[i])return;t.preventDefault(),uc();let a=k.entrySelectMode&&k.selectedEntryUids.has(i)?[...k.selectedEntryUids].filter(e=>!!k.bookData?.entries?.[e]):[i],s=new Set(a),c=!!S().wiGroupByPos,l=new Set(a.map(e=>an(k.bookData.entries[e]).key));if(c&&l.size>1){j(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`);return}let u=c?[...l][0]:null,d=t.pointerId,f=t.clientX,p=t.clientY,m=f,h=p,g=!1,_=null,v=null,y=null,b=null,x=!1,C=0,w=()=>{v&&(v.classList.remove(`is-drop-before`,`is-drop-after`),v=null),y=null,b=null},ee=(t,n)=>{let r=document.elementFromPoint(t,n)?.closest?.(`.st-wi-eitem`);if(!r||!e.contains(r)){w(),x=!1,_&&_.classList.remove(`is-blocked`);return}let i=Number(r.dataset.uid);if(!Number.isFinite(i)||s.has(i)){w(),x=!1,_&&_.classList.remove(`is-blocked`);return}if(c&&u){let e=k.bookData?.entries?.[i],t=e?an(e).key:null;if(t&&t!==u){w(),x=!0,_&&_.classList.add(`is-blocked`);return}}x=!1,_&&_.classList.remove(`is-blocked`);let a=r.getBoundingClientRect(),o=n>a.top+a.height/2?`after`:`before`;(v!==r||b!==o)&&(w(),v=r,y=i,b=o,r.classList.add(o===`after`?`is-drop-after`:`is-drop-before`))},T=()=>{if(C=0,!g||!e.isConnected)return;let t=e.getBoundingClientRect(),n=0;h<t.top+44?n=-Math.max(4,Math.round((t.top+44-h)/44*14)):h>t.bottom-44&&(n=Math.max(4,Math.round((h-(t.bottom-44))/44*14))),n!==0&&(e.scrollTop+=n,ee(m,h),C=window.requestAnimationFrame(T))},E=()=>{C&&(window.cancelAnimationFrame(C),C=0),window.removeEventListener(`pointermove`,ne,!0),window.removeEventListener(`pointerup`,re,!0),window.removeEventListener(`pointercancel`,ie,!0),w(),_&&(_.remove(),_=null),document.body.classList.remove(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),k.entryDragCleanup===E&&(k.entryDragCleanup=null)},te=()=>{g=!0,document.body.classList.add(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem`).forEach(e=>{s.has(Number(e.dataset.uid))&&e.classList.add(`is-dragging`)}),_=document.createElement(`div`),_.className=`st-wi-edrag-ghost`;let t=a.length>1?`拖动 ${a.length} 个条目`:ct(k.bookData.entries[i]);_.innerHTML=`<i class="fa-solid fa-grip-vertical"></i><span>${o(t)}</span>`,document.body.appendChild(_)},ne=t=>{if(t.pointerId===d){if(m=t.clientX,h=t.clientY,!g){if(Math.hypot(m-f,h-p)<5)return;te()}if(t.preventDefault(),_&&(_.style.transform=`translate3d(${Math.round(m+14)}px, ${Math.round(h-16)}px, 0)`),ee(m,h),!C){let t=e.getBoundingClientRect();(h<t.top+44||h>t.bottom-44)&&(C=window.requestAnimationFrame(T))}}},re=e=>{if(e.pointerId!==d)return;let t=g,n=y,r=b,i=x;E(),t&&(k.suppressEntryClickUntil=Date.now()+260,i?j(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`):n!==null&&r&&to(a,n,r))},ie=e=>{e.pointerId===d&&E()};k.entryDragCleanup=E,window.addEventListener(`pointermove`,ne,{capture:!0,passive:!1}),window.addEventListener(`pointerup`,re,!0),window.addEventListener(`pointercancel`,ie,!0)})}function el(){let e=k.els?.editor?.querySelector(`.st-wi-ed-scroll`),t=k.els?.editor?.querySelector(`.st-wi-content-wrap`),n=k.els?.editor?.querySelector(`.st-wi-textarea`),r=k.els?.editor?.querySelector(`.st-wi-expand-bar`),i=k.els?.editor?.querySelector(`[data-act="toggle-expand"]`);if(!t||!n)return;let a=e?.scrollTop??0,o=typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`field-sizing`,`content`);t.classList.remove(`is-collapsed`);let s=getComputedStyle(n),c=(parseFloat(s.borderTopWidth)||0)+(parseFloat(s.borderBottomWidth)||0),l;o?(n.style.height=``,l=Math.max(180,Math.ceil(Math.max(n.offsetHeight,n.scrollHeight+c)))):(n.style.height=`0px`,l=Math.max(180,Math.ceil(n.scrollHeight+c+12)));let u=l>384,d=u&&!k.contentExpanded;if(t.classList.toggle(`is-long`,u),t.classList.toggle(`is-collapsed`,d),t.classList.toggle(`is-expanded`,u&&k.contentExpanded),d)n.style.height=`${oe}px`;else if(o)n.style.height=``,n.scrollHeight-n.clientHeight>2&&(n.style.height=`${Math.ceil(n.scrollHeight+c+16)}px`);else{n.style.height=`${l}px`;let e=Math.ceil(n.scrollHeight+c+16);e>l&&(n.style.height=`${e}px`)}r&&(r.hidden=!d),i&&(i.hidden=!u,i.innerHTML=k.contentExpanded?`<i class="fa-solid fa-compress"></i> 收起长文`:`<i class="fa-solid fa-expand"></i> 展开全文`),e&&(e.scrollTop=a)}function q(){let e=k.els;if(!e)return;let t=I(),n=v(),r=new Set(n.map(e=>e.id));for(let e of[...k.selectedGroupIds])r.has(e)||k.selectedGroupIds.delete(e);let i=new Set;for(let e of n)for(let t of e.books)i.add(t);let a=k.books.length,s=new Set(k.books),c=k.books.filter(e=>k.globalActive.has(e)).length,l=k.books.filter(e=>(t.get(e)?.length??0)>0).length,u=k.books.filter(e=>!i.has(e)).length;e.studio.classList.toggle(`is-wi-group-selecting`,k.groupSelectMode);let d=k.draggingBooks.length,f=d>1?`+ 入组 ${d} 本`:`+ 加入`,p=d>1?`开启 ${d} 本`:`全局开启`,m=`
        <div class="st-wi-glist-group">
            <button type="button" class="st-wi-nav-item${k.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">
                <i class="fa-solid fa-book-atlas st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">全部世界书</span>
                <span class="st-wi-nav-cnt">${a}</span>
            </button>
            <button type="button" class="st-wi-nav-item${k.hubFilter===`active`?` is-active`:``}" data-hub-filter="active" data-drop-wi-global="1">
                <span class="st-wi-nav-lamp${c>0?` is-on`:``}"></span>
                <span class="st-wi-nav-name">已全局开启</span>
                <span class="st-wi-drop-badge">${p}</span>
                <span class="st-wi-nav-cnt${c>0?` is-on`:``}">${c}</span>
            </button>
            <button type="button" class="st-wi-nav-item${k.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">
                <i class="fa-solid fa-link st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">角色已绑定</span>
                <span class="st-wi-nav-cnt">${l}</span>
            </button>
            <button type="button" class="st-wi-nav-item${k.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">
                <i class="fa-regular fa-folder st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">未分组</span>
                <span class="st-wi-nav-cnt">${u}</span>
            </button>
        </div>

        <div class="st-wi-groups-zone">
            <div class="st-wi-zone-head">
                <span class="st-wi-zone-label">${k.groupSelectMode?`已选 ${k.selectedGroupIds.size} 个`:`世界书分组`}</span>
                <div class="st-wi-zone-ops">
                    <button type="button" class="st-wi-head-pill st-wi-gselect-btn${k.groupSelectMode?` is-active`:``}" data-act="toggle-group-select" title="${k.groupSelectMode?`退出分组多选`:`多选分组`}">
                        <i class="fa-regular fa-square-check"></i><span>${k.groupSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-wi-head-pill" data-act="new-group" data-drop-wi-create-group="1" title="新建分组">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                </div>
            </div>
            <div class="st-wi-drag-tip"><i class="fa-solid fa-folder-plus"></i> ${d>1?`拖到下方分组加入 ${d} 本世界书`:`拖到下方分组或「新建」入组`}</div>`;if(n.length>0){m+=`<div class="st-wi-glist-group">`;for(let e of n){let t=k.hubFilter===`group`&&k.hubGroupId===e.id,n=k.groupSelectMode&&k.selectedGroupIds.has(e.id),r=or(e,s),i=r.status===`all`?`分组「${e.name}」已全部开启（${r.activeCount}/${r.total}），点击全部关闭`:`分组「${e.name}」已开启 ${r.activeCount}/${r.total}，点击全部开启`,a=r.total===0?`<span class="st-wi-gstat is-empty" title="此分组暂未添加世界书">空</span>
                       <button type="button" class="st-wi-gadd-btn" data-act="pick-group-books" data-group-id="${o(e.id)}" title="向分组「${o(e.name)}」添加世界书">
                           <i class="fa-solid fa-plus"></i>
                       </button>`:`<span class="st-wi-gstat${r.activeCount>0?` is-on`:``}" title="已开启 ${r.activeCount} / 共 ${r.total} 本">${r.activeCount}/${r.total}</span>
                       <button type="button" class="st-wi-gswitch is-${r.status}" data-act="toggle-group-global" data-group-id="${o(e.id)}" title="${o(i)}">
                           <span></span>
                       </button>`;m+=`
                <div class="st-wi-gitem${t?` is-active`:``}${n?` is-selected`:``}" role="button" tabindex="0" draggable="true" data-hub-group="${o(e.id)}" data-drop-wi-group="${o(e.id)}" data-drop-wi-group-order="${o(e.id)}" title="${o(e.name)}">
                    <span class="st-wi-chkbox st-wi-gchk${n?` is-checked`:``}" aria-hidden="true">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${o(e.color)}"`:``}></span>
                    <span class="st-wi-nav-name">${o(e.name)}</span>
                    <span class="st-wi-drop-badge">${f}</span>
                    ${a}
                </div>`}m+=`</div>`}else m+=`
            <button type="button" class="st-wi-drop-empty" data-act="new-group" data-drop-wi-create-group="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有分组，点击新建或拖入世界书创建</span>
            </button>`;if(m+=`</div>`,e.groupScroll.innerHTML=m,e.mobGbtnCnt&&(e.mobGbtnCnt.hidden=n.length===0,e.mobGbtnCnt.textContent=String(n.length)),e.mobChips){let t=[`<button type="button" class="st-wi-mchip${k.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">全部 (${a})</button>`,`<button type="button" class="st-wi-mchip${k.hubFilter===`active`?` is-active`:``}" data-hub-filter="active"><span class="st-wi-nav-lamp${c>0?` is-on`:``}"></span> 已开启 (${c})</button>`,`<button type="button" class="st-wi-mchip${k.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">角色绑定 (${l})</button>`,`<button type="button" class="st-wi-mchip${k.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">未分组 (${u})</button>`,`<button type="button" class="st-wi-mchip is-new-group" data-act="new-group"><i class="fa-solid fa-plus"></i> 新建分组</button>`];e.mobChips.innerHTML=t.join(``)}tl(n),nl(n)}function tl(e=v()){let t=k.els?.presetBar;if(t){if(e.length===0){if(k.groupGuideDismissed||k.books.length===0){t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``;return}t.hidden=!1,t.className=`st-wi-preset-bar is-guide`,t.innerHTML=`
            <div class="st-wi-guide-info">
                <span class="st-wi-guide-ico"><i class="fa-solid fa-layer-group"></i></span>
                <div class="st-wi-guide-copy">
                    <strong>使用分组管理世界书</strong>
                    <span>将常用的世界书归入同一分组，方便一键全部开启或关闭</span>
                </div>
            </div>
            <div class="st-wi-guide-acts">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-group">
                    <i class="fa-solid fa-plus"></i> 新建分组并选书
                </button>
                <button type="button" class="st-icon-btn st-wi-guide-close" data-act="dismiss-group-guide" title="本次暂不提示">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>`}else t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``}}function nl(e=v()){let t=k.els?.groupBatchBar;if(!t)return;let n=k.groupSelectMode||k.draggingGroupIds.length>0;if(t.hidden=!n,!n)return;let r=k.selectedGroupIds.size,i=e.length>0&&e.every(e=>k.selectedGroupIds.has(e.id)),a=k.groupBatchColorOpen&&r>0?`<div class="st-wi-gpalette">
                   ${w.map(e=>`<button type="button" class="st-wi-gswatch" data-gbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                   <button type="button" class="st-wi-gclear-color" data-gbar-color="">清除颜色</button>
               </div>`:``;t.innerHTML=`
        ${k.draggingGroupIds.length>0?`<div class="st-wi-drop-trash" data-drop-delete-wi="groups">
                   <i class="fa-solid fa-trash-can"></i>
                   <span>拖到此处删除 ${k.draggingGroupIds.length} 个分组</span>
               </div>`:``}
        ${a}
        ${k.groupSelectMode?`<div class="st-wi-gbar-top">
                       <span>已选 <strong>${r}</strong> 个分组</span>
                       <div class="st-wi-gbar-links">
                           <button type="button" class="st-wi-link-btn" data-gbar="toggle-all">${i?`取消全选`:`全选`}</button>
                           <button type="button" class="st-wi-link-btn" data-gbar="exit">完成</button>
                       </div>
                   </div>
                   <div class="st-wi-gbar-ops">
                       <button type="button" class="st-wi-mini-btn is-on" data-gbar="open-all"${r===0?` disabled`:``} title="一键开启所选分组下的全部世界书">
                           <i class="fa-solid fa-toggle-on"></i><span>全开</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn" data-gbar="close-all"${r===0?` disabled`:``} title="一键关闭所选分组下的全部世界书">
                           <i class="fa-solid fa-toggle-off"></i><span>全关</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn${k.groupBatchColorOpen?` is-active`:``}" data-gbar="color"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn is-danger" data-gbar="delete"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-trash-can"></i><span>删组</span>
                       </button>
                   </div>`:``}`}function rl(){let e=k.els?.activeStrip;if(!e)return;let t=k.books.filter(e=>k.globalActive.has(e)),n=k.lastClosedGlobalBooks.filter(e=>k.books.includes(e)),r=v(),i=r.filter(e=>or(e).activeCount>0),a=k.hubFilter===`active`&&!k.hubGroupId,o=`
        <button type="button" class="st-wi-preset-open-btn${i.length>0?` is-on`:``}" data-act="toggle-gside" title="打开分组列表，批量开启或管理分组">
            <i class="fa-solid fa-layer-group"></i>
            <span>批量开启${r.length>0?` (${i.length}/${r.length})`:``}</span>
        </button>`;t.length===0?(e.classList.add(`is-empty`),e.innerHTML=`
            ${o}
            <button type="button" class="st-wi-active-jump${a?` is-current`:``}" data-hub-filter="active" title="查看已全局开启的世界书">
                <span class="st-wi-nav-lamp"></span>
                <span class="st-wi-active-label">未开启全局世界书</span>
                <span class="st-wi-active-hint">点击查看</span>
                <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
            </button>
            ${n.length>0?`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-undo-btn" data-act="undo-close-global">
                           <i class="fa-solid fa-rotate-left"></i> 撤销关闭（${n.length} 本）
                       </button>`:``}`):(e.classList.remove(`is-empty`),e.innerHTML=`
        ${o}
        <button type="button" class="st-wi-active-jump is-on${a?` is-current`:``}" data-hub-filter="active" title="查看已全局开启的世界书">
            <span class="st-wi-nav-lamp is-on"></span>
            <span class="st-wi-active-label">已开启 <strong>${t.length}</strong> 本<span class="st-wi-active-sub">全局世界书</span></span>
            <span class="st-wi-active-hint">${i.length>0?`含 ${i.length} 个开启分组 · `:``}点击查看</span>
            <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-clear-global-btn" data-act="close-all-global" title="关闭全部全局世界书">
            <i class="fa-solid fa-power-off"></i><span>全关</span>
        </button>`)}function il(){let e=k.els?.groupBanner;if(!e)return;if(k.hubFilter!==`group`||!k.hubGroupId){e.hidden=!0,e.innerHTML=``;return}let n=t(k.hubGroupId);if(!n){e.hidden=!0,e.innerHTML=``;return}let r=or(n);e.hidden=!1,e.innerHTML=`
        <div class="st-wi-gb-main">
            <div class="st-wi-gb-info">
                <span class="st-wi-gdot-color is-lg"${n.color?` style="background:${o(n.color)}"`:``}></span>
                <span class="st-wi-gb-name">${o(n.name)}</span>
                <span class="st-wi-gb-stat">已全局开启 <strong>${r.activeCount}</strong> / ${r.total} 本</span>
            </div>
            <div class="st-wi-gb-ops">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="pick-group-books" data-group-id="${o(n.id)}" title="从书库勾选世界书加入或移出此分组">
                    <i class="fa-solid fa-plus"></i> 添加 / 管理书目
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-open-all" data-group-id="${o(n.id)}"${r.total===0||r.status===`all`?` disabled`:``}>
                    <i class="fa-solid fa-toggle-on"></i> 本组全开
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-close-all" data-group-id="${o(n.id)}"${r.activeCount===0?` disabled`:``}>
                    <i class="fa-solid fa-toggle-off"></i> 本组全关
                </button>
                <button type="button" class="st-icon-btn" data-act="rename-group" data-group-id="${o(n.id)}" title="重命名此分组">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="st-icon-btn${k.hubGroupColorOpen?` is-active`:``}" data-act="toggle-hub-group-color" title="更改分组颜色">
                    <i class="fa-solid fa-palette"></i>
                </button>
                <button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-group" data-group-id="${o(n.id)}" title="删除此分组（不删世界书）">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        </div>
        ${k.hubGroupColorOpen?`<div class="st-wi-gb-palette">
                       ${w.map(e=>`<button type="button" class="st-wi-gswatch${n.color===e?` is-active`:``}" data-hub-group-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                       <button type="button" class="st-wi-gclear-color" data-hub-group-color="">清除颜色</button>
                   </div>`:``}`}function al(e,t,r,{maxChars:i=3}={}){let a=[];for(let e of t.slice(0,i)){let t=e.thumb||(e.ch?n(e.ch):``),r=t?`<img class="st-wi-bchar-av" src="${o(t)}" alt="" loading="lazy" decoding="async" draggable="false">`:`<i class="fa-solid fa-link"></i>`;a.push(`<button type="button" class="st-wi-bcard-char" data-char-idx="${e.idx}" title="${e.isAux?`附加世界书 · `:`角色主世界书 · `}点击查看角色「${o(e.name)}」">
                ${r}
                <span>${o(e.name)}</span>
                ${e.isAux?`<em class="st-wi-bchar-aux">辅</em>`:``}
            </button>`)}return t.length>i&&a.push(`<span class="st-wi-bcard-more">+${t.length-i}</span>`),r.chatBook&&r.chatBook===e&&a.push(`<span class="st-wi-bspecial-tag" title="当前对话绑定世界书"><i class="fa-regular fa-comments"></i> 当前对话</span>`),r.personaBook&&r.personaBook===e&&a.push(`<span class="st-wi-bspecial-tag" title="当前用户设定绑定世界书"><i class="fa-regular fa-user"></i> 用户设定</span>`),a.length===0&&a.push(`<span class="st-wi-bcard-standalone" title="未绑定到特定角色卡的独立世界书">独立世界书</span>`),a.join(``)}function ol(e,t){return t.map(t=>`<span class="st-wi-bcard-grp-wrap">
                      <button type="button" class="st-wi-bcard-grp" data-hub-group="${o(t.id)}" title="筛选分组「${o(t.name)}」">
                          <span class="st-wi-gdot-color"${t.color?` style="background:${o(t.color)}"`:``}></span>
                          <span>${o(t.name)}</span>
                      </button>
                      <button type="button" class="st-wi-bcard-grp-rm" data-act="remove-book-group" data-book="${o(e)}" data-group-id="${o(t.id)}" title="将「${o(e)}」移出分组「${o(t.name)}」">
                          <i class="fa-solid fa-xmark"></i>
                      </button>
                  </span>`).join(``)}function sl(){let e=k.els?.bookTrashDock;if(!e)return;let t=k.draggingBooks.length;if(e.hidden=t===0,t===0){e.classList.remove(`is-drop-over`);return}let n=t===1?`松手删除世界书「${k.draggingBooks[0]}」（需确认）`:`松手删除已拖动的 ${t} 本世界书（需确认）`;e.innerHTML=`
        <span class="st-wi-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-wi-trash-dock-txt">${o(n)}</span>`}function J(){let e=k.els;if(!e)return;let n=I(),r=function(){let e=g();return{chatBook:String(e?.chatMetadata?.world_info??``).trim(),personaBook:String(e?.powerUserSettings?.persona_description_lorebook??``).trim()}}(),i=v(),a=un(i),s=sr({boundMap:n,groups:i,bookGroupsMap:a}),c=Number(s.hiddenBoundCount)||0,l=k.hubFilter===`group`?t(k.hubGroupId):null,u=k.bookView===`list`,d={all:`全部世界书`,active:`已全局开启`,bound:`角色已绑定`,ungrouped:`未分组世界书`,group:l?.name??`世界书分组`};if(e.hubTitle.textContent=d[k.hubFilter]??`世界书`,e.hubCount.textContent=c>0?`${s.length} 本（已隐藏 ${c} 本角色绑定）`:`${s.length} 本`,e.bookSortSelect&&(e.bookSortSelect.value=k.bookSort),e.hideBoundBtn){let t=k.hubFilter===`bound`;e.hideBoundBtn.classList.toggle(`is-active`,k.hideBound&&!t),e.hideBoundBtn.disabled=t,e.hideBoundBtn.title=t?`当前正在查看「角色已绑定」视图`:k.hideBound?`已隐藏绑定角色卡的世界书，点击显示全部`:`隐藏已绑定角色卡的世界书，仅显示独立世界书`;let n=k.hideBound&&!t&&c>0?`<em class="st-wi-hb-cnt">${c}</em>`:``;e.hideBoundBtn.innerHTML=`<i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>${n}`}for(let t of e.bookViewBtns??[])t.classList.toggle(`is-active`,t.dataset.wiView===k.bookView);if(e.studio.classList.toggle(`is-wi-book-selecting`,k.bookSelectMode),e.bookGrid.dataset.bookView=k.bookView,e.bookSelectBtn&&(e.bookSelectBtn.classList.toggle(`is-active`,k.bookSelectMode),e.bookSelectBtn.innerHTML=k.bookSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),il(),rl(),s.length===0){let t=k.hubFilter===`group`&&!!l&&!k.bookQuery.trim(),n=c>0&&k.hideBound&&k.hubFilter!==`bound`,r=k.books.length===0?`还没有世界书`:n?`当前视图的 ${c} 本世界书均已绑定角色卡`:k.hubFilter===`active`?`当前没有全局开启的世界书`:t?`分组「${l.name}」还没有世界书`:`没有匹配的世界书`,i=k.books.length===0?`点击右上角「新建」或「导入」添加世界书。`:n?`你已开启「隐藏角色绑定」，关闭该筛选即可查看这些角色绑定世界书。`:t?`点击下方按钮从书库选择世界书加入此分组。`:`换个搜索词，或在左侧切换其他分组查看。`,a=t?`<button type="button" class="st-btn st-btn-primary st-wi-empty-cta" data-act="pick-group-books" data-group-id="${o(l.id)}">
                   <i class="fa-solid fa-plus"></i> 从书库选择世界书加入「${o(l.name)}」
               </button>`:n?`<button type="button" class="st-btn st-btn-ghost st-wi-empty-cta" data-act="toggle-hide-bound">
                     <i class="fa-solid fa-eye"></i> 显示已绑定角色的世界书
                 </button>`:``;e.bookGrid.innerHTML=`
            <div class="st-wi-hub-empty">
                <i class="fa-solid fa-book-atlas"></i>
                <div class="st-wi-hub-empty-t">${r}</div>
                <div class="st-wi-hub-empty-d">${i}</div>
                ${a}
            </div>`}else u?e.bookGrid.innerHTML=s.map(e=>{let t=k.globalActive.has(e),i=k.bookSelectMode&&k.selectedBooks.has(e),s=a.get(e)??[],c=n.get(e)??[],u=ol(e,s),d=al(e,c,r,{maxChars:2}),f=k.hubFilter===`group`&&!!l;return`
                    <article class="st-wi-bcard is-list-row${t?` is-global-on`:``}${i?` is-selected`:``}" data-book="${o(e)}" draggable="true">
                        <span class="st-wi-chkbox st-wi-bchk${i?` is-checked`:``}" aria-hidden="true">${i?`<i class="fa-solid fa-check"></i>`:``}</span>
                        <span class="st-wi-bcard-lamp${t?` is-on`:``}" title="${t?`全局已开启`:`未全局开启`}"></span>
                        <div class="st-wi-brow-main">
                            <div class="st-wi-bcard-title" title="${o(e)}">${o(e)}</div>
                            <div class="st-wi-brow-meta">
                                ${d}
                                ${u}
                            </div>
                        </div>
                        <div class="st-wi-brow-right">
                            <button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${o(e)}" title="管理本书所属分组">
                                <i class="fa-solid fa-folder-plus"></i><span>分组</span>
                            </button>
                            ${f?`<button type="button" class="st-icon-btn" data-act="remove-book-group" data-book="${o(e)}" data-group-id="${o(l.id)}" title="移出当前分组「${o(l.name)}」">
                                           <i class="fa-solid fa-folder-minus"></i>
                                       </button>`:``}
                            <label class="st-wi-switch st-wi-bcard-sw" title="${t?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                                <input type="checkbox" data-act="toggle-global-chk" data-book="${o(e)}"${t?` checked`:``}>
                                <span></span>
                            </label>
                            <button type="button" class="st-icon-btn" data-act="export-one-book" data-book="${o(e)}" title="导出 JSON">
                                <i class="fa-solid fa-download"></i>
                            </button>
                            <button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-one-book" data-book="${o(e)}" title="删除此世界书（需确认）">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    </article>`}).join(``):e.bookGrid.innerHTML=s.map(e=>{let t=k.globalActive.has(e),i=k.bookSelectMode&&k.selectedBooks.has(e),s=a.get(e)??[],c=n.get(e)??[],u=ol(e,s),d=al(e,c,r,{maxChars:3}),f=k.hubFilter===`group`&&!!l;return`
                    <article class="st-wi-bcard${t?` is-global-on`:``}${i?` is-selected`:``}" data-book="${o(e)}" draggable="true">
                        <div class="st-wi-bcard-top">
                            <span class="st-wi-chkbox st-wi-bchk${i?` is-checked`:``}" aria-hidden="true">${i?`<i class="fa-solid fa-check"></i>`:``}</span>
                            <span class="st-wi-bcard-lamp${t?` is-on`:``}" title="${t?`全局已开启`:`未全局开启`}"></span>
                            <div class="st-wi-bcard-title" title="${o(e)}">${o(e)}</div>
                            <label class="st-wi-switch st-wi-bcard-sw" title="${t?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                                <input type="checkbox" data-act="toggle-global-chk" data-book="${o(e)}"${t?` checked`:``}>
                                <span></span>
                            </label>
                        </div>

                        <div class="st-wi-bcard-binds" aria-label="关联角色与来源">
                            ${d}
                        </div>

                        <div class="st-wi-bcard-tags">
                            ${u}
                            <button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${o(e)}" title="管理本书所属分组">
                                <i class="fa-solid fa-plus"></i> 分组
                            </button>
                        </div>

                        <div class="st-wi-bcard-foot">
                            <span class="st-wi-bcard-hint">${t?`已全局开启 · `:``}点击编辑条目</span>
                            <div class="st-wi-bcard-ops">
                                ${f?`<button type="button" class="st-icon-btn" data-act="remove-book-group" data-book="${o(e)}" data-group-id="${o(l.id)}" title="移出当前分组「${o(l.name)}」">
                                               <i class="fa-solid fa-folder-minus"></i>
                                           </button>`:``}
                                <button type="button" class="st-icon-btn" data-act="export-one-book" data-book="${o(e)}" title="导出 JSON">
                                    <i class="fa-solid fa-download"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-one-book" data-book="${o(e)}" title="删除此世界书（需确认）">
                                    <i class="fa-regular fa-trash-can"></i>
                                </button>
                            </div>
                        </div>
                    </article>`}).join(``);cl(s)}function cl(e=sr()){sl();let t=k.els?.bookBatchBar;if(!t)return;let n=k.bookSelectMode;if(t.hidden=!n,!n)return;let r=[...k.selectedBooks].filter(e=>k.books.includes(e)).length,i=e.length>0&&e.every(e=>k.selectedBooks.has(e)),a=k.hubFilter===`group`&&!!k.hubGroupId;t.innerHTML=`
        <div class="st-wi-bbar-left">
            <span class="st-wi-bbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${r}</strong> 本
            </span>
            <button type="button" class="st-wi-link-btn" data-bbar="select-all">${i?`取消全选`:`全选(${e.length})`}</button>
            <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            ${r>0?`<button type="button" class="st-wi-link-btn" data-bbar="clear">清空</button>`:``}
            <span class="st-wi-bbar-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动世界书到左侧分组、已开启列表或上方删除区</span>
        </div>
        <div class="st-wi-bbar-ops">
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-on"${r===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-on"></i><span>批量开启</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-off"${r===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-off"></i><span>批量关闭</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="groups"${r===0?` disabled`:``}>
                <i class="fa-solid fa-folder-tree"></i><span>分组</span>
            </button>
            ${a?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="remove-cur-group"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-folder-minus"></i><span>移出本组</span>
                       </button>`:``}
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="export"${r===0?` disabled`:``}>
                <i class="fa-solid fa-download"></i><span>导出</span>
            </button>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-bbar="delete"${r===0?` disabled`:``}>
                <i class="fa-solid fa-trash-can"></i><span>删除${r>0?`(${r})`:``}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs" data-bbar="exit">完成</button>
        </div>`}function Y(){q(),J()}function X(){let e=k.els?.edBanner;if(!e)return;let t=k.selectedBook,n=!!t&&k.globalActive.has(t),r=F().length,i=t?y(t):[],a=t?I().get(t)??[]:[];e.innerHTML=`
        <div class="st-wi-edb-left">
            <button type="button" class="st-btn st-btn-ghost st-wi-back-btn" data-act="back-hub" title="返回世界书书库与分组管理">
                <i class="fa-solid fa-arrow-left"></i>
                <span>世界书书库</span>
            </button>
            <span class="st-wi-edb-sep" aria-hidden="true"></span>
            <span class="st-wi-edb-title" title="${o(t)}">${o(t||`未选择世界书`)}</span>
            <span class="st-wi-edb-cnt">${r} 条</span>
            ${t?`<label class="st-wi-edb-global${n?` is-on`:``}" title="${n?`当前已全局开启，点击关闭`:`点击全局开启此世界书`}">
                           <input type="checkbox" data-act="toggle-global-chk" data-book="${o(t)}"${n?` checked`:``}>
                           <span class="st-wi-edb-gdot"></span>
                           <span>${n?`全局已开`:`未开启`}</span>
                       </label>`:``}
        </div>
        <div class="st-wi-edb-mid">
            ${i.map(e=>`<span class="st-wi-edb-grp">
                              <span class="st-wi-gdot-color"${e.color?` style="background:${o(e.color)}"`:``}></span>
                              <span>${o(e.name)}</span>
                          </span>`).join(``)}
            ${t?`<button type="button" class="st-wi-bcard-addgrp" data-act="assign-book-groups" data-book="${o(t)}" title="管理此世界书的分组">
                           <i class="fa-solid fa-folder-plus"></i> 分组
                       </button>`:``}
            ${a.slice(0,3).map(e=>`<button type="button" class="st-wi-bound-chip" data-char-idx="${e.idx}" title="查看关联角色">
                              <i class="fa-solid fa-link"></i> ${o(e.name)}
                          </button>`).join(``)}
        </div>
        <div class="st-wi-edb-ops">
            ${t?`<button type="button" class="st-icon-btn" data-act="refresh-book" title="重新加载当前世界书"><i class="fa-solid fa-arrows-rotate"></i></button>
                       <button type="button" class="st-icon-btn" data-act="rename-book" title="重命名此世界书"><i class="fa-solid fa-pen"></i></button>
                       <button type="button" class="st-icon-btn" data-act="dup-book" title="复制整本世界书"><i class="fa-regular fa-clone"></i></button>
                       <button type="button" class="st-icon-btn" data-act="export-book" title="导出 JSON"><i class="fa-solid fa-download"></i></button>
                       <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-book" title="删除此世界书（需确认）"><i class="fa-regular fa-trash-can"></i></button>
                       <span class="st-wi-ed-div" aria-hidden="true"></span>`:``}
            <button type="button" class="st-btn st-btn-ghost st-wi-close-btn" data-act="close-studio" title="退出世界书">
                <i class="fa-solid fa-xmark"></i><span>关闭</span>
            </button>
        </div>`,k.els?.edMobTitle&&(k.els.edMobTitle.textContent=t||`世界书`)}function ll(e){let t=k.els?.entryList;if(!t||e==null)return null;let n=Number(e);return Number.isFinite(n)?t.querySelector(`.st-wi-eitem[data-uid="${n}"]`):null}function ul(){k.entryMeasureRaf&&(window.cancelAnimationFrame(k.entryMeasureRaf),k.entryMeasureRaf=0)}function dl(){let e=k.els;if(!e?.collapseGroupsBtn||!e.entryList)return;if(!S().wiGroupByPos){e.collapseGroupsBtn.hidden=!0;return}let t=[...e.entryList.querySelectorAll(`.st-wi-group`)];if(t.length<=1){e.collapseGroupsBtn.hidden=!0;return}let n=t.every(e=>e.classList.contains(`is-collapsed`));e.collapseGroupsBtn.hidden=!1,e.collapseGroupsBtn.title=n?`展开全部位置分组`:`折叠全部位置分组`,e.collapseGroupsBtn.innerHTML=n?`<i class="fa-solid fa-angles-down"></i>`:`<i class="fa-solid fa-angles-up"></i>`}function eu(){k.entryMeasureRaf=0;let e=k.els?.entryList;if(!e||!e.isConnected||e.clientHeight<=0)return;let t=e.getBoundingClientRect();if(t.height<=0||t.width<=0)return;let n=null;if(e.scrollTop<=4&&(n=e.querySelector(`.st-wi-group:not(.is-collapsed) .st-wi-eitem, :scope > .st-wi-eitem`)),!n)for(let r of e.querySelectorAll(`.st-wi-eitem`)){if(r.closest(`.st-wi-group.is-collapsed`))continue;let e=r.getBoundingClientRect();if(e.height>0&&e.bottom>t.top&&e.top<t.bottom){n=r;break}}if(!n)return;let r=getComputedStyle(n),i=(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),a=(parseFloat(r.borderTopWidth)||0)+(parseFloat(r.borderBottomWidth)||0),o=n.getBoundingClientRect().height-i-a;if(Number.isFinite(o)&&o>=20&&o<=180){let t=Math.round(o*100)/100;Math.abs(t-k.entryMeasuredContentH)>=.5&&(k.entryMeasuredContentH=t,e.style.setProperty(`--st-wi-eitem-ch`,`${t}px`))}}function tu(e){let t=k.els?.entryList;if(!t)return null;let n=e==null?null:Number(e),r=n!==null&&Number.isFinite(n);for(let e of t.querySelectorAll(`.st-wi-eitem.is-active`))r&&Number(e.dataset.uid)===n||e.classList.remove(`is-active`);if(!r)return null;let i=ll(n);return i?(i.classList.add(`is-active`),i):(Z(),ll(n))}function nu(e){let t=ll(e);if(!t)return;let n=t.closest(`.st-wi-group.is-collapsed`);if(n){let e=n.dataset.wiGroup;e&&k.collapsedGroups.delete(e),n.classList.remove(`is-collapsed`),dl()}t.scrollIntoView?.({block:`nearest`,behavior:`auto`})}function ru(e){if(!e)return()=>{};let t=t=>{if(!(k.layer===`editor`&&window.innerWidth>ce&&k.els?.entryList?.isConnected)||k.entrySelectMode||k.entryDragCleanup||k.delModalOpen||k.groupModalOpen||k.transferModalOpen||k.applyOrderModalOpen||document.querySelector(`dialog[open], .popup[open]`))return;let n=t.target;if(n instanceof HTMLElement&&n.closest(`input, textarea, select, [contenteditable="true"]`)||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||t.key!==`ArrowDown`&&t.key!==`ArrowUp`)return;let r=[...e.querySelectorAll(`.st-wi-eitem`)].filter(e=>!e.closest(`.st-wi-group.is-collapsed`));if(r.length===0)return;t.preventDefault();let i=r.findIndex(e=>Number(e.dataset.uid)===k.selectedUid),a;a=i<0?t.key===`ArrowDown`?0:r.length-1:t.key===`ArrowDown`?Math.min(r.length-1,i+1):Math.max(0,i-1);let o=Number(r[a]?.dataset.uid);Number.isFinite(o)&&o!==k.selectedUid&&(k.selectedUid=o,k.contentExpanded=er(),tu(o),nu(o),Q(),k.mobEdPane=`editor`,z())};return e.addEventListener(`keydown`,t),()=>{e.removeEventListener(`keydown`,t)}}function iu(){let e=k.els;if(e){if(e.studio.classList.toggle(`is-wi-entry-selecting`,k.entrySelectMode),e.entrySelectBtn&&(e.entrySelectBtn.classList.toggle(`is-active`,k.entrySelectMode),e.entrySelectBtn.innerHTML=k.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),e.entryList)for(let t of e.entryList.querySelectorAll(`.st-wi-eitem`)){let e=Number(t.dataset.uid),n=k.entrySelectMode&&k.selectedEntryUids.has(e);if(n!==t.classList.contains(`is-selected`)){t.classList.toggle(`is-selected`,n);let e=t.querySelector(`.st-wi-echk`);e&&(e.classList.toggle(`is-checked`,n),e.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}}lu(k.entrySelectMode?L():[])}}function au(e,t){if(!t)return e.map(e=>Number(e.uid));let n=new Map;for(let t of e){let e=an(t);n.has(e.key)||n.set(e.key,{...e,items:[]}),n.get(e.key).items.push(t)}let r=[...n.values()].sort((e,t)=>e.rank-t.rank),i=[];for(let e of r)for(let t of e.items)i.push(Number(t.uid));return i}function ou(e,{sortId:t=`priority`}={}){let n=Number(e.uid),r=(e.key??[]).filter(Boolean).slice(0,3),i=String(e.content??``).length,a=M(e.probability,100),s=e.useProbability!==!1&&a<100||t===`prob_asc`||t===`prob_desc`,c=t===`uid_asc`||t===`uid_desc`;return`
                <span class="st-wi-epos">${o(lt(e))}</span>
                ${s?`<span class="st-wi-emeta" title="触发概率">${a}%</span>`:``}
                ${c?`<span class="st-wi-emeta" title="条目 UID">UID ${n}</span>`:``}
                <span class="st-wi-elen">${i}字</span>
                ${r.length>0?`<span class="st-wi-ekey-inline">${o(r.join(` · `))}</span>`:``}`}function su(e){let t=k.els;if(!t?.entryList||!k.selectedBook||k.loadingBook)return!1;let n=Number(e),r=Number.isFinite(n)?k.bookData?.entries?.[n]:null;if(!r)return Z(),!1;let i=ll(n),a=S(),o=nt.some(e=>e.id===a.wiSort)?a.wiSort:`priority`,s=!!a.wiGroupByPos,c=o===`custom`,l=F(),u=L(),d=au(u,s),f=[...t.entryList.querySelectorAll(`.st-wi-eitem`)],p=d.indexOf(n);if(!i||p<0||f.length!==d.length||s&&(i.closest(`.st-wi-group`)?.dataset.wiGroup??``)!==an(r).key)return Z(),!1;let m=f.indexOf(i);if(m!==p)return Z(),!1;let h=m>0?Number(f[m-1].dataset.uid):null,g=m<f.length-1?Number(f[m+1].dataset.uid):null,_=p>0?d[p-1]:null,v=p<d.length-1?d[p+1]:null;if(h!==_||g!==v)return Z(),!1;let y=n===k.selectedUid,b=k.entrySelectMode&&k.selectedEntryUids.has(n),x=tn(r),C=M(r.order,100),w=`${x.label}${r.disable?`（未开启）`:``} · 点击切换触发方式`,ee=c?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;i.classList.toggle(`is-active`,y),i.classList.toggle(`is-selected`,b),i.classList.toggle(`is-disabled`,!!r.disable);let T=i.querySelector(`.st-wi-echk`);T&&(T.classList.toggle(`is-checked`,b),T.innerHTML=b?`<i class="fa-solid fa-check"></i>`:``);let E=i.querySelector(`.st-wi-edrag`);E&&(E.classList.toggle(`is-prominent`,c),E.title=ee);let te=i.querySelector(`.st-wi-lamp-btn`);if(te){te.title=w;let e=te.querySelector(`.st-wi-lamp`);e&&(e.className=`st-wi-lamp ${x.lampClass}`)}let ne=i.querySelector(`.st-wi-ename`);ne&&(ne.textContent=ct(r));let re=i.querySelector(`.st-wi-eorder`);re&&(re.title=`顺序 (Order) #${C}`,re.textContent=`#${C}`);let ie=i.querySelector(`input[data-act="toggle-entry"]`);if(ie){let e=!r.disable;ie.checked!==e&&(ie.checked=e);let t=ie.closest(`.st-wi-switch`);t&&(t.title=r.disable?`点击开启`:`点击关闭`)}let ae=i.querySelector(`.st-wi-eitem-sub`);return ae&&(ae.innerHTML=ou(r,{sortId:o})),t.entryCount&&(t.entryCount.textContent=`${u.length} / ${l.length}`),!0}function cu(e,{sortId:t=`priority`,isCustomSort:n=!1}={}){let r=Number(e.uid),i=r===k.selectedUid,a=k.entrySelectMode&&k.selectedEntryUids.has(r),s=tn(e),c=M(e.order,100),l=`${s.label}${e.disable?`（未开启）`:``} · 点击切换触发方式`,u=n?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;return`
        <div class="st-wi-eitem${i?` is-active`:``}${a?` is-selected`:``}${e.disable?` is-disabled`:``}" data-uid="${r}">
            <div class="st-wi-eitem-top">
                <span class="st-wi-chkbox st-wi-echk${a?` is-checked`:``}" aria-hidden="true">${a?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-wi-edrag${n?` is-prominent`:``}" title="${u}" aria-label="拖动排序"><i class="fa-solid fa-grip-vertical"></i></span>
                <button type="button" class="st-wi-lamp-btn" data-act="cycle-entry-strategy" data-uid="${r}" title="${l}">
                    <span class="st-wi-lamp ${s.lampClass}"></span>
                </button>
                <span class="st-wi-ename">${o(ct(e))}</span>
                <span class="st-wi-eorder" title="顺序 (Order) #${c}">#${c}</span>
                <label class="st-wi-switch" title="${e.disable?`点击开启`:`点击关闭`}">
                    <input type="checkbox" data-act="toggle-entry" data-uid="${r}"${e.disable?``:` checked`}>
                    <span></span>
                </label>
            </div>
            <div class="st-wi-eitem-sub">${ou(e,{sortId:t})}
            </div>
        </div>`}function lu(e){let t=k.els?.entryBatchBar;if(!t||(t.hidden=!k.entrySelectMode,!k.entrySelectMode))return;let n=k.selectedEntryUids.size,r=e.map(e=>Number(e.uid)),i=r.length>0&&r.every(e=>k.selectedEntryUids.has(e));t.innerHTML=`
        ${k.entryBatchPosOpen&&n>0?`<div class="st-wi-ebpos-panel">
                   <div class="st-wi-ebpos-grid">
                       <label>
                           <span>注入位置</span>
                           <select class="st-wi-ebpos-pos">
                               <option value="">不修改</option>
                               ${le.map(e=>`<option value="${e.value}">${e.label}</option>`).join(``)}
                           </select>
                       </label>
                       <label>
                           <span>深度 (@D)</span>
                           <input type="number" min="0" class="st-wi-ebpos-depth" placeholder="不修改">
                       </label>
                       <label>
                           <span>角色</span>
                           <select class="st-wi-ebpos-role">
                               <option value="">不修改</option>
                               ${ue.map(e=>`<option value="${e.value}">${e.short}</option>`).join(``)}
                           </select>
                       </label>
                       <label>
                           <span>顺序</span>
                           <input type="number" class="st-wi-ebpos-order" placeholder="不修改">
                       </label>
                   </div>
                   <div class="st-wi-ebpos-acts">
                       <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ebar="close-pos">取消</button>
                       <button type="button" class="st-btn st-btn-primary st-btn-xs" data-ebar="apply-pos">应用到 ${n} 条</button>
                   </div>
               </div>`:``}
        <div class="st-wi-ebar-top">
            <span>已选 <strong>${n}</strong> 条</span>
            <div class="st-wi-gbar-links">
                <button type="button" class="st-wi-link-btn" data-ebar="select-all">${i?`取消全选`:`全选(${r.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-ebar="invert">反选</button>
                <button type="button" class="st-wi-link-btn" data-ebar="exit">完成</button>
            </div>
        </div>
        <div class="st-wi-ebar-ops">
            <button type="button" class="st-wi-mini-btn is-on" data-ebar="enable"${n===0?` disabled`:``}>开启</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="disable"${n===0?` disabled`:``}>关闭</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="constant"${n===0?` disabled`:``} title="设为蓝灯常驻"><i class="st-wi-lamp is-blue"></i>蓝灯</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="keyword"${n===0?` disabled`:``} title="设为绿灯关键词"><i class="st-wi-lamp is-green"></i>绿灯</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="vectorized"${n===0?` disabled`:``} title="设为紫灯向量化"><i class="st-wi-lamp is-purple"></i>紫灯</button>
            <button type="button" class="st-wi-mini-btn${k.entryBatchPosOpen?` is-active`:``}" data-ebar="pos"${n===0?` disabled`:``}>位置/深度</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="copy-to-book"${n===0?` disabled`:``} title="复制到其他世界书">复制到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="move-to-book"${n===0?` disabled`:``} title="移动到其他世界书">移动到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="duplicate"${n===0?` disabled`:``} title="在本书内复制">复制</button>
            <button type="button" class="st-wi-mini-btn is-danger" data-ebar="delete"${n===0?` disabled`:``}>删除</button>
        </div>`}function uu(e){let t=k.els?.sortSelect;if(!t)return;let n=e?`组内 · `:``;for(let e of t.options){let t=nt.find(t=>t.id===e.value);if(t){let r=`${n}${t.label}`;e.textContent!==r&&(e.textContent=r)}}t.title=e?`排序仅作用于各位置分组内部`:`条目排序方式`}function Z({resetScroll:e=!1}={}){let t=k.els;if(!t)return;let n=e?0:t.entryList.scrollTop,r=S(),i=nt.some(e=>e.id===r.wiSort)?r.wiSort:`priority`,a=!!r.wiGroupByPos,s=i===`custom`;uu(a),t.sortSelect.value=i,t.groupToggle.classList.toggle(`is-active`,a),t.groupToggle.title=a?`当前按注入位置分组，点击切换为列表显示`:`按注入位置分组显示`,t.studio.classList.toggle(`is-wi-entry-selecting`,k.entrySelectMode),t.studio.classList.toggle(`is-wi-custom-sort`,s),t.entrySelectBtn&&(t.entrySelectBtn.classList.toggle(`is-active`,k.entrySelectMode),t.entrySelectBtn.innerHTML=k.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`);for(let e of t.filterBtns)e.classList.toggle(`is-active`,e.dataset.ef===k.entryFilter);if(!k.selectedBook){t.entryCount.textContent=``,t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=`<div class="st-wi-empty-sm">返回书库选择一本世界书</div>`,t.entryList.scrollTop=0,lu([]);return}if(k.loadingBook){t.entryCount.textContent=``,t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=`<div class="st-wi-empty-sm"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载条目…</div>`,t.entryList.scrollTop=0,lu([]);return}let c=F(),l=L();if(t.entryCount.textContent=`${l.length} / ${c.length}`,l.length===0){t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=`<div class="st-wi-empty-sm">${c.length===0?`这本世界书还是空的，点上方「+ 新增」创建条目`:`没有符合当前筛选条件的条目`}</div>`,t.entryList.scrollTop=0,lu([]);return}let u={sortId:i,isCustomSort:s};if(!a)t.collapseGroupsBtn&&(t.collapseGroupsBtn.hidden=!0),t.entryList.innerHTML=l.map(e=>cu(e,u)).join(``);else{let e=new Map;for(let t of l){let n=an(t);e.has(n.key)||e.set(n.key,{...n,items:[]}),e.get(n.key).items.push(t)}let n=[...e.values()].sort((e,t)=>e.rank-t.rank);t.entryList.innerHTML=n.map(e=>`
                    <div class="st-wi-group${k.collapsedGroups.has(e.key)?` is-collapsed`:``}" data-wi-group="${o(e.key)}">
                        <button type="button" class="st-wi-group-head" data-group-key="${o(e.key)}">
                            <i class="fa-solid fa-chevron-down"></i>
                            <span class="st-wi-group-name">${o(e.label)}</span>
                            <span class="st-wi-group-cnt">${e.items.length}</span>
                        </button>
                        <div class="st-wi-group-body">
                            ${e.items.map(e=>cu(e,u)).join(``)}
                        </div>
                    </div>`).join(``),dl()}if(e)t.entryList.scrollTop=0;else if(n>0){let e=Math.max(0,t.entryList.scrollHeight-t.entryList.clientHeight);t.entryList.scrollTop=Math.min(n,e)}k.entryMeasuredContentH>0||k.entryMeasureRaf||(k.entryMeasureRaf=window.requestAnimationFrame(eu)),lu(l)}function Q(){let e=k.els?.editor;if(!e)return;if(!k.selectedBook){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-solid fa-book-atlas"></i><p>请先选择一本世界书</p></div>`;return}let t=k.selectedUid===null?null:k.bookData?.entries?.[k.selectedUid];if(!t){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-regular fa-file-lines"></i><p>在左侧选择一条设定，或点击「+ 新增」创建条目</p></div>`;return}let n=en(t),r=!t.disable,i=Number(t.position??0),a=String(t.content??``),s=e=>e==null?`null`:e?`true`:`false`,c=!!t.delayUntilRecursion;e.innerHTML=`
        <div class="st-wi-ed-top">
            <input type="text" class="st-wi-title-in" data-field="comment" value="${o(t.comment??``)}" placeholder="条目名称 / 备注…">
            <span class="st-wi-uid-pill" title="条目唯一编号 (UID)">UID #${t.uid}</span>
            <label class="st-wi-ed-enable${r?` is-on`:``}" title="${r?`当前已开启，点击关闭`:`当前未开启，点击开启`}">
                <input type="checkbox" data-act="toggle-entry" data-uid="${t.uid}"${r?` checked`:``}>
                <span class="st-wi-ed-edot"></span>
                <span>${r?`已开启`:`未开启`}</span>
            </label>
            <div class="st-seg st-wi-mode-seg" role="group" aria-label="触发策略">
                <button type="button" data-strategy="normal"${n===`normal`?` class="is-active"`:``} title="绿灯 · 关键词触发"><i class="st-wi-lamp is-green"></i>关键词</button>
                <button type="button" data-strategy="constant"${n===`constant`?` class="is-active"`:``} title="蓝灯 · 常驻激活"><i class="st-wi-lamp is-blue"></i>常驻</button>
                <button type="button" data-strategy="vectorized"${n===`vectorized`?` class="is-active"`:``} title="紫灯 · 向量检索触发"><i class="st-wi-lamp is-purple"></i>向量</button>
            </div>
            <div class="st-wi-ed-ops">
                <span class="st-wi-save-status" data-state="${k.saveStatus}">已保存</span>
                <button type="button" class="st-icon-btn" data-act="copy-entry-to-book" title="复制到其他世界书"><i class="fa-solid fa-file-export"></i></button>
                <button type="button" class="st-icon-btn" data-act="move-entry-to-book" title="移动到其他世界书"><i class="fa-solid fa-right-from-bracket"></i></button>
                <button type="button" class="st-icon-btn" data-act="dup-entry" title="在本书内复制条目"><i class="fa-regular fa-copy"></i></button>
                <button type="button" class="st-icon-btn st-wi-del-btn" data-act="del-entry" title="删除此条目（需确认）"><i class="fa-regular fa-trash-can"></i></button>
            </div>
        </div>

        <div class="st-wi-ed-scroll">
            <div class="st-wi-card st-wi-cfg-card">
                <div class="st-wi-grid-2">
                    <label class="st-wi-field">
                        <span>主关键词（逗号分隔）</span>
                        <input type="text" data-field="key" value="${o((t.key??[]).join(`, `))}" placeholder="例如：克鲁克森林, 艾尔哈特, 魔法">
                    </label>
                    <div class="st-wi-field">
                        <span>次关键词与匹配逻辑</span>
                        <div class="st-wi-key2-row">
                            <input type="text" data-field="keysecondary" value="${o((t.keysecondary??[]).join(`, `))}" placeholder="可选次关键词…">
                            <select data-field="selectiveLogic">
                                ${de.map(e=>`<option value="${e.value}"${Number(t.selectiveLogic??0)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                            </select>
                        </div>
                    </div>
                </div>

                <div class="st-wi-props-grid">
                    <label class="st-wi-field">
                        <span>注入位置</span>
                        <select data-field="position">
                            ${le.map(e=>`<option value="${e.value}"${i===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                        </select>
                    </label>
                    <label class="st-wi-field">
                        <span>顺序 (Order)</span>
                        <input type="number" data-field="order" value="${M(t.order,100)}">
                    </label>
                    ${i===7?`<label class="st-wi-field st-wi-outlet-field">
                                   <span>Outlet 出口名称（{{outlet::名称}}）</span>
                                   <input type="text" data-field="outletName" value="${o(t.outletName??``)}" placeholder="输入 Outlet 名称…">
                               </label>`:`<label class="st-wi-field${i===4?``:` is-dim`}">
                                   <span>深度 (@D)</span>
                                   <input type="number" min="0" data-field="depth" value="${M(t.depth,4)}"${i===4?``:` disabled`}>
                               </label>
                               <label class="st-wi-field${i===4?``:` is-dim`}">
                                   <span>注入角色</span>
                                   <select data-field="role"${i===4?``:` disabled`}>
                                       ${ue.map(e=>`<option value="${e.value}"${Number(t.role??0)===e.value?` selected`:``}>${e.short}</option>`).join(``)}
                                   </select>
                               </label>`}
                    <label class="st-wi-field">
                        <span>概率 (%)</span>
                        <input type="number" min="0" max="100" data-field="probability" value="${M(t.probability,100)}">
                    </label>
                </div>

                <details class="st-wi-adv">
                    <summary><i class="fa-solid fa-sliders"></i> 高级触发参数（分组 / 黏性 / 冷却 / 延迟 / 递归等）</summary>
                    <div class="st-wi-adv-body">
                        <div class="st-wi-props-grid">
                            <label class="st-wi-field">
                                <span>互斥分组 (Group)</span>
                                <input type="text" data-field="group" value="${o(t.group??``)}" placeholder="互斥分组名">
                            </label>
                            <label class="st-wi-field">
                                <span>分组权重</span>
                                <input type="number" min="1" max="10000" data-field="groupWeight" value="${t.groupWeight??``}" placeholder="100">
                            </label>
                            <label class="st-wi-field">
                                <span>黏性 (Sticky)</span>
                                <input type="number" min="0" data-field="sticky" value="${t.sticky??``}" placeholder="0">
                            </label>
                            <label class="st-wi-field">
                                <span>冷却 (Cooldown)</span>
                                <input type="number" min="0" data-field="cooldown" value="${t.cooldown??``}" placeholder="0">
                            </label>
                            <label class="st-wi-field">
                                <span>延迟 (Delay)</span>
                                <input type="number" min="0" data-field="delay" value="${t.delay??``}" placeholder="0">
                            </label>
                        </div>
                        <div class="st-wi-props-grid st-wi-props-grid-4">
                            <label class="st-wi-field">
                                <span>扫描深度</span>
                                <input type="number" min="0" data-field="scanDepth" value="${t.scanDepth??``}" placeholder="跟随全局">
                            </label>
                            <label class="st-wi-field">
                                <span>区分大小写</span>
                                <select data-triflag="caseSensitive">
                                    ${et.map(e=>`<option value="${e.value}"${s(t.caseSensitive)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>全词匹配</span>
                                <select data-triflag="matchWholeWords">
                                    ${et.map(e=>`<option value="${e.value}"${s(t.matchWholeWords)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>分组评分</span>
                                <select data-triflag="useGroupScoring">
                                    ${et.map(e=>`<option value="${e.value}"${s(t.useGroupScoring)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                        </div>
                        <div class="st-wi-flags">
                            <label class="st-wi-chk"><input type="checkbox" data-flag="useProbability"${t.useProbability===!1?``:` checked`}><span>启用概率</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="ignoreBudget"${t.ignoreBudget?` checked`:``}><span>忽略 Token 预算</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="groupOverride"${t.groupOverride?` checked`:``}><span>分组优先</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="excludeRecursion"${t.excludeRecursion?` checked`:``}><span>不可被递归触发</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="preventRecursion"${t.preventRecursion?` checked`:``}><span>禁止触发递归</span></label>
                            <label class="st-wi-chk"><input type="checkbox" data-flag="delayUntilRecursion"${c?` checked`:``}><span>延迟至递归触发</span></label>
                        </div>
                    </div>
                </details>
            </div>

            <div class="st-wi-card st-wi-content-card">
                <div class="st-wi-content-head">
                    <span class="st-wi-content-title"><i class="fa-regular fa-file-lines"></i> 设定正文内容</span>
                    <div class="st-wi-content-tools">
                        <span class="st-wi-content-stat">${a.length} 字 · 约 ${tr(a)} Tokens</span>
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-expand" hidden></button>
                    </div>
                </div>
                <div class="st-wi-content-wrap">
                    <textarea class="st-wi-textarea" data-field="content" placeholder="在此编写该条目的世界观、人物设定或剧情规则…">${o(a)}</textarea>
                    <div class="st-wi-expand-bar" hidden>
                        <button type="button" class="st-btn st-btn-primary st-wi-expand-pill" data-act="expand-content">
                            <i class="fa-solid fa-angles-down"></i>
                            <span>展开全文（共 ${a.length} 字 · 约 ${tr(a)} Tokens）</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>`,requestAnimationFrame(()=>el()),a.trim()?ir(t.uid,a,{immediate:!0}):rr()}function $(){k.els&&(k.layer===`hub`?Y():(X(),Z()))}function du(e,{cssVar:t,prefKey:n,min:r,max:i,getAnchorLeft:a}){if(!e)return;let o=e=>{let n=Math.max(r,Math.min(i,Math.round(e)));return k.els?.studio&&k.els.studio.style.setProperty(t,`${n}px`),n};o(S()[n]),e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(t.pointerId);let r=a(),i=S()[n],s=e=>{i=o(e.clientX-r)},c=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),x(n,i)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)})}function ed(){let e=k.draggingBooks.length>0,t=k.draggingGroupIds.length>0;k.draggingBooks=[],k.draggingGroupIds=[],document.body.classList.remove(`st-dragging-wi-book`,`st-dragging-wi-group`),k.els?.studio?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`)),e?(q(),cl()):t&&nl()}async function td(){k.els&&(await cr(),$(),k.groupModalOpen&&W(),k.transferModalOpen&&rc())}async function nd(e,{bookName:n=``,onOpenLegacy:r,onClose:i,onOpenBatchImport:a,onOpenCharDetail:o}={}){id(),k.host=e,k.onOpenLegacy=r??null,k.onClose=i??null,k.onOpenBatchImport=a??null,k.onOpenCharDetail=o??null;let s=S();k.bookSort=s.wiBookSort||`name_asc`,k.bookView=s.wiBookView===`list`?`list`:`grid`,k.hideBound=!!s.wiHideBound,k.layer=`hub`,k.mobEdPane=`entries`,e.innerHTML=`
        <div class="st-wi-studio" data-layer="hub" data-mob-ed-pane="entries">
            <!-- ==================== 第一层：世界书书库与分组管理 ==================== -->
            <div class="st-wi-hub">
                <div class="st-wi-gveil" aria-hidden="true"></div>
                <aside class="st-wi-gcol" aria-label="世界书分组">
                    <div class="st-wi-col-head">
                        <span class="st-wi-col-title">世界书</span>
                        <button type="button" class="st-icon-btn st-wi-gcol-close" data-act="close-gside" title="收起分组栏">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div class="st-wi-gcol-scroll"></div>
                    <div class="st-wi-gcol-batch-bar" hidden></div>
                    <div class="st-wi-col-foot">
                        <button type="button" class="st-btn st-btn-ghost st-wi-legacy-btn" data-act="legacy-wi">
                            <i class="fa-solid fa-sliders"></i> 全局扫描设置
                        </button>
                    </div>
                    <div class="st-col-resizer st-wi-resizer-books" title="拖动调整分组栏宽度" aria-hidden="true"><span></span></div>
                </aside>

                <section class="st-wi-hub-main">
                    <header class="st-wi-hub-head">
                        <div class="st-wi-hub-heading">
                            <button type="button" class="st-wi-mob-gbtn" data-act="toggle-gside" title="打开世界书分组与分类侧栏">
                                <i class="fa-solid fa-layer-group"></i>
                                <span>分组</span>
                                <em class="st-wi-mob-gcnt" hidden>0</em>
                            </button>
                            <h2 class="st-wi-hub-title">全部世界书</h2>
                            <span class="st-wi-hub-count"></span>
                            <button type="button" class="st-wi-select-btn" data-act="toggle-book-select" title="多选世界书">
                                <i class="fa-regular fa-square-check"></i><span>多选</span>
                            </button>
                        </div>

                        <div class="st-wi-hub-tools-wrap">
                            <input type="search" class="st-wi-book-search" placeholder="搜索世界书、分组或角色…" autocomplete="off" spellcheck="false">
                            <div class="st-wi-hub-tools">
                                <button type="button" class="st-wi-filter-pill st-wi-hidebound-btn" data-act="toggle-hide-bound" title="隐藏已绑定角色卡的世界书，仅显示独立世界书">
                                    <i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>
                                </button>
                                <div class="st-wi-view-seg" role="group" aria-label="世界书展示模式">
                                    <button type="button" data-wi-view="grid" title="卡片网格"><i class="fa-solid fa-table-cells-large"></i></button>
                                    <button type="button" data-wi-view="list" title="紧凑列表"><i class="fa-solid fa-bars-staggered"></i></button>
                                </div>
                                <select class="st-wi-book-sort" title="世界书排序">
                                    ${tt.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-new-btn" data-act="new-book" title="新建世界书">
                                    <i class="fa-solid fa-plus"></i><span>新建</span>
                                </button>
                                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="import-book" title="批量导入世界书">
                                    <i class="fa-solid fa-file-arrow-up"></i><span>导入</span>
                                </button>
                                <button type="button" class="st-btn st-btn-ghost st-wi-close-btn" data-act="close-studio" title="退出世界书">
                                    <i class="fa-solid fa-xmark"></i><span>关闭</span>
                                </button>
                            </div>
                        </div>
                    </header>

                    <div class="st-wi-mob-chips" aria-label="分类快捷切换"></div>
                    <div class="st-wi-preset-bar" hidden></div>
                    <div class="st-wi-group-banner" hidden></div>
                    <div class="st-wi-active-strip" aria-label="正在打开的全局世界书"></div>
                    <div class="st-wi-book-batch-bar" hidden></div>
                    <div class="st-wi-trash-dock" data-drop-delete-wi="books" hidden></div>

                    <div class="st-wi-hub-scroll">
                        <div class="st-wi-book-grid" data-book-view="grid"></div>
                    </div>
                </section>
            </div>

            <!-- ==================== 第二层：条目选择（左）+ 条目编辑（右） ==================== -->
            <div class="st-wi-editor-layer">
                <header class="st-wi-ed-banner"></header>

                <nav class="st-wi-ed-mob-bar" aria-label="世界书导航">
                    <button type="button" class="st-btn st-btn-ghost st-wi-mob-back" data-act="back-hub">
                        <i class="fa-solid fa-arrow-left"></i> 书库
                    </button>
                    <div class="st-wi-mob-tabs">
                        <button type="button" class="st-wi-mob-tab is-active" data-ed-mob-pane="entries">条目</button>
                        <button type="button" class="st-wi-mob-tab" data-ed-mob-pane="editor">编辑</button>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-wi-mob-close" data-act="close-studio">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </nav>

                <div class="st-wi-ed-split">
                    <section class="st-wi-col-entries">
                        <div class="st-wi-col-head">
                            <div class="st-wi-cur-book">
                                <span class="st-wi-cur-book-title">条目总览</span>
                                <span class="st-wi-entry-count"></span>
                            </div>
                            <div class="st-wi-book-actions">
                                <button type="button" class="st-icon-btn st-wi-etool-btn" data-act="backfill-memos" title="用主关键词自动补全空标题">
                                    <i class="fa-solid fa-notes-medical"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-etool-btn" data-act="apply-order" title="应用当前排序为顺序 (Order)">
                                    <i class="fa-solid fa-arrow-down-9-1"></i>
                                </button>
                                <button type="button" class="st-wi-head-pill st-wi-eselect-btn" data-act="toggle-entry-select" title="多选条目">
                                    <i class="fa-regular fa-square-check"></i><span>多选</span>
                                </button>
                                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="new-entry">
                                    <i class="fa-solid fa-plus"></i> 新增
                                </button>
                            </div>
                        </div>

                        <div class="st-wi-entry-tools">
                            <input type="search" class="st-wi-entry-search" placeholder="搜索标题、关键词、正文或 UID…" autocomplete="off" spellcheck="false">
                            <div class="st-wi-sort-row">
                                <select class="st-wi-pos-sel" title="按注入位置/深度筛选">
                                    ${rt.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <select class="st-wi-sort-sel" title="条目排序方式">
                                    ${nt.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <button type="button" class="st-icon-btn st-wi-grp-btn" data-act="toggle-group" title="按注入位置分组显示">
                                    <i class="fa-solid fa-layer-group"></i>
                                </button>
                                <button type="button" class="st-icon-btn st-wi-grp-all-btn" data-act="toggle-all-groups" title="折叠全部位置分组" hidden>
                                    <i class="fa-solid fa-angles-up"></i>
                                </button>
                            </div>
                            <div class="st-wi-filters">
                                <button type="button" data-ef="all" class="is-active">全部</button>
                                <button type="button" data-ef="enabled">开启</button>
                                <button type="button" data-ef="constant">蓝灯</button>
                                <button type="button" data-ef="keyword">绿灯</button>
                                <button type="button" data-ef="vectorized">紫灯</button>
                                <button type="button" data-ef="disabled">未开</button>
                            </div>
                        </div>

                        <div class="st-wi-entry-list" tabindex="-1"></div>
                        <div class="st-wi-entry-batch-bar" hidden></div>
                        <div class="st-col-resizer st-wi-resizer-entries" title="拖动调整条目列宽度" aria-hidden="true"><span></span></div>
                    </section>

                    <section class="st-wi-col-editor">
                        <div class="st-wi-ed-wrap"></div>
                    </section>
                </div>
            </div>
        </div>`;let u=e.querySelector(`.st-wi-studio`),d=u.querySelector(`.st-wi-gcol`),p=u.querySelector(`.st-wi-col-entries`);k.unbindSwipe?.(),k.unbindSwipe=C(u,{maxWidth:768,isOpen:()=>!!k.els?.studio?.classList.contains(`is-gside-open`),canOpen:()=>k.layer===`hub`&&!document.querySelector(`#st-wi-group-modal.is-open, #st-wi-transfer-modal.is-open, #st-wi-apply-order-modal.is-open, #st-wi-del-modal.is-open`),canClose:()=>k.layer===`hub`,onOpen:()=>B(!0),onClose:()=>B(!1)}),k.els={studio:u,gcol:d,gveil:u.querySelector(`.st-wi-gveil`),groupScroll:u.querySelector(`.st-wi-gcol-scroll`),groupBatchBar:u.querySelector(`.st-wi-gcol-batch-bar`),hubTitle:u.querySelector(`.st-wi-hub-title`),hubCount:u.querySelector(`.st-wi-hub-count`),bookSelectBtn:u.querySelector(`.st-wi-select-btn`),bookSearch:u.querySelector(`.st-wi-book-search`),hideBoundBtn:u.querySelector(`.st-wi-hidebound-btn`),bookViewBtns:[...u.querySelectorAll(`[data-wi-view]`)],bookSortSelect:u.querySelector(`.st-wi-book-sort`),mobGbtnCnt:u.querySelector(`.st-wi-mob-gcnt`),mobChips:u.querySelector(`.st-wi-mob-chips`),presetBar:u.querySelector(`.st-wi-preset-bar`),groupBanner:u.querySelector(`.st-wi-group-banner`),activeStrip:u.querySelector(`.st-wi-active-strip`),bookGrid:u.querySelector(`.st-wi-book-grid`),bookBatchBar:u.querySelector(`.st-wi-book-batch-bar`),bookTrashDock:u.querySelector(`.st-wi-trash-dock`),edBanner:u.querySelector(`.st-wi-ed-banner`),edMobBack:u.querySelector(`.st-wi-mob-back`),edMobTabs:[...u.querySelectorAll(`[data-ed-mob-pane]`)],entrySelectBtn:u.querySelector(`.st-wi-eselect-btn`),entryCount:u.querySelector(`.st-wi-entry-count`),entrySearch:u.querySelector(`.st-wi-entry-search`),posSelect:u.querySelector(`.st-wi-pos-sel`),sortSelect:u.querySelector(`.st-wi-sort-sel`),groupToggle:u.querySelector(`.st-wi-grp-btn`),collapseGroupsBtn:u.querySelector(`.st-wi-grp-all-btn`),filterBtns:[...u.querySelectorAll(`[data-ef]`)],entryList:u.querySelector(`.st-wi-entry-list`),entryBatchBar:u.querySelector(`.st-wi-entry-batch-bar`),editor:u.querySelector(`.st-wi-ed-wrap`)},du(u.querySelector(`.st-wi-resizer-books`),{cssVar:`--st-wi-books-w`,prefKey:`wiBooksWidth`,min:184,max:360,getAnchorLeft:()=>d.getBoundingClientRect().left}),du(u.querySelector(`.st-wi-resizer-entries`),{cssVar:`--st-wi-entries-w`,prefKey:`wiEntriesWidth`,min:220,max:500,getAnchorLeft:()=>p.getBoundingClientRect().left});let m=u.querySelector(`.st-wi-col-editor`);if(m&&typeof ResizeObserver==`function`){let e=0;k.editorResizeObserver?.disconnect(),k.editorResizeObserver=new ResizeObserver(t=>{let n=Math.round(t[0]?.contentRect?.width??0);n>0&&n!==e&&(e=n,el())}),k.editorResizeObserver.observe(m)}at(k.els.bookGrid,{selector:`.st-wi-bcard`,ignoreSelector:`button, input, label, a`,onTrigger:e=>{let t=e.dataset.book;t&&(k.suppressBookClickUntil=Date.now()+550,k.bookSelectMode?es(t):lo(t))}}),at(k.els.groupScroll,{selector:`.st-wi-gitem`,ignoreSelector:`button, input, label`,onTrigger:e=>{let t=e.dataset.hubGroup;t&&(k.suppressGroupClickUntil=Date.now()+550,k.groupSelectMode?rs(t):ts(t))}}),at(k.els.entryList,{selector:`.st-wi-eitem`,ignoreSelector:`button, input, label, .st-wi-edrag`,onTrigger:e=>{let t=Number(e.dataset.uid);Number.isFinite(t)&&(k.suppressEntryClickUntil=Date.now()+550,k.entrySelectMode?os(t):is(t))}}),dc(k.els.entryList),k.entryListKeyCleanup=ru(k.els.entryList),k.els.bookGrid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-wi-bchar-av`)&&(t.style.display=`none`)},!0),k.els.bookSearch.addEventListener(`input`,()=>{k.bookQuery=k.els.bookSearch.value,window.clearTimeout(k.bookSearchTimer),k.bookQuery.trim()?k.bookSearchTimer=window.setTimeout(()=>{k.bookSearchTimer=0,J()},se):(k.bookSearchTimer=0,J())}),k.els.bookSortSelect.addEventListener(`change`,()=>{k.bookSort=k.els.bookSortSelect.value,x(`wiBookSort`,k.bookSort),J()}),k.els.entrySearch.addEventListener(`input`,()=>{k.entryQuery=k.els.entrySearch.value,window.clearTimeout(k.entrySearchTimer),k.entryQuery.trim()?k.entrySearchTimer=window.setTimeout(()=>{k.entrySearchTimer=0,Z({resetScroll:!0})},se):(k.entrySearchTimer=0,Z({resetScroll:!0}))}),k.els.posSelect.addEventListener(`change`,()=>{k.posFilter=k.els.posSelect.value,Z({resetScroll:!0})}),k.els.sortSelect.addEventListener(`change`,()=>{x(`wiSort`,k.els.sortSelect.value),Z({resetScroll:!0})}),k.els.gveil?.addEventListener(`click`,()=>B(!1)),k.els.bookGrid.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-bcard`);if(!t||e.target.closest(`button, input, label`)){e.preventDefault();return}let n=t.dataset.book;if(!n){e.preventDefault();return}let r=k.bookSelectMode&&k.selectedBooks.has(n)?[...k.selectedBooks]:[n];if(k.draggingBooks=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-wi-books`,JSON.stringify(r)),r.length>1)){let t=it(`正在拖动 ${r.length} 本世界书`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);k.els.bookGrid.querySelectorAll(`.st-wi-bcard`).forEach(e=>{i.has(e.dataset.book)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-book`),requestAnimationFrame(()=>{k.draggingBooks.length!==0&&(q(),cl())})}),k.els.groupScroll.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-gitem`);if(!t||e.target.closest(`button`)){e.preventDefault();return}let n=t.dataset.hubGroup;if(!n){e.preventDefault();return}let r=k.groupSelectMode&&k.selectedGroupIds.has(n)?[...k.selectedGroupIds]:[n];if(k.draggingGroupIds=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`application/x-st-wi-groups`,JSON.stringify(r)),r.length>1)){let t=it(`正在拖动 ${r.length} 个分组`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);k.els.groupScroll.querySelectorAll(`.st-wi-gitem`).forEach(e=>{i.has(e.dataset.hubGroup)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-group`),requestAnimationFrame(()=>{k.draggingGroupIds.length!==0&&nl()})}),k.winDragEndHandler=()=>ed(),u.addEventListener(`dragend`,k.winDragEndHandler),window.addEventListener(`dragend`,k.winDragEndHandler);let g=e=>{if(k.draggingBooks.length>0)return[...k.draggingBooks];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-books`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},_=e=>{if(k.draggingGroupIds.length>0)return[...k.draggingGroupIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-groups`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},y=`[data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global]`;d.addEventListener(`dragover`,e=>{if(k.draggingBooks.length>0||document.body.classList.contains(`st-dragging-wi-book`)){let t=e.target.closest(y);if(d.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==t&&e.classList.remove(`is-drop-over`)}),!t)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),t.classList.add(`is-drop-over`)}else if(k.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let t=e.target.closest(`[data-drop-delete-wi="groups"]`),n=e.target.closest(`[data-drop-wi-group-order]`);if(d.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.classList.add(`is-drop-over`);return}if(n&&!k.draggingGroupIds.includes(n.dataset.dropWiGroupOrder)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=n.getBoundingClientRect(),r=e.clientY>t.top+t.height/2;n.classList.add(r?`is-drop-after`:`is-drop-before`)}}}),d.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${y}, [data-drop-delete-wi="groups"], [data-drop-wi-group-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),d.addEventListener(`drop`,e=>{if(k.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let t=_(e),n=e.target.closest(`[data-drop-delete-wi="groups"]`),r=e.target.closest(`[data-drop-wi-group-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.dropWiGroupOrder;ed(),n?ca(t):a&&!t.includes(a)&&(c(t,a,i?`after`:`before`),q());return}let n=e.target.closest(y);if(!n)return;let r=g(e);if(r.length===0)return;if(e.preventDefault(),e.stopPropagation(),ed(),n.dataset.dropWiGlobal){R(r,!0).then(e=>{e>0&&j(`success`,`已全局开启 ${e} 本世界书`)});return}if(n.dataset.dropWiCreateGroup){oa({attachBooks:r});return}let i=n.dataset.dropWiGroup;if(i){let e=t(i),n=h(i,r);n>0?j(`success`,`已将 ${n} 本世界书加入分组「${e?.name??``}」`):j(`info`,`所选世界书均已在分组「${e?.name??``}」中`),Y()}}),k.els.bookTrashDock?.addEventListener(`dragover`,e=>{(k.draggingBooks.length!==0||document.body.classList.contains(`st-dragging-wi-book`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),k.els.bookTrashDock.classList.add(`is-drop-over`))}),k.els.bookTrashDock?.addEventListener(`dragleave`,e=>{k.els.bookTrashDock.contains(e.relatedTarget)||k.els.bookTrashDock.classList.remove(`is-drop-over`)}),k.els.bookTrashDock?.addEventListener(`drop`,e=>{let t=g(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),ed(),ui(t))}),u.addEventListener(`click`,e=>{let n=e.target.closest(`[data-hub-group-color]`);if(n&&k.hubGroupId){ee([k.hubGroupId],n.dataset.hubGroupColor||``),k.hubGroupColorOpen=!1,j(`success`,`分组颜色已更新`),Y();return}let r=e.target.closest(`[data-gbar-color]`);if(r){let e=[...k.selectedGroupIds];if(e.length>0){let t=ee(e,r.dataset.gbarColor||``);k.groupBatchColorOpen=!1,t>0&&j(`success`,`已更新 ${t} 个分组颜色`),Y()}return}let i=e.target.closest(`[data-gbar]`)?.dataset.gbar;if(i){if(i===`exit`)return ns();if(i===`toggle-all`){let e=v();if(e.length>0&&e.every(e=>k.selectedGroupIds.has(e.id)))k.selectedGroupIds.clear();else for(let t of e)k.selectedGroupIds.add(t.id);q();return}if(i===`color`){k.groupBatchColorOpen=!k.groupBatchColorOpen,nl();return}let e=[...k.selectedGroupIds];if(e.length===0)return;if(i===`open-all`||i===`close-all`){let t=v().filter(t=>e.includes(t.id)).flatMap(e=>ar(e)),n=i===`open-all`;R(t,n).then(e=>{e>0&&j(`success`,n?`已开启所选分组共 ${e} 本世界书`:`已关闭所选分组共 ${e} 本世界书`)});return}if(i===`delete`){ca(e);return}}let a=e.target.closest(`[data-bbar]`)?.dataset.bbar;if(a){if(a===`exit`)return uo();if(a===`clear`){k.selectedBooks.clear(),J();return}if(a===`select-all`){let e=sr();if(e.length>0&&e.every(e=>k.selectedBooks.has(e)))for(let t of e)k.selectedBooks.delete(t);else for(let t of e)k.selectedBooks.add(t);J();return}if(a===`invert`){for(let e of sr())k.selectedBooks.has(e)?k.selectedBooks.delete(e):k.selectedBooks.add(e);J();return}let e=[...k.selectedBooks].filter(e=>k.books.includes(e));if(e.length===0)return;if(a===`global-on`){R(e,!0).then(e=>{e>0&&j(`success`,`已批量开启 ${e} 本全局世界书`)});return}if(a===`global-off`){R(e,!1).then(e=>{e>0&&j(`success`,`已批量关闭 ${e} 本全局世界书`)});return}if(a===`groups`)return ss(e);if(a===`remove-cur-group`){if(k.hubFilter===`group`&&k.hubGroupId){let n=t(k.hubGroupId),r=f(k.hubGroupId,e);r>0&&j(`success`,`已将 ${r} 本世界书移出分组「${n?.name??``}」`),Y()}return}if(a===`export`)return void li(e);if(a===`delete`)return void ui(e)}let o=e.target.closest(`[data-ebar]`)?.dataset.ebar;if(o){if(o===`exit`)return as();if(o===`select-all`){let e=L().map(e=>Number(e.uid));if(e.length>0&&e.every(e=>k.selectedEntryUids.has(e)))for(let t of e)k.selectedEntryUids.delete(t);else for(let t of e)k.selectedEntryUids.add(t);iu();return}if(o===`invert`){for(let e of L()){let t=Number(e.uid);k.selectedEntryUids.has(t)?k.selectedEntryUids.delete(t):k.selectedEntryUids.add(t)}iu();return}if(o===`pos`){k.entryBatchPosOpen=!k.entryBatchPosOpen,lu(L());return}if(o===`close-pos`){k.entryBatchPosOpen=!1,lu(L());return}if(o===`apply-pos`){let e=k.els.entryBatchBar,t=e.querySelector(`.st-wi-ebpos-pos`)?.value??``,n=e.querySelector(`.st-wi-ebpos-depth`)?.value??``,r=e.querySelector(`.st-wi-ebpos-role`)?.value??``,i=e.querySelector(`.st-wi-ebpos-order`)?.value??``;oo({position:t===``?null:Number(t),depth:n===``?null:Number(n),role:r===``?null:Number(r),order:i===``?null:Number(i)});return}if([`enable`,`disable`,`constant`,`keyword`,`vectorized`].includes(o)){ao(o);return}if(o===`copy-to-book`)return tc(`copy`,[...k.selectedEntryUids]);if(o===`move-to-book`)return tc(`move`,[...k.selectedEntryUids]);if(o===`duplicate`)return void so();if(o===`delete`)return void co()}let s=e.target.closest(`[data-act]`);if(s){let n=s.dataset.act;if(n===`toggle-global-chk`||n===`toggle-entry`)return;if(n===`toggle-global`){e.stopPropagation(),ur(s.dataset.book);return}if(n===`toggle-group-global`){e.stopPropagation(),dr(s.dataset.groupId);return}if(n===`group-open-all`){e.stopPropagation(),dr(s.dataset.groupId,!0);return}if(n===`group-close-all`){e.stopPropagation(),dr(s.dataset.groupId,!1);return}if(n===`close-all-global`)return void ei();if(n===`undo-close-global`)return void ti();if(n===`open-book`)return void ii(s.dataset.book);if(n===`back-entries`)return ni(`entries`);if(n===`back-hub`)return void ri();if(n===`close-studio`)return void k.onClose?.();if(n===`toggle-gside`){B(!u.classList.contains(`is-gside-open`));return}if(n===`close-gside`)return B(!1);if(n===`toggle-book-select`){k.bookSelectMode?uo():lo();return}if(n===`toggle-group-select`){k.groupSelectMode?ns():ts();return}if(n===`toggle-entry-select`){k.entrySelectMode?as():is();return}if(n===`new-group`)return void oa();if(n===`dismiss-group-guide`){k.groupGuideDismissed=!0,tl();return}if(n===`pick-group-books`){e.stopPropagation(),cs(s.dataset.groupId);return}if(n===`toggle-hide-bound`){k.hideBound=!k.hideBound,x(`wiHideBound`,k.hideBound),J();return}if(n===`remove-book-group`){e.stopPropagation();let n=s.dataset.book,r=s.dataset.groupId;if(n&&r){let e=t(r);f(r,[n])>0&&j(`success`,`已将「${n}」移出分组「${e?.name??``}」`),Y()}return}if(n===`rename-group`)return void sa(s.dataset.groupId);if(n===`delete-group`)return void ca([s.dataset.groupId]);if(n===`toggle-hub-group-color`){k.hubGroupColorOpen=!k.hubGroupColorOpen,il();return}if(n===`assign-book-groups`){e.stopPropagation(),ss([s.dataset.book]);return}if(n===`export-one-book`){e.stopPropagation(),li([s.dataset.book]);return}if(n===`delete-one-book`){e.stopPropagation(),ui([s.dataset.book]);return}if(n===`toggle-group`){x(`wiGroupByPos`,!S().wiGroupByPos),Z();return}if(n===`toggle-all-groups`){let e=[...k.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]];if(e.length===0)return;let t=e.map(e=>e.dataset.wiGroup).filter(Boolean),n=t.length>0&&t.every(e=>k.collapsedGroups.has(e));for(let t of e){let e=t.dataset.wiGroup;e&&(n?(k.collapsedGroups.delete(e),t.classList.remove(`is-collapsed`)):(k.collapsedGroups.add(e),t.classList.add(`is-collapsed`)))}dl();return}if(n===`backfill-memos`)return void eo();if(n===`apply-order`)return oc();if(n===`refresh-book`)return void da();if(n===`rename-book`)return void la();if(n===`dup-book`)return void ua();if(n===`cycle-entry-strategy`){e.stopPropagation();let t=Number(s.dataset.uid),n=k.bookData?.entries?.[t];if(!n)return;let r=[`normal`,`constant`,`vectorized`],i=en(n),a=r[(r.indexOf(i)+1)%r.length];rn(k.bookData,n,a),su(t),t===k.selectedUid&&Q(),ai();return}if(n===`expand-content`){k.contentExpanded=!0,el();return}if(n===`toggle-expand`){k.contentExpanded=!k.contentExpanded,el();return}if(n===`new-book`)return void ci();if(n===`import-book`)return void k.onOpenBatchImport?.();if(n===`legacy-wi`)return void k.onOpenLegacy?.();if(n===`new-entry`)return void no();if(n===`export-book`)return void li([k.selectedBook]);if(n===`del-book`)return void ui([k.selectedBook]);if(n===`copy-entry-to-book`)return tc(`copy`,[k.selectedUid]);if(n===`move-entry-to-book`)return tc(`move`,[k.selectedUid]);if(n===`dup-entry`)return void ro();if(n===`del-entry`)return void io()}let c=e.target.closest(`[data-wi-view]`);if(c){let e=c.dataset.wiView===`list`?`list`:`grid`;k.bookView!==e&&(k.bookView=e,x(`wiBookView`,e),J());return}let l=e.target.closest(`[data-char-idx]`);if(l){e.stopPropagation(),k.bookSelectMode||k.onOpenCharDetail?.(Number(l.dataset.charIdx));return}let d=e.target.closest(`[data-hub-filter]`);if(d){k.hubFilter=d.dataset.hubFilter,k.hubGroupId=null,k.hubGroupColorOpen=!1,B(!1),Y();return}let p=e.target.closest(`[data-hub-group]`);if(p){let t=p.dataset.hubGroup;if(p.classList.contains(`st-wi-gitem`)){if(Date.now()<k.suppressGroupClickUntil)return;if(k.groupSelectMode){rs(t,{shiftKey:e.shiftKey});return}}e.stopPropagation(),k.hubFilter=`group`,k.hubGroupId=t,k.hubGroupColorOpen=!1,B(!1),Y();return}let m=e.target.closest(`.st-wi-bcard`);if(m&&!e.target.closest(`.st-wi-bcard-sw, button`)){if(Date.now()<k.suppressBookClickUntil){e.preventDefault();return}let t=m.dataset.book;if(!t)return;if(k.bookSelectMode){es(t,{shiftKey:e.shiftKey});return}ii(t);return}let h=e.target.closest(`[data-ed-mob-pane]`);if(h){k.mobEdPane=h.dataset.edMobPane,z();return}let g=e.target.closest(`[data-group-key]`);if(g){let e=g.dataset.groupKey,t=!k.collapsedGroups.has(e);t?k.collapsedGroups.add(e):k.collapsedGroups.delete(e);let n=g.closest(`.st-wi-group`);n?(n.classList.toggle(`is-collapsed`,t),dl()):Z();return}let _=e.target.closest(`[data-ef]`);if(_){k.entryFilter=_.dataset.ef,Z({resetScroll:!0});return}let y=e.target.closest(`.st-wi-eitem`);if(y&&!e.target.closest(`.st-wi-switch, .st-wi-edrag, .st-wi-lamp-btn`)){if(Date.now()<k.suppressEntryClickUntil){e.preventDefault();return}let t=Number(y.dataset.uid);if(!Number.isFinite(t))return;if(k.entrySelectMode){os(t,{shiftKey:e.shiftKey});return}let n=window.innerWidth>ce;if(n&&k.els.entryList?.focus?.({preventScroll:!0}),t===k.selectedUid&&n){tu(t);return}k.selectedUid=t,k.contentExpanded=er(),tu(t),Q(),k.mobEdPane=`editor`,z();return}let b=e.target.closest(`[data-strategy]`);if(b&&k.selectedUid!==null){let e=k.bookData?.entries?.[k.selectedUid];if(!e)return;rn(k.bookData,e,b.dataset.strategy),su(e.uid),Q(),ai()}}),u.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLElement))return;if(t.dataset.act===`toggle-global-chk`){e.stopPropagation();let n=t.dataset.book;n&&R([n],!!t.checked,{silentToast:!0});return}if(t.dataset.act===`toggle-entry`){let e=Number(t.dataset.uid),n=k.bookData?.entries?.[e];if(!n)return;n.disable=!t.checked,N(k.bookData,n.uid,`disable`,n.disable),su(e),e===k.selectedUid&&Q(),ai();return}if(k.selectedUid===null)return;let n=k.bookData?.entries?.[k.selectedUid];if(!n)return;if(t.dataset.triflag){let e=t.dataset.triflag,r=t.value,i=r===`null`?null:r===`true`;n[e]=i,N(k.bookData,n.uid,e,i),ai();return}if(t.dataset.flag){let e=t.dataset.flag;if(e===`delayUntilRecursion`){let r=t.checked?n.delayUntilRecursion||!0:!1;n.delayUntilRecursion=r,N(k.bookData,n.uid,e,r)}else{let r=!!t.checked;n[e]=r,N(k.bookData,n.uid,e,r),e===`useProbability`&&su(n.uid)}ai();return}let r=t.dataset.field;if(r&&(r===`position`||r===`role`||r===`selectiveLogic`)){let e=Number(t.value);n[r]=e,N(k.bookData,n.uid,r,e),r===`position`&&(e===4&&(n.role===null||n.role===void 0)?(n.role=0,N(k.bookData,n.uid,`role`,0)):e!==4&&(n.role=null,N(k.bookData,n.uid,`role`,null))),(r===`position`||r===`role`)&&(su(n.uid),Q()),ai()}}),u.addEventListener(`input`,e=>{let t=e.target;if(!(t instanceof HTMLElement)||k.selectedUid===null)return;let n=t.dataset.field;if(!n)return;let r=k.bookData?.entries?.[k.selectedUid];if(r){if(n===`comment`||n===`content`||n===`group`||n===`outletName`){if(r[n]=t.value,N(k.bookData,r.uid,n,r[n]),n===`comment`){let e=k.els.entryList.querySelector(`.st-wi-eitem[data-uid="${k.selectedUid}"] .st-wi-ename`);e&&(e.textContent=ct(r))}if(n===`outletName`){let e=k.els.entryList.querySelector(`.st-wi-eitem[data-uid="${k.selectedUid}"] .st-wi-epos`);e&&(e.textContent=lt(r))}if(n===`content`){let e=k.els.editor.querySelector(`.st-wi-content-stat`);e&&(e.textContent=`${t.value.length} 字 · 约 ${tr(t.value)} Tokens`),ir(k.selectedUid,t.value,{immediate:!1}),k.contentExpanded||(k.contentExpanded=!0),el()}}else if(n===`key`||n===`keysecondary`)r[n]=function(e){return String(e??``).split(/[,，\n]+/).map(e=>e.trim()).filter(Boolean)}(t.value),N(k.bookData,r.uid,n,r[n]),n===`keysecondary`&&(r.selective=r.keysecondary.length>0,N(k.bookData,r.uid,`selective`,r.selective));else if([`order`,`depth`,`probability`,`groupWeight`,`sticky`,`cooldown`,`delay`,`scanDepth`].includes(n)){let e=t.value.trim(),i=e===``?null:Number(e);n===`probability`&&i!==null&&Number.isFinite(i)&&(i=Math.min(100,Math.max(0,i))),r[n]=i,N(k.bookData,r.uid,n,i),(n===`order`||n===`depth`||n===`probability`)&&su(r.uid)}ai()}}),u.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),V())}),k.escHandler=e=>{if(e.key===`Escape`){if(k.entryDragCleanup)e.stopPropagation(),uc();else if(k.delModalOpen)e.stopPropagation(),k.delModalBusy||H();else if(k.applyOrderModalOpen)e.stopPropagation(),K();else if(k.transferModalOpen)e.stopPropagation(),k.transferBusy||G();else if(k.groupModalOpen)e.stopPropagation(),U();else if(k.layer===`editor`){if(k.entrySelectMode){e.stopPropagation(),as();return}if(window.innerWidth<=768&&k.mobEdPane===`editor`){e.stopPropagation(),ni(`entries`);return}e.stopPropagation(),ri()}else k.bookSelectMode?(e.stopPropagation(),uo()):k.groupSelectMode&&(e.stopPropagation(),ns())}},document.addEventListener(`keydown`,k.escHandler,!0),k.unsubSyncStore=l(()=>{k.els&&($(),k.groupModalOpen&&W())});let w=s.wiSort,T=!!s.wiGroupByPos,E=!!s.wiExpandContentByDefault;k.unsubPrefs=b(e=>{if(!k.els)return;let t=e.wiBookView===`list`?`list`:`grid`,n=!!e.wiHideBound,r=e.wiBookSort||`name_asc`,i=e.wiSort,a=!!e.wiGroupByPos,o=!!e.wiExpandContentByDefault;Number.isFinite(e.wiBooksWidth)&&k.els.studio.style.setProperty(`--st-wi-books-w`,`${e.wiBooksWidth}px`),Number.isFinite(e.wiEntriesWidth)&&k.els.studio.style.setProperty(`--st-wi-entries-w`,`${e.wiEntriesWidth}px`);let s=t!==k.bookView||n!==k.hideBound||r!==k.bookSort||i!==w||a!==T,c=o!==E;k.bookView=t,k.hideBound=n,k.bookSort=r,w=i,T=a,E=o,s&&$(),c&&k.layer===`editor`&&k.selectedUid!==null&&(k.contentExpanded=o,el())}),await cr(),n&&k.books.includes(n)?await ii(n):(k.layer=`hub`,z(),Y())}function rd(){return k.els?k.delModalOpen?(k.delModalBusy||H(),!0):k.applyOrderModalOpen?(K(),!0):k.transferModalOpen?(k.transferBusy||G(),!0):k.groupModalOpen?(U(),!0):k.layer===`editor`?k.entrySelectMode?(as(),!0):window.innerWidth<=768&&k.mobEdPane===`editor`?(ni(`entries`),!0):(ri(),!0):k.els.studio?.classList.contains(`is-gside-open`)?(B(!1),!0):k.bookSelectMode?(uo(),!0):k.groupSelectMode?(ns(),!0):k.hubFilter!==`all`&&(k.hubFilter=`all`,k.hubGroupId=null,k.hubGroupColorOpen=!1,Y(),!0):!1}function id(){window.clearTimeout(k.bookSearchTimer),k.bookSearchTimer=0,window.clearTimeout(k.entrySearchTimer),k.entrySearchTimer=0,ln(),rr(),ul(),k.entryListKeyCleanup?.(),k.entryListKeyCleanup=null,k.entryMeasuredContentH=0,uc(),k.saveTimer&&V(),k.escHandler&&(document.removeEventListener(`keydown`,k.escHandler,!0),k.escHandler=null),k.winDragEndHandler&&(window.removeEventListener(`dragend`,k.winDragEndHandler),k.winDragEndHandler=null),k.unsubSyncStore?.(),k.unsubSyncStore=null,k.unsubPrefs?.(),k.unsubPrefs=null,k.editorResizeObserver?.disconnect(),k.editorResizeObserver=null,k.unbindSwipe?.(),k.unbindSwipe=null,K(),k.applyOrderModalEl?.remove(),k.applyOrderModalEl=null,G(),k.transferModalEl?.remove(),k.transferModalEl=null,U(),k.groupModalEl?.remove(),k.groupModalEl=null,H(),k.delModalEl?.remove(),k.delModalEl=null,k.delModalOpen=!1,k.delModalBusy=!1,k.delModalBooks=[],ed(),k.bookSelectMode=!1,k.selectedBooks.clear(),k.groupSelectMode=!1,k.selectedGroupIds.clear(),k.entrySelectMode=!1,k.selectedEntryUids.clear(),k.host=null,k.els=null}export{ia as deleteWorldBooksSilently,oi as handleExternalWorldInfoUpdated,rd as handleWorldInfoBack,nd as mountWorldInfoView,td as refreshWorldInfoView,lr as syncNativeWorldInfoSelectUI,id as unmountWorldInfoView};