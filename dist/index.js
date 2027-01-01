const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./chunks/gl-stage.yh-54FBy.js","./chunks/fast-blur.DBUqdEx2.js"])))=>i.map(i=>d[i]);
var e=function(e,t){return new URL(e,t).href},t={},n={},r=function(e){return e.pathname.endsWith(`.css`)},i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a=function(a,o,s){let c=Promise.resolve();if(o&&o.length>0){let a,l=document.querySelector(`meta[property=csp-nonce]`),u=l?.nonce||l?.getAttribute(`nonce`);c=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(o.map(o=>{var c;o=e(o,s);let l=(c=o,import.meta.resolve?new URL(import.meta.resolve(c)):new URL(c,import.meta.url)),d=r(l);return i(t,l.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=d?a.styles:a.all,t=d?n[l.href]:void 0;if(!t&&e.has(l.href))return;let r=document.createElement(`link`);if(r.rel=d?`stylesheet`:`modulepreload`,d||(r.as=`script`),r.crossOrigin=``,r.href=l.href,u&&r.setAttribute(`nonce`,u),t&&delete n[l.href],t?.isConnected?t.replaceWith(r):document.head.appendChild(r),d)return new Promise((e,t)=>{let i=a=>{r.removeEventListener(`load`,i),r.removeEventListener(`error`,i),a.type===`error`?(n[l.href]=r,t(Error(`Unable to preload CSS for ${l}`))):e(a)};r.addEventListener(`load`,i),r.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function l(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return c.then(e=>{for(let t of e||[])t.status===`rejected`&&l(t.reason);return a().catch(l)})},o={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},s=`http://www.w3.org/1999/xhtml`;function c(e){return String(e??``).replace(/[&<>"']/g,e=>o[e])}function l(e){return typeof e==`object`&&!!e&&typeof e.nodeType==`number`}function u(e){return typeof e==`object`&&!!e&&e.nodeType===1}function d(e){return u(e)&&(e.namespaceURI===s||!e.namespaceURI)}function f(e,t){return d(e)&&e.tagName?.toUpperCase()===t}function p(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return``;let n=Date.now()-t;if(n<0)return``;let r=Math.floor(n/6e4);if(r<1)return`刚刚`;if(r<60)return`${r} 分钟前`;let i=Math.floor(r/60);if(i<24)return`${i} 小时前`;let a=Math.floor(i/24);if(a<30)return`${a} 天前`;let o=Math.floor(a/30);return o<12?`${o} 个月前`:`${Math.floor(o/12)} 年前`}function m(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function h(){return!!(globalThis.__TAURITAVERN__||globalThis.__TAURITAVERN_MAIN_READY__||globalThis.__TAURITAVERN_PANEL_RUNTIME__||document.getElementById(`tauritavern_settings_button`))}var g=new Map;function _(e){let t=String(e??``).trim();if(!t)return 0;let n=Date.now();return g.set(t,n),n}function v(e){let t=String(e??``).trim();return t&&g.get(t)||0}function y(e=m()){if(typeof e?.getRequestHeaders==`function`){let t=e.getRequestHeaders({omitContentType:!0});if(t&&typeof t==`object`){let e={...t};return delete e[`Content-Type`],delete e[`content-type`],e}}return{}}function b(e){if(!e?.avatar)return``;let t=``;try{let n=m();typeof n?.getThumbnailUrl==`function`&&(t=n.getThumbnailUrl(`avatar`,e.avatar))}catch{}t||(t=`/thumbnail?type=avatar&file=${encodeURIComponent(e.avatar)}`);let n=v(e.avatar);return n&&(t+=`${t.includes(`?`)?`&`:`?`}v=${n}`),t}function x(e){if(!e?.avatar)return``;let t=`/characters/${encodeURIComponent(e.avatar)}`,n=v(e.avatar);return n&&(t+=`?t=${n}`),t}var S=new Intl.Collator(`zh`);function C(e){return e?.fav===!0||e?.fav===`true`}function w(e=m()){let t=new Map,n=Array.isArray(e?.tags)?e.tags:[];for(let e=0;e<n.length;e++){let r=n[e];r?.id&&r?.name&&t.set(r.id,r)}return t}function T(e,t=m(),n=null){if(!e?.avatar)return[];let r=n instanceof Map?n:w(t),i=t?.tagMap?.[e.avatar];if(!Array.isArray(i)||i.length===0)return[];let a=[],o=i.length>1?new Set:null;for(let e=0;e<i.length;e++){let t=i[e];if(o){if(o.has(t))continue;o.add(t)}let n=r.get(t);n?.name&&a.push({id:n.id,name:n.name,color:n.color||``})}return a}function E(e){if(!e)return[];let t=Array.isArray(e.data?.tags)?e.data.tags:Array.isArray(e.tags)?e.tags:typeof e.data?.tags==`string`?e.data.tags.split(`,`):typeof e.tags==`string`?e.tags.split(`,`):[],n=[],r=new Set;for(let e of t){let t=String(e??``).trim(),i=t.toLowerCase();t&&!r.has(i)&&i!==`root`&&i!==`tavern`&&(r.add(i),n.push(t))}return n}function D(e){if(e==null||e===``)return 999999;let t=Number(e);return Number.isFinite(t)?t:999999}function O(e,t=m(),n=null){let r=new Map,i=new Map,a=Array.isArray(t?.tags)?t.tags:[];for(let e=0;e<a.length;e++){let t=a[e];t?.name&&(t.id&&r.set(t.id,t),i.has(t.name)||i.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:D(t.sort_order)}))}if(n instanceof Map)for(let[e,t]of n)r.has(e)||r.set(e,t);let o=Array.isArray(e)?e:[],s=t?.tagMap;if(s&&typeof s==`object`)for(let e=0;e<o.length;e++){let t=o[e];if(!t?.avatar)continue;let n=s[t.avatar];if(!Array.isArray(n)||n.length===0)continue;let a=n.length>1?new Set:null;for(let e=0;e<n.length;e++){let t=n[e];if(a){if(a.has(t))continue;a.add(t)}let o=r.get(t);if(!o?.name)continue;let s=i.get(o.name);s?(s.count+=1,!s.color&&o.color&&(s.color=o.color)):i.set(o.name,{id:o.id,name:o.name,color:o.color||``,count:1,sortOrder:999999})}}return[...i.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name))}async function k(e,{deleteChats:t=!1,onProgress:n}={}){let r=[...new Set((Array.isArray(e)?e:[]).filter(Boolean))];if(r.length===0)return{deleted:[],failed:[]};let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);let o=Array.isArray(i.characters)?i.characters:[],s=new Map;for(let e=0;e<o.length;e++){let t=o[e];t?.avatar&&s.set(t.avatar,{ch:t,idx:e})}let c=i.characterId!==void 0&&i.characterId!==null?Number(i.characterId):-1,l=Number.isInteger(c)&&c>=0?o[c]?.avatar:null;if(l&&r.includes(l))try{let e=await a(()=>import(`/script.js`),[],import.meta.url);typeof e.closeCurrentChat==`function`&&await e.closeCurrentChat()}catch(e){console.warn(`[BetterTavern UI] 删卡前静默关闭当前对话失败:`,e)}let u=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},d=[],f=[];for(let e=0;e<r.length;e++){let a=r[e],o=s.get(a)??{ch:{avatar:a,name:a},idx:-1};n?.(e,r.length,o.ch);try{let e=await fetch(`/api/characters/delete`,{method:`POST`,headers:u,body:JSON.stringify({avatar_url:a,delete_chats:!!t}),cache:`no-cache`});if(!e.ok){f.push({avatar:a,error:`请求失败（${e.status}）`});continue}d.push(a),i.tagMap&&Object.hasOwn(i.tagMap,a)&&delete i.tagMap[a];try{localStorage.removeItem(`AlertWI_${a}`),localStorage.removeItem(`AlertRegex_${a}`),localStorage.removeItem(`mediaWarningShown:${a}`)}catch{}if(i.eventSource?.emit&&i.eventTypes?.CHARACTER_DELETED)try{await i.eventSource.emit(i.eventTypes.CHARACTER_DELETED,{id:o.idx,character:o.ch})}catch{}}catch(e){f.push({avatar:a,error:e?.message||String(e)})}}if(d.length>0){try{typeof i.getCharacters==`function`?await i.getCharacters():await(await a(()=>import(`/script.js`),[],import.meta.url)).getCharacters?.()}catch(e){console.warn(`[BetterTavern UI] 删卡后刷新角色列表失败:`,e)}try{i.saveSettingsDebounced?.()}catch{}}return{deleted:d,failed:f}}function A(e){e instanceof HTMLElement&&(e.style.removeProperty(`left`),e.style.removeProperty(`right`),e.style.removeProperty(`top`),e.style.removeProperty(`bottom`),e.style.removeProperty(`transform`),e.style.removeProperty(`max-width`),e.style.removeProperty(`max-height`))}function ee(e,t,{align:n=`start`,preferSide:r=`bottom`,gap:i=6,margin:a=8,safeTop:o=8,safeBottom:s=8,maxHeight:c=420,boundsEl:l=null}={}){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let u=window.innerWidth||document.documentElement.clientWidth||390,d=window.innerHeight||document.documentElement.clientHeight||780,f=a,p=u-a,m=Math.max(a,o),h=d-Math.max(a,s);if(l instanceof HTMLElement){let e=l.getBoundingClientRect();e.width>0&&e.height>0&&(f=Math.max(f,e.left+a),p=Math.min(p,e.right-a),m=Math.max(m,e.top+a),h=Math.min(h,e.bottom-a))}let g=Math.max(120,Math.floor(p-f)),_=Math.max(120,Math.floor(h-m)),v=Math.min(c,_),y=t.getBoundingClientRect();if(y.width===0&&y.height===0)return;e.style.right=`auto`,e.style.bottom=`auto`,e.style.transform=`none`,e.style.maxWidth=`${g}px`,e.style.maxHeight=`${v}px`,e.style.left=`0px`,e.style.top=`0px`;let b=e.getBoundingClientRect(),x=b.left,S=b.top,C=Math.min(Math.ceil(b.width||0),g),w=Math.min(Math.ceil(b.height||0),v),T;T=n===`end`?y.right-C:n===`center`?y.left+(y.width-C)/2:y.left,T=Math.max(f,Math.min(p-C,T));let E=Math.max(0,h-(y.bottom+i)),D=Math.max(0,y.top-i-m),O=r===`top`?w<=D||D>=E:w>E&&D>E,k,A;if(O){k=Math.max(100,Math.min(v,Math.floor(D)));let e=Math.min(w,k);A=Math.max(m,y.top-i-e)}else k=Math.max(100,Math.min(v,Math.floor(E))),A=Math.max(m,Math.min(h-Math.min(w,k),y.bottom+i));e.style.left=`${Math.round(T-x)}px`,e.style.top=`${Math.round(A-S)}px`,e.style.maxHeight=`${k}px`}var j=`better_tavern_ui`,te=2,ne=`备份​`,re=`wig_btu_backup`;function ie(e){return e===ne}function ae(e){return!e||typeof e!=`object`?!1:e.id===`wig_btu_backup`||e.name===`备份​`}var oe=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],se=new Set;function ce(){let e=m();return typeof e?.uuidv4==`function`?`wig_${e.uuidv4().slice(0,12)}`:`wig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function le(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){let e=String(r??``).trim();e&&!t.has(e)&&(t.add(e),n.push(e))}return n}function ue(e,t=0){if(!e||typeof e!=`object`)return null;let n=String(e.name??``).trim();if(!n)return null;let r=String(e.id??``).trim()||ce(),i=String(e.color??``).trim(),a=Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t;return{id:r,name:n,color:i,books:le(e.books),sortOrder:a}}function de({createIfMissing:e=!1}={}){let t=m();if(!t)return null;if(!t.extensionSettings||typeof t.extensionSettings!=`object`){if(!e)return null;t.extensionSettings={}}let n=t.extensionSettings[j];if(!n||typeof n!=`object`){if(!e)return null;n={version:te,prefs:{},wiGroups:[],lastSession:null,updatedAt:Date.now()},t.extensionSettings[j]=n}return Array.isArray(n.wiGroups)||(n.wiGroups=[]),n}function fe(e,{notify:t=!0}={}){if(e){e.version=te,e.updatedAt=Date.now();try{m()?.saveSettingsDebounced?.()}catch{}t&&ye()}}function pe(){let e=m();return!!(e&&e.extensionSettings&&typeof e.extensionSettings==`object`)}function me(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e))if(n===`skinOptions`&&r&&typeof r==`object`&&!Array.isArray(r)){let e={};for(let[t,n]of Object.entries(r))n&&typeof n==`object`&&!Array.isArray(n)&&(e[t]={...n});t[n]=e}else t[n]=Array.isArray(r)?[...r]:r;return t}function he(){let e=de({createIfMissing:!1});return!e||!e.prefs||typeof e.prefs!=`object`||Array.isArray(e.prefs)?null:me(e.prefs)}function ge(e){let t=de({createIfMissing:!0});return t?(t.prefs=me(e),fe(t,{notify:!1}),!0):!1}function _e(){let e=de({createIfMissing:!1})?.lastSession;return!e||typeof e!=`object`||!e.avatar?null:{avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||0}}function ve(e){if(!e?.avatar)return!1;let t=de({createIfMissing:!0});if(!t)return!1;let n=t.lastSession,r={avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||Date.now()};return n&&n.avatar===r.avatar&&n.chat===r.chat&&n.name===r.name||(t.lastSession=r,fe(t,{notify:!1})),!0}function ye(){for(let e of[...se])try{e()}catch{}}function be(e){return se.add(e),()=>se.delete(e)}function xe(){let e=de({createIfMissing:!1});if(!e||!Array.isArray(e.wiGroups))return[];let t=[],n=new Set;return e.wiGroups.forEach((e,r)=>{let i=ue(e,r+1);i&&!n.has(i.id)&&(n.add(i.id),t.push(i))}),t.sort((e,t)=>e.sortOrder-t.sortOrder||e.name.localeCompare(t.name,`zh`)),t}function Se(e){return e?xe().find(t=>t.id===e)??null:null}function Ce(e,t=xe()){return e?t.filter(t=>t.books.includes(e)):[]}function we(e){let t=de({createIfMissing:!0});return t?(t.wiGroups=e.map((e,t)=>({id:e.id,name:e.name,color:e.color||``,books:le(e.books),sortOrder:Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t+1})),fe(t),!0):!1}function Te(e,{color:t=``,books:n=[]}={}){let r=String(e??``).trim();if(!r)return null;let i=xe(),a=i.find(e=>e.name.toLowerCase()===r.toLowerCase());if(a){if(n.length>0){let e=le([...a.books,...n]);e.length!==a.books.length&&(a.books=e,we(i))}return{group:a,created:!1}}let o=i.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),s=t||oe[i.length%oe.length],c={id:ce(),name:r,color:s,books:le(n),sortOrder:o+1};return i.push(c),we(i),{group:c,created:!0}}function Ee({books:e=[]}={}){let t=xe(),n=t.find(e=>ae(e));if(n){let r=!1;if(n.name!==`备份​`&&(n.name=ne,r=!0),e.length>0){let t=le([...n.books,...e]);t.length!==n.books.length&&(n.books=t,r=!0)}return r&&we(t),n}let r=t.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),i={id:re,name:ne,color:`#64748b`,books:le(e),sortOrder:r+1};return t.push(i),we(t),i}function et(e,t){let n=String(t??``).trim();if(!e||!n)return{ok:!1,reason:`empty`};let r=xe(),i=r.find(t=>t.id===e);return i?ae(i)?{ok:!1,reason:`protected`}:r.find(t=>t.id!==e&&t.name.toLowerCase()===n.toLowerCase())?{ok:!1,reason:`duplicate`}:(i.name===n||(i.name=n,we(r)),{ok:!0,group:i}):{ok:!1,reason:`missing`}}function tt(e,t){let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=xe(),i=0;for(let e of r)n.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&we(r),i}function nt(e){let t=new Set((e??[]).filter(Boolean));if(t.size===0)return 0;let n=xe(),r=n.filter(e=>ae(e)||!t.has(e.id)),i=n.length-r.length;return i>0&&we(r),i}function rt(e,t){if(!e)return 0;let n=le(t);if(n.length===0)return 0;let r=xe(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=le([...i.books,...n]);let o=i.books.length-a;return o>0&&we(r),o}function it(e,t){if(!e)return 0;let n=new Set(le(t));if(n.size===0)return 0;let r=xe(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=i.books.filter(e=>!n.has(e));let o=a-i.books.length;return o>0&&we(r),o}function at(e,t){if(!e)return!1;let n=xe(),r=n.find(t=>t.id===e);if(!r)return!1;let i=le(t);return i.length===r.books.length&&i.every((e,t)=>e===r.books[t])?!1:(r.books=i,we(n),!0)}function ot(e,{addGroupIds:t=[],removeGroupIds:n=[]}={}){let r=le(e);if(r.length===0)return!1;let i=new Set((t??[]).filter(Boolean)),a=new Set((n??[]).filter(Boolean));if(i.size===0&&a.size===0)return!1;let o=new Set(r),s=xe(),c=!1;for(let e of s)if(i.has(e.id)){let t=le([...e.books,...r]);t.length!==e.books.length&&(e.books=t,c=!0)}else if(a.has(e.id)){let t=e.books.filter(e=>!o.has(e));t.length!==e.books.length&&(e.books=t,c=!0)}return c&&we(s),c}function st(e,t){let n=String(e??``).trim(),r=String(t??``).trim();if(!n||!r||n===r)return!1;let i=xe(),a=!1;for(let e of i)e.books.includes(n)&&(e.books=le(e.books.map(e=>e===n?r:e)),a=!0);return a&&we(i),a}function ct(e){let t=new Set(le(e));if(t.size===0)return!1;let n=xe(),r=!1;for(let e of n){let n=e.books.filter(e=>!t.has(e));n.length!==e.books.length&&(e.books=n,r=!0)}return r&&we(n),r}function lt(e,t,n=`before`){let r=new Set((e??[]).filter(Boolean));if(r.size===0||!t||r.has(t))return!1;let i=xe(),a=i.filter(e=>r.has(e.id));if(a.length===0)return!1;let o=i.filter(e=>!r.has(e.id)),s=o.findIndex(e=>e.id===t);if(s<0)return!1;let c=n===`after`?s+1:s;return o.splice(c,0,...a),o.forEach((e,t)=>{e.sortOrder=t+1}),we(o),!0}var ut=new Set([`left`,`right`,`top`,`bottom`]),dt=new Set([`vertical`,`horizontal`]),ft=new Set([`top`,`middle`,`bottom`]),pt=new Set([`left`,`center`,`right`]),mt=new Set([`single`,`dual`]),ht=new Set([`top`,`bottom`,`left`,`right`]),gt=new Set([`double`,`single`,`off`]),_t=[{id:`favorites`,label:`收藏的设置`,shortLabel:`收藏`,icon:`fa-solid fa-star`},{id:`ai-config-button`,label:`AI 响应配置`,shortLabel:`预设`,icon:`fa-solid fa-sliders`},{id:`sys-settings-button`,label:`API 连接`,shortLabel:`API`,icon:`fa-solid fa-plug`},{id:`extensions-settings-button`,label:`扩展程序`,shortLabel:`扩展`,icon:`fa-solid fa-cubes`},{id:`user-settings-button`,label:`用户设置`,shortLabel:`用户设置`,icon:`fa-solid fa-user-cog`},{id:`WI-SP-button`,label:`世界书`,shortLabel:`世界书`,icon:`fa-solid fa-book-atlas`},{id:`st-ui-settings`,label:`界面设置`,shortLabel:`界面设置`,icon:`fa-solid fa-gear`},{id:`advanced-formatting-button`,label:`AI 回复格式化`,shortLabel:`格式化`,icon:`fa-solid fa-font`},{id:`backgrounds-button`,label:`背景图片`,shortLabel:`背景`,icon:`fa-solid fa-panorama`},{id:`persona-management-button`,label:`用户设定`,shortLabel:`人设`,icon:`fa-solid fa-face-smile`},{id:`rightNavHolder`,label:`角色管理`,shortLabel:`角色管理`,icon:`fa-solid fa-address-card`}],vt=new Map(_t.map(e=>[e.id,e])),yt=_t.map(e=>e.id),bt=[`advanced-formatting-button`,`backgrounds-button`,`persona-management-button`,`rightNavHolder`];function xt(e){let t=[],n=new Set;if(Array.isArray(e))for(let r of e)typeof r==`string`&&vt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));for(let e of yt)n.has(e)||(n.add(e),t.push(e));return t}function St(e){if(!Array.isArray(e))return[...bt];let t=[],n=new Set;for(let r of e)typeof r==`string`&&vt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));return t}var Ct={width:390,height:780,topInset:24,bottomInset:0,formTop:710},wt={width:960,height:600,topInset:0,bottomInset:0,sheldLeft:180,sheldRight:780,formTop:536};function M(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function Tt(e,t,n,r=`left`){let i=e===`horizontal`?`horizontal`:`vertical`,a=ft.has(t)?t:i===`horizontal`?`bottom`:`top`,o=pt.has(n)?n:r;return i===`vertical`?o===`center`&&(o=r===`right`?`right`:`left`):a===`middle`&&(a=`bottom`),{dir:i,v:a,hAlign:o}}function Et(e,t,n=8){return!e||!t?!1:e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function en({w:e,h:t,dir:n,v:r,hAlign:i,box:a}){let o=Math.max(0,a.maxX-a.minX-e),s=Math.max(0,a.maxY-a.minY-t),c=a.minX;c=n===`vertical`?i===`right`?a.maxX-e:a.minX:i===`right`?a.maxX-e:i===`center`?Math.round(a.minX+o/2):a.minX,c=M(Math.round(c),a.minX,Math.max(a.minX,a.maxX-e));let l=a.minY;return l=n===`horizontal`?r===`top`?a.minY:a.maxY-t:r===`bottom`?a.maxY-t:r===`middle`?Math.round(a.minY+s/2):a.minY,l=M(Math.round(l),a.minY,Math.max(a.minY,a.maxY-t)),{x:c,y:l,w:e,h:t,maxW:Math.max(40,a.maxX-a.minX),maxH:Math.max(60,a.maxY-a.minY)}}function tn(e){return e===`top`?0:e===`middle`?1:2}function nn(e={},t={},n={}){let r=Math.max(260,Math.round(Number(t.width)||Ct.width)),i=Math.max(320,Math.round(Number(t.height)||Ct.height)),a=M(Math.round(Number(t.topInset)||0),0,80),o=M(Math.round(Number(t.bottomInset)||0),0,64),s=Number(t.formTop),c=i-o-12,l=Number.isFinite(s)&&s>120&&s<i?Math.round(s):i-o,u=r-8,d=Math.max(12,a+10),f=Math.max(d+120,Math.min(c,l-10)),p=Math.max(160,u-8),m=Math.max(120,f-d),h={minX:8,maxX:u,minY:d,maxY:f},g=ut.has(e.mobReadTabSide)?e.mobReadTabSide:`right`,_=M(Number(e.mobReadTabOffset??50),0,100),v=_/100,y;if(g===`left`||g===`right`){let e=Math.round(d+Math.max(0,m-74)*v);y={side:g,x:g===`left`?0:r-28,y:e,w:28,h:74,offset:_}}else y={side:g,x:Math.round(8+Math.max(0,p-74)*v),y:g===`top`?a:M(Math.round(l-26),d,Math.max(d,i-26)),w:74,h:26,offset:_};let b=!!n.usePcBars,x=Tt(b?e.pcReadNavDir:e.mobReadNavDir,b?e.pcReadNavV??`bottom`:e.mobReadNavV??`bottom`,b?e.pcReadNavH:e.mobReadNavH,`right`),S=Tt(b?e.pcReadSetDir:e.mobReadSetDir,b?e.pcReadSetV??`middle`:e.mobReadSetV??`middle`,b?e.pcReadSetH:e.mobReadSetH,`right`),C=Math.max(3,Number(n.navCount)||5),w=Math.max(4,Number(n.setCount)||10),T=x.dir===`horizontal`?M(Math.round(Number(n.navW)||C*46+2),140,p):46,E=x.dir===`vertical`?M(Math.round(Number(n.navH)||C*44),110,m):46,D=S.dir===`horizontal`?M(Math.round(Number(n.setW)||w*38+2),140,p):46,O=S.dir===`vertical`?M(Math.round(Number(n.setH)||w*38+2),84,m):46,k={...x,...en({w:T,h:E,dir:x.dir,v:x.v,hAlign:x.hAlign,box:h}),natW:T,natH:E},A={...S,...en({w:D,h:O,dir:S.dir,v:S.v,hAlign:S.hAlign,box:h}),natW:D,natH:O},ee=!1,j=``;if(Et(k,A,8)){if(ee=!0,k.dir===`horizontal`&&A.dir===`horizontal`)k.v===`top`?A.y=Math.min(f-A.h,k.y+k.h+8):(A.y=Math.max(d,f-A.h),k.y=Math.max(d,A.y-k.h-8)),j=`两栏位置重叠，已自动上下错开`;else if(k.dir!==A.dir){let e=k.dir===`horizontal`?k:A,t=k.dir===`vertical`,n=t?k:A,r=t?x:S,i=e.v===`top`?{minX:8,maxX:u,minY:Math.min(f-60,e.y+e.h+8),maxY:f}:{minX:8,maxX:u,minY:d,maxY:Math.max(d+60,e.y-8)},a=Math.max(64,i.maxY-i.minY),o=Math.min(n.natH,a),s=en({w:n.w,h:o,dir:`vertical`,v:r.v,hAlign:r.hAlign,box:i});if(Object.assign(n,s,{h:o,maxH:a}),Et(k,A,8)&&!(n.x+n.w+8<=e.x)){let t=r.hAlign===`right`?8:u-n.w;Et({...n,x:t},e,8)||(n.x=t)}j=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(A.natH,136);if(m>=k.natH+8+e){if(tn(k.v)<=tn(A.v)){let t=Math.min(k.natH,Math.max(100,m-e-8)),n=Math.max(90,m-t-8),r=Math.min(A.natH,n);if(k.h=t,k.maxH=t,A.h=r,A.maxH=n,k.v===`bottom`&&A.v===`bottom`)A.y=f-r,k.y=Math.max(d,A.y-t-8);else if(k.v===`middle`&&A.v===`middle`){let e=t+8+r,n=M(Math.round(d+(m-e)/2),d,f-e);k.y=n,A.y=n+t+8}else k.v===`middle`&&A.v===`bottom`?(A.y=f-r,k.y=M(Math.round(d+(m-t)/2),d,Math.max(d,A.y-t-8))):(k.y=d,A.y=A.v===`bottom`?f-r:M(Math.round(d+(m-r)/2),Math.min(f-r,d+t+8),f-r))}else{let e=Math.min(A.natH,Math.max(110,m-k.natH-8)),t=Math.max(96,m-e-8),n=Math.min(k.natH,t);A.h=e,A.maxH=e,A.y=d,k.h=n,k.maxH=t,k.y=k.v===`bottom`?f-n:M(Math.round(d+(m-n)/2),Math.min(f-n,d+e+8),f-n)}j=`两栏位于同侧，已自动上下分段排布`}else A.x=k.hAlign===`left`?Math.min(u-A.w,k.x+k.w+8):Math.max(8,k.x-A.w-8),j=`屏幕高度有限，已自动并列错开`}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,formTop:l},safeArea:h,ear:y,nav:k,set:A,adjusted:ee,conflictNote:j}}function rn(e={},t={},n={}){let r=Math.max(640,Math.round(Number(t.width)||wt.width)),i=Math.max(400,Math.round(Number(t.height)||wt.height)),a=M(Math.round(Number(t.topInset)||0),0,80),o=M(Math.round(Number(t.bottomInset)||0),0,64),s=Math.round(r*.6),c=Number(t.sheldLeft),l=Number(t.sheldRight),u=Number.isFinite(c)?M(Math.round(c),0,r):Math.round((r-s)/2),d=Number.isFinite(l)?M(Math.round(l),u+120,r):Math.min(r,u+s),f=Number(t.formTop),p=Number.isFinite(f)&&f>140&&f<i?Math.round(f):i-o-72,m=r-12,h=Math.max(12,a+12),g=Math.max(h+140,i-o-14),_=Math.max(h+140,Math.min(g,p-10)),v=Math.max(240,m-12),y=Math.max(140,g-h),b=Tt(e.pcReadNavDir,e.pcReadNavV??`bottom`,e.pcReadNavH,`right`),x=Tt(e.pcReadSetDir,e.pcReadSetV??`middle`,e.pcReadSetH,`right`),S=Math.max(3,Number(n.navCount)||4),C=Math.max(4,Number(n.setCount)||10),w=b.dir===`horizontal`?M(Math.round(Number(n.navW)||S*46+2),140,v):46,T=b.dir===`vertical`?M(Math.round(Number(n.navH)||S*46+2),110,y):46,E=x.dir===`horizontal`?M(Math.round(Number(n.setW)||C*38+2),140,v):46,D=x.dir===`vertical`?M(Math.round(Number(n.setH)||C*38+2),96,y):46,O=(e,t,n)=>{if(e.dir===`vertical`){let r=e.hAlign===`right`?M(Math.round(d+12),12,Math.max(12,m-t)):M(Math.round(u-t-12),12,Math.max(12,m-t)),i=Math.min(n,y),a=h;return e.v===`bottom`?a=g-i:e.v===`middle`&&(a=Math.round(h+(y-i)/2)),a=M(a,h,Math.max(h,g-i)),{...e,x:r,y:a,w:t,h:i,maxW:v,maxH:y,natW:t,natH:n}}let r=Math.min(t,v),i=12;e.hAlign===`right`?i=m-r:e.hAlign===`center`&&(i=Math.round(12+(v-r)/2)),i=M(i,12,Math.max(12,m-r));let a=i<d+6&&i+r>u-6,o=e.v===`bottom`&&a?_:g,s=e.v===`top`?h:M(o-n,h,Math.max(h,o-n));return{...e,x:i,y:s,w:r,h:n,maxW:v,maxH:Math.max(60,o-h),natW:t,natH:n}},k=O(b,w,T),A=O(x,E,D),ee=!1,j=``;if(Et(k,A,12)){if(ee=!0,k.dir===`horizontal`&&A.dir===`horizontal`){if(k.v===`top`)A.y=Math.min(g-A.h,k.y+k.h+12);else{let e=Math.min(k.y+k.h,A.y+A.h);A.y=Math.max(h,e-A.h),k.y=Math.max(h,A.y-k.h-12)}j=`两栏位置重叠，已自动上下错开`}else if(k.dir!==A.dir){let e=k.dir===`horizontal`?k:A,t=k.dir===`vertical`,n=t?k:A,r=t?b:x,i=e.v===`top`?{minX:12,maxX:m,minY:Math.min(g-80,e.y+e.h+12),maxY:g}:{minX:12,maxX:m,minY:h,maxY:Math.max(h+80,e.y-12)},a=Math.max(80,i.maxY-i.minY),o=Math.min(n.natH,a),s=i.minY;r.v===`bottom`?s=i.maxY-o:r.v===`middle`&&(s=Math.round(i.minY+(a-o)/2)),n.y=M(s,i.minY,Math.max(i.minY,i.maxY-o)),n.h=o,n.maxH=a,j=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(A.natH,160);if(y>=k.natH+12+e){if(tn(k.v)<=tn(A.v)){let t=Math.min(k.natH,Math.max(110,y-e-12)),n=Math.max(100,y-t-12),r=Math.min(A.natH,n);if(k.h=t,k.maxH=t,A.h=r,A.maxH=n,k.v===`bottom`&&A.v===`bottom`)A.y=g-r,k.y=Math.max(h,A.y-t-12);else if(k.v===`middle`&&A.v===`middle`){let e=t+12+r,n=M(Math.round(h+(y-e)/2),h,g-e);k.y=n,A.y=n+t+12}else k.v===`middle`&&A.v===`bottom`?(A.y=g-r,k.y=M(Math.round(h+(y-t)/2),h,Math.max(h,A.y-t-12))):(k.y=h,A.y=A.v===`bottom`?g-r:M(Math.round(h+(y-r)/2),Math.min(g-r,h+t+12),g-r))}else{let e=Math.min(A.natH,Math.max(120,y-k.natH-12)),t=Math.max(100,y-e-12),n=Math.min(k.natH,t);A.h=e,A.maxH=e,A.y=h,k.h=n,k.maxH=t,k.y=k.v===`bottom`?g-n:M(Math.round(h+(y-n)/2),Math.min(g-n,h+e+12),g-n)}j=`两栏位于同侧，已自动上下分段排布`}else{let e=k.hAlign===`left`,t=e?k.x-A.w-12:k.x+k.w+12;A.x=t>=12&&t+A.w<=m?t:e?Math.min(m-A.w,k.x+k.w+12):Math.max(12,k.x-A.w-12),j=`窗口高度有限，已自动并列错开`}}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,sheldLeft:u,sheldRight:d,formTop:p},safeArea:{minX:12,maxX:m,minY:h,maxY:g},nav:k,set:A,adjusted:ee,conflictNote:j}}var an=`better-tavern-ui:prefs:v6`,on=`st-modern-ui:prefs:v6`,sn=new Set([`scroll`,`button`,`fixed`]),cn=new Set([`dynamic`,`static`,`off`]),ln=new Set([0,3,5,10,15]),un=new Set([`dismiss`,`open`]),dn={view:`cover`,shelfSort:`recent`,shelfMobToolbarMode:`scroll`,cardWidthDesktop:156,cardWidthMobile:108,sidebarWidth:236,wiBooksWidth:236,wiEntriesWidth:316,wsSubWidth:236,wiBookView:`grid`,wiHideBound:!1,wiBookSort:`name_asc`,wiSort:`priority`,wiGroupByPos:!1,wiExpandContentByDefault:!1,wsLayoutMode:`scroll`,showWorkspaceFavorites:!0,mobWsFavAutoOpenSub:!0,mobWsSettingsAutoOpenSub:!1,mobHubLayout:`grid`,clickAction:`open`,skin:`theme`,skinScope:`all`,skinOptions:{},fxLevel:`dynamic`,onboardingDone:!1,prevNativeTheme:``,syncThemeChrome:!0,showBadge:!0,showTime:!0,sideRailFloatingWidgets:!1,modernNotifications:!0,notifClickAction:`dismiss`,notifShowBadge:!0,notifDnd:!1,manageFloatingWidgets:!1,experimentalBatchImporter:!1,experimentalFastBlur:!1,fastBlurStrength:10,mobReadTabSide:`right`,mobReadTabOffset:50,mobReadNavDir:`vertical`,mobReadNavV:`bottom`,mobReadNavH:`right`,mobReadSetDir:`vertical`,mobReadSetV:`middle`,mobReadSetH:`right`,mobReadDoubleTap:!1,pcReadNavDir:`vertical`,pcReadNavV:`bottom`,pcReadNavH:`right`,pcReadSetDir:`vertical`,pcReadSetV:`middle`,pcReadSetH:`right`,pcReadLayoutMode:`dual`,mobReadLayoutMode:`single`,pcReadSinglePos:`top`,mobReadSinglePos:`top`,pcReadAutoHide:!0,mobReadAutoHide:!0,pcReadScrollUpReveal:!0,mobReadScrollUpReveal:!0,pcReadIdleHideSec:5,mobReadIdleHideSec:5,readBlankTapMode:`single`,readSelectionToolbar:!0,readQrAutoHide:!1,readExitTwoStep:!0,readSetFoldEnabled:!0,pcReadSettingsExpanded:!0,mobReadSettingsExpanded:!1,readSetOrder:[...yt],readSetFolded:[...bt],hiddenTags:[ne]},fn=null,pn=new Set;function mn(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e)){if(!/^[a-z0-9_-]+$/i.test(n)||!r||typeof r!=`object`||Array.isArray(r))continue;let e={},i=0;for(let[t,n]of Object.entries(r))/^[a-z0-9_-]+$/i.test(t)&&(typeof n==`boolean`||typeof n==`number`&&Number.isFinite(n)||typeof n==`string`&&n.length>0&&n.length<=128)&&(e[t]=n,i+=1);i>0&&(t[n]=e)}return t}function hn(e){let t={};if(!e||typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))r&&typeof r==`object`&&!Array.isArray(r)&&(t[n]={...r});return t}function gn(e,t){let n=Object.keys(e||{}),r=Object.keys(t||{});if(n.length!==r.length)return!1;for(let r of n){if(!Object.hasOwn(t,r))return!1;let n=e[r]||{},i=t[r]||{},a=Object.keys(n),o=Object.keys(i);if(a.length!==o.length)return!1;for(let e of a)if(!Object.hasOwn(i,e)||n[e]!==i[e])return!1}return!0}function _n(e,t){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function vn(e){if(!Array.isArray(e))return[ne];let t=[],n=new Set;for(let r of e){if(typeof r!=`string`)continue;let e=r===`备份​`?ne:r.trim();e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function yn(e){if(!e||typeof e!=`object`)return{};let t={};typeof e.cardWidth==`number`&&e.cardWidthDesktop===void 0&&(t.cardWidthDesktop=e.cardWidth);for(let n of Object.keys(dn)){if(!Object.hasOwn(e,n))continue;let r=e[n],i=dn[n];if(n===`skinOptions`){let e=mn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`)t.readSetOrder=xt(r);else if(n===`readSetFolded`)t.readSetFolded=St(r);else if(n===`hiddenTags`)Array.isArray(r)&&(t.hiddenTags=vn(r));else if(typeof i==`boolean`)t[n]=!!r;else if(typeof i==`number`){let e=Number(r);Number.isFinite(e)&&(t[n]=e)}else typeof i==`string`&&typeof r==`string`&&(r.length>0||n===`prevNativeTheme`)&&(t[n]=r)}if(t.skin===`dusk`)t.skin=`paper`,t.skinOptions={...t.skinOptions||{},paper:{...t.skinOptions?.paper||{},variant:`dusk`}};else if(t.skin===`palico`||t.skin===`bluecat`){let e=t.skin;t.skin=`cat`,t.skinOptions={...t.skinOptions||{},cat:{...t.skinOptions?.cat||{},variant:e}}}if(t.fxLevel&&!cn.has(t.fxLevel)&&delete t.fxLevel,t.notifClickAction&&!un.has(t.notifClickAction)&&delete t.notifClickAction,t.skinScope&&t.skinScope!==`shell`&&(t.skinScope=`all`),t.shelfMobToolbarMode&&!sn.has(t.shelfMobToolbarMode)&&delete t.shelfMobToolbarMode,t.mobReadTabSide&&!ut.has(t.mobReadTabSide)&&delete t.mobReadTabSide,t.mobReadTabOffset!==void 0&&(t.mobReadTabOffset=Math.min(100,Math.max(0,Math.round(t.mobReadTabOffset)))),t.fastBlurStrength!==void 0&&(t.fastBlurStrength=Math.min(28,Math.max(2,Math.round(t.fastBlurStrength)))),t.mobReadNavDir&&!dt.has(t.mobReadNavDir)&&delete t.mobReadNavDir,t.mobReadNavV&&!ft.has(t.mobReadNavV)&&delete t.mobReadNavV,t.mobReadNavH&&!pt.has(t.mobReadNavH)&&delete t.mobReadNavH,t.mobReadSetDir&&!dt.has(t.mobReadSetDir)&&delete t.mobReadSetDir,t.mobReadSetV&&!ft.has(t.mobReadSetV)&&delete t.mobReadSetV,t.mobReadSetH&&!pt.has(t.mobReadSetH)&&delete t.mobReadSetH,t.pcReadNavDir&&!dt.has(t.pcReadNavDir)&&delete t.pcReadNavDir,t.pcReadNavV&&!ft.has(t.pcReadNavV)&&delete t.pcReadNavV,t.pcReadNavH&&!pt.has(t.pcReadNavH)&&delete t.pcReadNavH,t.pcReadSetDir&&!dt.has(t.pcReadSetDir)&&delete t.pcReadSetDir,t.pcReadSetV&&!ft.has(t.pcReadSetV)&&delete t.pcReadSetV,t.pcReadSetH&&!pt.has(t.pcReadSetH)&&delete t.pcReadSetH,t.pcReadLayoutMode&&!mt.has(t.pcReadLayoutMode)&&delete t.pcReadLayoutMode,t.mobReadLayoutMode&&!mt.has(t.mobReadLayoutMode)&&delete t.mobReadLayoutMode,t.pcReadSinglePos&&!ht.has(t.pcReadSinglePos)&&delete t.pcReadSinglePos,t.mobReadSinglePos&&!ht.has(t.mobReadSinglePos)&&delete t.mobReadSinglePos,t.readBlankTapMode&&!gt.has(t.readBlankTapMode)&&delete t.readBlankTapMode,t.pcReadIdleHideSec!==void 0){let e=Math.round(Number(t.pcReadIdleHideSec));ln.has(e)?t.pcReadIdleHideSec=e:delete t.pcReadIdleHideSec}if(t.mobReadIdleHideSec!==void 0){let e=Math.round(Number(t.mobReadIdleHideSec));ln.has(e)?t.mobReadIdleHideSec=e:delete t.mobReadIdleHideSec}return t}function bn(){try{let e=localStorage.getItem(an)??localStorage.getItem(on);if(!e)return{};let t=JSON.parse(e);return localStorage.getItem(an)||localStorage.setItem(an,e),yn(t)}catch{return{}}}function xn(e){try{localStorage.setItem(an,JSON.stringify(e))}catch{}}function Sn(e){let t={};for(let[n,r]of Object.entries(e))if(Object.hasOwn(dn,n)){if(n===`skinOptions`){let e=mn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`){let e=xt(r);_n(e,dn.readSetOrder)||(t.readSetOrder=e)}else if(n===`readSetFolded`){let e=St(r);_n(e,dn.readSetFolded)||(t.readSetFolded=e)}else if(n===`hiddenTags`){let e=vn(r);_n(e,dn.hiddenTags)||(t.hiddenTags=e)}else r!==dn[n]&&(t[n]=r)}return t}function Cn(e){return{...e,skinOptions:hn(e.skinOptions),readSetOrder:xt(e.readSetOrder),readSetFolded:St(e.readSetFolded),hiddenTags:vn(e.hiddenTags)}}function wn(e){for(let t of[...pn])try{t(e)}catch{}}function Tn(){if(fn)return fn;let e=he(),t=e===null?bn():yn(e);return fn={...dn,...t,skinOptions:hn(t.skinOptions),readSetOrder:xt(t.readSetOrder),readSetFolded:St(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?vn(t.hiddenTags):[...dn.hiddenTags]}}function En(){if(!pe())return!1;let e=he();if(e===null){let e=Sn(Tn());return ge(e),xn(e),!1}let t=yn(e),n={...dn,...t,skinOptions:hn(t.skinOptions),readSetOrder:xt(t.readSetOrder),readSetFolded:St(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?vn(t.hiddenTags):[...dn.hiddenTags]},r=Tn(),i=!1;for(let e of Object.keys(dn))if(e===`skinOptions`){if(!gn(r.skinOptions,n.skinOptions)){i=!0;break}}else if(e===`readSetOrder`||e===`readSetFolded`||e===`hiddenTags`){if(!_n(r[e],n[e])){i=!0;break}}else if(r[e]!==n[e]){i=!0;break}return fn=n,xn(Sn(n)),i&&wn(Cn(n)),i}function N(){return Cn(Tn())}function er(e){let t=Tn()[e];return e===`skinOptions`?hn(t):e===`readSetOrder`?xt(t):e===`readSetFolded`?St(t):e===`hiddenTags`?vn(t):t}function tr(e){let t=Sn(e);xn(t),pe()&&ge(t),wn(Cn(e))}function nr(e,t){if(!Object.hasOwn(dn,e))return;let n=Tn();if(e===`skinOptions`){let e=mn(t);if(gn(n.skinOptions,e))return;n.skinOptions=e,tr(n)}else if(e===`readSetOrder`){let e=xt(t);if(_n(n.readSetOrder,e))return;n.readSetOrder=e,tr(n)}else if(e===`readSetFolded`){let e=St(t);if(_n(n.readSetFolded,e))return;n.readSetFolded=e,tr(n)}else if(e===`hiddenTags`){let e=vn(t);if(_n(n.hiddenTags,e))return;n.hiddenTags=e,tr(n)}else if((e!==`pcReadLayoutMode`&&e!==`mobReadLayoutMode`||mt.has(t))&&(e!==`pcReadSinglePos`&&e!==`mobReadSinglePos`||ht.has(t))&&(e!==`readBlankTapMode`||gt.has(t))&&(e!==`fxLevel`||cn.has(t))){if(e===`pcReadIdleHideSec`||e===`mobReadIdleHideSec`){let e=Math.round(Number(t));if(!ln.has(e))return;t=e}if(e===`fastBlurStrength`){let e=Math.round(Number(t));if(!Number.isFinite(e))return;t=Math.min(28,Math.max(2,e))}e===`shelfMobToolbarMode`&&(t=sn.has(t)?t:dn.shelfMobToolbarMode),n[e]!==t&&(n[e]=t,tr(n))}}function rr(e){if(!e)return{};let t=Tn().skinOptions?.[e];return t&&typeof t==`object`?{...t}:{}}function ir(e,t){if(!e||!t||typeof t!=`object`)return;let n=Tn(),r=n.skinOptions?.[e]?{...n.skinOptions[e]}:{},i=!1;for(let[e,n]of Object.entries(t))/^[a-z0-9_-]+$/i.test(e)&&(n==null||n===``?Object.hasOwn(r,e)&&(delete r[e],i=!0):r[e]!==n&&(r[e]=n,i=!0));if(!i)return;let a=hn(n.skinOptions);Object.keys(r).length>0?a[e]=r:delete a[e],n.skinOptions=mn(a),tr(n)}function ar(e){if(!e)return;let t=Tn();if(!t.skinOptions||!Object.hasOwn(t.skinOptions,e))return;let n=hn(t.skinOptions);delete n[e],t.skinOptions=n,tr(t)}function or(){fn={...dn,skinOptions:{},readSetOrder:[...yt],readSetFolded:[...bt],hiddenTags:[...dn.hiddenTags]},xn({}),pe()&&ge({}),wn(Cn(fn))}function sr(e){return pn.add(e),()=>pn.delete(e)}var cr=null,lr=0,ur=!1,dr=Object.create(null),fr=new Set([`dynamic-extension-styles`,`dynamic-styles`,`card-app-scoped-style`,`luker-workbench-style-css`,`luker-lens-shared-tokens-css`,`luker-run-panel-dock-css`,`luker-run-panel-css`]);function P(e,t,n){return!e?.classList||e.classList.contains(t)===!!n?!1:(n?e.classList.add(t):e.classList.remove(t),!0)}function pr(){return!!(globalThis.Luker||globalThis.lukerContext||document.getElementById(`builtin-theme-style`)||document.getElementById(`luker-workbench-style-css`))}function mr(){if(!pr())return!1;let e=document.getElementById(`builtin-theme-style`);return e?String(e.getAttribute?.(`href`)||e.href||``).includes(`css/themes/lens.css`):!1}function hr({rootCs:e=null}={}){if(!mr()||document.body?.classList?.contains(`no-blur`))return!1;try{let t=e||getComputedStyle(document.documentElement),n=String(t.getPropertyValue(`--lt-backdrop`)||``).trim().toLowerCase();return!!(n&&n!==`none`)}catch{return!1}}function gr(){return pr()?!!(document.getElementById(`card-app-container`)||document.getElementById(`chat`)?.dataset?.cardAppHidden===`true`):!1}function _r(e){if(!(e instanceof Element))return!1;try{return!!(e.matches(`.wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`)||e.closest(`.wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`))}catch{return!1}}function vr(e){if(!(e instanceof Element))return!1;let t=e.id||``;if(t&&(fr.has(t)||t===`st-modern-skin-vars`))return!0;let n=e.dataset;return n?n.stModernUi!==void 0||n.stModernSkinVars!==void 0||n.stModernSkinCss!==void 0||n.stModernTheme!==void 0:!1}function yr({rootCs:e=null}={}){let t=document.documentElement,n=document.body,r=pr(),i=r&&mr(),a=i&&hr({rootCs:e}),o=r&&gr(),s=!1;return t&&(s=P(t,`st-luker`,r)||s),n&&(s=P(n,`st-luker`,r)||s,s=P(n,`st-luker-lens`,i)||s,s=P(n,`st-luker-lens-blur`,a)||s,s=P(n,`st-luker-cardapp`,o)||s),{isLuker:r,isLens:i,isLensBlur:a,isCardApp:o,changed:s}}function br(){let e=document.documentElement,t=document.body;e&&P(e,`st-luker`,!1),t&&(P(t,`st-luker`,!1),P(t,`st-luker-lens`,!1),P(t,`st-luker-lens-blur`,!1),P(t,`st-luker-cardapp`,!1))}function xr(e){let t=String(e??``).match(/rgba?\(([^)]+)\)/i);if(!t)return null;let n=t[1].split(/[,\s/]+/).filter(Boolean).map(e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e));if(n.length<3||n.some(e=>Number.isNaN(e)))return null;let r=t[1].split(/[,\s/]+/).filter(Boolean)[3],i=1;return r!==void 0&&(i=r.endsWith(`%`)?Number.parseFloat(r)/100:Number.parseFloat(r),Number.isFinite(i)||(i=1)),{r:Math.round(n[0]),g:Math.round(n[1]),b:Math.round(n[2]),a:i}}function Sr(e){let t=e.slice(1);if(t.length===3||t.length===4){let e=Number.parseInt(t[0]+t[0],16),n=Number.parseInt(t[1]+t[1],16),r=Number.parseInt(t[2]+t[2],16),i=t.length===4?Number.parseInt(t[3]+t[3],16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}if(t.length===6||t.length===8){let e=Number.parseInt(t.slice(0,2),16),n=Number.parseInt(t.slice(2,4),16),r=Number.parseInt(t.slice(4,6),16),i=t.length===8?Number.parseInt(t.slice(6,8),16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}return null}function Cr(e){try{if(!cr){let e=document.createElement(`canvas`);e.width=1,e.height=1,cr=e.getContext(`2d`,{willReadFrequently:!0})}if(!cr)return null;cr.clearRect(0,0,1,1),cr.fillStyle=`rgba(0, 0, 0, 0)`,cr.fillStyle=e;let t=String(cr.fillStyle||``);if(t.startsWith(`#`))return Sr(t);if(t.startsWith(`rgb`))return xr(t);cr.fillRect(0,0,1,1);let n=cr.getImageData(0,0,1,1).data;return{r:n[0],g:n[1],b:n[2],a:n[3]/255}}catch{return null}}function wr(e){let t=String(e??``).trim();if(!t)return null;let n=t.toLowerCase();return n===`transparent`||n===`none`||n===`initial`||n===`unset`||n===`inherit`?null:n===`white`?{r:255,g:255,b:255,a:1}:n===`black`?{r:0,g:0,b:0,a:1}:t.startsWith(`#`)?Sr(t):n.startsWith(`rgb`)?xr(t):Cr(t)}function Tr(e,t,n,r=0){if(r>3)return null;let i=(t.getPropertyValue(e)||``).trim();if(!i)return null;let a=i.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);return a?Tr(a[1],t,n,r+1)||(a[2]?wr(a[2]):null):wr(i)}function Er(e){let t=document.getElementById(e);return t?getComputedStyle(t):null}function ei(e,t){if(!e)return null;let n=xr(e[t]);return n&&n.a>.04?n:null}function ti(e,t){if(!t)return e;if(t.a>=1)return{r:t.r,g:t.g,b:t.b,a:1};let n=t.a;return{r:Math.round(t.r*n+e.r*(1-n)),g:Math.round(t.g*n+e.g*(1-n)),b:Math.round(t.b*n+e.b*(1-n)),a:1}}function ni(e,t,n){let r=Math.max(0,Math.min(1,n));return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r),a:1}}function F(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function ri(e){let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function ii(e,t,n){for(let r of e){let e=Tr(r,t,n);if(e&&e.a>.04)return e}return null}function ai(e,t,n){let r=ri(t);for(let t of e)if(!(!t||t.a<=.1)&&Math.abs(ri(t)-r)>.14)return{r:t.r,g:t.g,b:t.b,a:1};return n}function oi(){let e=document.body;if(!e)return;let t=e.classList.contains(`st-shelf-open`)||e.classList.contains(`st-ws-open`)||e.classList.contains(`st-modal-open`),n=e.dataset.shSkin||``,r=e.dataset.rdSkin||``,i=t?n:r;i?(e.dataset.popupSkin!==i&&(e.dataset.popupSkin=i),P(e,`st-skin-popup`,!0)):(`popupSkin`in e.dataset&&delete e.dataset.popupSkin,P(e,`st-skin-popup`,!1))}function si(){let e=document.body;e&&(P(e,`st-modal-open`,!!(document.getElementById(`st-detail`)?.classList.contains(`is-open`)||document.getElementById(`st-import-modal`)?.classList.contains(`is-open`)||document.getElementById(`st-ext-manager`)?.classList.contains(`is-open`)||document.getElementById(`st-notif-center`)?.classList.contains(`is-open`))),oi())}function ci(){lr&&(cancelAnimationFrame(lr),lr=0),ur=!1;for(let e of Object.keys(dr))document.body?.style?.removeProperty(e);dr=Object.create(null)}function li({force:e=!1}={}){if(e||!ur){lr&&(cancelAnimationFrame(lr),lr=0),ur=!0,queueMicrotask(()=>{ur=!1});try{let e=document.body,t=!!e.dataset.rdSkin,n=getComputedStyle(document.documentElement),r=getComputedStyle(e);yr({rootCs:n});let i=xr(r.backgroundColor),a=xr(n.backgroundColor),o=(i&&i.a>.04?{r:i.r,g:i.g,b:i.b,a:1}:null)||(a&&a.a>.04?{r:a.r,g:a.g,b:a.b,a:1}:null)||{r:24,g:24,b:28,a:1},s={r:o.r,g:o.g,b:o.b,a:1};s=ti(s,Tr(`--SmartThemeChatTintColor`,r,n)),s=ti(s,Tr(`--SmartThemeBlurTintColor`,r,n));let c=ii([`--ui-bg-primary`,`--izumi-surface`,`--izumi-bg`,`--ds-bg-primary`],r,n),l=ii([`--ui-text-primary`,`--izumi-ink`,`--ds-text-primary`],r,n),u=Er(`chat`),d=ei(u,`backgroundColor`)||ei(Er(`sheld`),`backgroundColor`),f=Er(`send_form`),p=ei(f,`backgroundColor`)||ei(Er(`form_sheld`),`backgroundColor`),m=ei(f,`borderColor`)||ii([`--ui-border-color`,`--izumi-border`,`--SmartThemeBorderColor`],r,n),h=Tr(`--SmartThemeBodyColor`,r,n),g=ei(u,`color`)||h||l||{r:238,g:238,b:242,a:1},_={...s};d&&(_=ti(_,d));let v=p?ti(_,p):_;t?c&&c.a>.65&&(s=ti(o,c)):d&&d.a>.65?s=ti(o,d):c&&c.a>.65&&(s=ti(o,c));let y=(t?null:g)||l||h||{r:238,g:238,b:242,a:1},b=Tr(`--SmartThemeQuoteColor`,r,n),x=[Tr(`--ui-accent-primary`,r,n),Tr(`--izumi-toolbar-active-ink`,r,n),Tr(`--izumi-accent`,r,n),Tr(`--ds-primary-color`,r,n),b,Tr(`--SmartThemeUnderlineColor`,r,n)],S=ri(s)<.44,C=ri(v)<.45,w=S?`dark`:`light`;e.dataset.stThemeTone!==w&&(e.dataset.stThemeTone=w);let T=S&&ri(y)<.35?{r:236,g:236,b:242,a:1}:!S&&ri(y)>.68?{r:24,g:28,b:36,a:1}:y,E=C&&ri(g)<.35?{r:238,g:238,b:242,a:1}:!C&&ri(g)>.68?{r:24,g:28,b:36,a:1}:g,D={r:0,g:0,b:0,a:1},O={r:255,g:255,b:255,a:1},k=S?ni(s,D,.24):ni(s,D,.055),A=S?ni(s,D,.11):ni(s,D,.025),ee=S?ni(s,O,.02):ni(s,O,.55),j=S?ni(s,O,.065):O,te=S?ni(s,O,.095):ni(O,D,.015),ne=S?ni(s,D,.2):ni(s,D,.04),re=ai(x,ee,S?{r:78,g:148,b:255,a:1}:{r:22,g:119,b:255,a:1}),ie=ri(re)>.36?`#15161a`:`#ffffff`,ae=C?ni(v,O,.05):ni(v,O,.65),oe=C?ni(ae,O,.08):ni(ae,D,.05),se=m?F(m,C?.36:.28):C?`rgba(255, 255, 255, 0.12)`:`rgba(15, 23, 42, 0.12)`,ce=ai([Tr(`--ril-navy`,r,n),...x,b],ae,re),le={"--sh-bg-solid":F(ee),"--sh-bg-rail":F(k),"--sh-bg-side":F(A),"--sh-bg-main":F(ee),"--sh-bg-card":F(j),"--sh-bg-card-hover":F(te),"--sh-bg-input":F(ne),"--sh-bg-bar-float":F(k),"--sh-bg-drawer":F(A),"--sh-bg-popover":F(j),"--sh-bg-modal":F(ee),"--sh-bar-blur":`none`,"--sh-fg":F(T),"--sh-fg2":F(T,S?.72:.66),"--sh-fg3":F(T,S?.48:.46),"--sh-line":S?`rgba(255, 255, 255, 0.085)`:`rgba(15, 23, 42, 0.085)`,"--sh-line-strong":S?`rgba(255, 255, 255, 0.16)`:`rgba(15, 23, 42, 0.15)`,"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":S?`#93949f`:`#676872`,"--sh-hover":S?`rgba(255, 255, 255, 0.07)`:`rgba(15, 23, 42, 0.048)`,"--sh-inset-hi":S?`rgba(255, 255, 255, 0.06)`:`rgba(255, 255, 255, 0.9)`,"--sh-accent":F(re),"--sh-accent-fg":F(re),"--sh-ring":F(re,.28),"--sh-sel-bg":F(re,S?.15:.1),"--sh-sel-line":F(re,S?.44:.36),"--sh-sel-fg":F(S?T:re),"--sh-primary":F(re),"--sh-primary-fg":ie,"--sh-primary-hover":F(ni(re,S?O:D,.12)),"--sh-shadow-xs":S?`0 1px 2px rgba(0, 0, 0, 0.34)`:`0 1px 2px rgba(15, 23, 42, 0.06)`,"--sh-shadow-sm":S?`0 2px 8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.05)`:`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)`,"--sh-shadow-md":S?`0 8px 24px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 8px 24px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`,"--rd-surface":F(ae,.94),"--rd-hover":F(oe,.98),"--rd-fg":F(E),"--rd-fg-muted":F(E,C?.72:.65),"--rd-border":se,"--rd-accent":F(ce),"--rd-accent-bg":F(ce,C?.2:.14),"--rd-accent-border":F(ce,C?.55:.45),"--rd-shadow":C?`0 4px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 4px 14px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`};for(let[t,n]of Object.entries(le))dr[t]!==n&&(dr[t]=n,e.style.setProperty(t,n))}catch{}}}function ui(){lr||(lr=requestAnimationFrame(()=>{lr=0,li()}))}var di=`better-tavern-ui:stats:v1`,fi=`st-modern-ui:stats:v1`,pi=`better-tavern-ui:last-session:v1`,mi=`st-modern-ui:last-session:v1`,hi=null,gi=0,_i=Date.now(),vi=0,yi=!1,bi=0,xi=0,Si=null,Ci=null,wi=new Set;function Ti(){if(hi)return hi;try{let e=localStorage.getItem(di)??localStorage.getItem(fi);hi=JSON.parse(e??`{}`)??{},e&&!localStorage.getItem(di)&&localStorage.setItem(di,e)}catch{hi={}}return hi}function Ei(){bi&&(clearTimeout(bi),bi=0),xi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(xi),xi=0)}function ea(){if(Ei(),yi&&hi){yi=!1;try{localStorage.setItem(di,JSON.stringify(hi))}catch{}}}function ta(){hi&&(yi=!0,bi||xi||(bi=window.setTimeout(()=>{bi=0,typeof requestIdleCallback==`function`?xi=requestIdleCallback(()=>{xi=0,ea()},{timeout:2500}):ea()},1500)))}function na(e){let t=Ti();return t[e]||(t[e]={playSeconds:0,totalChars:0,charChars:0,userChars:0,msgCount:0,chatCount:0,lastChatFile:``,chats:{},updatedAt:0}),t[e].chats||(t[e].chats={}),t[e]}function ra(){for(let e of[...wi])try{e()}catch{}}function ia(){Ei(),yi=!1,hi={};try{localStorage.removeItem(di),localStorage.removeItem(fi),localStorage.removeItem(pi),localStorage.removeItem(mi)}catch{}ra()}function aa({avatar:e,name:t,chat:n}){if(!e)return;let r={avatar:e,name:t??``,chat:n??``,at:Date.now()};try{localStorage.setItem(pi,JSON.stringify(r))}catch{}ve(r)}function oa(){let e=null;try{let t=localStorage.getItem(pi)??localStorage.getItem(mi),n=JSON.parse(t??`null`);t&&!localStorage.getItem(pi)&&localStorage.setItem(pi,t),n?.avatar&&(e=n)}catch{e=null}let t=_e();return t&&(!e||(Number(t.at)||0)>=(Number(e.at)||0))?t:e}var sa=/<think>[\s\S]*?<\/think>/gi,ca=/<thinking>[\s\S]*?<\/thinking>/gi,la=/<style[\s\S]*?<\/style>/gi,ua=/<script[\s\S]*?<\/script>/gi,da=/<[^>]+>/g,fa=/\s+/g,pa=0,ma=0;function ha(e){if(!e)return 0;let t=String(e);return t.indexOf(`<`)===-1?t.replace(fa,``).length:t.replace(sa,``).replace(ca,``).replace(la,``).replace(ua,``).replace(da,``).replace(fa,``).length}function ga(e){if(!Array.isArray(e))return{totalChars:0,charChars:0,userChars:0,msgCount:0};let t=0,n=0,r=0;for(let i of e){if(!i||typeof i!=`object`||i.is_system||typeof i.mes!=`string`||`chat_metadata`in i&&!(`mes`in i))continue;let e=ha(i.mes);r+=1,i.is_user?n+=e:t+=e}return{totalChars:t+n,charChars:t,userChars:n,msgCount:r}}function _a(e=1200){pa&&clearTimeout(pa),ma&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(ma),ma=0),pa=window.setTimeout(()=>{pa=0;let e=()=>{ma=0,va()};typeof requestIdleCallback==`function`?ma=requestIdleCallback(e,{timeout:2e3}):e()},e)}function va(){pa&&(clearTimeout(pa),pa=0),ma&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(ma),ma=0);let e=m(),t=Number(e?.characterId),n=Number.isFinite(t)?e?.characters?.[t]:null;if(!n?.avatar)return null;let r=String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``),i=ga(e.chat),a=na(n.avatar);return r&&(a.chats[r]={...i,updatedAt:Date.now()},a.lastChatFile=r),ya(a,i),a.updatedAt=Date.now(),ta(),aa({avatar:n.avatar,name:n.name,chat:r}),ra(),a}function ya(e,t=null,{zeroWhenEmpty:n=!1}={}){let r=Object.values(e.chats??{});if(r.length===0){t?(e.totalChars=t.totalChars,e.charChars=t.charChars,e.userChars=t.userChars,e.msgCount=t.msgCount):n&&(e.totalChars=0,e.charChars=0,e.userChars=0,e.msgCount=0,e.chatCount=0);return}let i=0,a=0,o=0,s=0;for(let e of r)i+=Number(e.totalChars)||0,a+=Number(e.charChars)||0,o+=Number(e.userChars)||0,s+=Number(e.msgCount)||0;e.totalChars=i,e.charChars=a,e.userChars=o,e.msgCount=s,e.chatCount=Math.max(e.chatCount||0,r.length)}function ba(e,t){if(!e||!t)return;let n=String(t).replace(/\.jsonl$/i,``).trim();if(!n)return;let r=Ti()[e];r&&(r.chats&&Object.prototype.hasOwnProperty.call(r.chats,n)&&delete r.chats[n],r.lastChatFile===n&&(r.lastChatFile=``),r.chatCount=Math.max(0,(Number(r.chatCount)||0)-1),ya(r,null,{zeroWhenEmpty:!0}),r.updatedAt=Date.now(),ta());let i=oa();i?.avatar===e&&String(i.chat??``).replace(/\.jsonl$/i,``).trim()===n&&aa({avatar:i.avatar,name:i.name,chat:``}),ra()}function xa(e,t,n){if(!e||!t||!n)return;let r=String(t).replace(/\.jsonl$/i,``).trim(),i=String(n).replace(/\.jsonl$/i,``).trim();if(!r||!i||r===i)return;let a=Ti()[e];a&&(a.chats&&Object.prototype.hasOwnProperty.call(a.chats,r)&&(a.chats[i]=a.chats[r],delete a.chats[r]),a.lastChatFile===r&&(a.lastChatFile=i),a.updatedAt=Date.now(),ta());let o=oa();o?.avatar===e&&String(o.chat??``).replace(/\.jsonl$/i,``).trim()===r&&aa({avatar:o.avatar,name:o.name,chat:i}),ra()}function Sa(e,t,n=``){if(!e||!t)return;let r=Ti();e!==t&&Object.prototype.hasOwnProperty.call(r,e)&&(r[t]={...r[e],updatedAt:Date.now()},delete r[e],ta());let i=oa();i?.avatar===e&&aa({avatar:t,name:n||i.name,chat:i.chat||``}),ra()}function Ca(e){if(!e)return null;let t=Ti()[e];if(!t)return null;let n=Number(t.totalChars)||0,r=Number(t.charChars)||0,i=Number(t.userChars)||0,a=n>0?Math.round(r/n*100):0,o=n>0?100-a:0;return{playSeconds:Number(t.playSeconds)||0,totalChars:n,charChars:r,userChars:i,charPct:a,userPct:o,msgCount:Number(t.msgCount)||0,chatCount:Number(t.chatCount)||0,lastChatFile:t.lastChatFile||``,chats:t.chats||{}}}function wa(e){let t=Number(e)||0;return t<=0?``:t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1)}万字`:`${t.toLocaleString(`zh-CN`)}字`}function Ta(e){let t=Math.floor(Number(e)||0);if(t<=0)return``;if(t<60)return`<1分钟`;let n=Math.floor(t/60);if(n<60)return`${n}分钟`;let r=Math.floor(n/60),i=n%60;return r>=10||i===0?`${r}小时`:`${r}时${i}分`}async function Ea(e){let t=m();if(!t||!e?.avatar)return[];let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/chats/search`,{method:`POST`,headers:n,body:JSON.stringify({query:``,avatar_url:e.avatar,group_id:null})});if(!r.ok)return[];let i=await r.json();if(!Array.isArray(i))return[];let a=na(e.avatar);return a.chatCount=i.length,ta(),i.map(e=>{let t=String(e.file_name??``).replace(/\.jsonl$/i,``),n=/branch|checkpoint|fork/i.test(t);return{fileName:t,rawFileName:e.file_name,fileSize:e.file_size??``,messageCount:Number(e.message_count??e.chat_items)||0,preview:String(e.preview_message??e.mes??``).trim(),lastMes:e.last_mes??``,isBranch:n}})}async function eo(e,t=null){let n=m();if(!n||!e?.avatar)return null;let r=Array.isArray(t)?t:await Ea(e),i=na(e.avatar),a=new Set(r.map(e=>e.fileName));if(i.chats&&typeof i.chats==`object`)for(let e of Object.keys(i.chats))a.has(e)||delete i.chats[e];i.chatCount=r.length;let o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=r.slice(0,12);for(let t of s){let n=i.chats[t.fileName];if(!(n&&n.fileSize===t.fileSize&&n.msgCount===t.messageCount&&n.totalChars>0))try{let n=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:e.name,file_name:t.fileName,avatar_url:e.avatar})});if(!n.ok)continue;let r=await n.json();if(!Array.isArray(r))continue;let a=ga(r);i.chats[t.fileName]={...a,fileSize:t.fileSize,updatedAt:Date.now()}}catch{}}return ya(i,null,{zeroWhenEmpty:!0}),i.chatCount=r.length,i.updatedAt=Date.now(),ta(),ra(),Ca(e.avatar)}function to(){_i=Date.now()}function no(){let e=Date.now();if(!vi){vi=e;return}let t=Math.round((e-vi)/1e3);if(vi=e,t<=0||t>120||document.visibilityState!==`visible`||document.body.classList.contains(`st-shelf-open`)||e-_i>18e4)return;let n=m(),r=Number(n?.characterId),i=Number.isFinite(r)?n?.characters?.[r]:null;if(!i?.avatar)return;let a=na(i.avatar);a.playSeconds=(Number(a.playSeconds)||0)+t,a.updatedAt=e,ta()}function ro(){if(!gi){vi=Date.now(),_i=Date.now();for(let e of[`pointerdown`,`keydown`,`wheel`])window.addEventListener(e,to,{passive:!0});Si=()=>{document.visibilityState===`hidden`?(no(),ea()):vi=Date.now()},Ci=()=>{no(),ea()},document.addEventListener(`visibilitychange`,Si),window.addEventListener(`pagehide`,Ci),gi=window.setInterval(no,15e3)}}function io(){no(),ea(),pa&&(clearTimeout(pa),pa=0),ma&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(ma),ma=0),gi&&(window.clearInterval(gi),gi=0);for(let e of[`pointerdown`,`keydown`,`wheel`])window.removeEventListener(e,to);Si&&(document.removeEventListener(`visibilitychange`,Si),Si=null),Ci&&(window.removeEventListener(`pagehide`,Ci),Ci=null)}var ao=`better-tavern-ui:bench-diversify`,oo=`苍穹.暮色.绯红.银月.深渊.星海.雾港.极夜.琉璃.青冥.余烬.静默.逆光.浮空.霜林.永昼.幻梦.绯樱.残响.破晓.Astral.Velvet.Crimson.Silver.Hollow.Shattered.Verdant.Silent`.split(`.`),so=`观测日志.编年史.回廊.约定.契约.酒馆.纪元.手记.档案.诗篇.幻境.守望者.旅人.继承者.学院.庄园.迷城.往事.灯塔.列车.Covenant.Nocturne.Chronicle.Archive.Sanctuary.Requiem.Vanguard.Eden`.split(`.`),co=[`夜桜の記憶`,`白銀の契約`,`星屑の箱庭`,`紅蓮の輪舞`,`蒼穹の旅路`,`黄昏の図書館`,`黎明の聖域`,`幽玄の詩`],lo=`...灰心鼬.奶龙王.时之写卡器.遥远的他.云璃.泉此方.路西法酱.black and white.大辰辰皇工作区.KuroNeko.StarForge.EchoLab.Moriarty.Lumiere.NoctisWorkshop.Vespera.AetherInk.SoraStudio.YukiSora.ChronoCraft.PaperMoon.VelvetPen.NightOwl`.split(`.`),uo=new WeakSet;function fo(e){try{if(e?.extensionSettings?.better_tavern_ui?.benchDiversify===!0)return!0}catch{}try{return globalThis.localStorage?.getItem(ao)===`1`}catch{return!1}}function po(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function mo(e){let t=e+0x6d2b79f5|0;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296}function ho(e,t,n){let r=n%5,i=String(e).padStart(4,`0`),a=oo[n%oo.length],o=so[(n>>>5)%so.length],s=String(t||`角色卡`).replace(/[\r\n]+/g,` `).trim().slice(0,10);return r===0?`${a}${o} · ${s} [${i}]`:r===1?`${a} ${o} #${i}`:r===2?`${s}｜${a}${o}·${i}`:r===3?`${co[(n>>>8)%co.length]} · ${s} (${i})`:`【${a}】${o}_${i}`}function go(e){if(!e||!Array.isArray(e.characters)||e.characters.length===0||!fo(e))return!1;let t=Date.now(),n=e.characters,r=e?.extensionSettings?.better_tavern_ui?.benchWorldPool,i=Array.isArray(r)&&r.length>0?r:[];if(i.length===0){let e=new Set;for(let t of n){let n=t?.data?.extensions?.world;n&&!e.has(n)&&(e.add(n),i.push(n))}}let a=0;for(let e=0;e<n.length;e++){let r=n[e];if(!r||typeof r!=`object`||uo.has(r))continue;let o=String(r.avatar??``),s=o.match(/^BT_(\d+)__/i);if(!s){uo.add(r);continue}let c=Number.parseInt(s[1],10)||e+1,l=po(o)^Math.imul(c,0x9e3779b1),u=mo(l),d=mo(l^0x9e3779b9),f=mo(l^0x85ebca6b),p=mo(l^0xc2b2ae35),m=ho(c,r.name||r.data?.name||``,l>>>0),h=lo[(l>>>3)%lo.length],g=u<.14,_=t-Math.floor(d*730*86400*1e3),v=f<.45,y=v?t-Math.floor(p**2*360*86400*1e3):0;r.name=m,r.creator=h,r.fav=g,r.date_added=_,r.create_date=new Date(_).toISOString(),r.date_last_chat=y,r.chat_size=v?Math.floor((u+.05)*45e5):0,r.data_size=Math.floor(180+d**2*18e4),r.data&&typeof r.data==`object`||(r.data={}),r.data.name=m,r.data.creator=h,r.data.extensions&&typeof r.data.extensions==`object`||(r.data.extensions={}),r.data.extensions.fav=g,i.length>0&&(f<.84?r.data.extensions.world=i[(l>>>4)%i.length]:r.data.extensions.world=``),uo.add(r),a++}return a>0}var _o=0;function vo(){return _o+=1,()=>{_o=Math.max(0,_o-1)}}function yo(e){return String(e??``).replace(/\.[^.]+$/,``).trim()}function bo(e){return String(e??``).trim().replace(/\s+/g,` `).toLowerCase()}function xo(e){let t=String(e??``).trim();if(!t)return null;let n=t.match(/(\d+(?:\.\d+)*)/);if(!n)return null;let r=n[1].split(`.`).map(e=>Number.parseInt(e,10));return r.length===0||r.some(e=>!Number.isFinite(e))?null:r}function So(e){return!Array.isArray(e)||e.length===0?``:`v${e.join(`.`)}`}function Co(e,t){let n=Array.isArray(e)&&e.length>0,r=Array.isArray(t)&&t.length>0;if(!n&&!r)return 0;if(n&&!r)return 1;if(!n&&r)return-1;let i=Math.max(e.length,t.length);for(let n=0;n<i;n++){let r=n<e.length?e[n]:0,i=n<t.length?t[n]:0;if(r!==i)return r-i}return 0}var wo=/\s*[(\[（【]\s*(?:(?:(?:version|ver\.?|v|版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?)|(\d+\.\d+(?:\.\d+)*)\s*版?|(\d+(?:\.\d+)*)\s*版)\s*[)\]）】]\s*$/i,To=/(?:(?:[\s\-_—–·~|/]*)(?<![a-zA-Z])(?:version|ver\.?|v)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(?:版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(\d+(?:\.\d+)*)\s*版)\s*$/i,Eo=/(?:[\s\-_—–·~|/]+)(\d+\.\d+(?:\.\d+)*)\s*$/i,es=/[\s\-_—–·~|/]+$/;function ts(e){let t=String(e??``).trim();if(!t)return{baseName:``,baseKey:``,nameVersion:null,rawVersionText:``};let n=t,r=null,i=``;for(let e=0;e<2;e++){let e=n.match(wo),t=e?e[1]||e[2]||e[3]:``;if(e||(e=n.match(To),t=e?e[1]||e[2]||e[3]:``),e||(e=n.match(Eo),t=e?e[1]:``),!e||!t)break;let a=n.slice(0,e.index).replace(es,``).trim();if(!a)break;let o=xo(t);if(!o)break;n=a,r||(r=o,i=t)}return{baseName:n,baseKey:bo(n),nameVersion:r,rawVersionText:i}}function ns(e){if(typeof e==`number`&&Number.isFinite(e))return e;let t=String(e??``).trim();if(!t)return 0;let n=Number(t);if(Number.isFinite(n)&&n>0)return n;let r=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s(?:\s*(\d{1,3})ms)?/i);if(r){let e=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]),Number(r[4]),Number(r[5]),Number(r[6]),Number(r[7]||0)).getTime();if(Number.isFinite(e))return e}let i=Date.parse(t);return Number.isFinite(i)?i:0}function rs(e){let t=ts(e?.name),n=String(e?.data?.character_version??e?.character_version??``).trim(),r=xo(n),i=ns(e?.date_added)||ns(e?.create_date),a=So(t.nameVersion)||So(r)||``;return{baseName:t.baseName,baseKey:t.baseKey,nameVersion:t.nameVersion,fieldVersion:r,fieldRaw:n,importTs:i,displayVersion:a}}function is(e,t,{compareImportTime:n=!0}={}){let r=e?.nameVersion,i=t?.nameVersion,a=e?.fieldVersion,o=t?.fieldVersion;if(r&&i){let e=Co(r,i);if(e!==0)return e}else if(r||i){let e=Co(r||a,i||o);if(e!==0)return e}let s=Co(a,o);return s===0?n?(e?.importTs||0)-(t?.importTs||0):0:s}function as(e,t,n){let r=ts(e),i=xo(t),a={nameVersion:r.nameVersion,fieldVersion:i,importTs:0},o=rs(n),s=is(a,o,{compareImportTime:!1}),c=So(r.nameVersion)||So(i)||``,l=o.displayVersion||``;return{relation:s>0?`newer`:s<0?`older`:`same`,incomingLabel:c,existingLabel:l,incomingBaseKey:r.baseKey,existingBaseKey:o.baseKey}}function os(e,t,n){if(!t)return;let r=e.get(t);r||(r=[],e.set(t,r)),r.push(n)}function ss(e,t,n=``,r=``){return e.length<=1||e.sort((e,i)=>{let a=t.get(e.avatar)||rs(e),o=is(t.get(i.avatar)||rs(i),a,{compareImportTime:!0});if(o!==0)return o;if(n){if(e.avatar===n)return-1;if(i.avatar===n)return 1}let s=ns(i.date_last_chat)-ns(e.date_last_chat);if(s!==0)return s;if(r){let t=+(bo(e.name)===r),n=+(bo(i.name)===r);if(t!==n)return n-t}return 0}),e}function cs(e,t=``,n=m()){let r=new Map,i=new Map,a=new Map,o=new Map,s=new Map,c=new Map,l=Array.isArray(e)?e:[],u=new Set;for(let e of n?.tags??[])e?.id&&ie(e.name)&&u.add(e.id);let d=u.size>0&&n?.tagMap&&typeof n.tagMap==`object`?n.tagMap:null;for(let e=0;e<l.length;e++){let t=l[e];if(!t||!t.avatar)continue;if(s.set(t.avatar,t),d){let e=d[t.avatar];if(Array.isArray(e)&&e.some(e=>u.has(e)))continue}let n=rs(t);c.set(t.avatar,n),os(r,bo(t.name),t),os(i,n.baseKey,t);let f=yo(t.avatar),p=bo(f);os(a,p,t);let m=ts(f).baseKey;m&&m!==p&&os(o,m,t)}for(let[e,n]of r)ss(n,c,t,e);for(let e of i.values())ss(e,c,t,``);for(let e of a.values())ss(e,c,t,``);for(let e of o.values())ss(e,c,t,``);return{byName:r,byBaseName:i,byAvatarStem:a,byBaseAvatarStem:o,byAvatar:s,versionByAvatar:c,activeAvatar:t}}function ls(e,t,n=``){if(!e)return[];let r=bo(t),i=ts(t).baseKey,a=r?e.byName?.get(r):null,o=i?e.byBaseName?.get(i):null;if(a?.length||o?.length){if(!a?.length)return o;if(!o?.length||a===o)return a;let t=[],n=new Set;for(let e of a)n.has(e.avatar)||(n.add(e.avatar),t.push(e));for(let e of o)n.has(e.avatar)||(n.add(e.avatar),t.push(e));return ss(t,e.versionByAvatar,e.activeAvatar,r)}let s=n||t,c=bo(s),l=ts(s).baseKey,u=(c?e.byAvatarStem?.get(c):null)||(l?e.byBaseAvatarStem?.get(l):null)||(l?e.byBaseName?.get(l):null);return u?.length?u:[]}async function us(e=null){let t=e||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),n=Array.isArray(t?.world_names)?t.world_names:m()?.getWorldInfoNames?.()??[],r=new Set;for(let e=0;e<n.length;e++){let t=String(n[e]??``).trim();t&&r.add(t.toLowerCase())}return r}function ds(e,t){let n=String(e??``).trim()||`新世界书`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n;let i=n.replace(/\s*\(\d+\)$/,``)||`新世界书`;for(let e=2;e<1e5;e++){let n=`${i} (${e})`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n}let a=`${i}_${Date.now().toString(36)}`;return t.add(a.toLowerCase()),a}async function fs(e,t,{wiMod:n=null,reservedWorlds:r=null,updateList:i=!0}={}){let o=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),s=await us(o);if(r instanceof Set)for(let e of r)s.add(String(e).toLowerCase());let c=ds(e,s);return r instanceof Set&&r.add(c.toLowerCase()),await o.saveWorldInfo(c,t,!0),i&&await o.updateWorldInfoList?.(),c}function ps(e=new Date){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`}function ms(e=m()){if(!e||!Array.isArray(e.tags))return null;let t=e.tags.find(e=>e&&ie(e.name));if(!t){let n=0;for(let t of e.tags){let e=Number(t?.sort_order)||0;e>n&&(n=e)}t={id:typeof e.uuidv4==`function`?e.uuidv4():`tag-btu-backup-${Date.now().toString(36)}`,name:ne,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:n+1,is_hidden_on_character_card:!1,color:`#64748b`,color2:``,create_date:Date.now()},e.tags.push(t)}return t}async function hs(e,t,n,r,i){try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${t}`,`true`),e.setItem(`AlertRegex_${t}`,`true`)}catch{try{localStorage.setItem(`AlertWI_${t}`,`true`),localStorage.setItem(`AlertRegex_${t}`,`true`)}catch{}}let o=!1,s=i?.extensionSettings;if(s&&typeof s==`object`){Array.isArray(s.character_allowed_regex)&&s.character_allowed_regex.includes(e)&&(s.character_allowed_regex.includes(t)||(s.character_allowed_regex.push(t),o=!0));let i=s.tavern_helper?.script;i&&typeof i==`object`&&(Array.isArray(i.popuped?.characters)&&!i.popuped.characters.includes(t)&&(i.popuped.characters.push(t),o=!0),Array.isArray(i.enabled?.characters)&&i.enabled.characters.includes(e)&&!i.enabled.characters.includes(t)&&(i.enabled.characters.push(t),o=!0),r&&(Array.isArray(i.popuped?.worldbooks)&&!i.popuped.worldbooks.includes(r)&&(i.popuped.worldbooks.push(r),o=!0),n&&Array.isArray(i.enabled?.worldbooks)&&i.enabled.worldbooks.includes(n)&&!i.enabled.worldbooks.includes(r)&&(i.enabled.worldbooks.push(r),o=!0)))}o&&i?.saveSettingsDebounced?.()}function gs(e,t,n,r){let i=String(e??``).trim();if(!i)return!1;let a=new Set((t??[]).filter(Boolean)),o=new Set([...a].map(e=>yo(e))),s=String(r?.chatMetadata?.world_info??``).trim();if(s&&s===i)return!0;let c=Array.isArray(n?.world_info?.charLore)?n.world_info.charLore:[];for(let e of c)if(e?.name&&!o.has(e.name)&&Array.isArray(e.extraBooks)&&e.extraBooks.includes(i))return!0;for(let e of r?.characters??[])if(e?.avatar&&!a.has(e.avatar)&&String(e?.data?.extensions?.world??``).trim()===i)return!0;return!1}async function _s(e,{oldPrimaryWorld:t=``,wiMod:n=null,reservedWorlds:r=null,updateWorldList:i=!1,stamp:o=``}={}){let s=m();if(!s||!e?.avatar)throw Error(`缺少待备份的旧角色卡信息`);let c=o||ps(),l=typeof s.getRequestHeaders==`function`?s.getRequestHeaders():{"Content-Type":`application/json`},u=await fetch(`/api/characters/duplicate`,{method:`POST`,headers:l,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(!u.ok)throw Error(`备份旧卡失败（HTTP ${u.status}）`);let d=await u.json().catch(()=>null),f=String(d?.path??``).trim();if(!f||d?.error||f===e.avatar)throw Error(`备份旧卡失败，未生成有效副本`);s.tagMap=s.tagMap||{};let p=Array.isArray(s.tagMap[e.avatar])?[...s.tagMap[e.avatar]]:[],h=ms(s),g=[...new Set([...p,...h?.id?[h.id]:[]])];s.tagMap[f]=g,s.saveSettingsDebounced?.();let _=``,v=String(t??``).trim();if(v)try{let e=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),t=await us(e);if(e&&t.has(v.toLowerCase())){let t=await e.loadWorldInfo?.(v);t&&typeof t==`object`&&(_=await fs(`${v}-${c}备份`,structuredClone(t),{wiMod:e,reservedWorlds:r,updateList:i}),Ee({books:[_]}))}}catch(e){throw Error(`备份旧世界书「${v}」失败：${e?.message||e}`)}let y=`${String(e.name||yo(e.avatar)).trim()}-${c}备份`,b={fav:!1};_&&(b.world=_);try{await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:l,body:JSON.stringify({avatar:f,name:y,fav:!1,data:{name:y,extensions:b}}),cache:`no-cache`})}catch{}return await hs(e.avatar,f,v,_,s),{backupAvatar:f,backupDisplayName:y,backupWorldName:_}}async function vs(e){let t=m();if(!t||!e?.avatar)throw Error(`未找到可导出的旧角色卡`);let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/characters/export`,{method:`POST`,headers:n,body:JSON.stringify({format:`png`,avatar_url:e.avatar})});if(!r.ok)throw Error(`导出失败（HTTP ${r.status}）`);let i=await r.blob(),a=`${yo(e.avatar)||`character`}_backup.png`,o=document.createElement(`a`);return o.href=URL.createObjectURL(i),o.download=a,document.body.appendChild(o),o.click(),URL.revokeObjectURL(o.href),o.remove(),a}async function ys(e){if(!e?.avatar)return null;let t=m(),n=e;if((e.shallow||!e.data||typeof e.data!=`object`||!e.data.extensions)&&t)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(i.ok){let e=await i.json();e&&typeof e==`object`&&(n=e)}}catch{}let r=!!(C(n)||n?.data?.extensions?.fav===!0||n?.data?.extensions?.fav===`true`),i=String(n?.chat??e?.chat??``).replace(/\.jsonl$/i,``).trim(),a=String(n?.data?.extensions?.world??e?.data?.extensions?.world??``).trim();return{avatar:e.avatar,name:String(n?.name??e.name??yo(e.avatar)).trim(),oldFav:r,oldChat:i,oldPrimaryWorld:a,raw:n}}async function bs(e){if(typeof e?.isGenerating==`function`?e.isGenerating():e?.is_send_press)throw Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}async function xs(e){let t=m(),n=await a(()=>import(`/script.js`),[],import.meta.url);await bs(n);let r=new Set((Array.isArray(e)?e:[e]).filter(Boolean)),i=t?.characterId!==void 0&&t?.characterId!==null?Number(t.characterId):-1,o=Number.isInteger(i)&&i>=0?t?.characters?.[i]:null;if(!o?.avatar||!r.has(o.avatar))return{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null};let s=String(t?.chatId||o.chat||``).replace(/\.jsonl$/i,``).trim(),c=vo();try{if(typeof n.closeCurrentChat==`function`&&await n.closeCurrentChat()===!1)throw c(),Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}catch(e){throw c(),e}return{wasActive:!0,avatar:o.avatar,chatFile:s,releaseGuard:c}}async function Ss(e,{refreshCharacters:t=!0}={}){if(!e?.wasActive)return;let n=m(),r=await a(()=>import(`/script.js`),[],import.meta.url);try{t&&await n?.getCharacters?.();let i=m()?.characters??[],a=i.findIndex(t=>t?.avatar===e.avatar);if(a>=0){e.chatFile&&(i[a].chat=e.chatFile),typeof r.selectCharacterById==`function`&&await r.selectCharacterById(a,{switchMenu:!1,...e.chatFile?{chatFile:e.chatFile}:{}});let t=String(m()?.chatId??``).replace(/\.jsonl$/i,``).trim();e.chatFile&&t!==e.chatFile&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(e.chatFile)}}catch(e){console.warn(`[BetterTavern UI] 更新后恢复原聊天会话失败:`,e)}finally{e.releaseGuard?.()}}async function Cs(e){if(!e)return;let t=_(e),n=m();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.refreshCharacterAvatarImages==`function`&&await t.refreshCharacterAvatarImages(e)}catch{}let r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let o=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(o)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}async function ws(e,t=`请求失败`){let n=``;try{let t=await e.clone().json();n=String(t?.error||t?.message||``).trim()}catch{try{n=String(await e.text()).trim().slice(0,160)}catch{}}return n||`${t}（HTTP ${e.status}）`}async function Ts(e,t){if(!h())return;let n=t?.post_import;if(n?.has_agent_profiles||n?.has_agent_skills)try{(await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url)).enqueueImportedCharacterAgentAssetScan?.({avatarFileName:e,label:yo(e),character:t.character,postImport:n})}catch{}}async function Es(){if(!h())return()=>{};try{let e=await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url);return e.pauseImportedCharacterAgentAssetQueue?.(),()=>{try{e.resumeImportedCharacterAgentAssetQueue?.()}catch{}}}catch{return()=>{}}}function ec(e){return!e||typeof e!=`object`||!e.entries?0:Array.isArray(e.entries)?e.entries.length:typeof e.entries==`object`?Object.keys(e.entries).length:0}async function tc({targetChar:e,file:t=null,fileExt:n=``,stagedPath:r=``,targetName:i=``,originalName:o=``,backupOld:s=!0,worldPolicy:c=`keep`,desiredWorldName:l=``,embeddedBook:u=null,skipCharListRefresh:d=!1,skipActiveSessionManage:f=!1,reservedWorlds:p=null}={}){let g=m();if(!g)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);if(!t&&!r)throw Error(`缺少用于更新的角色卡文件`);await bs(await a(()=>import(`/script.js`),[],import.meta.url));let _=await ys(e);if(!_)throw Error(`无法读取目标旧卡信息`);let v=_.avatar,b=[],x=``,S=``,C=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null);if(s){typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`backup_character_lorebook`);let t=await _s(_.raw||e,{oldPrimaryWorld:_.oldPrimaryWorld,wiMod:C,reservedWorlds:p,updateWorldList:!1});x=t.backupAvatar,S=t.backupWorldName,b.push(S?`旧卡与旧世界书已备份`:`旧卡已备份`)}let w=f?{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null}:await xs([v]),T=w.chatFile||_.oldChat;try{typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`import_character_lorebook`);let e=String(n||(t?.name?.match(/\.(\w+)$/)?.[1]??`png`)).toLowerCase(),f=new FormData;r?f.append(`staged_path`,r):f.append(`avatar`,t),f.append(`file_type`,e),f.append(`user_name`,g.name1??`User`),f.append(`preserved_name`,v);let m=await fetch(`/api/characters/import`,{method:`POST`,headers:y(g),body:f,cache:`no-cache`});if(!m.ok)throw Error(await ws(m,`更新角色卡失败`));let E=await m.json().catch(()=>null);if(!E||E.error||!E.file_name)throw Error(String(E?.error||`更新角色卡失败，文件可能无效或已损坏`));let D=`${E.file_name}.png`,O=h(),k=_.oldPrimaryWorld,A=_.oldPrimaryWorld?`kept`:`none`,ee=!!S,j=String(l??``).trim(),te=_.oldPrimaryWorld?gs(_.oldPrimaryWorld,[v,x],C,g):!1,ne=!!_.oldPrimaryWorld&&(!j||j.toLowerCase()===_.oldPrimaryWorld.toLowerCase()),re=!!(s&&S&&ne&&!te);if(c===`bind-existing`)k=j,A=j?`bound`:`none`,j&&b.push(`绑定「${j}」`);else if(c===`import-new`){let e=!1,t=E.lorebook;if(O&&t&&typeof t==`object`){if(t.status===`decision`&&t.token){let n=globalThis.__TAURITAVERN__?.api?.characterCards?.resolveLorebookAdoption;if(typeof n==`function`){let r=await n(D,re&&t.can_update?`update`:`adopt`,t.token);typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,r,{skipPopup:!0,notify:!1}),r?.world&&(k=r.world,A=r.created||r.updated?`created`:`bound`,ee=!0,b.push(`世界书「${k}」`),e=!0)}}else t.status===`linked`&&t.world&&(typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,t,{skipPopup:!0,notify:!1}),k=t.world,A=t.created?`created`:`kept`,t.created&&(ee=!0),(t.created||t.world!==_.oldPrimaryWorld)&&b.push(`世界书「${k}」`),e=!0)}if(!e){let e=u;if(!e)try{let t=await fetch(`/api/characters/get`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar_url:D}),cache:`no-cache`});if(t.ok){let n=await t.json();e=n?.data?.character_book??n?.character_book??null}}catch{}if(ec(e)>0&&C){let t=typeof C.convertCharacterBook==`function`?C.convertCharacterBook(e):{entries:{}};re?(await C.saveWorldInfo(_.oldPrimaryWorld,t,!0),k=_.oldPrimaryWorld):k=await fs(j||String(e.name??``).trim()||`${i||_.name} 的世界书`,t,{wiMod:C,reservedWorlds:p,updateList:!1}),A=`created`,ee=!0,b.push(`世界书「${k}」`)}}}else k=_.oldPrimaryWorld,A=_.oldPrimaryWorld?`kept`:`none`,O&&E.lorebook?.status===`linked`&&E.lorebook.created&&(ee=!0);let ie={},ae={};_.oldFav&&(ie.fav=!0,ae.fav=!0),T&&(ie.chat=T),A===`kept`||A===`created`||A===`bound`?ae.world=k:c===`keep`&&!_.oldPrimaryWorld&&(ae.world=``);let oe=String(i??``).trim(),se=String(o??``).trim();if(oe&&se&&oe!==se&&e!==`json`&&(ie.name=oe,ie.data={...ie.data||{},name:oe}),Object.keys(ae).length>0&&(ie.data={...ie.data||{},extensions:{...ie.data?.extensions||{},...ae}}),Object.keys(ie).length>0){let e=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar:D,...ie}),cache:`no-cache`});e.ok||console.warn(`[BetterTavern UI] 更新后回写保留元数据失败:`,e.status)}try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${D}`,`true`)}catch{}return await Ts(D,E),await Cs(D),d||(ee&&C&&await C.updateWorldInfoList?.(),await g.getCharacters?.()),w.wasActive&&await Ss(w,{refreshCharacters:d}),{avatar:D,backupAvatar:x,backupWorldName:S,worldName:k,worldAction:A,favRestored:_.oldFav,chatRestored:!!T,worldListTouched:ee,notes:b,data:E}}catch(e){throw w.wasActive&&await Ss(w,{refreshCharacters:!0}),e}}function nc(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}async function rc({targetChar:e,url:t,backupOld:n=!0,worldPolicy:r=`keep`}={}){let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);let o=String(t??``).trim();if(!o)throw Error(`请输入有效的角色卡链接`);await bs(await a(()=>import(`/script.js`),[],import.meta.url));let s=globalThis.__TAURITAVERN__?.api?.characterCards;if(h()&&typeof s?.stageFromUrl==`function`){let t=await s.stageFromUrl(o);if(!t?.path)throw Error(`未能从该链接下载到角色卡文件`);let i=(String(t.path).match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await tc({targetChar:e,stagedPath:t.path,fileExt:i,backupOld:n,worldPolicy:r})}let c=nc(o)?`/api/content/importURL`:`/api/content/importUUID`,l=await fetch(c,{method:`POST`,headers:i.getRequestHeaders(),body:JSON.stringify({url:o}),cache:`no-cache`});if(!l.ok)throw Error(await ws(l,`从链接获取角色卡失败`));let u=l.headers.get(`X-Custom-Content-Type`);if(u&&u!==`character`)throw Error(`该链接返回的内容不是角色卡文件`);let d=await l.blob();if(!d||d.size===0)throw Error(`链接返回的文件为空`);let f=(l.headers.get(`Content-Disposition`)||``).match(/filename="?([^";\r\n]+)"?/i)?.[1]?.trim()||`character.png`,p=(f.match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await tc({targetChar:e,file:new File([d],f,{type:d.type||`application/octet-stream`}),fileExt:p,backupOld:n,worldPolicy:r})}var ic=`st-ws-favorites`,ac=new Set([`ai-config-button`,`sys-settings-button`,`advanced-formatting-button`,`WI-SP-button`,`user-settings-button`,`backgrounds-button`,`extensions-settings-button`,`persona-management-button`,`rightNavHolder`]),oc=`better-tavern-ui:ws-outline-prefs:v1`,sc=new Set([`extensions_settings`,`extensions_settings2`,`user-settings-block-content`,`rm_extensions_block`,`left-nav-panel`,`user-settings-block`,`AdvancedFormatting`]),cc=null,lc=new Set;function uc(){if(cc)return cc;try{let e=localStorage.getItem(oc),t=e?JSON.parse(e):null;if(t&&typeof t==`object`&&!Array.isArray(t))return cc={modules:t.modules&&typeof t.modules==`object`&&!Array.isArray(t.modules)?t.modules:{},favorites:Array.isArray(t.favorites)?t.favorites.filter(e=>e&&typeof e.key==`string`&&typeof e.moduleId==`string`&&typeof e.itemKey==`string`):[]}}catch{}return cc={modules:{},favorites:[]}}function dc(){if(cc)try{localStorage.setItem(oc,JSON.stringify(cc))}catch{}}function fc(){let e=mc().length;for(let t of[...lc])try{t(e)}catch{}}function pc(e){return typeof e==`function`?(lc.add(e),()=>lc.delete(e)):()=>{}}function mc(){return uc().favorites}function hc(){return uc().favorites.length}function gc(e,t){return`${e}::${t}`}function _c(e,t){let n=gc(e,t);return uc().favorites.some(e=>e.key===n)}function vc({moduleId:e,itemKey:t,label:n,kind:r=`anchor`,parentKey:i=``,icon:a=``,toolSource:o=``}){if(!e||!t)return!1;let s=uc(),c=gc(e,t),l=s.favorites.findIndex(e=>e.key===c),u=!1;return l>=0?s.favorites.splice(l,1):(s.favorites.push({key:c,moduleId:e,itemKey:t,label:String(n||``).trim()||t,kind:r,parentKey:i||``,icon:a||``,toolSource:o||``}),u=!0),dc(),fc(),u}function yc(e){let t=uc(),n=t.favorites.findIndex(t=>t.key===e);return n<0?!1:(t.favorites.splice(n,1),dc(),fc(),!0)}function bc(e,t,n){if(!e||!t||!n)return;let r=uc(),i=gc(e,t),a=r.favorites.find(e=>e.key===i);a&&a.label!==n&&(a.label=n,dc())}function xc(e){if(!Array.isArray(e)||e.length===0)return;let t=uc(),n=new Map(t.favorites.map(e=>[e.key,e])),r=[],i=new Set;for(let t of e){let e=n.get(t);e&&!i.has(t)&&(i.add(t),r.push(e))}for(let e of t.favorites)i.has(e.key)||r.push(e);t.favorites=r,dc(),fc()}function Sc(e){let t=uc();t.modules[e]&&typeof t.modules[e]==`object`||(t.modules[e]={order:[],hidden:[]});let n=t.modules[e];return Array.isArray(n.order)||(n.order=[]),Array.isArray(n.hidden)||(n.hidden=[]),n}function Cc(e){let t=uc().modules[e];return!t||typeof t!=`object`?{order:[],hidden:[]}:{order:Array.isArray(t.order)?t.order:[],hidden:Array.isArray(t.hidden)?t.hidden:[]}}function wc(e){let t=Cc(e);return t.order.length>0||t.hidden.length>0}function Tc(e,t){if(!e||!Array.isArray(t))return;let n=Sc(e),r=[],i=new Set;for(let e of t)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));for(let e of n.order)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));n.order=r,dc()}function Ec(e,t,n){if(!e||!t)return;let r=Sc(e),i=r.hidden.indexOf(t);n?i<0&&r.hidden.push(t):i>=0&&r.hidden.splice(i,1),dc()}function el(e){if(!e)return;let t=uc();Object.hasOwn(t.modules,e)&&(delete t.modules[e],dc())}function tl(e,t=``){if(e.id===`__top__`||e.id===`us-top`||e.kind===`tt-assistant`)return`id:${e.id}`;let n=e.el,r=String(e.label||``).trim().toLowerCase();if(d(n)){let t=n.id||``;if(t&&!sc.has(t))return`el:${t}`;let i=(n.hasAttribute(`script_id`)?n:n.closest?.(`[script_id]`))?.getAttribute?.(`script_id`)||``;if(i)return`script:${i}:${r||e.kind}`}return`${e.kind===`anchor-sub`&&t?`sub:${t}:`:`lbl:${e.kind}:`}${r||e.id}`}function nl(e){return!(!e||e.id!==`__top__`&&e.id!==`us-top`&&e.kind!==`tt-assistant`)}function rl(e,t){if(!Array.isArray(t)||t.length===0)return[];let n=[],r=[],i=null,a=new Map,o=e=>{let t=(a.get(e)||0)+1;return a.set(e,t),t===1?e:`${e}#${t}`};for(let e of t)if(nl(e)){let t=o(tl(e));n.push({...e,key:t,parentKey:``,hidden:!1,pinnedTop:!0}),i=null}else if(e.kind===`anchor-sub`&&i){let t=o(tl(e,i.primary.key));i.subs.push({...e,key:t,parentKey:i.primary.key,hidden:!1,pinnedTop:!1})}else{let t=o(tl(e));i={primary:{...e,key:t,parentKey:``,hidden:!1,pinnedTop:!1},subs:[]},r.push(i)}let s=Cc(e),c=new Map;s.order.forEach((e,t)=>c.set(e,t));let l=new Set(s.hidden),u=e=>{let t=e.map((e,t)=>({entry:e,idx:t,pos:c.has(e.key)?c.get(e.key):2**53-1}));return t.sort((e,t)=>e.pos-t.pos||e.idx-t.idx),t.map(e=>e.entry)},d=r.map((e,t)=>{e.primary.hidden=l.has(e.primary.key);for(let t of e.subs)t.hidden=l.has(t.key);let n=u(e.subs.filter(e=>!e.hidden)),r=u(e.subs.filter(e=>e.hidden));return e.subs=[...n,...r],{block:e,idx:t,hidden:e.primary.hidden,pos:c.has(e.primary.key)?c.get(e.primary.key):2**53-1}});d.sort((e,t)=>e.hidden===t.hidden?e.pos-t.pos||e.idx-t.idx:e.hidden?1:-1);let f=[...n];for(let{block:e}of d){f.push(e.primary);for(let t of e.subs)f.push({...t,groupHidden:e.primary.hidden})}return f}function il(e){return d(e)?e.classList.contains(`inline-drawer`)||e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`)||e.id===`completion_prompt_manager`?!1:e.matches(`h1, h2, h3, h4, h5, .standoutHeader, .title_restorable, .st-set-subhead`):!0}function al(e){if(!d(e))return!1;if(e.classList.contains(`st-ws-ext-flat-cols`)||e.classList.contains(`st-ws-stack-cols`)||e.classList.contains(`st-set-page`))return!0;let t=getComputedStyle(e);return t.display===`block`||t.display===`flex`&&t.flexDirection===`column`}function ol(e,t,n,r){if(!d(e)||il(e))return null;if(n===`extensions`&&d(r)&&r.contains(e)){let t=e.parentElement;for(;t&&t!==r&&(t.id===`extensions_settings`||t.id===`extensions_settings2`||getComputedStyle(t).display===`contents`);)t=t.parentElement;if(t===r)return{host:r,itemEl:e}}let i=e.parentElement;return!d(i)||t&&!t.contains(i)&&i!==t||!al(i)?null:{host:i,itemEl:e}}function sl(e){if(d(e)){e.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),e.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`.st-ws-ext-flat-cols, .st-ws-order-parent, .st-ws-order-item, .st-ws-block-hidden, .st-ws-sec-collapsed`))t.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),t.style.removeProperty(`--btu-ws-order`)}}function cl({scope:e,mode:t,items:n,setDrawerOpen:r}){if(!d(e)||!Array.isArray(n))return;sl(e);let i=n.some(e=>e.hidden);if(!(n.length>1)&&!i)return;let a=null;if(t===`extensions`){let t=e.querySelector(`#extensions_settings`),n=e.querySelector(`#extensions_settings2`),r=t?.parentElement||n?.parentElement;d(r)&&r!==e&&(a=r)}let o=new Map,s=0;for(let r of n){if(r.pinnedTop||!d(r.el))continue;let n=ol(r.el,e,t,a);if(!n)continue;let{host:i,itemEl:c}=n;o.has(i)||o.set(i,[]);let l=o.get(i);l.some(e=>e.itemEl===c)||l.push({itemEl:c,item:r,seq:++s})}for(let[e,t]of o){if(!(t.some(e=>e.item.hidden)||ul(t.map(e=>e.itemEl))))continue;e===a?e.classList.add(`st-ws-ext-flat-cols`):e.classList.add(`st-ws-order-parent`);let n=100,i=9e4,o=new Set;for(let{itemEl:e,item:a}of t){let t=a.hidden?++i:++n;o.add(e),e.classList.add(`st-ws-order-item`),e.style.setProperty(`--btu-ws-order`,String(t)),a.hidden&&(e.classList.add(`st-ws-block-hidden`),dl(e,r))}if(e===a){let t=5e4;for(let n of ll(e)){if(o.has(n)||getComputedStyle(n).visibility===`hidden`)continue;let e=n.getBoundingClientRect();e.width<16||e.height<12||(n.classList.add(`st-ws-order-item`),n.style.setProperty(`--btu-ws-order`,String(++t)))}}}}function ll(e,t=[],n=0){if(!d(e)||n>5)return t;for(let r of e.children){if(!d(r))continue;let e=getComputedStyle(r);e.display!==`none`&&(e.display===`contents`?ll(r,t,n+1):t.push(r))}return t}function ul(e){if(e.length<2)return!1;for(let t=1;t<e.length;t++)if(e[t-1].compareDocumentPosition(e[t])&Node.DOCUMENT_POSITION_PRECEDING)return!0;return!1}function dl(e,t){if(!d(e))return;if(e.classList.contains(`inline-drawer`)){t?.(e,!1);return}if(e.tagName?.toUpperCase()===`DETAILS`){e.open=!1;return}let n=e.querySelector(`:scope > .inline-drawer`)||e.querySelector(`.inline-drawer`);d(n)&&!e.classList.contains(`st-ws-sec-block`)?t?.(n,!1):(e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`))&&e.classList.add(`st-ws-sec-collapsed`)}var fl=[`style/core.css`],pl=[`style/tokens.css`,`style/chrome.css`,`style/shelf.css`],ml=[`st-dragging-card`,`st-dragging-tag`,`st-dragging-wi-book`,`st-dragging-wi-group`],hl=[`application/x-st-char-idx`,`application/x-st-char-avatars`,`application/x-st-tag-ids`,`application/x-st-wi-books`,`application/x-st-wi-groups`],gl=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag], [data-drop-tag-order], [data-drop-delete-chars], [data-drop-delete-tags], [data-idx], [data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global], [data-drop-wi-group-order], [data-drop-delete-wi]`,_l=null,vl=`0`,yl=!0,bl=``,xl=0,Sl=0,Cl=new Map,wl=new Map,Tl=new Set;function El(e,t,{beforeSkin:n=!1}={}){if(Cl.get(e)?.isConnected)return Promise.resolve();let r=xl,i=document.createElement(`link`);i.rel=`stylesheet`,i.dataset.stModernUi=e;let a=_l||new URL(`./`,String(import.meta.url));i.href=`${new URL(e,a).href}?b=${encodeURIComponent(t||bl||vl)}`;let o=new Promise(t=>{i.onload=()=>{r!==xl&&i.remove(),t()},i.onerror=()=>{console.warn(`[BetterTavern UI] 样式加载失败:`,e),r!==xl&&i.remove(),t()}});if(n){let e=document.head.querySelector(`#st-modern-skin-vars, link[data-st-modern-skin-css]`);e?document.head.insertBefore(i,e):document.head.appendChild(i)}else document.head.appendChild(i);return Cl.set(e,i),o}async function eu({forceBust:e=!1,bust:t=``}={}){let n=t||(e?`${vl}+${Date.now().toString(36)}`:vl);bl=n,await Promise.all((yl?fl:pl).map(e=>El(e,n)))}function tu(e){Tl.add(e);let t=wl.get(e);if(t)return t;let n=El(e,bl||vl,{beforeSkin:!0});return wl.set(e,n),n}function nu({resetLazyCss:e=!0}={}){xl+=1;for(let e of Cl.values())e.remove();Cl.clear(),wl.clear(),e&&Tl.clear()}async function ru(){let e=[...Tl];nu({resetLazyCss:!1});let t=`${vl}+${Date.now().toString(36)}`;bl=t,await Promise.all([eu({bust:t}),...e.map(e=>El(e,t,{beforeSkin:!0}))])}var iu=null,au=null;function ou(e){let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(28,Math.max(2,t)):10}function su(){return iu?Promise.resolve(iu):(au||(au=a(()=>import(`./chunks/fast-blur.DBUqdEx2.js`).then(e=>(iu=e,e)),[],import.meta.url).catch(e=>(au=null,console.error(`[BetterTavern UI] 加载快速模糊模块失败:`,e),null))),au)}function cu({enabled:e,radius:t}={}){if(!e)return iu?.syncFastBlur?.({enabled:!1,radius:t}),Promise.resolve();let n=Sl;return su().then(e=>{e&&n===Sl&&e.syncFastBlur({enabled:!0,radius:t})})}function lu(e){iu?.refreshFastBlur?.(e)}function uu(e=10){return iu?iu.getFastBlurRadius():ou(e)}var du=null,fu=null,pu=!1,mu=null,hu=!1,gu=0;function _u(e){if(ml.some(e=>document.body.classList.contains(e)))return!0;let t=e.dataTransfer?.types;if(!t)return!1;let n=[...t];return hl.some(e=>n.includes(e))}function vu(e){if(_u(e))return!1;let t=e.dataTransfer?.types;if(!t||![...t].includes(`Files`))return!1;let n=e.dataTransfer?.items;return!(n&&n.length>0&&![...n].some(e=>e.kind===`file`))}function yu(e){!_u(e)&&vu(e)&&(e.preventDefault(),gu+=1,Eu().then(e=>{e&&gu>0&&e.syncEarlyDragDepth?.(gu)}))}function bu(e){!_u(e)&&vu(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))}function xu(e){!_u(e)&&vu(e)&&(gu=Math.max(0,gu-1))}function Su(e){if(_u(e)){if(!e.target?.closest?.(gl)){e.preventDefault(),e.stopPropagation();for(let e of ml)document.body.classList.remove(e)}return}if(!vu(e))return;e.preventDefault(),e.stopPropagation();let t=e.dataTransfer?.files?[...e.dataTransfer.files]:[];gu=0,t.length>0&&Eu().then(e=>e?.importDroppedFiles?.(t))}function Cu(){hu||(hu=!0,gu=0,window.addEventListener(`dragenter`,yu,!0),window.addEventListener(`dragover`,bu,!0),window.addEventListener(`dragleave`,xu,!0),window.addEventListener(`drop`,Su,!0))}function wu(){hu&&(hu=!1,gu=0,window.removeEventListener(`dragenter`,yu,!0),window.removeEventListener(`dragover`,bu,!0),window.removeEventListener(`dragleave`,xu,!0),window.removeEventListener(`drop`,Su,!0))}function Tu(){return du?Promise.resolve(du):(fu||(fu=a(()=>import(`./chunks/importer.TkmnZevl.js`).then(e=>(du=e,e)),[],import.meta.url).catch(e=>(fu=null,console.error(`[BetterTavern UI] 加载导入模块失败:`,e),null))),fu)}async function Eu(){let e=Sl,[,t]=await Promise.all([tu(`style/importer.css`),Tu()]);return!t||e!==Sl?null:(pu||(wu(),t.mountImporter(mu??{}),pu=!0),t)}function ed(e={}){mu=e,pu||Cu()}async function td(e){(await Eu())?.openImporter(e)}function nd(){pu&&du?.closeImporter?.()}function rd(){return!!(pu&&du?.isImporterOpen?.())}var id=null,ad=null,od=!1,sd=null;function cd(){return id?Promise.resolve(id):(ad||(ad=a(()=>import(`./chunks/detail.CpvcLeK5.js`).then(e=>(id=e,e)),[],import.meta.url).catch(e=>(ad=null,console.error(`[BetterTavern UI] 加载角色详情模块失败:`,e),null))),ad)}async function ld(){let e=Sl,[,t]=await Promise.all([tu(`style/detail.css`),cd()]);return!t||e!==Sl?null:(od||(t.mount(sd??{}),od=!0),t)}function ud(e={}){sd=e}async function dd(e,t){(await ld())?.open(e,t)}async function fd(e){(await ld())?.openCurrent(e)}function pd(){od&&id?.close?.()}function md(){return!od||!id?!1:typeof id.handleBack==`function`?!!id.handleBack():id.isOpen?.()?(id.close?.(),!0):!1}function hd(){return!!(od&&id?.isOpen?.())}function gd(){od&&(id?.unmount?.(),od=!1),sd=null}var _d=null,vd=null,yd=!1,bd=null;function xd(){return _d?Promise.resolve(_d):(vd||(vd=a(()=>import(`./chunks/timeline.Dny5B7T3.js`).then(e=>(_d=e,e)),[],import.meta.url).catch(e=>(vd=null,console.error(`[BetterTavern UI] 加载时间线模块失败:`,e),null))),vd)}async function Sd(){let e=Sl,[,t]=await Promise.all([tu(`style/timeline.css`),xd()]);return!t||e!==Sl?null:(yd||(t.mount(bd??{}),yd=!0),t)}function Cd(e={}){bd=e}async function wd(e){(await Sd())?.open(e)}function Td(){yd&&(_d?.unmount?.(),yd=!1),bd=null}var Ed=null,ef=null,tf=!1,nf=null;function rf(){return Ed?Promise.resolve(Ed):(ef||(ef=a(()=>import(`./chunks/workspace.DUhd86pE.js`).then(e=>(Ed=e,e)),[],import.meta.url).catch(e=>(ef=null,console.error(`[BetterTavern UI] 加载设置工作台模块失败:`,e),null))),ef)}async function af(){let e=Sl,[,t]=await Promise.all([tu(`style/workspace.css`),rf()]);return!t||e!==Sl?null:(tf||(t.mountWorkspace(nf??{}),tf=!0),t)}function of(e={}){nf=e}async function sf(e,t){(await af())?.openWorkspace(e,t)}function cf(){tf&&Ed?.closeWorkspace?.()}function lf(){return!!(tf&&Ed?.handleWorkspaceBack?.())}function uf(){return!!(tf&&Ed?.isWorkspaceOpen?.())}function df(){return tf?Ed?.getActiveWorkspaceModule?.()??null:null}var ff=null,pf=null;function mf(){return ff?Promise.resolve(ff):(pf||(pf=a(()=>import(`./chunks/worldinfo.DfwTD0HP.js`).then(e=>(ff=e,e)),[],import.meta.url).catch(e=>(pf=null,console.error(`[BetterTavern UI] 加载世界书模块失败:`,e),null))),pf)}async function hf(e,t={}){let n=Sl,[,r]=await Promise.all([tu(`style/worldinfo.css`),mf()]);r&&n===Sl&&e?.isConnected&&df()===`worldinfo`&&await r.mountWorldInfoView(e,t)}function gf(){ff?.unmountWorldInfoView?.()}function _f(){return ff?ff.refreshWorldInfoView?.():void 0}function vf(){return!!ff?.handleWorldInfoBack?.()}async function yf(){return(await mf())?.syncNativeWorldInfoSelectUI?.()}async function bf(e,t){let n=await mf();if(!n)throw Error(`世界书模块加载失败`);return n.deleteWorldBooksSilently(e,t)}var xf=null,Sf=null;function Cf(){return xf?Promise.resolve(xf):(Sf||(Sf=a(()=>import(`./chunks/extensions-manager.BL1gb2jg.js`).then(e=>(xf=e,e)),[],import.meta.url).catch(e=>(Sf=null,console.error(`[BetterTavern UI] 加载第三方扩展管理模块失败:`,e),null))),Sf)}async function wf(e={}){let t=Sl,[,n]=await Promise.all([tu(`style/extensions-manager.css`),Cf()]);n&&t===Sl&&await n.openExtensionsManager(e)}function Tf(){return!!xf?.handleExtensionsManagerBack?.()}var Ef=null,ep=null,tp=!1,np=null,rp=null;function ip(){return np?Promise.resolve(np):(rp||(rp=a(()=>import(`./chunks/onboarding.pdUQP3XY.js`).then(e=>(np=e,e)),[],import.meta.url).catch(e=>(rp=null,console.error(`[BetterTavern UI] 加载首次引导模块失败:`,e),null))),rp)}async function ap(e={}){let t=Sl,[,n]=await Promise.all([tu(`style/workspace.css`),ip()]);n&&t===Sl&&n.openOnboardingModal(e)}function op(){return!!np?.handleOnboardingBack?.()}function sp(){return Ef?Promise.resolve(Ef):(ep||(ep=a(()=>import(`./chunks/reader-tools.DaZFjq-a.js`).then(e=>(Ef=e,e)),[],import.meta.url).catch(e=>(ep=null,console.error(`[BetterTavern UI] 加载阅读划词模块失败:`,e),null))),ep)}async function cp(){let e=Sl,[,t]=await Promise.all([tu(`style/reader-tools.css`),sp()]);return!t||e!==Sl?null:(tp||(t.mountReaderTools(),tp=!0),t)}async function lp(e=`notes`,t={}){(await cp())?.openReaderDrawer?.(e,t)}function up(){return!!(tp&&Ef?.handleReaderToolsBack?.())}function dp(){tp&&Ef?.notifyReaderMarksChanged?.()}var fp=0,pp=0;function mp(){fp&&(clearTimeout(fp),fp=0),pp&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(pp),pp=0)}function hp(){if(navigator.connection?.saveData)return;mp();let e=Sl,t=()=>{fp=pp=0,e===Sl&&(cd(),rf())};fp=window.setTimeout(()=>{fp=0,e===Sl&&(typeof requestIdleCallback==`function`?pp=requestIdleCallback(t,{timeout:3e3}):t())},1800)}function gp(){Sl+=1,mp(),wu(),pu&&(du?.unmountImporter?.(),pu=!1),mu=null,xf?.unmountExtensionsManager?.(),gd(),Td(),tf&&(Ed?.unmountWorkspace?.(),tf=!1),nf=null,gf(),tp&&(Ef?.unmountReaderTools?.(),tp=!1),np?.closeOnboardingModal?.(),iu?.unmountFastBlur?.()}var _p=150,vp=2,yp=768,bp=12e3,xp=[{value:`toast-top-left`,label:`左上`},{value:`toast-top-center`,label:`顶部居中`},{value:`toast-top-right`,label:`右上`},{value:`toast-bottom-left`,label:`左下`},{value:`toast-bottom-center`,label:`底部居中`},{value:`toast-bottom-right`,label:`右下`}],Sp=[{value:`dismiss`,label:`点击清除`},{value:`open`,label:`打开通知中心并展开`}],Cp=new Set(xp.map(e=>e.value)),wp={error:{label:`错误`,icon:`fa-solid fa-circle-xmark`,defaultTimeout:8e3},warning:{label:`警告`,icon:`fa-solid fa-triangle-exclamation`,defaultTimeout:6e3},success:{label:`成功`,icon:`fa-solid fa-circle-check`,defaultTimeout:4e3},info:{label:`提示`,icon:`fa-solid fa-circle-info`,defaultTimeout:4e3}},Tp=new Set([`SlashCommandParserError`,`SlashCommandExecutionError`,`Slash Command Execution Error`]),Ep=!1,em=!1,tm=null,nm=null,rm=0,I=[],im=[],am=[],om=null,sm=0,cm=0,lm=new WeakMap,um=new Set,dm=new Set,L=null,fm=null,pm=null,mm=null,hm=null,R=null,gm=!1,_m=!1,vm=`all`,ym=`all`,bm=``,xm=0,Sm=new Set,Cm=0,wm=null,Tm=null,Em=null,eh=null,th=null,nh=!1,rh=`toast-top-center`;function ih(){return(window.innerWidth||1024)<=yp}function ah(e){let t=String(e||``).trim();return Cp.has(t)?t:`toast-top-center`}function oh(){try{let e=document.getElementById(`toastr_position`)?.value;if(e&&Cp.has(e))return e}catch{}try{let e=globalThis.toastr?.options?.positionClass;if(e&&Cp.has(e))return e}catch{}return rh||`toast-top-center`}function sh(e){let t=ah(e);rh=t;try{globalThis.toastr?.options&&(globalThis.toastr.options.positionClass=t)}catch{}try{let e=document.getElementById(`toastr_position`);e&&e.value!==t&&(typeof globalThis.jQuery==`function`?globalThis.jQuery(e).val(t).trigger(`change`):(e.value=t,e.dispatchEvent(new Event(`change`,{bubbles:!0}))))}catch{}rg()}function ch(){let e=document.body;if(e?.classList.contains(`st-shelf-open`))return document.getElementById(`st-ext-manager`)?.classList.contains(`is-open`)?{kind:`shelf`,key:`shelf`,label:`首页 · 扩展管理`,shortLabel:`首页`}:e.classList.contains(`st-ws-open`)?{kind:`shelf`,key:`shelf`,label:`首页 · 设置`,shortLabel:`首页`}:{kind:`shelf`,key:`shelf`,label:`首页`,shortLabel:`首页`};let t=function(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}();if(t?.groupId&&Array.isArray(t.groups)){let e=t.groups.find(e=>String(e?.id)===String(t.groupId)),n=String(e?.name||`群聊`).trim();return{kind:`group`,key:`group:${t.groupId}`,label:`群聊 · ${n}`,shortLabel:n}}let n=t?.characterId;if(n!=null&&t?.characters?.[n]){let e=t.characters[n],r=String(e?.name||`角色卡`).trim();return{kind:`char`,key:e?.avatar?`char:${e.avatar}`:`char:${n}`,label:r,shortLabel:r}}return{kind:`temp`,key:`temp`,label:`临时对话`,shortLabel:`临时对话`}}function lh(e,{isHtml:t=!1}={}){if(e==null)return{plainText:``,hasPre:!1,codeBlock:``,summaryLines:[]};if(typeof e==`string`&&(!t||!/[<&]/.test(e))){let t=e.replace(/\r\n/g,`
`).trim();return{plainText:t,hasPre:!1,codeBlock:``,summaryLines:t?[t]:[]}}let n=document.createElement(`div`);if(typeof e==`string`)n.innerHTML=e;else if(d(e))n.appendChild(e.cloneNode(!0));else if(typeof e==`object`&&e.jquery&&e[0])n.appendChild(e[0].cloneNode(!0));else{let t=String(e).trim();return{plainText:t,hasPre:!1,codeBlock:``,summaryLines:t?[t]:[]}}let r=[...n.querySelectorAll(`pre`)],i=r.map(e=>(e.textContent||``).replace(/\r\n/g,`
`).replace(/^\n+|\n+$/g,``)).filter(Boolean);for(let e of r)e.remove();for(let e of n.querySelectorAll(`br`))e.replaceWith(`
`);for(let e of n.querySelectorAll(`div, p, li, h1, h2, h3, h4`))e.append(`
`);let a=(n.textContent||``).replace(/\r\n/g,`
`).split(`
`).map(e=>e.replace(/[ \t]+/g,` `).trim()).filter(Boolean).join(`
`),o=i.join(`

`);return{plainText:[a,o].filter(Boolean).join(`
`),hasPre:i.length>0,codeBlock:o,summaryLines:a?a.split(`
`):[]}}function uh(e,t=!1){return lh(e,{isHtml:t}).plainText}function dh(e){let t=Math.max(0,Math.floor((Date.now()-e)/1e3));if(t<10)return`刚刚`;if(t<60)return`${t}秒前`;let n=Math.floor(t/60);if(n<60)return`${n}分钟前`;let r=Math.floor(n/60);return r<24?`${r}小时前`:`${Math.floor(r/24)}天前`}function fh(e){let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}async function ph(e){let t=String(e||``);if(!t)return!1;try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let e=document.createElement(`textarea`);e.value=t,e.setAttribute(`readonly`,``),e.style.cssText=`position:fixed;left:-9999px;top:0;opacity:0;`,document.body.appendChild(e),e.select();let n=document.execCommand(`copy`);return e.remove(),n}catch{return!1}}function mh(e){let t=[];e.titleText&&t.push(e.titleText);let n=e.domMessageNode?uh(e.domMessageNode,!0):e.plainText;return n&&t.push(n),t.join(`
`)}function hh(e){let t=`[${fh(e.timestamp)}] [${e.origin?.label||`首页`}]${e.count>1?` (×${e.count})`:``}${e.titleText?` ${e.titleText}`:``}`,n=e.domMessageNode?uh(e.domMessageNode,!0):e.plainText;return n?`${t}
${n}`:t}function gh(e){return typeof globalThis.jQuery==`function`?globalThis.jQuery(e):e}function _h(e){return e?d(e)?e:typeof e==`object`&&e[0]&&d(e[0])?e[0]:null:null}function vh(e){try{let t=window.getSelection?.();if(!t||t.isCollapsed||!t.toString().trim())return!1;let n=t.anchorNode,r=t.focusNode;return!!(n&&e.contains(n)||r&&e.contains(r))}catch{return!1}}function yh(e){if(!e)return;let t=e.querySelector(`i`);if(t){let n=t.className;t.className=`fa-solid fa-check`,e.classList.add(`is-copied`),clearTimeout(e._copyTimer),e._copyTimer=window.setTimeout(()=>{t.className=n,e.classList.remove(`is-copied`)},1200)}}function bh(){return N().notifClickAction===`open`?`open`:`dismiss`}function xh(){let e=N(),t=e.modernNotifications!==!1,n=t&&e.notifShowBadge!==!1,r=0,i=0;for(let e of I)e.missed&&!e.read&&(r+=1,e.level===`error`&&(i+=1));return{enabled:t,allowDot:n,unreadCount:r,unreadErrorCount:i,showDot:n&&r>0,hasError:i>0,totalCount:I.length}}function Sh(e){if(typeof e!=`function`)return()=>{};dm.add(e);try{e(xh())}catch{}return()=>{dm.delete(e)}}function Ch(){let e=xh();for(let t of[...dm])try{t(e)}catch{}}function wh(e){if(!e)return;let t=!e.read||e.missed;e.read=!0,e.missed=!1,t&&Ch()}function Th(e){!e||e.isSticky||e.read||e.missed||(e.missed=!0,Ch())}function Eh(){let e=!1;for(let t of I)(!t.read||t.missed)&&(t.read=!0,t.missed=!1,e=!0);sm=cm=0,ug(),e&&Ch()}function eg(e){for(I.unshift(e);I.length>_p;){let e=-1;for(let t=I.length-1;t>=0;--t)if(I[t].level!==`error`){e=t;break}e<0&&(e=I.length-1),I.splice(e,1)}gm&&Tg()}function tg(e,t,n){let r=Date.now(),i=[...im];om&&i.push(om);for(let r of i)if(!r.isSticky&&!r.hasExternalOnClick&&r.level===e&&r.titleText===t&&r.plainText===n)return{record:r,isVisible:!0};let a=I[0];return a&&!a.isSticky&&!a.hasExternalOnClick&&a.level===e&&a.titleText===t&&a.plainText===n&&r-a.timestamp<=bp?{record:a,isVisible:!1}:null}function ng({promote:e=!1}={}){if(!L||!L.isConnected)return;let t=im.length>0||am.length>0||om!==null||cm>0;if(L.classList.toggle(`is-empty`,!t),typeof L.showPopover==`function`)try{if(t){let t=L.matches(`:popover-open`);t&&e?(L.hidePopover(),L.showPopover()):t||L.showPopover()}else L.matches(`:popover-open`)&&L.hidePopover()}catch{}}function rg(){if(!L)return;let e=ih(),t=ah(rh);L.dataset.mode=e?`mobile`:`desktop`,L.dataset.pos=t;let n=t.includes(`bottom`),r=t.includes(`left`),i=t.includes(`right`);L.dataset.vEdge=n?`bottom`:`top`,L.dataset.hEdge=r?`left`:i?`right`:`center`}function ig(e){e?.timerId&&(clearTimeout(e.timerId),e.timerId=0)}function ag(e,t,n){if(!e||e.isSticky)return;ig(e);let r=n??e.remainingMs??e.durationMs;!Number.isFinite(r)||r<=0||(e.remainingMs=r,e.timerStartedAt=performance.now(),e.timerId=window.setTimeout(()=>{e.timerId=0,e.remainingMs=0,e.toastEl&&vh(e.toastEl)||t()},r))}function og(e){if(!e||e.isSticky||!e.timerId)return;let t=performance.now()-(e.timerStartedAt||performance.now());e.remainingMs=Math.max(800,(e.remainingMs||e.durationMs)-t),ig(e)}function sg(e,t){!e||e.isSticky||e.dismissed||e.expanded||e.toastEl&&vh(e.toastEl)||ag(e,t,Math.max(1200,e.remainingMs||e.extendedMs||1800))}function cg(e,t,{allowLiveNode:n=!1}={}){if(e.textContent=``,e.classList.remove(`is-html`),n&&t.domMessageNode)e.classList.add(`is-html`),e.appendChild(t.domMessageNode);else if(t.hasPre){if(e.classList.add(`is-html`),t.summaryLines?.length){let n=document.createElement(`div`);n.className=`st-nt-summary`,n.textContent=t.summaryLines.join(`
`),e.appendChild(n)}if(t.codeBlock){let n=document.createElement(`pre`);n.className=`st-nt-pre`,n.textContent=t.codeBlock,e.appendChild(n)}}else t.rawHtml&&!t.escapeHtml?(e.classList.add(`is-html`),e.innerHTML=t.rawHtml):e.textContent=t.plainText||``}function lg(e,t){if(um.size===0)return;let n={toastId:e.id,state:t,startTime:new Date(e.timestamp),endTime:t===`hidden`?new Date:void 0,options:e.options||{},map:{type:e.level,title:e.titleText,message:e.rawMessage,optionsOverride:e.options}};for(let e of[...um])try{e(n)}catch{}}function ug(){if(mm){if(ih()||cm<=0)mm.hidden=!0,mm.classList.remove(`is-open`);else{mm.hidden=!1;let e=mm.querySelector(`.st-nt-ovf-txt`);e&&(e.textContent=`还有 ${cm} 条通知`),requestAnimationFrame(()=>mm?.classList.add(`is-open`))}ng()}}function dg(e,{reason:t=`manual`,markRead:n=!0}={}){if(!e||e.dismissed)return;ig(e),e.dismissed=!0;let r=e.isSticky?am:im,i=r.indexOf(e);i>=0&&r.splice(i,1),t===`timeout`||t===`evict`?Th(e):n&&wh(e);let a=e.slotEl;e.slotEl=null,e.toastEl=null,a&&a.isConnected?(a.classList.remove(`is-in`),a.classList.add(`is-out`),window.setTimeout(()=>{a.remove(),im.length===0?(cm=0,ug()):ng()},230)):(im.length===0&&(cm=0),ug());try{e.options?.onHidden?.()}catch{}lg(e,`hidden`)}function fg(e){if(!e.toastEl)return;let t=e.toastEl.querySelector(`.st-nt-dup`);e.count>1&&(t||(t=document.createElement(`span`),t.className=`st-nt-dup`,e.toastEl.querySelector(`.st-nt-head-meta`)?.appendChild(t)),t.textContent=`×${e.count}`,t.classList.remove(`is-pulse`),t.offsetWidth,t.classList.add(`is-pulse`))}function pg(e){let t=wp[e.level]||wp.info,n=document.createElement(`div`);n.className=`st-nt-slot`;let r=document.createElement(`div`);r.className=`st-nt-slot-inner`;let i=document.createElement(`div`);i.className=`st-nt-card st-shell-root is-${e.level}${e.isSticky?` is-sticky`:` is-clickable`}`,i.setAttribute(`role`,e.level===`error`||e.level===`warning`?`alert`:`status`),i.setAttribute(`aria-live`,e.level===`error`?`assertive`:`polite`);let a=!e.isSticky,o=!e.isSticky||e.options?.closeButton!==!1;i.innerHTML=`
        <span class="st-nt-bar" aria-hidden="true"></span>
        <span class="st-nt-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
        <div class="st-nt-body">
            <div class="st-nt-head">
                <span class="st-nt-title"></span>
                <span class="st-nt-head-meta"></span>
            </div>
            <div class="st-nt-msg"></div>
            <button type="button" class="st-nt-more-btn" hidden>展开</button>
        </div>
        <div class="st-nt-acts">
            ${a?`<button type="button" class="st-nt-act" data-act="copy" title="复制内容" aria-label="复制内容">
                           <i class="fa-regular fa-copy"></i>
                       </button>`:``}
            ${o?`<button type="button" class="st-nt-act" data-act="close" title="关闭" aria-label="关闭">
                           <i class="fa-solid fa-xmark"></i>
                       </button>`:``}
        </div>`;let s=i.querySelector(`.st-nt-title`),c=i.querySelector(`.st-nt-head`),l=i.querySelector(`.st-nt-msg`),u=i.querySelector(`.st-nt-more-btn`);if(e.titleText?!e.escapeHtml&&e.rawTitle?s.innerHTML=e.rawTitle:s.textContent=e.titleText:c.classList.add(`is-empty-title`),cg(l,e,{allowLiveNode:!0}),e.count>1){let t=document.createElement(`span`);t.className=`st-nt-dup`,t.textContent=`×${e.count}`,i.querySelector(`.st-nt-head-meta`)?.appendChild(t)}let d=i.querySelector(`[data-act="copy"]`);if(d?.addEventListener(`click`,async t=>{t.stopPropagation(),await ph(mh(e))&&yh(d),wh(e)}),i.querySelector(`[data-act="close"]`)?.addEventListener(`click`,t=>{t.stopPropagation();try{e.options?.onCloseClick?.(t)}catch{}dg(e,{reason:`manual`,markRead:!0})}),u?.addEventListener(`click`,t=>{t.stopPropagation(),e.expanded=!e.expanded,l.classList.toggle(`is-expanded`,e.expanded),u.textContent=e.expanded?`收起`:`展开`,e.expanded?og(e):sg(e,()=>dg(e,{reason:`timeout`,markRead:!1}))}),!e.isSticky){i.addEventListener(`click`,t=>{if(!t.target.closest(`.st-nt-acts, .st-nt-more-btn, a, button, input`)&&!vh(i)){if(e.hasExternalOnClick){wh(e);try{e.options.onclick(t)}catch{}dg(e,{reason:`manual`,markRead:!0})}else if(bh()===`open`){let t=e.id;dg(e,{reason:`manual`,markRead:!0}),Eg({highlightId:t})}else dg(e,{reason:`manual`,markRead:!0})}}),i.addEventListener(`mouseenter`,()=>og(e)),i.addEventListener(`mouseleave`,()=>sg(e,()=>dg(e,{reason:`timeout`,markRead:!1})));let t=0,n=0,r=!1,a=0;i.addEventListener(`pointerdown`,i=>{i.pointerType!==`mouse`&&(i.target.closest(`button, a, input`)||(t=i.clientX,n=i.clientY,r=!0,a=0,og(e)))}),i.addEventListener(`pointermove`,e=>{if(!r)return;let o=e.clientX-t,s=e.clientY-n;Math.abs(o)>10&&Math.abs(o)>Math.abs(s)&&(a=o,i.style.transition=`none`,i.style.transform=`translate3d(${o}px, 0, 0)`,i.style.opacity=String(Math.max(.25,1-Math.abs(o)/220)))});let o=()=>{r&&(r=!1,Math.abs(a)>72?dg(e,{reason:`manual`,markRead:!0}):(i.style.transition=``,i.style.transform=``,i.style.opacity=``,sg(e,()=>dg(e,{reason:`timeout`,markRead:!1}))))};i.addEventListener(`pointerup`,o),i.addEventListener(`pointercancel`,o)}return r.appendChild(i),n.appendChild(r),e.slotEl=n,e.toastEl=i,lm.set(i,e),requestAnimationFrame(()=>{l.isConnected&&!e.isSticky&&l.scrollHeight>l.clientHeight+4&&(u.hidden=!1)}),n}function mg(e){if(xg(),rg(),e.isSticky){am.push(e);let t=pg(e);fm.appendChild(t),ng({promote:!0}),requestAnimationFrame(()=>t.classList.add(`is-in`));try{e.options?.onShown?.()}catch{}return lg(e,`visible`),e.toastEl}for(;im.length>=vp;){let e=im[0];cm+=1,dg(e,{reason:`evict`,markRead:!1})}im.push(e);let t=pg(e);L.dataset.vEdge===`bottom`?pm.appendChild(t):pm.prepend(t),ug(),ng({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})}),ag(e,()=>dg(e,{reason:`timeout`,markRead:!1}));try{e.options?.onShown?.()}catch{}return lg(e,`visible`),e.toastEl}function hg({reason:e=`manual`,markRead:t=!0,swipeDir:n=0}={}){let r=om;if(!r)return;ig(r),r.dismissed=!0,om=null,e===`timeout`?Th(r):t&&(wh(r),sm=0);let i=r.toastEl;r.toastEl=null,i&&i.isConnected?(n===0?(i.classList.remove(`is-in`),i.classList.add(`is-out`)):(i.style.transition=`transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease`,i.style.transform=`translate3d(${n>0?`110%`:`-110%`}, 0, 0)`,i.style.opacity=`0`),window.setTimeout(()=>{i.remove(),ng()},200)):ng();try{r.options?.onHidden?.()}catch{}lg(r,`hidden`)}function gg(e,t){if(!e.dismissed){if(e.hasExternalOnClick){hg({reason:`manual`,markRead:!0});try{e.options.onclick(t)}catch{}}else if(bh()===`open`){let t=e.id;hg({reason:`manual`,markRead:!0}),Eg({highlightId:t})}else hg({reason:`manual`,markRead:!0})}}function _g(e){let t=wp[e.level]||wp.info,n=document.createElement(`div`);n.className=`st-nt-mob-card st-shell-root is-${e.level}${sm>0?` has-fold`:``}`,n.setAttribute(`role`,e.level===`error`||e.level===`warning`?`alert`:`status`),n.setAttribute(`aria-live`,e.level===`error`?`assertive`:`polite`);let r=e.sourceTag||e.origin?.shortLabel||t.label,i=sm>0?`<span class="st-nt-mob-fold-badge">+${sm}</span>`:e.count>1?`<span class="st-nt-mob-fold-badge">×${e.count}</span>`:``;n.innerHTML=`
        <div class="st-nt-mob-top">
            <span class="st-nt-mob-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
            <span class="st-nt-mob-meta">${c(r)} · 刚刚</span>
            <span class="st-nt-mob-right">
                ${i}
                <button type="button" class="st-nt-mob-close" data-act="close" aria-label="清除通知">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        </div>
        <div class="st-nt-mob-content">
            <div class="st-nt-mob-title"></div>
            <div class="st-nt-mob-msg"></div>
        </div>
        <div class="st-nt-mob-handle" aria-hidden="true"><span></span></div>`;let a=n.querySelector(`.st-nt-mob-title`),o=n.querySelector(`.st-nt-mob-msg`);e.titleText?a.textContent=e.titleText:a.hidden=!0,o.textContent=e.plainText||(e.domMessageNode?uh(e.domMessageNode,!0):``),n.querySelector(`[data-act="close"]`)?.addEventListener(`click`,t=>{t.stopPropagation();try{e.options?.onCloseClick?.(t)}catch{}hg({reason:`manual`,markRead:!0})});let s=0,l=0,u=!1,d=``,f=0,p=0,m=!1,h=(t,n,r)=>{r?.closest(`[data-act="close"]`)||(s=t,l=n,f=0,p=0,d=``,m=!1,u=!0,og(e))},g=(e,t,r)=>{if(!u)return;let i=e-s,a=t-l;if(!d&&(Math.abs(i)>8||Math.abs(a)>8)&&(d=Math.abs(i)>=Math.abs(a)?`x`:`y`,m=!0),d===`x`)r.cancelable&&r.preventDefault(),f=i,n.style.transition=`none`,n.style.transform=`translate3d(${i}px, 0, 0)`,n.style.opacity=String(Math.max(.22,1-Math.abs(i)/220));else if(d===`y`){r.cancelable&&r.preventDefault(),p=a;let e=a<0?Math.max(-36,a*.45):Math.min(36,a*.45);n.style.transition=`none`,n.style.transform=`translate3d(0, ${e}px, 0)`}};return n.addEventListener(`touchstart`,e=>{let t=e.touches?.[0];t&&h(t.clientX,t.clientY,e.target)},{passive:!0}),n.addEventListener(`touchmove`,e=>{let t=e.touches?.[0];t&&g(t.clientX,t.clientY,e)},{passive:!1}),n.addEventListener(`touchend`,t=>{if(u){if(u=!1,d===`x`){if(Math.abs(f)>=56){hg({reason:`manual`,markRead:!0,swipeDir:f>0?1:-1});return}n.style.transition=``,n.style.transform=``,n.style.opacity=``,sg(e,()=>hg({reason:`timeout`,markRead:!1}))}else if(d===`y`){if(n.style.transition=``,n.style.transform=``,p<=-28||p>=32){let t=e.id;hg({reason:`manual`,markRead:!0}),Eg({highlightId:t});return}sg(e,()=>hg({reason:`timeout`,markRead:!1}))}else m||gg(e,t)}},{passive:!0}),n.addEventListener(`touchcancel`,()=>{u=!1,n.style.transition=``,n.style.transform=``,n.style.opacity=``,sg(e,()=>hg({reason:`timeout`,markRead:!1}))}),n.addEventListener(`click`,t=>{e.dismissed||t.target.closest(`[data-act="close"]`)||m||gg(e,t)}),e.toastEl=n,lm.set(n,e),n}function vg(e){if(xg(),rg(),e.isSticky){am.push(e);let t=pg(e);fm.appendChild(t),ng({promote:!0}),requestAnimationFrame(()=>t.classList.add(`is-in`));try{e.options?.onShown?.()}catch{}return lg(e,`visible`),e.toastEl}if(om&&om!==e){let e=om;ig(e),e.dismissed=!0,Th(e),sm+=1,e.toastEl?.remove(),e.toastEl=null,om=null}om=e,hm.textContent=``;let t=_g(e);hm.appendChild(t),ng({promote:!0}),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add(`is-in`)})}),ag(e,()=>hg({reason:`timeout`,markRead:!1}));try{e.options?.onShown?.()}catch{}return lg(e,`visible`),t}function yg(e,t,n,r){var i;let a=n,o=r;a&&typeof a==`object`&&!o&&!d(a)&&!a.jquery&&(o=a,a=``);let s={...globalThis.toastr&&globalThis.toastr.options||nm||{},...o||{}},c=wp[e]||wp.info,l=s.escapeHtml===void 0||!!s.escapeHtml,u=!!(d(t)||t&&typeof t==`object`&&t.jquery&&t[0]),f=u?_h(t):null,p=uh(a,!l),m=typeof a==`string`?a:``,h=Tp.has(p),g=!u&&typeof t==`string`?t:``;h&&g&&(g=!(i=g)||typeof i!=`string`?``:i.replace(/<p>\s*(?:Click to see details|点击查看详情|单击查看详情)\s*<\/p>/gi,``).trim());let _=lh(u?f:g,{isHtml:!l||u}),v=_.plainText,y=(o&&o.timeOut!==void 0?Number(o.timeOut):Number(s.timeOut))===0,b=c.defaultTimeout;!y&&o&&Number.isFinite(Number(o.timeOut))&&Number(o.timeOut)>0&&(b=Math.max(Number(o.timeOut),e===`error`?7e3:2e3));let x=Number.isFinite(Number(s.extendedTimeOut))&&Number(s.extendedTimeOut)>0?Math.min(Number(s.extendedTimeOut),4e3):1800,S=typeof s.onclick==`function`&&!h,C=ch(),w=function(e,t){let n=(e||t||``).match(/^\s*(?:\[([^\]]{1,24})\]|【([^】]{1,24})】)/);return n?(n[1]||n[2]||``).trim():``}(p,v);if(s.positionClass&&Cp.has(s.positionClass)&&(rh=s.positionClass),!y&&!S&&(p||v)){let t=tg(e,p,v);if(t){let e=t.record;e.count+=1,e.timestamp=Date.now(),e.origin=C;let n=I.indexOf(e);if(n>0&&(I.splice(n,1),I.unshift(e)),t.isVisible&&e.toastEl){if(ih()){let t=e.toastEl.querySelector(`.st-nt-mob-fold-badge`);if(t&&sm===0)t.textContent=`×${e.count}`;else if(!t){let t=document.createElement(`span`);t.className=`st-nt-mob-fold-badge`,t.textContent=`×${e.count}`,e.toastEl.querySelector(`.st-nt-mob-right`)?.prepend(t)}ag(e,()=>hg({reason:`timeout`,markRead:!1}),b)}else fg(e),ag(e,()=>dg(e,{reason:`timeout`,markRead:!1}),b);return gm&&Tg(),gh(e.toastEl)}}}rm+=1;let T={id:rm,level:e,titleText:p,rawTitle:m,plainText:v,hasPre:_.hasPre,codeBlock:_.codeBlock,summaryLines:_.summaryLines,rawHtml:g,rawMessage:t,domMessageNode:f,escapeHtml:l,isSticky:y,hasExternalOnClick:S,options:s,durationMs:b,remainingMs:b,extendedMs:x,timestamp:Date.now(),origin:C,sourceTag:w,count:1,read:y,missed:!1,dismissed:!1,expanded:!1,timerId:0,timerStartedAt:0,slotEl:null,toastEl:null};if(y||eg(T),N().notifDnd&&!y&&e!==`error`){Th(T);let e=document.createElement(`div`);return lm.set(e,T),gh(e)}return gh(ih()?vg(T):mg(T))}function bg(e){if(e){let t=_h(e),n=t?lm.get(t):null;if(n){om===n?hg({reason:`api`,markRead:!0}):dg(n,{reason:`api`,markRead:!0});return}}for(let e of[...im])dg(e,{reason:`api`,markRead:!0});for(let e of[...am])dg(e,{reason:`api`,markRead:!0});om&&hg({reason:`api`,markRead:!0}),sm=cm=0,ug()}function xg(){L&&L.isConnected||(L=document.createElement(`div`),L.id=`st-notif-stack`,L.className=`is-empty`,typeof L.showPopover==`function`&&L.setAttribute(`popover`,`manual`),L.innerHTML=`
            <div class="st-nt-sticky-list"></div>
            <div class="st-nt-normal-list"></div>
            <button type="button" class="st-nt-overflow-pill st-shell-root" hidden>
                <i class="fa-regular fa-bell" aria-hidden="true"></i>
                <span class="st-nt-ovf-txt"></span>
            </button>
            <div class="st-nt-mob-host"></div>`,document.body.appendChild(L),fm=L.querySelector(`.st-nt-sticky-list`),pm=L.querySelector(`.st-nt-normal-list`),mm=L.querySelector(`.st-nt-overflow-pill`),hm=L.querySelector(`.st-nt-mob-host`),mm.addEventListener(`click`,()=>{Eg()}),rg()),R&&R.isConnected||(R=document.createElement(`div`),R.id=`st-notif-center`,R.className=`st-shell-root`,R.setAttribute(`role`,`dialog`),R.setAttribute(`aria-modal`,`true`),R.setAttribute(`aria-label`,`通知中心`),R.setAttribute(`aria-hidden`,`true`),R.innerHTML=`
            <div class="st-nc-veil" data-act="close"></div>
            <aside class="st-nc-panel">
                <div class="st-nc-grab" aria-hidden="true"><span></span></div>
                <header class="st-nc-head">
                    <div class="st-nc-head-left">
                        <h2 class="st-nc-title">通知</h2>
                        <span class="st-nc-total" hidden>0</span>
                    </div>
                    <div class="st-nc-head-acts">
                        <button type="button" class="st-nc-ico-btn" data-act="toggle-search" title="搜索通知" aria-label="搜索通知">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="toggle-badge" title="未读红点提示" aria-label="未读红点提示">
                            <i class="fa-solid fa-bell"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="clear-all" title="清空全部" aria-label="清空全部">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                        <button type="button" class="st-nc-ico-btn" data-act="close" title="关闭" aria-label="关闭">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </header>

                <div class="st-nc-bar">
                    <div class="st-nc-tabs" role="tablist" aria-label="按类型筛选">
                        <button type="button" class="st-nc-tab is-active" data-level="all">全部</button>
                        <button type="button" class="st-nc-tab is-err" data-level="error">错误<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab is-warn" data-level="warning">警告<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab" data-level="info">提示<em hidden>0</em></button>
                        <button type="button" class="st-nc-tab" data-level="success">成功<em hidden>0</em></button>
                    </div>
                    <div class="st-nc-bar-right">
                        <button type="button" class="st-nc-err-copy" data-act="copy-errors" title="复制全部报错" hidden>
                            <i class="fa-regular fa-copy" aria-hidden="true"></i>
                            <span>复制报错</span>
                        </button>
                        <select class="st-nc-origin-select" aria-label="按来源筛选" hidden></select>
                    </div>
                </div>

                <div class="st-nc-search-row" hidden>
                    <label class="st-nc-search">
                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                        <input type="search" class="st-nc-search-input" placeholder="搜索通知…" autocomplete="off" spellcheck="false">
                        <button type="button" class="st-nc-search-clear" hidden aria-label="清空搜索"><i class="fa-solid fa-xmark"></i></button>
                    </label>
                </div>

                <div class="st-nc-list" role="log" aria-live="polite"></div>
            </aside>`,document.body.appendChild(R),Cg())}function Sg(){if(!R)return;let e=N(),t=R.querySelector(`[data-act="toggle-search"]`),n=R.querySelector(`.st-nc-search-row`),r=R.querySelector(`[data-act="toggle-badge"]`);if(t&&t.classList.toggle(`is-active`,_m),n&&(n.hidden=!_m),r){let t=e.notifShowBadge!==!1;r.classList.toggle(`is-active`,t),r.title=t?`未读红点已开启`:`未读红点已关闭`,r.setAttribute(`aria-pressed`,String(t));let n=r.querySelector(`i`);n&&(n.className=t?`fa-solid fa-bell`:`fa-regular fa-bell-slash`)}}function Cg(){if(!R)return;R.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-act]`);if(t){let e=t.dataset.act;if(e===`close`){e_();return}if(e===`toggle-search`){_m=!_m,Sg();let e=R.querySelector(`.st-nc-search-input`);if(_m)requestAnimationFrame(()=>e?.focus());else if(bm){bm=``,e&&(e.value=``);let t=R.querySelector(`.st-nc-search-clear`);t&&(t.hidden=!0),Tg()}return}if(e===`toggle-badge`){nr(`notifShowBadge`,N().notifShowBadge===!1),Sg(),Ch();return}if(e===`clear-all`){I.length=0,sm=cm=0,Sm.clear(),xm=0,ug(),Ch(),Tg();return}if(e===`copy-errors`){let e=I.filter(e=>e.level===`error`);if(e.length===0)return;await ph(e.map(hh).join(`

`))&&yh(t);return}if(e===`copy-item`){let e=Number(t.dataset.id),n=I.find(t=>t.id===e);if(!n)return;await ph(mh(n))&&yh(t);return}if(e===`del-item`){let e=Number(t.dataset.id),n=I.findIndex(t=>t.id===e);n>=0&&(I.splice(n,1),xm===e&&(xm=0),Ch(),Tg());return}if(e===`toggle-expand`){let e=t.closest(`.st-nc-item`)?.querySelector(`.st-nc-item-msg`);if(!e)return;let n=!e.classList.contains(`is-expanded`);e.classList.toggle(`is-expanded`,n),t.textContent=n?`收起`:`展开`;return}}let n=e.target.closest(`.st-nc-tab[data-level]`);n&&(vm=n.dataset.level||`all`,Tg())});let e=R.querySelector(`.st-nc-search-input`),t=R.querySelector(`.st-nc-search-clear`);e?.addEventListener(`input`,()=>{bm=e.value.trim(),t&&(t.hidden=!bm),Tg()}),t?.addEventListener(`click`,()=>{bm=``,e&&(e.value=``),t.hidden=!0,Tg(),e?.focus()});let n=R.querySelector(`.st-nc-origin-select`);n?.addEventListener(`change`,()=>{ym=n.value||`all`,Tg()});let r=R.querySelector(`.st-nc-grab`),i=R.querySelector(`.st-nc-panel`);if(r&&i){let e=0,t=0,n=!1;r.addEventListener(`touchstart`,r=>{let a=r.touches?.[0];a&&ih()&&(e=a.clientY,t=0,n=!0,i.style.transition=`none`)},{passive:!0}),r.addEventListener(`touchmove`,r=>{if(!n)return;let a=r.touches?.[0];a&&((t=Math.max(0,a.clientY-e))>0&&r.cancelable&&r.preventDefault(),i.style.transform=`translate3d(0, ${t}px, 0)`)},{passive:!1});let a=()=>{n&&(n=!1,i.style.transition=``,i.style.transform=``,t>=72&&e_())};r.addEventListener(`touchend`,a,{passive:!0}),r.addEventListener(`touchcancel`,a,{passive:!0})}}function wg(){let e=R?.querySelector(`.st-nc-origin-select`);if(!e)return;let t=new Map;for(let e of I){let n=e.origin?.key||`shelf`;t.has(n)||t.set(n,e.origin?.shortLabel||e.origin?.label||`首页`)}if(t.size<2){ym=`all`,e.hidden=!0;return}let n=[{value:`all`,label:`全部来源`}];for(let[e,r]of t.entries())n.push({value:e,label:r});ym!==`all`&&!t.has(ym)&&(ym=`all`),e.innerHTML=n.map(e=>`<option value="${c(e.value)}">${c(e.label)}</option>`).join(``),e.value=ym,e.hidden=!1}function Tg(){if(!R)return;let e=R.querySelector(`.st-nc-total`);e&&(e.hidden=I.length===0,e.textContent=String(I.length));let t={all:I.length,error:0,warning:0,info:0,success:0};for(let e of I)Object.hasOwn(t,e.level)&&(t[e.level]+=1);for(let e of R.querySelectorAll(`.st-nc-tab[data-level]`)){let n=e.dataset.level;e.classList.toggle(`is-active`,n===vm);let r=e.querySelector(`em`);if(r){let e=t[n]||0;r.hidden=e===0,r.textContent=String(e)}}let n=R.querySelector(`[data-act="copy-errors"]`);n&&(n.hidden=t.error===0),wg();let r=bm.toLowerCase(),i=I.filter(e=>!(vm!==`all`&&e.level!==vm||ym!==`all`&&e.origin?.key!==ym||r&&!`${e.titleText}
${e.plainText}
${e.origin?.label||``}
${e.sourceTag||``}`.toLowerCase().includes(r))),a=R.querySelector(`.st-nc-list`);if(!a)return;if(i.length===0){a.innerHTML=`
            <div class="st-nc-empty">
                <i class="fa-regular fa-bell-slash" aria-hidden="true"></i>
                <p>${I.length===0?`暂无通知`:`无匹配通知`}</p>
            </div>`;return}let o=document.createDocumentFragment();for(let e of i){let t=wp[e.level]||wp.info,n=document.createElement(`article`),r=Sm.has(e.id),i=xm===e.id;n.className=`st-nc-item is-${e.level}${r?` is-fresh`:``}${i?` is-highlight`:``}`,n.dataset.id=String(e.id);let a=e.titleText||t.label,s=e.count>1?`<span class="st-nc-dup">×${e.count}</span>`:``,l=e.origin?.shortLabel||e.origin?.label||`首页`;n.innerHTML=`
            <span class="st-nc-item-bar" aria-hidden="true"></span>
            <div class="st-nc-item-main">
                <div class="st-nc-item-head">
                    <span class="st-nc-item-ico" aria-hidden="true"><i class="${t.icon}"></i></span>
                    <span class="st-nc-item-title">${c(a)}</span>
                    ${s}
                    <span class="st-nc-item-meta">${c(l)} · <time title="${c(fh(e.timestamp))}">${c(dh(e.timestamp))}</time></span>
                    <div class="st-nc-item-acts">
                        <button type="button" class="st-nc-act" data-act="copy-item" data-id="${e.id}" title="复制" aria-label="复制">
                            <i class="fa-regular fa-copy"></i>
                        </button>
                        <button type="button" class="st-nc-act" data-act="del-item" data-id="${e.id}" title="删除" aria-label="删除">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
                <div class="st-nc-item-msg${i?` is-expanded`:``}"></div>
                <button type="button" class="st-nc-expand-btn" data-act="toggle-expand" hidden>${i?`收起`:`展开`}</button>
            </div>`;let u=n.querySelector(`.st-nc-item-msg`);if(e.hasPre){if(u.classList.add(`is-rich`),e.summaryLines?.length){let t=document.createElement(`div`);t.className=`st-nc-summary`,t.textContent=e.summaryLines.join(`
`),u.appendChild(t)}if(e.codeBlock){let t=document.createElement(`pre`);t.className=`st-nc-pre`,t.textContent=e.codeBlock,u.appendChild(t)}}else{let t=e.domMessageNode?uh(e.domMessageNode,!0):e.plainText;t?u.textContent=t:u.hidden=!0}o.appendChild(n)}a.textContent=``,a.appendChild(o),requestAnimationFrame(()=>{if(a.isConnected){for(let e of a.querySelectorAll(`.st-nc-item`)){let t=e.querySelector(`.st-nc-item-msg`),n=e.querySelector(`.st-nc-expand-btn`);t&&n&&!t.hidden&&!t.classList.contains(`is-expanded`)&&t.scrollHeight>t.clientHeight+4&&(n.hidden=!1)}xm&&a.querySelector(`.st-nc-item[data-id="${xm}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}})}function Eg({highlightId:e=0}={}){if(Ep&&N().modernNotifications!==!1){if(xg(),Sm=new Set(I.filter(e=>e.missed&&!e.read).map(e=>e.id)),xm=e||0,e){ym=vm=`all`,bm=``,_m=!1;let e=R.querySelector(`.st-nc-search-input`),t=R.querySelector(`.st-nc-search-clear`);e&&(e.value=``),t&&(t.hidden=!0)}Eh(),Sg(),Tg(),gm=!0,R.classList.add(`is-open`),R.setAttribute(`aria-hidden`,`false`),si(),clearInterval(Cm),Cm=window.setInterval(()=>{if(gm&&R)for(let e of R.querySelectorAll(`.st-nc-item[data-id]`)){let t=Number(e.dataset.id),n=I.find(e=>e.id===t),r=e.querySelector(`.st-nc-item-meta time`);n&&r&&(r.textContent=dh(n.timestamp))}},3e4)}}function e_(){gm&&(gm=!1,xm=0,Sm.clear(),clearInterval(Cm),Cm=0,R?.classList.remove(`is-open`),R?.setAttribute(`aria-hidden`,`true`),si())}function t_(){return gm?(e_(),!0):!1}function n_(){if(em)return;let e=globalThis.toastr;e&&typeof e==`object`&&(tm={info:e.info,success:e.success,warning:e.warning,error:e.error,clear:e.clear,remove:e.remove,subscribe:e.subscribe,getContainer:e.getContainer},nm=e.options||{},rh=oh(),e.info=(e,t,n)=>yg(`info`,e,t,n),e.success=(e,t,n)=>yg(`success`,e,t,n),e.warning=(e,t,n)=>yg(`warning`,e,t,n),e.error=(e,t,n)=>yg(`error`,e,t,n),e.clear=(e,t)=>bg(e,t),e.remove=e=>bg(e),e.subscribe=e=>{typeof e==`function`&&um.add(e)},e.getContainer=(t,n)=>L&&L.isConnected?gh(L):typeof tm?.getContainer==`function`?tm.getContainer.call(e,t,n):gh(document.body),em=!0)}function r_(){if(!em||!tm)return;let e=globalThis.toastr;e&&typeof e==`object`&&(e.info=tm.info,e.success=tm.success,e.warning=tm.warning,e.error=tm.error,e.clear=tm.clear,e.remove=tm.remove,e.subscribe=tm.subscribe,e.getContainer=tm.getContainer),nm=tm=null,em=!1}function i_(){a_();let e=document.getElementById(`toastr_position`);e&&(Tm=e,Em=()=>{rh=ah(e.value),rg()},e.addEventListener(`change`,Em))}function a_(){Tm&&Em&&Tm.removeEventListener(`change`,Em),Em=Tm=null}function o_(){document.body?.classList.add(`st-notif-on`),xg(),n_(),i_(),rh=oh(),rg(),Ch()}function s_(){if(e_(),bg(),r_(),a_(),document.body?.classList.remove(`st-notif-on`),L){try{typeof L.hidePopover==`function`&&L.matches(`:popover-open`)&&L.hidePopover()}catch{}L.remove(),hm=mm=pm=fm=L=null}R&&(R.remove(),R=null),Ch()}function c_(){Ep||(Ep=!0,nh=ih(),N().modernNotifications===!1?(document.body?.classList.remove(`st-notif-on`),Ch()):o_(),wm?.(),wm=sr(e=>{if(!Ep)return;let t=e?.modernNotifications!==!1;t&&!em?o_():!t&&em?s_():(Sg(),Ch())}),eh=()=>{let e=ih();if(rg(),e!==nh){nh=e;for(let e of[...im])dg(e,{reason:`api`,markRead:!1});om&&hg({reason:`api`,markRead:!1})}},window.addEventListener(`resize`,eh,{passive:!0}),th=e=>{e.key===`Escape`&&gm&&(e.preventDefault(),e.stopPropagation(),e_())},document.addEventListener(`keydown`,th,!0))}function l_(){Ep&&(Ep=!1,wm?.(),wm=null,eh&&(window.removeEventListener(`resize`,eh),eh=null),th&&(document.removeEventListener(`keydown`,th,!0),th=null),s_(),I.length=0,im.length=0,am.length=0,om=null,sm=cm=0,um.clear())}var u_=`better-tavern-ui:float-rail:v1`,d_=`#st-float-rail, .st-shell-root, #chat, #form_sheld, #top-settings-holder, [role="dialog"], [aria-modal="true"], .popup, .drawer-content, #extensionsMenu`,f_=`button, [role="button"], a, [onclick]`,p_=e=>{try{let t=document.querySelectorAll(e);return t.length===1&&t[0]instanceof HTMLElement?t[0]:null}catch{return null}},m_=e=>e.width>=20&&e.width<=150&&e.height>=20&&e.height<=110,h_=e=>e instanceof HTMLElement&&!e.closest(d_)&&!_r(e)&&e.id!==`red_director_dice_dock`&&e.querySelectorAll(f_).length<=1;function g_(e){if(e.id&&p_(`#`+CSS.escape(e.id))===e)return`#`+CSS.escape(e.id);let t=e.parentElement?.closest(`[id]`),n=t?`#`+CSS.escape(t.id)+` `:``;for(let t of e.classList){let r=n+e.tagName.toLowerCase()+`.`+CSS.escape(t);if(p_(r)===e)return r}return``}function __(e){for(let t=e;t&&t!==document.body;t=t.parentElement){if(!h_(t)||!m_(t.getBoundingClientRect()))continue;let e=getComputedStyle(t),n=e.position===`fixed`||e.position===`absolute`&&Number(e.zIndex)>=50;if(!n&&t.matches(f_))for(let e=t.parentElement;e&&e!==document.body;e=e.parentElement){let t=getComputedStyle(e);if(t.transform!==`none`||t.filter!==`none`||t.perspective!==`none`)break;if(t.position===`fixed`){n=!0;break}}if(!n||!(t.matches(f_)||[`pointer`,`grab`,`move`].includes(e.cursor)))continue;let r=g_(t);if(r)return{el:t,sel:r}}return null}function v_(e,t,n=``){let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.dataset.action=t,n&&(r.title=n,r.setAttribute(`aria-label`,n)),r}function y_(e){delete e.dataset.btuRailSource;for(let t of[`x`,`y`,`w`,`h`])e.style.removeProperty(`--btu-rail-`+t)}function b_(e,t){e.dataset.btuRailSource!==t&&(e.dataset.btuRailSource=t)}var x_=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-ext-manager.st-notif-stack.st-notif-center.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),S_=new Set(`bg1.bg2.bg_custom.top-bar.top-settings-holder.sheld.chat.form_sheld.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.character_popup.world_popup.options.extensionsMenu.character_context_menu.export_format_popup.completion_prompt_manager_popup.logprobsViewer.preloader.curtain.loading_overlay.drag_drop_overlay`.split(`.`)),C_=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`DIALOG`,`AUDIO`,`VIDEO`,`CANVAS`,`SVG`,`IFRAME`]),w_=[`popup`,`select2-container`,`select2-dropdown`,`toast`,`tooltip`,`tippy-box`,`ui-tooltip`,`modal`,`backdrop`,`overlay`,`drawer-content`,`actionButtonsModal`,`list-group`,`context-menu`,`st-chatu8-modal-backdrop`],T_=/(^|[-_])(fab|float|floating|ball|orb|bubble|dock|quick[-_]?btn|widget[-_]?btn|toggle[-_]?btn)([-_]|$)|ui-draggable/i,E_=new Set,e1=!1,t1=!0,n1=!1,r1=function(){let e={};try{e=JSON.parse(localStorage.getItem(u_))||{}}catch{}let t=Array.isArray(e.items)?e.items.filter(e=>typeof e?.sel==`string`&&typeof e.label==`string`&&CSS.supports(`selector(`+e.sel+`)`)):[],n=e.positions||{},r,i,a,o,s,c,l,u=0,d=!1,f=!1,p=null,m,h,g=new Map,_=new Map,v=()=>{try{localStorage.setItem(u_,JSON.stringify({items:t,positions:n}))}catch{}},y=()=>[`st-shelf-open`,`st-ws-open`,`st-luker-cardapp`].some(e=>document.body.classList.contains(e));function b(){let e=innerWidth<=768?`mobile`:`desktop`;m!==e&&(m=e,h=n[m]||{side:`right`,ratio:.42});let t=window.visualViewport?.height||innerHeight,i=document.querySelector(`#form_sheld`)?.getBoundingClientRect(),o=i?.height&&i.top>100?Math.min(t,i.top):t,s=Math.max(8,Math.min(o-60,Math.round(t*h.ratio)));r.dataset.side=h.side,r.style.top=s+`px`,a.style.maxHeight=Math.max(100,o-16)+`px`,a.style.top=Math.max(8-s,Math.min(0,o-s-a.offsetHeight-8))+`px`}function x(){r&&!u&&(u=requestAnimationFrame(()=>{u=0,w()}))}function S(){_.clear(),o.replaceChildren(),t.forEach((e,n)=>{let r=document.createElement(`div`);r.className=`btu-rail-row`,r.dataset.index=n;let i=document.createElement(`span`);i.className=`btu-rail-slot`,i.textContent=`未加载`;let a=document.createElement(`div`);a.className=`btu-rail-controls`;let s=document.createElement(`input`);s.type=`text`,s.maxLength=40,s.value=e.label,s.setAttribute(`aria-label`,`名称`),s.addEventListener(`change`,()=>{e.label=s.value.trim()||e.label,s.value=e.label,v()});let c=document.createElement(`div`),l=v_(`↑`,`up`,`向上移动`),u=v_(`↓`,`down`,`向下移动`);l.disabled=n===0,u.disabled=n===t.length-1,c.append(l,u,v_(`移出`,`remove`,`恢复原位`)),a.append(s,c),r.append(i,a),o.append(r),_.set(e.sel,i)}),x()}function C(){for(let[e,n]of g)t.some(t=>t.sel===e)&&n.isConnected&&p_(e)===n||(y_(n),g.delete(e));for(let{sel:e}of t){if(g.has(e))continue;let t=p_(e);t&&h_(t)&&(g.set(e,t),b_(t,`closed`))}}function w(){if(!r)return;let e=y();e&&(d=f=!1,r.removeAttribute(`data-picking`)),r.hidden=e,a.hidden=!d,i.setAttribute(`aria-expanded`,String(d)),C(),e||b();let t=o.getBoundingClientRect();for(let[n,r]of g){let i=_.get(n);if(e||!d||f||!i){b_(r,`closed`);continue}let a=i.getBoundingClientRect();if(a.top<t.top-1||a.bottom>t.bottom+1){b_(r,`closed`);continue}if(r.dataset.btuRailSource!==`open`){let e=r.getBoundingClientRect();if(!m_(e)){b_(r,`closed`),i.textContent=`暂不可用`;continue}r.style.setProperty(`--btu-rail-w`,e.width+`px`),r.style.setProperty(`--btu-rail-h`,e.height+`px`)}let o=parseFloat(r.style.getPropertyValue(`--btu-rail-w`)),s=parseFloat(r.style.getPropertyValue(`--btu-rail-h`));r.style.setProperty(`--btu-rail-x`,a.x+(a.width-o)/2+`px`),r.style.setProperty(`--btu-rail-y`,a.y+(a.height-s)/2+`px`),b_(r,`open`),i.textContent=``}for(let[e,t]of _)g.has(e)||(t.textContent=`未加载`)}function T(e){(d=e)||(f=!1),r.toggleAttribute(`data-picking`,f),w()}function E(e){var n;if(!r||r.hidden||!f||r.contains(e.target)||(e.preventDefault(),e.stopImmediatePropagation(),e.type!==`click`))return;let i=__(e.target);i?(t.some(e=>e.sel===i.sel)||(t.push({sel:i.sel,label:((n=i.el).getAttribute(`aria-label`)||n.title||n.textContent.trim()||n.id||`扩展按钮`).trim().slice(0,40)}),v(),S()),f=!1,r.removeAttribute(`data-picking`),T(!0)):s.textContent=`请选择有独立标识的小浮窗按钮`}function D(e){r&&!r.hidden&&d&&!f&&!r.contains(e.target)&&!e.target.closest?.(`[data-btu-rail-source="open"]`)&&T(!1)}function O(e){r&&d&&e.target.closest?.(`[data-btu-rail-source="open"]`)&&requestAnimationFrame(()=>{r&&T(!1)})}function k(e){r&&e.key===`Escape`&&(d||f)&&T(!1)}return{mount:function(){if(r)return;r=document.createElement(`aside`),r.id=`st-float-rail`,r.className=`st-shell-root`,i=v_(`⋮`,`toggle`,`扩展侧边收纳`),i.className=`btu-rail-handle`,a=document.createElement(`section`),a.className=`btu-rail-panel`,a.hidden=!0;let e=document.createElement(`header`);e.className=`btu-rail-head`;let u=document.createElement(`strong`);u.textContent=`悬浮按钮`,e.append(u,v_(`＋`,`pick`,`拾取悬浮按钮`),v_(`×`,`close`,`收起`)),o=document.createElement(`div`),o.className=`btu-rail-list`,s=document.createElement(`div`),s.className=`btu-rail-hint`,s.textContent=`点选要收纳的小浮窗按钮`,a.append(e,o),r.append(i,a,s),document.body.append(r),r.addEventListener(`click`,e=>{let n=e.target.closest(`button`)?.dataset.action;n===`toggle`&&!p?.moved&&T(!d&&!f),n===`pick`&&(f=!0,d=!1,r.setAttribute(`data-picking`,``),w()),n===`close`&&T(!1);let i=Number(e.target.closest(`[data-index]`)?.dataset.index);if(Number.isInteger(i)){if(n===`remove`){let[e]=t.splice(i,1),n=g.get(e.sel);n&&y_(n),g.delete(e.sel)}else if(n===`up`||n===`down`){let e=i+(n===`up`?-1:1);if(e<0||e>=t.length)return;[t[i],t[e]]=[t[e],t[i]]}else return;v(),S()}}),i.addEventListener(`pointerdown`,e=>{e.button===0&&(p={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1},i.setPointerCapture(e.pointerId))}),i.addEventListener(`pointermove`,e=>{p&&p.id===e.pointerId&&(!p.moved&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<8||(p.moved=!0,h={side:e.clientX<innerWidth/2?`left`:`right`,ratio:Math.max(.05,Math.min(.9,e.clientY/(window.visualViewport?.height||innerHeight)))},n[m]=h,b(),x()))});let _=e=>{p&&p.id===e.pointerId&&(p.moved&&v(),setTimeout(()=>{p=null},0))};i.addEventListener(`pointerup`,_),i.addEventListener(`pointercancel`,_),o.addEventListener(`scroll`,x,{passive:!0});for(let e of[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`])document.addEventListener(e,E,!0);document.addEventListener(`pointerdown`,D,!0),document.addEventListener(`click`,O,!0),document.addEventListener(`keydown`,k),window.addEventListener(`resize`,x),window.visualViewport?.addEventListener(`resize`,x),c=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||!r.contains(e.target)&&!e.target.closest?.(`#chat`)&&[...e.addedNodes,...e.removedNodes].some(e=>e instanceof HTMLElement&&(e.id===`card-app-container`||t.some(({sel:t})=>e.matches(t)||e.querySelector(t)))))&&x()}),c.observe(document.body,{childList:!0,subtree:!0}),l=new MutationObserver(x),l.observe(document.body,{attributes:!0,attributeFilter:[`class`]}),S(),w()},unmount:function(){if(r){c?.disconnect(),c=null,l?.disconnect(),l=null,u&&cancelAnimationFrame(u),u=0;for(let e of[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`])document.removeEventListener(e,E,!0);document.removeEventListener(`pointerdown`,D,!0),document.removeEventListener(`click`,O,!0),document.removeEventListener(`keydown`,k),window.removeEventListener(`resize`,x),window.visualViewport?.removeEventListener(`resize`,x);for(let e of g.values())y_(e);g.clear(),r.remove(),r=null,d=f=!1}},refresh:x}}(),i1=null,a1=null,o1=0,s1=[],c1=()=>document.getElementById(`st-read-left`),l1=()=>document.getElementById(`st-read-right`),u1=()=>document.body.classList.contains(`st-read-edge-mode`);function d1(e){if(!d(e)||C_.has(e.tagName.toUpperCase())||_r(e))return!0;let t=e.id||``;if(x_.has(t)||S_.has(t))return!0;let n=(e.getAttribute(`role`)||``).toLowerCase();if(n===`dialog`||n===`alertdialog`||e.getAttribute(`aria-modal`)===`true`)return!0;for(let t of w_)if(e.classList.contains(t))return!0;return!1}function f1(e){return{w:e.offsetWidth||Math.round(e.getBoundingClientRect().width)||0,h:e.offsetHeight||Math.round(e.getBoundingClientRect().height)||0}}function p1(e,t){return e>=20&&e<=150&&t>=20&&t<=110&&e*t<=11e3}function m1(e){if(d1(e))return!1;let t=E_.has(e);if(e.hidden)return!1;let n=getComputedStyle(e);if(n.display===`none`)return!1;let r=Number.parseInt(n.zIndex,10),i=Number.isFinite(r)?r:0;if(!t&&n.position!==`fixed`&&!(n.position===`absolute`&&i>=50))return!1;let{w:a,h:o}=f1(e);if(!p1(a,o))return!1;if(t)return!0;let s=`${e.id||``} ${typeof e.className==`string`?e.className:``}`;if(T_.test(s))return!0;let c=e.tagName.toUpperCase(),l=(e.getAttribute(`role`)||``).toLowerCase();return!(n.cursor!==`pointer`&&n.cursor!==`grab`&&n.cursor!==`move`&&c!==`BUTTON`&&l!==`button`||i<10||(e.textContent||``).trim().length>10)}function h1(e){E_.has(e)||(E_.add(e),e.dataset.btuFloatManaged=`1`,a1?.observe(e))}function g1(e){E_.has(e)&&(E_.delete(e),a1?.unobserve(e),delete e.dataset.btuFloatManaged,e.style.removeProperty(`--btu-float-x`),e.style.removeProperty(`--btu-float-y`))}function _1(){for(let e of[...E_])g1(e)}function v1(){let e=[];for(let t of[c1?.(),l1?.()]){if(!t)continue;let n=t.querySelector(`.st-rl-panel, .st-rr-panel`);if(!d(n))continue;let r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`)continue;let i=n.getBoundingClientRect();i.width>0&&i.height>0&&e.push({x:i.left,y:i.top,w:i.width,h:i.height})}return e}function y1(){let e=u1(),t=c1?.(),n=t?.querySelector(`.st-rl-panel`),r=window.innerWidth||390,i=document.getElementById(`form_sheld`)?.getBoundingClientRect(),a=i&&i.height>0&&i.top>120?i.top:window.innerHeight,o=8,s=46,c=e?256:214,l=14,u=v1();if(e){let e=t&&Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0;l=Math.max(14,e+10);for(let e of u)e.y<=l+24&&e.w>100&&(l=Math.max(l,Math.round(e.y+e.h+10)));if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.4&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+10)):c=l}else c=l}else{let e=document.getElementById(`sheld`)?.getBoundingClientRect(),i=e&&e.width>=120?Math.max(8,Math.round(e.left-s-12)):12;if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.45&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+12)):(o=i,c=l)}else o=i,c=l;for(let e of u)e.y<=l+24&&e.w>100&&o<e.x+e.w+8&&o+s>e.x-8&&(l=Math.max(l,Math.round(e.y+e.h+10)),c=Math.max(c,l))}let d=Math.max(c+60,Math.round(a-14));return{colLeft:o,colWidth:s,startY:c,minSafeY:l,maxBottom:d,obstacles:u}}function b1(){if(!t1||E_.size===0)return;let{colLeft:e,colWidth:t,startY:n,minSafeY:r,maxBottom:i,obstacles:a}=y1(),o=window.innerWidth,s=[],c=[];for(let e of[...E_]){if(!e.isConnected||e.parentElement!==document.body){s.push(e);continue}if(e.hidden||e.style.display===`none`)continue;let{w:t,h:n}=f1(e);p1(t,n)?c.push({el:e,w:t,h:n}):s.push(e)}let l=e,u=n,d=t,f=[];for(let{el:e,w:s,h:p}of c){u>n&&u+p>i?(l+=Math.max(t,d)+10,u=r,d=s):d=Math.max(d,s);let c=Math.max(6,Math.round(l+Math.max(0,(t-s)/2))),m=Math.max(6,o-s-8);if(c=Math.min(c,m),a.length>0)for(let e=0;e<6;e++){let e=a.find(e=>Et({x:c,y:u,w:s,h:p},e,8));if(!e)break;let t=Math.round(e.y+e.h+8);t+p<=i?u=t:((l=Math.round(e.x+e.w+10))+s>o-8&&(l=Math.max(6,Math.round(e.x-s-10))),c=Math.max(6,Math.min(m,l)),u=r,d=s)}f.push({el:e,x:c,y:Math.round(u)}),u+=p+10}for(let e of s)g1(e);for(let{el:e,x:t,y:n}of f)e.style.setProperty(`--btu-float-x`,`${t}px`),e.style.setProperty(`--btu-float-y`,`${n}px`)}function x1(){if(!e1)return;if(!t1||n1){_1();return}if(document.body.classList.contains(`st-luker-cardapp`))return;let e=[];for(let t of[...E_]){if(!t.isConnected||t.parentElement!==document.body){e.push(t);continue}if(t.hidden||t.style.display===`none`)continue;let{w:n,h:r}=f1(t);p1(n,r)||e.push(t)}let t=[];for(let e of document.body.children)d(e)&&(E_.has(e)||m1(e)&&t.push(e));for(let t of e)g1(t);for(let e of t)h1(e);(function(){let e=document.body.classList;return!!(e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-read-edge-mode`)&&e.contains(`st-read-edge-collapsed`))})()||b1()}function S1(){e1&&(n1?r1.refresh():(o1&&cancelAnimationFrame(o1),o1=requestAnimationFrame(()=>{o1=0,x1()})))}function C1(e,t=!1){n1=!!t,t1=!!e&&!n1,e1&&(n1?r1.mount():r1.unmount()),P(document.body,`st-manage-floats`,t1),e1&&(t1?S1():(o1&&(cancelAnimationFrame(o1),o1=0),_1()))}function w1({enabled:e=!1,sideRail:t=!1,getReadLeft:n,getReadRight:r,isEdgeMode:i}={}){e1||(e1=!0,typeof n==`function`&&(c1=n),typeof r==`function`&&(l1=r),typeof i==`function`&&(u1=i),n1=!!t,t1=!!e&&!n1,n1&&r1.mount(),P(document.body,`st-manage-floats`,t1),typeof ResizeObserver==`function`&&(a1=new ResizeObserver(()=>{t1&&S1()})),typeof MutationObserver==`function`&&(i1=new MutationObserver(()=>{t1&&S1()})).observe(document.body,{childList:!0}),t1&&(S1(),s1=[window.setTimeout(()=>S1(),800),window.setTimeout(()=>S1(),2400)]))}function T1(){e1=!1,o1&&(cancelAnimationFrame(o1),o1=0);for(let e of s1)clearTimeout(e);s1=[],i1?.disconnect(),i1=null,a1?.disconnect(),a1=null,_1(),r1.unmount(),P(document.body,`st-manage-floats`,!1)}var E1=`better-tavern-ui:mob-read-hint:v2`,e0=`st-modern-ui:mob-read-hint:v2`,t0=`better-tavern-ui:pc-read-hint:v1`,n0=`st-rail-menu`,r0={"ai-config-button":`预设`,"sys-settings-button":`API`,"advanced-formatting-button":`格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景`,"extensions-settings-button":`扩展`,"persona-management-button":`人设`,rightNavHolder:`角色管理`},i0={"ai-config-button":`AI 响应配置`,"sys-settings-button":`API 连接`,"advanced-formatting-button":`AI 回复格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景图片`,"extensions-settings-button":`扩展程序`,"persona-management-button":`用户设定`,rightNavHolder:`角色管理`},a0=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-ext-manager.st-notif-stack.st-notif-center.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),o0=new Set(`bg1.bg2.bg_custom.bgtest.top-bar.top-settings-holder.sheld.chat.form_sheld.send_form.leftSendForm.rightSendForm.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.preloader.curtain.loading_overlay.drag_drop_overlay.options.extensionsMenu.character_context_menu.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.shadow_character_popup.character_popup.export_format_popup.rawPromptPopup.logprobsViewer.completion_prompt_manager_popup`.split(`.`)),s0=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`AUDIO`,`VIDEO`,`NOSCRIPT`,`SVG`]),c0=new WeakMap,l0=new Set([`option_close_chat`,`option_settings`,`option_toggle_fullscreen`,`option_toggle_AN`,`option_toggle_CFG`,`option_toggle_logprobs`,`option_back_to_main`,`option_new_bookmark`,`option_convert_to_group`,`option_start_new_chat`,`option_select_chat`,`option_delete_mes`,`option_regenerate`,`option_impersonate`,`option_continue`]),u0=new Set([`data_bank_wand_container`,`attach_file_wand_container`,`sd_wand_container`,`caption_wand_container`,`gallery_wand_container`,`tts_wand_container`,`token_counter_wand_container`,`translate_wand_container`]),d0=new Set([...u0,`screen_share_wand_container`,`prompt_inspector_wand_container`,`emulatorjs_wand_container`,`notebook_wand_container`,`chess_wand_container`,`dice_wand_container`,`objective_wand_container`]),f0=new Set([...d0,`attachFile`,`manageAttachments`,`send_picture`,`show_gallery_wand_button`,`show_gallery`,`sd_gen`,`token_counter`,`translate_chat`,`translate_input_message`,`ttsExtensionMenuItem`,`tts_media_control`,`ttsExtensionNarrateAll`]),p0=[...u0].map(e=>`#${e}`).join(`, `),m0=`.list-group-item, a, button, [role="button"]`,h0=new Set([...s0,`HR`,`BR`,`INPUT`,`FORM`]),g0=[{id:`tauritavern_shortcut_settings`,label:`TauriTavern 设置`,icon:`fa-solid fa-gear`,fallback:()=>y6()},{id:`tauritavern_shortcut_sync`,label:`同步面板`,icon:`fa-solid fa-rotate`,available:()=>!pr()&&globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan!==!1,fallback:async()=>{if(pr())return;let[{runOrPopup:e},{openSyncPopup:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/sync-popup.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_frontend-logs`,label:`前端日志`,icon:`fa-solid fa-terminal`,available:()=>!pr(),fallback:async()=>{if(pr())return;let[{runOrPopup:e},{openFrontendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_backend-logs`,label:`后端日志`,icon:`fa-solid fa-server`,available:()=>!pr(),fallback:async()=>{if(pr())return;let[{runOrPopup:e},{openBackendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_llm-api-logs`,label:`请求查看器`,icon:`fa-solid fa-file-lines`,available:()=>!pr(),fallback:async()=>{if(pr())return;let[{runOrPopup:e},{openRequestInspector:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/request-inspector.js`),[],import.meta.url)]);e(()=>t({select:`latest`}))}},{id:`tauritavern_shortcut_reload-frontend`,label:`刷新页面`,icon:`fa-solid fa-arrows-rotate`,fallback:async()=>{window.location.reload()}}],z=null,_0=null,v0=null,y0=null,b0=null,x0=null,S0=null,C0=null,B=null,w0=null,T0=null,E0=[],ev=!1,tv=0,nv=``,V=null,H=null,rv=null,iv=null,av=null,ov=null,sv=null,cv=null,lv=null,uv=null,dv=null,fv=null,pv=null,U=null,mv=!1,hv=[],gv=null,_v=null,vv=null,yv=null,bv=null,xv=null,Sv=null,Cv=null,wv=null,Tv=null,Ev=new Set,ey=[],ty=0,ny=null,ry=null,iy=null,ay=null,oy=null,sy=null,cy=null,ly=0,uy=0,dy=``,fy=!0,py=!1,my=null,hy=``,gy=0,_y=new WeakMap,vy=80,yy=null,by=0,W=!1,xy=!0,Sy=!0,Cy=5,wy=!1,Ty=0,Ey=0,e2=!1,t2=0,n2=null,r2=0,i2=0,a2=0,o2=0,s2=null,c2=null,l2={active:!1,startX:0,startY:0,startAtBottom:!1,startAtTop:!1},G=!1,u2=!1,d2=!1,f2={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,sheldW:null,sheldH:null,barL:null,barR:null,sig:``},p2=0,m2=0,h2=null,g2=0,_2={count:0,lastUpTs:0,lastX:0,lastY:0,downX:0,downY:0,downTime:0,validDown:!1};function v2(...e){console.log(`%c[BetterTavern UI / Chrome]`,`color:#4f8cff`,...e)}var y2=new Set([`fa`,`fas`,`far`,`fab`,`fal`,`fat`,`fad`,`fa-solid`,`fa-regular`,`fa-brands`,`fa-light`,`fa-thin`,`fa-duotone`]),b2=new Set(`fa-fw.fa-ul.fa-li.fa-border.fa-pull-left.fa-pull-right.fa-spin.fa-spin-reverse.fa-spin-pulse.fa-pulse.fa-beat.fa-beat-fade.fa-bounce.fa-fade.fa-flip.fa-shake.fa-inverse.fa-stack.fa-stack-1x.fa-stack-2x.fa-sr-only.fa-swap-opacity.fa-2xs.fa-xs.fa-sm.fa-lg.fa-xl.fa-2xl.fa-1x.fa-2x.fa-3x.fa-4x.fa-5x.fa-6x.fa-7x.fa-8x.fa-9x.fa-10x.fa-rotate-90.fa-rotate-180.fa-rotate-270.fa-rotate-by.fa-flip-horizontal.fa-flip-vertical.fa-flip-both`.split(`.`)),x2={"fa-sliders":`"\\f1de"`,"fa-plug":`"\\f1e6"`,"fa-plug-circle-check":`"\\e55c"`,"fa-plug-circle-exclamation":`"\\e55d"`,"fa-plug-circle-xmark":`"\\e560"`,"fa-font":`"\\f031"`,"fa-a":`"\\41"`,"fa-book-atlas":`"\\f558"`,"fa-user-cog":`"\\f4fe"`,"fa-user-gear":`"\\f4fe"`,"fa-image":`"\\f03e"`,"fa-panorama":`"\\e209"`,"fa-cubes":`"\\f1b3"`,"fa-face-smile":`"\\f118"`,"fa-smile":`"\\f118"`,"fa-address-card":`"\\f2bb"`,"fa-address-book":`"\\f2b9"`,"fa-gear":`"\\f013"`,"fa-cog":`"\\f013"`,"fa-puzzle-piece":`"\\f12e"`,"fa-star":`"\\f005"`,"fa-magic-wand-sparkles":`"\\e2ca"`,"fa-wand-magic-sparkles":`"\\e2ca"`,"fa-bars":`"\\f0c9"`,"fa-wrench":`"\\f0ad"`,"fa-table":`"\\f0ce"`,"fa-database":`"\\f1c0"`,"fa-book":`"\\f02d"`,"fa-paintbrush":`"\\f1fc"`,"fa-palette":`"\\f53f"`,"fa-robot":`"\\f544"`,"fa-feather":`"\\f52d"`,"fa-scroll":`"\\f70e"`,"fa-sparkles":`"\\f890"`},S2=[`--btu-fallback-glyph`,`--btu-fallback-font`,`--btu-fallback-weight`,`--btu-host-glyph`,`--btu-host-font`,`--btu-host-weight`,`--btu-host-style`,`--btu-host-color`,`--btu-host-shadow`,`--btu-host-bg-color`,`--btu-host-bg-image`,`--btu-host-bg-size`,`--btu-host-bg-pos`,`--btu-host-bg-repeat`,`--btu-host-mask-image`,`--btu-host-filter`,`--btu-host-radius`],C2=new Map,w2=null,T2=new Map,E2=[`--st-theme-rail-bg`,`--st-theme-rail-bg-image`,`--st-theme-rail-bg-size`,`--st-theme-rail-bg-pos`,`--st-theme-rail-bg-repeat`,`--st-theme-rail-mob-bg-image`,`--st-theme-rail-mob-bg-size`,`--st-theme-rail-mob-bg-pos`,`--st-theme-rail-mob-bg-repeat`,`--st-theme-rail-blur`,`--st-theme-rail-border`,`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`],e4=[`--st-theme-rr-bg`,`--st-theme-rr-bg-image`,`--st-theme-rr-bg-size`,`--st-theme-rr-bg-pos`,`--st-theme-rr-bg-repeat`,`--st-theme-rr-horiz-bg-image`,`--st-theme-rr-horiz-bg-size`,`--st-theme-rr-horiz-bg-pos`,`--st-theme-rr-horiz-bg-repeat`,`--st-theme-rr-blur`,`--st-theme-rr-border`,`--st-theme-rr-shadow`,`--st-theme-rr-line`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`];function t4(e){let t=String(e||``).trim();if(!t||t===`transparent`||t===`none`)return null;if(t.startsWith(`#`)){let e=t.slice(1);if(e.length===3||e.length===4){let t=Number.parseInt(e[0]+e[0],16),n=Number.parseInt(e[1]+e[1],16),r=Number.parseInt(e[2]+e[2],16),i=e.length===4?Number.parseInt(e[3]+e[3],16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}if(e.length===6||e.length===8){let t=Number.parseInt(e.slice(0,2),16),n=Number.parseInt(e.slice(2,4),16),r=Number.parseInt(e.slice(4,6),16),i=e.length===8?Number.parseInt(e.slice(6,8),16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}return null}let n=t.match(/rgba?\(\s*([^)]+)\)/i);if(!n)return null;let r=n[1].split(/[,\s/]+/).filter(Boolean);if(r.length<3)return null;let i=e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e),a=Math.round(i(r[0])),o=Math.round(i(r[1])),s=Math.round(i(r[2]));if([a,o,s].some(e=>Number.isNaN(e)))return null;let c=1;return r[3]!==void 0&&(c=r[3].endsWith(`%`)?Number.parseFloat(r[3])/100:Number.parseFloat(r[3]),Number.isFinite(c)||(c=1)),{r:a,g:o,b:s,a:c}}function n4(e){if(!e)return 0;let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function r4(e){let t=String(e||``);if(!/gradient\(/i.test(t))return null;let n=t.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/gi);if(!n||n.length===0)return null;let r=0,i=0,a=0,o=0,s=0;for(let e of n){let t=t4(e);!t||t.a<=.04||(r+=t.r,i+=t.g,a+=t.b,o=Math.max(o,t.a),s++)}return s===0?null:{r:Math.round(r/s),g:Math.round(i/s),b:Math.round(a/s),a:o}}function i4(e){let t=String(e||``);if(!t||t===`none`)return[];let n=[],r=/url\(\s*(['"]?)(https?:\/\/[^'")\s]+)\1\s*\)/gi,i;for(;i=r.exec(t);)i[2]&&!n.includes(i[2])&&n.push(i[2]);return n}function a4(e){let t=T2.get(e);if(t)return t;T2.set(e,`pending`);try{let t=new Image,n=!1,r=t=>{n||(n=!0,T2.set(e,t),gy+=1,C3())},i=window.setTimeout(()=>{n||(T2.set(e,`error`),gy+=1,C3())},9e3);t.onload=()=>{clearTimeout(i),n=!1,r(`ok`)},t.onerror=()=>{clearTimeout(i),r(`error`)},t.src=e}catch{T2.set(e,`error`)}return`pending`}function o4(e){let t=String(e??``).trim();return!t||t===`none`||t===`normal`?``:t.replace(/\s*\/\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\s*$/,``).trim()}function s4(e){let t=o4(e);if(!t)return``;let n=t.match(/^(["'])([\s\S]*)\1$/);return n?n[2].replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g,(e,t,n)=>{if(t){let e=Number.parseInt(t,16);return Number.isFinite(e)?String.fromCodePoint(e):``}return n||``}):``}function c4(e){let t=s4(e);return t.trim().length>0?t:``}function l4(e){let t=o4(e);return t?/^(["'])[\s\S]*\1$/.test(t)?t:JSON.stringify(t):``}function u4(e){return c4(e).length===0}function d4(e){if(!e||e.display===`none`||e.visibility===`hidden`||e.visibility===`collapse`)return!1;let t=Number.parseFloat(e.opacity);return!(Number.isFinite(t)&&t<.05)}function f4(e){if(!d4(e))return!1;let t=String(e.content??``).trim();return!(!t||t===`none`||t===`normal`)}function p4(e){if(!e)return!1;let t=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,n=(e.maskImage&&e.maskImage!==`none`?e.maskImage:``)||(e.webkitMaskImage&&e.webkitMaskImage!==`none`?e.webkitMaskImage:``);if(!t||n||/url\(/i.test(t))return!1;let r=String(e.width||``).trim(),i=String(e.height||``).trim(),a=r.endsWith(`px`)?Number.parseFloat(r):NaN,o=i.endsWith(`px`)?Number.parseFloat(i):NaN;return!!(Number.isFinite(a)&&a>0&&a<4||Number.isFinite(o)&&o>0&&o<4)}function m4(e){if(!e)return!1;let t=e.backgroundImage;if(t&&t!==`none`)return!0;let n=e.maskImage||e.webkitMaskImage;return!!(n&&n!==`none`)}function h4(e,t=!1){return!(!e||(t?!f4(e):!d4(e))||!m4(e)||t&&p4(e))}function g4(e,t=!1){return!e||(t?!f4(e):!d4(e))?!1:c4(e.content).length>0}function _4(e){if(!e)return!1;let t=e.maskImage||e.webkitMaskImage;return!!(t&&t!==`none`)}function v4(e){if(!e)return!1;if(e.display===`inline`)return!0;let t=String(e.width||``).trim(),n=String(e.height||``).trim();if(t===`auto`||n===`auto`)return!0;if(t.endsWith(`px`)){let e=Number.parseFloat(t);if(Number.isFinite(e)&&e<4)return!0}if(n.endsWith(`px`)){let e=Number.parseFloat(n);if(Number.isFinite(e)&&e<4)return!0}return!1}function y4(e){return/font\s*awesome/i.test(String(e||``))}function b4(e){if(!e)return!1;let t=e.codePointAt(0);return Number.isFinite(t)&&t>=57344&&t<=63743}function x4(e){if(!w2){w2=new Map;try{for(let e of document.styleSheets){let t=e.ownerNode;if(t instanceof Element&&t.id===`custom-style`)continue;let n=String(e.href||``),r;if(!(t instanceof Element&&t.tagName===`STYLE`&&!/font\s*awesome/i.test(t.textContent||``)||n&&!/font-?awesome|fontawesome|all(\.min)?\.css/i.test(n))){try{r=e.cssRules}catch{continue}if(r)for(let e of r){if(!(e instanceof CSSStyleRule))continue;let t=e.selectorText||``;if(!t.includes(`.fa-`))continue;let n=e.style.getPropertyValue(`--fa`).trim(),r=e.style.getPropertyValue(`content`).trim(),i=u4(n)?u4(r)?``:l4(r):l4(n);if(!i)continue;let a=t.match(/\.fa-[a-z0-9-]+/gi);if(a)for(let e of a){let t=e.slice(1);y2.has(t)||b2.has(t)||w2.has(t)||w2.set(t,i)}}}}}catch{}}for(let t of e){let e=w2.get(t);if(e)return e}return``}function S4(e){let t=[...e.classList],n=t.filter(e=>y2.has(e)),r=t.filter(e=>e.startsWith(`fa-`)&&!y2.has(e)&&!b2.has(e)),i=t.includes(`fa-brands`)||t.includes(`fab`),a=t.includes(`fa-regular`)||t.includes(`far`),o=i?`"Font Awesome 6 Brands", "Font Awesome 5 Brands", "FontAwesome"`:`"Font Awesome 6 Free", "Font Awesome 5 Free", "FontAwesome"`,s=a&&!i?`400`:`900`;if(r.length===0)return{glyph:`"\\f12e"`,fontFamily:o,fontWeight:s};for(let e of r)if(x2[e])return{glyph:x2[e],fontFamily:o,fontWeight:s};let c=[...n.length>0?n:[`fa-solid`],...r].join(` `);if(C2.has(c))return{glyph:C2.get(c),fontFamily:o,fontWeight:s};let l=x4(r);if(l)return C2.set(c,l),{glyph:l,fontFamily:o,fontWeight:s};let u=`"\\f12e"`,d=!1;try{let e=document.createElement(`i`);e.className=c,e.setAttribute(`aria-hidden`,`true`),e.style.cssText=`position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;`,document.body.appendChild(e);let t=getComputedStyle(e).getPropertyValue(`--fa`).trim(),n=u4(t)?getComputedStyle(e,`::before`).content:t;e.remove(),u4(n)||(u=l4(n)||n,d=!0)}catch{}return(d||!function(){let e=document.getElementById(`custom-style`);return!!(e&&String(e.textContent||``).trim().length>0)}())&&C2.set(c,u),{glyph:u,fontFamily:o,fontWeight:s}}function C4(e,t,n){e?.style&&(n==null||n===``?e.style.getPropertyValue(t)&&e.style.removeProperty(t):e.style.getPropertyValue(t)!==n&&e.style.setProperty(t,n))}function w4({reauditIcons:e=!0}={}){fy=!0,e&&(gy+=1)}function T4(){for(let e of[z,B])if(e){P(e,`has-theme-surface`,!1);for(let t of E2)C4(e,t,null)}}function E4(){for(let e of[V,H,rv,U])if(e){P(e,`has-theme-surface`,!1);for(let t of e4)e.style.getPropertyValue(t)&&e.style.removeProperty(t)}}function e3(e){if(!e)return null;for(let[t,n,r]of[[`borderBottomWidth`,`borderBottomStyle`,`borderBottomColor`],[`borderTopWidth`,`borderTopStyle`,`borderTopColor`],[`borderRightWidth`,`borderRightStyle`,`borderRightColor`],[`borderLeftWidth`,`borderLeftStyle`,`borderLeftColor`]]){if((Number.parseFloat(e[t])||0)<=0||e[n]===`none`)continue;let i=t4(e[r]);if(i&&i.a>.08)return e[r]}return null}function t3(){let e=document.getElementById(`top-settings-holder`),t=document.getElementById(`top-bar`),n=`${N().syncThemeChrome===!1?0:1}|${+!!e?.isConnected}|${+!!t?.isConnected}`;if(!fy&&py&&hy===n)return my;let r=[],i=(e,t)=>{if(!e||e.display===`none`||e.visibility===`hidden`)return null;let n=Number.parseFloat(e.opacity);if(Number.isFinite(n)&&n<.05)return null;if(t===`topBar`){let t=Number.parseFloat(e.height);if(Number.isFinite(t)&&t<=1)return null}let r=t4(e.backgroundColor),i=!!(r&&r.a>.05),a=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,o=(e.backdropFilter&&e.backdropFilter!==`none`?e.backdropFilter:``)||(e.webkitBackdropFilter&&e.webkitBackdropFilter!==`none`?e.webkitBackdropFilter:``);return!i&&!a&&!o?null:{sourceName:t,bgColorStr:i?e.backgroundColor:``,bgColor:r,bgImage:a,bgSize:e.backgroundSize||``,bgPos:e.backgroundPosition||``,bgRepeat:e.backgroundRepeat||``,blur:o,borderColor:e3(e)}},a=e instanceof HTMLElement&&e.isConnected,o=t instanceof HTMLElement&&t.isConnected;a&&(e.dataset.btuSampling=`1`),o&&(t.dataset.btuSampling=`1`);try{if(a){let t=getComputedStyle(e),n=i(t,`holder`);n&&r.push(n);let a=getComputedStyle(e,`::before`);if((!u4(a.content)||a.content===`""`||a.content===`''`)&&a.content!==`none`&&a.content!==`normal`){let e=i(a,`holderBefore`);e&&(e.borderColor||(e.borderColor=e3(t)),r.push(e))}}if(o){let e=i(getComputedStyle(t),`topBar`);e&&(e.bgImage||e.borderColor||e.bgColor&&e.bgColor.a>=.88)&&r.push(e)}}catch{}finally{a&&delete e.dataset.btuSampling,o&&delete t.dataset.btuSampling}let s=r[0]||null;return my=s,py=!0,fy=!1,hy=n,s}function n3(){let e=N();return(e.skin||`theme`)===`theme`&&e.syncThemeChrome===!1}function r3(){return n3()?!0:!!document.body.dataset.shSkin}function i3(){return n3()||document.body.dataset.shSkin?!0:!!document.body.dataset.rdSkin}function a3(){document.body.classList.add(`st-read-theme-plugin`);for(let e of[V,H,rv,U])e&&e.classList.add(`st-shell-root`)}function o3(){let e=n3();P(document.body,`st-chrome-lock-visual`,e);let t=r3(),n=i3();if(t&&T4(),n&&E4(),t&&n)return null;let r=t3();if(!r)return T4(),E4(),null;let i=r.bgImage?r4(r.bgImage):null,a=r.bgColor&&r.bgColor.a>=.35?r.bgColor:i||r.bgColor,o=a?n4(a)>.44:null,s=/url\(/i.test(r.bgImage)&&/repeat-x/i.test(r.bgRepeat);if(!t&&(z||B)){let e=[z,B].filter(Boolean),t=(t,n)=>{for(let r of e)C4(r,t,n)};for(let t of e)P(t,`has-theme-surface`,!0);if(r.bgColorStr?t(`--st-theme-rail-bg`,r.bgColorStr):t(`--st-theme-rail-bg`,null),r.bgImage&&!s?(t(`--st-theme-rail-bg-image`,r.bgImage),t(`--st-theme-rail-bg-size`,r.bgSize||`cover`),t(`--st-theme-rail-bg-pos`,r.bgPos||`center`),t(`--st-theme-rail-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rail-bg-image`,`none`),t(`--st-theme-rail-bg-size`,null),t(`--st-theme-rail-bg-pos`,null),t(`--st-theme-rail-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rail-mob-bg-image`,r.bgImage),t(`--st-theme-rail-mob-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rail-mob-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rail-mob-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rail-mob-bg-image`,null),t(`--st-theme-rail-mob-bg-size`,null),t(`--st-theme-rail-mob-bg-pos`,null),t(`--st-theme-rail-mob-bg-repeat`,null)),t(`--st-theme-rail-blur`,r.blur||null),t(`--st-theme-rail-border`,r.borderColor||null),o===!0)t(`--st-theme-rail-fg`,`rgba(28, 36, 48, 0.94)`),t(`--st-theme-rail-fg2`,`rgba(46, 56, 72, 0.78)`),t(`--st-theme-rail-hover`,`rgba(20, 32, 48, 0.08)`),t(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rail-active-fg`,`var(--sh-accent-fg)`),t(`--st-theme-rail-line`,`rgba(28, 36, 48, 0.14)`);else if(o===!1)t(`--st-theme-rail-fg`,`rgba(248, 246, 242, 0.95)`),t(`--st-theme-rail-fg2`,`rgba(242, 238, 230, 0.80)`),t(`--st-theme-rail-hover`,`rgba(255, 255, 255, 0.12)`),t(`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.18)`),t(`--st-theme-rail-active-fg`,`#ffffff`),t(`--st-theme-rail-line`,`rgba(255, 255, 255, 0.16)`);else for(let e of[`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`])t(e,null)}if(!n&&(V||H||rv||U)){let e=[V,H,rv,U].filter(Boolean);for(let t of e)t.classList.add(`has-theme-surface`);let t=(t,n)=>{for(let r of e)C4(r,t,n)},n=null;if(r.bgColor){let e=r.bgImage?r.bgColor.a:Math.max(.84,r.bgColor.a);n=e>=.995?`rgb(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b})`:`rgba(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b}, ${e.toFixed(2)})`}t(`--st-theme-rr-bg`,n),r.bgImage&&!s?(t(`--st-theme-rr-bg-image`,r.bgImage),t(`--st-theme-rr-bg-size`,r.bgSize||`cover`),t(`--st-theme-rr-bg-pos`,r.bgPos||`center`),t(`--st-theme-rr-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rr-bg-image`,`none`),t(`--st-theme-rr-bg-size`,null),t(`--st-theme-rr-bg-pos`,null),t(`--st-theme-rr-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rr-horiz-bg-image`,r.bgImage),t(`--st-theme-rr-horiz-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rr-horiz-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rr-horiz-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rr-horiz-bg-image`,null),t(`--st-theme-rr-horiz-bg-size`,null),t(`--st-theme-rr-horiz-bg-pos`,null),t(`--st-theme-rr-horiz-bg-repeat`,null)),t(`--st-theme-rr-blur`,r.blur||null);let i=r.borderColor||null;if(i&&a){let e=t4(i);(!e||e.a<.18||Math.abs(n4(e)-n4(a))<.12)&&(i=null)}if(i||(o===!0?i=`rgba(28, 36, 48, 0.22)`:o===!1&&(i=`rgba(255, 255, 255, 0.24)`)),t(`--st-theme-rr-border`,i),o===!0)t(`--st-theme-rr-shadow`,`0 4px 16px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)`),t(`--st-theme-rr-fg`,`rgba(34, 44, 60, 0.84)`),t(`--st-theme-rr-fg-strong`,`rgba(20, 28, 40, 0.96)`),t(`--st-theme-rr-hover`,`rgba(20, 32, 48, 0.09)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rr-active-fg`,`var(--rd-accent)`),t(`--st-theme-rr-line`,`rgba(28, 36, 48, 0.16)`);else if(o===!1)t(`--st-theme-rr-shadow`,`0 4px 18px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 255, 255, 0.10)`),t(`--st-theme-rr-fg`,`rgba(244, 240, 234, 0.88)`),t(`--st-theme-rr-fg-strong`,`rgba(255, 253, 250, 0.98)`),t(`--st-theme-rr-hover`,`rgba(255, 255, 255, 0.14)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.20)`),t(`--st-theme-rr-active-fg`,`#ffffff`),t(`--st-theme-rr-line`,`rgba(255, 255, 255, 0.18)`);else for(let e of[`--st-theme-rr-shadow`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`,`--st-theme-rr-line`])t(e,null)}return{repColor:a,isLightSurface:o}}function s3(e){delete e.dataset.btuIconKind,delete e.dataset.btuIconFix,delete e.dataset.btuIconSize,delete e.dataset.btuIconMaskBg;for(let t of S2)e.style.removeProperty(t)}function c3(e,t=null){let n=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,r=(e.maskImage&&e.maskImage!==`none`?e.maskImage:``)||(e.webkitMaskImage&&e.webkitMaskImage!==`none`?e.webkitMaskImage:``),i=[...i4(n),...i4(r)],a=/data:|gradient\(/i.test(n)||/data:|gradient\(/i.test(r);if(i.length>0&&!a&&i.map(e=>a4(e)).every(e=>e===`error`))return null;let o=String(e.backgroundPosition||``).trim(),s=!!o&&o!==`0% 0%`&&o!==`50% 50%`&&o!==`center`&&o!==`center center`&&o!==`0px 0px`,c=String(e.backgroundSize||``).trim(),l=s?c||`contain`:c===`cover`||c===`contain`?c:n&&!/url\(/i.test(n)?`100% 100%`:`contain`,u=``;if(r){let n=t4(e.backgroundColor);if(n&&n.a>=.08)u=e.backgroundColor;else{let n=e.color||t?.color||``,r=t4(n);u=r&&r.a>=.08?n:`currentColor`}}return{bgImage:n,bgSize:l,bgPos:s?o:`center`,bgRepeat:s&&e.backgroundRepeat||`no-repeat`,bgColor:u,maskImage:r,filter:e.filter&&e.filter!==`none`?e.filter:``,borderRadius:e.borderRadius&&e.borderRadius!==`0px`?e.borderRadius:``}}function l3(e,t=null){let n=e.closest(`.drawer-toggle`),r=n?.closest(`.drawer`),i=new Set([n?.dataset?.btuLabel,n?.dataset?.btuLabelFull].map(e=>String(e||``).trim()).filter(Boolean)),a=[];n&&(a.push({el:n,pseudo:`::before`,checkLabel:!1}),a.push({el:n,pseudo:`::after`,checkLabel:!0})),r&&(a.push({el:r,pseudo:`::before`,checkLabel:!1}),a.push({el:r,pseudo:`::after`,checkLabel:!1}));for(let e of a){let r;try{r=getComputedStyle(e.el,e.pseudo)}catch{continue}if(h4(r,!0)){let e=c3(r,n?getComputedStyle(n):null);if(e)return{kind:`host-graphic`,graphic:e}}else if(g4(r,!0)){let n=c4(r.content);if(!n||e.checkLabel&&i.has(n.trim()))continue;let a=Number.parseFloat(r.fontSize);if(Number.isFinite(a)&&a<6)continue;let o=t4(r.color),s=``;return o&&o.a>=.25&&(t?.repColor&&Math.abs(n4(o)-n4(t.repColor))<.14||(s=r.color)),{kind:`host-glyph`,glyph:{content:l4(r.content),text:n,fontFamily:r.fontFamily||``,fontWeight:r.fontWeight||`400`,fontStyle:r.fontStyle||`normal`,color:s,textShadow:r.textShadow&&r.textShadow!==`none`?r.textShadow:``}}}}return null}function u3(e=null){let t=document.getElementById(`top-settings-holder`);if(!t||!t.isConnected)return;let n=!!(z&&z.contains(t)),r=!!(H&&H.contains(t));if(!n&&!r)return;let i=n?r3():i3(),a=[...t.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`)].filter(d);if(a.length===0)return;let o=e?.repColor?`${e.repColor.r},${e.repColor.g},${e.repColor.b},${e.repColor.a}`:``,s=[];for(let e of a){let t=e.children.length>0||String(e.textContent||``).trim().length>0,r=`${e.className}|${+!!i}|${n?`r`:`rr`}|${o}|${+!!t}|${e.children.length}|${gy}`;_y.get(e)!==r&&s.push({icon:e,hasChildVisual:t,cacheKey:r})}if(s.length===0)return;if(i){let e=s.map(e=>e.hasChildVisual?null:S4(e.icon));for(let t=0;t<s.length;t++){let{icon:n,hasChildVisual:r}=s[t];if(s3(n),r)n.dataset.btuIconKind=`child`;else{let r=e[t];n.dataset.btuIconKind=`glyph`,n.style.setProperty(`--btu-fallback-glyph`,r.glyph),n.style.setProperty(`--btu-fallback-font`,r.fontFamily),n.style.setProperty(`--btu-fallback-weight`,r.fontWeight),n.dataset.btuIconFix=`restore-glyph`}}for(let{icon:e,cacheKey:t}of s)_y.set(e,t);return}for(let{icon:e,hasChildVisual:t}of s)s3(e),t&&(e.dataset.btuIconKind=`child`);let c=[],l=[];for(let{icon:t,hasChildVisual:n}of s){if(n)continue;let r,i,a;try{r=getComputedStyle(t),i=getComputedStyle(t,`::before`),a=getComputedStyle(t,`::after`)}catch{continue}let o=h4(i,!0),s=h4(a,!0),u=h4(r,!1);if(o||s||u){let e=[o?i:null,s?a:null,u?r:null].filter(Boolean),n=[],l=!1;for(let t of e){let e=t.backgroundImage||``,r=t.maskImage||t.webkitMaskImage||``;for(let t of[...i4(e),...i4(r)])n.includes(t)||n.push(t);(/data:|gradient\(/i.test(e)||/data:|gradient\(/i.test(r))&&(l=!0)}if(n.length>0&&!l&&n.map(e=>a4(e)).every(e=>e===`error`)){c.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let d=``,f=``;if(o){if(v4(i)&&(d=`before`),_4(i)){let e=t4(i.backgroundColor);(!e||e.a<.08)&&(f=`before`)}}else if(s){if(v4(a)&&(d=`after`),_4(a)){let e=t4(a.backgroundColor);(!e||e.a<.08)&&(f=`after`)}}else if(u&&_4(r)){let e=t4(r.backgroundColor);(!e||e.a<.08)&&(f=`el`)}c.push({icon:t,kind:`graphic`,fixSizeTarget:d,fixMaskBgTarget:f});continue}let d=g4(i,!0),f=g4(a,!0);if(!d&&!f){l.push(t);continue}let p=d?i:a;if(b4(c4(p.content))&&!y4(p.fontFamily)){c.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0});continue}let m=t4(p.color),h=Number.parseFloat(p.fontSize),g=!m||m.a<.08,_=Number.isFinite(h)&&h<6,v=!1;!g&&e?.repColor&&m&&Math.abs(n4(m)-n4(e.repColor))<.14&&(v=!0),c.push({icon:t,kind:`glyph`,fix:g||_||v?`restore-color`:``,needGlyph:!1})}if(l.length>0){t.dataset.btuIconSampling=`1`;try{for(let t of l){let n=l3(t,e);n?.kind===`host-glyph`?c.push({icon:t,kind:`glyph`,fix:`host-glyph`,hostGlyph:n.glyph}):n?.kind===`host-graphic`?c.push({icon:t,kind:`graphic`,fix:`host-graphic`,hostGraphic:n.graphic}):c.push({icon:t,kind:`glyph`,fix:`restore-glyph`,needGlyph:!0})}}finally{delete t.dataset.btuIconSampling}}for(let e of c)e.needGlyph&&(e.faInfo=S4(e.icon));for(let e of c){let{icon:t}=e;if(t.dataset.btuIconKind=e.kind,e.needGlyph&&e.faInfo&&(t.style.setProperty(`--btu-fallback-glyph`,e.faInfo.glyph),t.style.setProperty(`--btu-fallback-font`,e.faInfo.fontFamily),t.style.setProperty(`--btu-fallback-weight`,e.faInfo.fontWeight)),e.hostGlyph&&(t.style.setProperty(`--btu-host-glyph`,e.hostGlyph.content),e.hostGlyph.fontFamily&&t.style.setProperty(`--btu-host-font`,e.hostGlyph.fontFamily),e.hostGlyph.fontWeight&&t.style.setProperty(`--btu-host-weight`,e.hostGlyph.fontWeight),e.hostGlyph.fontStyle&&t.style.setProperty(`--btu-host-style`,e.hostGlyph.fontStyle),e.hostGlyph.color&&t.style.setProperty(`--btu-host-color`,e.hostGlyph.color),e.hostGlyph.textShadow&&t.style.setProperty(`--btu-host-shadow`,e.hostGlyph.textShadow)),e.hostGraphic){let n=e.hostGraphic;n.bgImage&&(t.style.setProperty(`--btu-host-bg-image`,n.bgImage),t.style.setProperty(`--btu-host-bg-size`,n.bgSize),t.style.setProperty(`--btu-host-bg-pos`,n.bgPos),t.style.setProperty(`--btu-host-bg-repeat`,n.bgRepeat)),n.maskImage&&(t.style.setProperty(`--btu-host-mask-image`,n.maskImage),t.style.setProperty(`--btu-host-bg-color`,n.bgColor||`currentColor`)),n.filter&&t.style.setProperty(`--btu-host-filter`,n.filter),n.borderRadius&&t.style.setProperty(`--btu-host-radius`,n.borderRadius)}e.fix&&(t.dataset.btuIconFix=e.fix),e.fixSizeTarget&&(t.dataset.btuIconSize=e.fixSizeTarget),e.fixMaskBgTarget&&(t.dataset.btuIconMaskBg=e.fixMaskBgTarget)}for(let{icon:e,cacheKey:t}of s)_y.set(e,t)}function d3(e){if(!d(e))return null;let t=e.querySelector(`:scope > .drawer-toggle > .drawer-icon`),n,r,i;if(!d(t)||t.dataset.btuIconFix===`restore-glyph`)return null;if(t.children.length>0)return{kind:`child`,sourceIcon:t};try{n=getComputedStyle(t),r=getComputedStyle(t,`::before`),i=getComputedStyle(t,`::after`)}catch{return null}let a=h4(r,!0)?r:h4(i,!0)?i:h4(n,!1)?n:null;if(a){let e=c3(a,n);return e?{kind:`graphic`,...e}:null}let o=g4(r,!0)?r:g4(i,!0)?i:null;if(o){let e=c4(o.content);if((t.dataset.btuIconFix===`host-glyph`||e&&!b4(e)&&!y4(o.fontFamily))&&e){let t=t4(o.color);return{kind:`custom-glyph`,text:e,fontFamily:o.fontFamily||``,fontWeight:o.fontWeight||`400`,fontStyle:o.fontStyle||`normal`,color:t&&t.a>=.2?o.color:``,textShadow:o.textShadow&&o.textShadow!==`none`?o.textShadow:``}}if(t.dataset.btuIconFix!==`restore-color`){let e=t4(o.color);if(e&&e.a>=.2)return{kind:`glyph`,color:o.color,textShadow:o.textShadow&&o.textShadow!==`none`?o.textShadow:``}}}return null}function f3(e){if(!d(e))return;e.classList.remove(`has-synced-graphic`),e.querySelectorAll(`:scope > .st-synced-theme-ico`).forEach(e=>e.remove());let t=e.querySelector(`:scope > i`);d(t)&&(t.hidden=!1,t.style.removeProperty(`color`),t.style.removeProperty(`text-shadow`))}function p3(e,t,{syncGlyphColor:n=!0,maskUseCurrentColor:r=!1}={}){if(!d(e))return!1;f3(e);let i=d3(t);if(!i)return!1;let a=e.querySelector(`:scope > i`);if(i.kind===`child`){let t=document.createElement(`span`);t.className=`st-synced-theme-ico is-child`,t.setAttribute(`aria-hidden`,`true`);for(let e of i.sourceIcon.children){let n=e.cloneNode(!0);n instanceof Element&&(n.removeAttribute(`id`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`))),t.appendChild(n)}return d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}if(i.kind===`graphic`){let t=document.createElement(`span`);return t.className=`st-synced-theme-ico`,t.setAttribute(`aria-hidden`,`true`),i.bgImage&&(t.style.backgroundImage=i.bgImage,t.style.backgroundSize=i.bgSize,t.style.backgroundPosition=i.bgPos,t.style.backgroundRepeat=i.bgRepeat),i.maskImage&&(t.style.maskImage=i.maskImage,t.style.webkitMaskImage=i.maskImage,t.style.maskSize=`contain`,t.style.webkitMaskSize=`contain`,t.style.maskPosition=`center`,t.style.webkitMaskPosition=`center`,t.style.maskRepeat=`no-repeat`,t.style.webkitMaskRepeat=`no-repeat`,t.style.backgroundColor=r?`currentColor`:i.bgColor||`currentColor`),i.filter&&(t.style.filter=i.filter),i.borderRadius&&(t.style.borderRadius=i.borderRadius),d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}if(i.kind===`custom-glyph`){let t=document.createElement(`span`);return t.className=`st-synced-theme-ico is-glyph`,t.setAttribute(`aria-hidden`,`true`),t.textContent=i.text,i.fontFamily&&(t.style.fontFamily=i.fontFamily),i.fontWeight&&(t.style.fontWeight=i.fontWeight),i.fontStyle&&(t.style.fontStyle=i.fontStyle),n&&i.color&&(t.style.color=i.color),i.textShadow&&(t.style.textShadow=i.textShadow),d(a)&&(a.hidden=!0),e.classList.add(`has-synced-graphic`),e.prepend(t),!0}return i.kind===`glyph`&&n&&d(a)?(i.color&&(a.style.color=i.color),i.textShadow&&(a.style.textShadow=i.textShadow),!0):!1}function m3(e){if(!e)return null;let t=document.getElementById(`top-settings-holder`);if(!t)return null;let n=e===`worldinfo`?`WI-SP-button`:e;if(!ac.has(n))return null;let r=t.querySelector(`:scope > #${CSS.escape(n)}`);return d(r)?r:null}function h3(){if(!mv||!U)return;let e=i3();for(let t of U.querySelectorAll(`.st-rmore-tile[data-rmore-idx]`)){let n=t.querySelector(`.st-rmore-ico-wrap`);if(!d(n))continue;if(e){f3(n);continue}let r=hv[Number(t.dataset.rmoreIdx)];if(!r)continue;let i=r.kind===`3p`?r.drawer:m3(r.id);i?p3(n,i):f3(n)}}function g3(){let e=document.querySelector(`#st-workspace .st-ws-mrail`);if(!d(e))return;let t=i3();for(let n of e.querySelectorAll(`.st-ws-mbtn[data-ws-mod]`)){if(!d(n))continue;let e=n.dataset.wsMod;if(t){f3(n);continue}let r=m3(e);r?p3(n,r,{syncGlyphColor:!1,maskUseCurrentColor:!0}):f3(n)}}function _3(){g3()}function v3({refreshPalette:e=!1}={}){(z||H)&&(e?li():yr(),S1(),u3(o3()),h3(),g3())}var y3=!1,b3=null,x3=``,S3=!1;function C3({refreshPalette:e=!1}={}){e&&(y3=!0),uy||ly||(uy=window.setTimeout(()=>{uy=0,ly||(ly=requestAnimationFrame(()=>{ly=0;let e=y3;y3=!1,v3({refreshPalette:e})}))},vy))}function w3(){let e=document.getElementById(`custom-style`);e!==cy&&(iy?.disconnect(),iy=null,(cy=e instanceof HTMLElement?e:null)&&typeof MutationObserver==`function`&&(iy=new MutationObserver(()=>{w4(),C3({refreshPalette:!0})})).observe(cy,{childList:!0,characterData:!0,subtree:!0}))}function T3(e){let t=e.target;t instanceof Element&&(t.id===`themes`||t.id===`customCSS`)&&(w4(),C3({refreshPalette:!0}),window.setTimeout(()=>{w4(),C3({refreshPalette:!0})},140))}function E3(e){return/^--(?:btu-|st-read-|st-rl-|st-rr-|vh$|dvh$|svh$|lvh$|app-height$|visual-viewport-|vv-|kb-|keyboard-|composer-|send-|input-|textarea-|safe-area-|luker-(?:kb|vv|vh|composer|keyboard))/i.test(e)}function e6(){let e=document.documentElement;return e?.classList?[...e.classList].filter(e=>!(e===`st-luker`||e===`st-modern-root`||/(?:^|[-_])(keyboard|kb|composing|typing|composer|focused)(?:$|[-_])/i.test(e))).sort().join(` `):``}function t6(){let e=document.documentElement?.style;if(!e||e.length===0)return``;let t=``;for(let n=0;n<e.length;n++){let r=e[n];E3(r)||(t+=`${r}:${e.getPropertyValue(r)};`)}return t}function n6(){if(r6(),document.addEventListener(`change`,T3,!0),typeof MutationObserver!=`function`)return;w3(),document.head&&(ry=new MutationObserver(e=>{let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(u(e)&&!vr(e)&&(e.id===`custom-style`||e.id===`builtin-theme-style`||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&(w4(),w3(),C3({refreshPalette:!0}))})).observe(document.head,{childList:!0});let e=()=>{let e=document.body;return[e.dataset.shSkin||``,e.dataset.rdSkin||``,e.classList.contains(`no-blur`)?`1`:`0`,e.classList.contains(`st-shelf-open`)?`1`:`0`,e.classList.contains(`st-chrome-lock-visual`)?`1`:`0`].join(`|`)};dy=e();let t=e6(),n=t6();if((ay=new MutationObserver(r=>{let i=!1,a=!1;for(let o of r)if(o.target===document.documentElement){let e=e6(),r=t6();if(e!==t||r!==n){t=e,n=r,a=i=!0;break}}else if(o.target===document.body){let t=e();if(t!==dy){dy=t,a=i=!0;break}}i&&(w4(),C3({refreshPalette:a}))})).observe(document.documentElement,{attributes:!0,attributeFilter:[`style`,`class`]}),ay.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-sh-skin`,`data-rd-skin`]}),pr()){let e=document.getElementById(`chat`);e&&(oy=new MutationObserver(()=>{yr()})).observe(e,{attributes:!0,attributeFilter:[`data-card-app-hidden`]});let t=document.getElementById(`builtin-theme-style`);t&&(sy=new MutationObserver(()=>{w4(),C3({refreshPalette:!0})})).observe(t,{attributes:!0,attributeFilter:[`href`]})}}function r6(){document.removeEventListener(`change`,T3,!0),ry?.disconnect(),ry=null,iy?.disconnect(),cy=iy=null,ay?.disconnect(),ay=null,oy?.disconnect(),oy=null,sy?.disconnect(),sy=null,y3=!1,b3=null,x3=``,S3=!1,uy&&(clearTimeout(uy),uy=0),ly&&(cancelAnimationFrame(ly),ly=0)}function i6(e,t=null){if(!d(e)||e.hidden||e.classList.contains(`displayNone`)||e.style.display===`none`||e.style.visibility===`hidden`)return!0;try{let n=t?t.get(e):null;if(n||(n=getComputedStyle(e),t?.set(e,n)),n.display===`none`||n.visibility===`hidden`)return!0}catch{}return!1}function a6(e,t=null,n=null){if(!d(e))return!0;if(!d(t))return i6(e,n);let r=e;for(;d(r)&&r!==t;){if(i6(r,n))return!0;r=r.parentElement}return!1}function o6(e){if(!d(e))return!1;let t=String(e.id||``).toLowerCase();return t!==`tauritavern_extensions_menu_shortcuts`&&!!(t.startsWith(`tauritavern_`)||t.startsWith(`tt_shortcut_`)||t.startsWith(`tt-shortcut-`)||e.closest(`#tauritavern_extensions_menu_shortcuts`))}function s6(e,t){if(!d(e))return!0;let n=e.id||``;return t===`options`?!!l0.has(n):!!(f0.has(n)||e.closest(p0))}function c6(e,t=null){let n=`i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton`,r=[];e.matches(n)&&r.push(e);for(let i of e.querySelectorAll(n))d(i)&&!a6(i,e,t)&&r.push(i);for(let e of r){let t=[...e.classList].filter(e=>e.startsWith(`fa-`)||e===`fa`);if(t.length>0)return t.some(e=>e===`fa-solid`||e===`fa-regular`||e===`fa-brands`||e===`fa`)||t.unshift(`fa-solid`),t.join(` `)}return`fa-solid fa-puzzle-piece`}function l6(e,t=null){if(!d(e))return``;let n=``;for(let r of e.childNodes)if(r.nodeType===Node.TEXT_NODE)n+=r.nodeValue||``;else if(d(r)){if(s0.has(r.tagName)||i6(r,t))continue;n+=l6(r,t)}return n.replace(/\s+/g,` `).trim()}function u6(e,t=null){return l6(e,t)||String(e.getAttribute(`title`)||e.getAttribute(`aria-label`)||``).trim()}function d6(e,t,n=null){let r=[...e.querySelectorAll(m0)];if(r.length===0)return{hasAny:!1,visible:[]};let i=new Set(r),a=[];for(let o of r){if(!d(o))continue;let r=o.parentElement,s=!1;for(;r&&r!==e;){if(i.has(r)){s=!0;break}r=r.parentElement}s||a6(o,t,n)||a.push(o)}return{hasAny:!0,visible:a}}function f6(){let e=new Map,t=[],n=new Set,r=new Map,i=(i,a,o)=>{if(!d(i)||n.has(i)||i.classList.contains(`extension_container`)||a6(i,o,r))return;let s=u6(i,r);if(s){if(o6(i)){n.add(i);let t=i.id||s;e.has(t)||e.set(t,{key:t,label:s,icon:c6(i,r),targetEl:i})}else s6(i,a)||(n.add(i),t.push({key:i.id||`${a}:${s}:${t.length}`,label:s,icon:c6(i,r),targetEl:i}))}},a=document.getElementById(`extensionsMenu`);if(d(a))for(let e of[...a.children]){if(!d(e)||h0.has(e.tagName)||u0.has(e.id)||i6(e,r))continue;if(e.classList.contains(`extension_container`)||d0.has(e.id)){let{visible:t}=d6(e,a,r);for(let e of t)i(e,`wand`,a);for(let t of[...e.children])d(t)&&!h0.has(t.tagName)&&(t.classList.contains(`extension_container`)||d0.has(t.id)||t.matches(m0)||t.querySelector(m0)||i6(t,r)||i(t,`wand`,a));continue}if(e.matches(m0)){i(e,`wand`,a);continue}let{hasAny:t,visible:n}=d6(e,a,r);if(t)for(let e of n)i(e,`wand`,a);else i(e,`wand`,a)}let o=document.querySelector(`#options > .options-content`)||document.getElementById(`options`);if(d(o)){for(let e of[...o.children])if(d(e)&&!h0.has(e.tagName)&&!i6(e,r)){if(e.matches(`${m0}, .interactable`))i(e,`options`,o);else{let{visible:t}=d6(e,o,r);for(let e of t)i(e,`options`,o)}}}let s=[];if(h()){let t=new Set;for(let n of g0){if(n.available&&!n.available())continue;let r=e.get(n.id);t.add(n.id),s.push({key:n.id,label:r?.label||n.label,icon:r?.icon||n.icon,targetEl:r?.targetEl||null,fallback:n.fallback})}for(let[n,r]of e.entries())t.has(n)||s.push(r)}return{tt:s,community:t}}function p6(){let e=document.getElementById(`top-settings-holder`);if(!e)return[];let t=[];for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id||``;if(e&&ac.has(e))continue;let r=n.querySelector(`:scope > .drawer-toggle`);if(!d(r))continue;let i=r.querySelector(`.drawer-icon`),a=String(i?.getAttribute(`title`)||r.getAttribute(`title`)||i?.getAttribute(`aria-label`)||e||``).replace(/[\r\n].*$/,``).trim();if(!a)continue;let o=[...i?.classList??[]].filter(e=>e.startsWith(`fa-`)||e===`fa`).join(` `)||`fa-solid fa-puzzle-piece`;t.push({key:e||a,label:a,icon:o.includes(`fa-solid`)||o.includes(`fa-regular`)||o.includes(`fa-brands`)?o:`fa-solid ${o}`,toggleEl:r,iconEl:i||r})}return t}function m6(){let{tt:e,community:t}=f6(),n=p6();return{tt:e.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`tt`})),community:t.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`community`})),topbar:n.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`topbar`}))}}function h6(e,t,n=``){if(e===`topbar`){let e=p6(),r=e.find(e=>e.key===t)||(n?e.find(e=>e.label===n):null);return r?(cf(),w6(!1),b6(),window.setTimeout(()=>{d(r.iconEl)&&r.iconEl.isConnected?r.iconEl.click():d(r.toggleEl)&&r.toggleEl.isConnected&&r.toggleEl.click()},20),!0):!1}let{tt:r,community:i}=f6(),a=e===`tt`?r:i,o=a.find(e=>e.key===t)||(n?a.find(e=>e.label===n):null);return o?(cf(),w6(!1),b6(),window.setTimeout(()=>{d(o.targetEl)&&o.targetEl.isConnected?o.targetEl.click():typeof o.fallback==`function`&&o.fallback().catch(e=>{v2(`执行快捷工具失败:`,o.label,e),globalThis.toastr?.error?.(`打开「${o.label}」失败：${e?.message??e}`)})},20),!0):!1}function g6(){S0&&(S3=!1,S0.hidden=!1)}function _6(){for(let e of ey)clearTimeout(e);ey=[]}function v6(){if(Tv?.disconnect(),Tv=null,Ev.clear(),_6(),typeof MutationObserver!=`function`)return;let e=()=>{let e=document.getElementById(`extensionsMenu`),t=document.getElementById(`options`),n=[e,t].filter(e=>e instanceof HTMLElement);if(n.length>0){Tv||(Tv=new MutationObserver(()=>(!document.body.classList.contains(`st-shelf-open`)&&!T0?S3=!0:ty||(ty=requestAnimationFrame(()=>{ty=0,!document.body.classList.contains(`st-shelf-open`)&&!T0?S3=!0:(g6(),T0&&T6(T0))})),void 0)));for(let e of n)Ev.has(e)||(Tv.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`style`,`class`,`hidden`]}),Ev.add(e));g6()}return!!(e&&t)};if(!e())for(let t of[800,2e3,4e3]){let n=window.setTimeout(()=>{z&&(e(),g6())},t);ey.push(n)}}async function y6(){if(pr()||ev)return;tv&&(clearTimeout(tv),tv=0),ev=!0;let e=!1;try{if(!(document.getElementById(`themes`)instanceof HTMLSelectElement)){let e=globalThis.__TAURITAVERN_PANEL_RUNTIME__,t=document.getElementById(`user-settings-block`),n=t?.dataset?.ttRuntimeSlotId;if(e&&t instanceof HTMLElement&&t.isConnected&&typeof n==`string`&&n)try{e.setVisible?.(n,!0),e.reconcile?.(),nv=n}catch(e){v2(`唤醒用户设置槽位失败:`,e)}}let t=null,n=null;try{let[e,r]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/settings-popup.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url).catch(()=>null)]);if(typeof e?.openTauriTavernSettingsPopup!=`function`)throw Error(`未找到 TauriTavern 设置入口`);t=e.openTauriTavernSettingsPopup,typeof r?.runTaskOrPopup==`function`&&(n=r.runTaskOrPopup)}catch(t){let n=document.getElementById(`tauritavern_settings_button`);if(n instanceof HTMLElement&&n.isConnected){e=!0,nv=``,n.click();return}throw t}n?await n(()=>t()):await t()}finally{ev=!1,nv&&!e&&(tv=window.setTimeout(()=>{tv=0;let e=nv;if(nv=``,!e||ev)return;let t=document.getElementById(`user-settings-block`);if(t instanceof HTMLElement&&t.isConnected&&!(t.classList.contains(`openDrawer`)||t.classList.contains(`st-ws-hosted`))&&!document.querySelector(`dialog.tt-tauritavern-panel-popup[open]`))try{globalThis.__TAURITAVERN_PANEL_RUNTIME__?.setVisible?.(e,!1)}catch{}},600))}}function b6(){let e=!!T0;T0=null,E0=[],B&&(B.classList.remove(`is-open`),B.setAttribute(`aria-hidden`,`true`),B.innerHTML=``),x0?.classList.remove(`is-active`),S0?.classList.remove(`is-active`),e&&pb()}var K={hidden:!1,lastEl:null,lastScrollTop:0,dir:0,accum:0,suppressUntil:0};function x6(e,{suppressMs:t=0}={}){t>0&&(K.suppressUntil=Math.max(K.suppressUntil,performance.now()+t));let n=window.innerWidth<=768&&document.body.classList.contains(`st-shelf-open`)&&!z?.classList.contains(`is-mob-hub-open`)&&!T0,r=!!e&&n;K.hidden=r,z?.classList.toggle(`is-mob-rail-hidden`,r)}function S6(e=null,{suppressMs:t=180}={}){K.lastEl=e,K.lastScrollTop=Math.max(0,e?.scrollTop||0),K.dir=0,K.accum=0,x6(!1,{suppressMs:t})}function C6(e){if(!e||window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`))return;if(z?.classList.contains(`is-mob-hub-open`)||T0){K.hidden&&x6(!1);return}let t=Math.max(0,e.scrollTop||0),n=Math.max(0,(e.scrollHeight||0)-(e.clientHeight||0));if(e!==K.lastEl){K.lastEl=e,K.lastScrollTop=t,K.dir=0,K.accum=0;return}if(performance.now()<K.suppressUntil){K.lastScrollTop=t,K.dir=0,K.accum=0;return}let r=t-K.lastScrollTop;if(K.lastScrollTop=t,Math.abs(r)<.5)return;if(t<=12||n>60&&n-t<=18){K.dir=0,K.accum=0,K.hidden&&x6(!1);return}let i=r>0?1:-1;i!==K.dir&&(K.dir=i,K.accum=0),K.accum+=Math.abs(r),i>0?!K.hidden&&t>=28&&K.accum>=22&&(K.accum=0,x6(!0)):!(n-t<=6)&&K.hidden&&K.accum>=14&&(K.accum=0,x6(!1))}function w6(e){if(!z)return;let t=!!e,n=z.classList.contains(`is-mob-hub-open`)!==t;t&&(b6(),x6(!1),tb()),z.classList.toggle(`is-mob-hub-open`,t),n&&pb(),t&&C3()}function T6(e){if(!B)return;let{tt:t,community:n}=f6(),r=e===`tt`?t:n;E0=r;let i=e===`tt`?`TauriTavern 工具`:`扩展快捷菜单`,a=e===`community`?`<div class="st-rm-mgr-bar">
                   <button type="button" class="st-rm-mgr-btn" data-rm-act="open-ext-manager" title="查看与管理已安装的第三方扩展">
                       <i class="fa-solid fa-cubes fa-fw" aria-hidden="true"></i>
                       <span>管理第三方扩展</span>
                   </button>
                   <button type="button" class="st-rm-mgr-install" data-rm-act="install-ext" title="安装新扩展" aria-label="安装新扩展">
                       <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                   </button>
               </div>`:``;B.innerHTML=`
        <div class="st-rm-head">
            <span>${c(i)}</span>
        </div>
        ${a}
        <div class="st-rm-list">
            ${r.length===0?`<div class="st-rm-empty">${e===`community`?`暂无扩展快捷项`:`暂无可用项`}</div>`:r.map((e,t)=>`
                          <button type="button" class="st-rm-item" data-rm-idx="${t}" title="${c(e.label)}">
                              <i class="${c(e.icon)} fa-fw" aria-hidden="true"></i>
                              <span>${c(e.label)}</span>
                          </button>`).join(``)}
        </div>`,E6(e)}function E6(e){if(!B)return;let t=e===`tt`?x0:S0,n=window.innerWidth||390,r=window.innerHeight||780,i=n<=768,a=t?t.getBoundingClientRect():null;B.style.removeProperty(`top`),B.style.removeProperty(`bottom`),B.style.removeProperty(`left`),B.style.removeProperty(`right`),B.style.removeProperty(`max-height`);let o=Math.min(260,n-16),s=i?Math.max(74,Math.round(r-(z?z.getBoundingClientRect().top:r-66)+8)):14,c=i?Math.min(Math.round(r*.64),420,Math.max(140,r-s-12)):Math.min(Math.round(r*.64),420,Math.max(140,r-24));B.style.maxHeight=`${c}px`;let l=B.getBoundingClientRect(),u=Math.max(184,Math.min(o,Math.ceil(l.width||216))),d=Math.min(c,Math.ceil(l.height||220));if(i){if(B.style.bottom=`${s}px`,a&&(a.width>0||a.height>0)){let e=a.left+a.width/2-u/2,t=Math.max(8,Math.min(n-u-8,Math.round(e)));B.style.left=`${t}px`}else B.style.right=`8px`}else{let e=parseFloat(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`))||64,t=Math.max(8,Math.min(n-u-8,Math.round(e+8)));if(B.style.left=`${t}px`,a&&(a.width>0||a.height>0)){let e=Math.max(12,r-d-12),t=Math.round(r-a.bottom),n=Math.max(12,Math.min(e,t));B.style.bottom=`${n}px`}else B.style.bottom=`14px`}}function eb(e){T0===e?b6():(w6(!1),x6(!1),T0=e,pb(),B?.classList.add(`is-open`),B?.setAttribute(`aria-hidden`,`false`),T6(e))}function tb(){let e=document.getElementById(`top-settings-holder`);if(e)for(let t of e.querySelectorAll(`:scope > .drawer`)){let e=t.querySelector(`:scope > .drawer-toggle`);if(!d(e))continue;if(r0[t.id]){e.dataset.btuLabel=r0[t.id],e.dataset.btuLabelFull=i0[t.id]||r0[t.id];continue}let n=e.querySelector(`.drawer-icon`),r=String(n?.getAttribute(`title`)||e.getAttribute(`title`)||n?.getAttribute(`aria-label`)||t.id||`插件`).replace(/[\r\n].*$/,``).trim();e.dataset.btuLabel=r?r.slice(0,5):`插件`,e.dataset.btuLabelFull=r?r.slice(0,22):`扩展插件`}}function nb(e=N()){z&&(z.dataset.mobHubLayout=e.mobHubLayout===`list`?`list`:`grid`)}function rb(e){let t=e.target;l(t)&&(mv&&!U?.contains(t)&&!fv?.contains(t)&&(cb(),g2=performance.now()+360),T0&&(B?.contains(t)||x0?.contains(t)||S0?.contains(t)||b6()),z?.classList.contains(`is-mob-hub-open`)&&(z.contains(t)||w6(!1)))}function ib(e){let t=e.querySelector(`:scope > .drawer-toggle`),n=t?.querySelector(`.drawer-icon`),r=ac.has(e.id),i=vt.get(e.id),a=i?.shortLabel||t?.dataset?.btuLabelFull||t?.dataset?.btuLabel||String(n?.getAttribute(`title`)||t?.getAttribute(`title`)||`扩展插件`).trim().slice(0,14)||`扩展插件`,o=i?.icon||`fa-solid fa-puzzle-piece`;if(!r&&n){let e=[...n.classList].filter(e=>e.startsWith(`fa`)&&e!==`drawer-icon`&&e!==`openIcon`&&e!==`closedIcon`&&e!==`redOverlayGlow`);e.length>0&&(o=e.join(` `))}return{isCore:r,label:a,iconClass:o}}function ab(e=N()){let t=xt(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?St(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=new Map;t.forEach((e,t)=>a.set(e,(t+1)*10));let o=0,s=[];if(sv){let e=a.get(`favorites`)??10,t=i&&r.has(`favorites`);sv.style.setProperty(`--btu-read-order`,String(e)),sv.classList.toggle(`st-btu-folded`,t),sv.classList.remove(`is-visual-last`),i&&!t&&s.push({el:sv,order:e}),t&&(o+=1)}if(cv){let e=a.get(`st-ui-settings`)??70,t=r.has(`st-ui-settings`);cv.style.setProperty(`--btu-read-order`,String(e)),cv.classList.toggle(`st-btu-folded`,t),cv.classList.remove(`is-visual-last`),t||s.push({el:cv,order:e}),t&&(o+=1)}let c=document.getElementById(`top-settings-holder`),l=0;if(c){for(let e of c.querySelectorAll(`:scope > .drawer`))if(d(e)){if(e.classList.remove(`is-visual-last`),ac.has(e.id)){let t=a.get(e.id)??200,n=r.has(e.id);e.style.setProperty(`--btu-read-order`,String(t)),e.classList.toggle(`st-btu-folded`,n),e.classList.remove(`st-btu-3p`),n||s.push({el:e,order:t}),n&&(o+=1)}else{l+=1;let t=500+l*10,r=n;e.style.setProperty(`--btu-read-order`,String(t)),e.classList.add(`st-btu-3p`),e.classList.toggle(`st-btu-folded`,r),r||s.push({el:e,order:t}),r&&(o+=1)}}}s.length>0&&(s.sort((e,t)=>e.order-t.order),s[s.length-1].el.classList.add(`is-visual-last`)),fv&&(fv.hidden=!(W||o>0)),pv&&(pv.hidden=!W||s.length===0),sb(e),mv&&ub()}function ob(e=N(),t=window.innerWidth||390){return t<=768?!!e.mobReadSettingsExpanded:e.pcReadSettingsExpanded!==!1}function sb(e=N(),{scrollReveal:t=!1}={}){if(!H)return;if(!W){H.classList.remove(`is-set-collapsed`);return}let n=ob(e);if(H.classList.toggle(`is-set-collapsed`,!n),pv){let e=n?`收起设置项`:`展开设置项`;pv.title=e,pv.setAttribute(`aria-label`,e),pv.setAttribute(`aria-expanded`,n?`true`:`false`)}!n&&iv?iv.scrollLeft=0:t&&n&&iv&&window.innerWidth<=768&&requestAnimationFrame(()=>{if(!iv)return;let e=iv.querySelector(`.st-rr-group-sep`);if(d(e)&&iv.scrollWidth>iv.clientWidth+4){let t=Math.max(0,e.offsetLeft-52);iv.scrollTo({left:t,behavior:`smooth`})}})}function cb(){mv=!1,hv=[],U&&(U.classList.remove(`is-open`),U.setAttribute(`aria-hidden`,`true`),U.innerHTML=``),fv?.classList.remove(`is-active`),H?.classList.remove(`is-more-open`),h8()}function lb(){if(!U||!fv)return;let e=window.innerWidth||390,t=window.innerHeight||780,n=e<=768,r=fv.getBoundingClientRect(),i=W?H?.querySelector(`.st-rr-panel`)?.getBoundingClientRect():null;U.style.removeProperty(`top`),U.style.removeProperty(`bottom`),U.style.removeProperty(`left`),U.style.removeProperty(`right`),U.style.removeProperty(`max-height`);let a=n?Math.min(e-16,380):Math.min(348,e-16),o=Math.min(Math.round(t*.72),520,Math.max(160,t-20));U.style.width=`${a}px`,U.style.maxHeight=`${o}px`;let s=Math.min(o,Math.ceil(U.getBoundingClientRect().height||260));if(W){let c=Math.max(8,Math.round((i?.bottom||r.bottom)+6)),l=Math.max(140,t-c-10),u=Math.min(o,l),d=Math.max(8,Math.min(t-Math.min(s,u)-10,c)),f;U.style.top=`${d}px`,U.style.maxHeight=`${u}px`,f=n?Math.max(8,Math.round((e-a)/2)):r.left+a<=e-12?Math.max(10,Math.round(r.left)):Math.max(10,Math.min(e-a-10,Math.round(r.right-a))),U.style.left=`${f}px`;return}let c=r.left>e/2?Math.round(r.left-a-8):Math.round(r.right+8);(c<8||c+a>e-8)&&(c=Math.max(8,Math.min(e-a-8,Math.round(r.right-a)))),U.style.left=`${c}px`;let l=r.top>t*.52?Math.round(r.bottom-s):Math.round(r.top),u=Math.max(10,Math.min(t-s-12,l));U.style.top=`${u}px`}function ub(){if(!U)return;let e=N(),t=xt(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?St(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=df(),o=[],s=[];for(let e of t){if(e===`favorites`&&!i)continue;let t=vt.get(e);if(!t)continue;let n=r.has(e),c=e===`favorites`&&a===`st-ws-favorites`||e===`WI-SP-button`&&(a===`worldinfo`||a===`WI-SP-button`)||e===a,l={kind:`core`,id:e,label:t.shortLabel,fullLabel:t.label,icon:t.icon,isActive:c,isFolded:n};n?s.push(l):o.push(l)}let l=[],u=document.getElementById(`top-settings-holder`);if(u)for(let e of u.querySelectorAll(`:scope > .drawer`)){if(!d(e)||ac.has(e.id))continue;let t=ib(e);l.push({kind:`3p`,drawer:e,label:t.label,fullLabel:t.label,icon:t.iconClass,isActive:!!e.querySelector(`:scope > .drawer-content.openDrawer`),isFolded:n})}hv=[...o,...s,...l];let f=(e,t)=>`
        <button type="button" class="st-rmore-tile${e.isActive?` is-active`:``}${e.isFolded?` is-folded`:``}" data-rmore-idx="${t}"${e.kind===`core`?` data-rmore-mod="${c(e.id)}"`:``} title="${c(e.fullLabel)}">
            <span class="st-rmore-ico-wrap">
                <i class="${c(e.icon)}" aria-hidden="true"></i>
            </span>
            <span>${c(e.label)}</span>
        </button>`,p=o.length>0?`<div class="st-rmore-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">${s.length>0?`主栏设置`:`全部设置`}</span>
                       <span class="st-rmore-sec-cnt">${o.length}</span>
                   </div>
                   <div class="st-rmore-grid">${o.map((e,t)=>f(e,t)).join(``)}</div>
               </div>`:``,m=o.length,h=s.length>0?`<div class="st-rmore-sec is-hidden-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">已隐藏设置</span>
                       <span class="st-rmore-sec-cnt">${s.length}</span>
                   </div>
                   <div class="st-rmore-grid">${s.map((e,t)=>f(e,m+t)).join(``)}</div>
               </div>`:``,g=m+s.length,_=l.length>0?`<div class="st-rmore-sec">
                   <div class="st-rmore-sec-head">
                       <span class="st-rmore-sec-title">扩展入口</span>
                       <span class="st-rmore-sec-cnt">${l.length}</span>
                   </div>
                   <div class="st-rmore-grid">${l.map((e,t)=>f(e,g+t)).join(``)}</div>
               </div>`:``;U.innerHTML=`
        <div class="st-rmore-head">
            <span class="st-rmore-title">全部设置</span>
            <button type="button" class="st-rmore-close" data-rmore-act="close-more" title="关闭" aria-label="关闭">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </div>
        <div class="st-rmore-body">
            ${p}
            ${h}
            ${_}
        </div>
        <div class="st-rmore-foot">
            <button type="button" class="st-rmore-config" data-rmore-act="open-layout-settings">
                <i class="fa-solid fa-sliders" aria-hidden="true"></i>
                <span>自定义顺序与显示</span>
            </button>
        </div>`,lb(),h3()}function db(){mv?cb():(mb(),mv=!0,m8(),fv?.classList.add(`is-active`),H?.classList.add(`is-more-open`),U?.classList.add(`is-open`),U?.setAttribute(`aria-hidden`,`false`),ub())}function fb(e=hc()){let t=N().showWorkspaceFavorites!==!1;if(v0){v0.hidden=!t;let n=v0.querySelector(`.st-rail-fav-cnt`);n&&(n.textContent=e>0?String(e):``,n.hidden=e<=0)}sv&&(sv.hidden=!t)}function pb(e=df()){let t=document.body.classList.contains(`st-shelf-open`),n=!!z?.classList.contains(`is-mob-hub-open`),r=!!(T0||n);if(y0&&y0.classList.toggle(`is-active`,t&&!e&&!r),v0&&v0.classList.toggle(`is-active`,e===`st-ws-favorites`&&!r),sv&&sv.classList.toggle(`is-active`,e===ic),C0&&C0.classList.toggle(`is-active`,e===`st-ui-settings`&&!r),cv&&cv.classList.toggle(`is-active`,e===`st-ui-settings`),b0){let t=!!(e&&e!==`st-ui-settings`);b0.classList.toggle(`has-active-mod`,t),b0.classList.toggle(`is-active`,n||t&&!T0)}x0?.classList.toggle(`is-active`,T0===`tt`),S0?.classList.toggle(`is-active`,T0===`community`),x6(!1);let i=document.getElementById(`top-settings-holder`);if(i){for(let t of i.querySelectorAll(`:scope > .drawer`)){if(!ac.has(t.id))continue;let n=t.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!n)continue;let r=t.id===`WI-SP-button`&&(e===`worldinfo`||e===`WI-SP-button`)||t.id===e;n.classList.toggle(`openIcon`,r),n.classList.toggle(`closedIcon`,!r)}C3()}}function mb(){let e=document.getElementById(`top-settings-holder`);if(!e)return!1;let t=!1;for(let n of e.querySelectorAll(`:scope > .drawer`)){if(ac.has(n.id))continue;let e=n.querySelector(`:scope > .drawer-content.openDrawer`);d(e)&&(e.classList.remove(`openDrawer`),e.classList.add(`closedDrawer`),e.style.removeProperty(`display`),t=!0);let r=n.querySelector(`:scope > .drawer-toggle .drawer-icon.openIcon`);r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`))}return t}function hb(){cf()}function gb(e){if(!d(e)||!e.isConnected)return!1;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!1;let n=e.getBoundingClientRect();return n.width>0&&n.height>0}catch{return!1}}function _b(e){for(let t of e.querySelectorAll(`button[aria-label*="close" i], button[aria-label*="关闭"], [title*="关闭"], [title*="close" i], [data-action="close"], [data-dismiss="modal"], .modal-close, .popup-close, .dialog-close, .close-btn, .close-button, button[class*="close" i]`))if(d(t)&&gb(t))return t;for(let t of e.querySelectorAll(`.fa-xmark, .fa-times, .fa-close`)){let n=t.closest(`button, [role="button"], .menu_button, span, div`);if(d(n)&&n!==e&&gb(n)){let e=n.getBoundingClientRect();if(e.width<=64&&e.height<=64)return n}}return null}function vb(e){if(!d(e)||typeof MutationObserver!=`function`)return;c0.get(e)?.disconnect();let t=new MutationObserver(()=>{e.isConnected?(e.style.display===`none`&&e.style.removeProperty(`display`),t.disconnect(),c0.delete(e)):(t.disconnect(),c0.delete(e))});t.observe(e,{attributes:!0,attributeFilter:[`class`]}),c0.set(e,t)}var yb=[[`dialogue_popup`,`dialogue_popup_cancel`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`logprobsViewer`,`logprobsViewerClose`]],bb=[`shadow_popup`,`shadow_select_chat_popup`,`shadow_character_popup`,`options`,`extensionsMenu`,`character_context_menu`],xb=new Set([...yb.map(([e])=>e),...bb]);function Sb(e){return d(e)?`${e.id?`${e.id}:`:``}${String(e.textContent||``).trim().slice(0,64)}`:``}function Cb(){let e=window.innerWidth||1,t=window.innerHeight||1,n=[document.body,document.getElementById(`sheld`)].filter(Boolean),r=[];for(let i of n)for(let n of[...i.children]){if(!d(n)||s0.has(n.tagName)||a0.has(n.id)||o0.has(n.id)||_r(n)||n.dataset.btuFloatManaged===`1`)continue;let i;try{i=getComputedStyle(n)}catch{continue}if(i.display===`none`||i.visibility===`hidden`||i.pointerEvents===`none`)continue;let a=n.getBoundingClientRect();if(a.width<20||a.height<20)continue;let o=a.width>=e*.72&&a.height>=t*.72;if(!(i.position===`fixed`||i.position===`absolute`&&o))continue;let s=`${n.id||``} ${typeof n.className==`string`?n.className:``}`,c=n.getAttribute(`role`)===`dialog`||n.getAttribute(`aria-modal`)===`true`||/(modal|backdrop|overlay|popup|dialog|mask|lightbox|settings[-_]?panel|drawer)/i.test(s)&&a.width>=200&&a.height>=150;(o||c)&&r.push({el:n,coversViewport:o})}return r}function wb(){let e=new Map;for(let t of document.querySelectorAll(`dialog[open]`))d(t)&&!a0.has(t.id)&&e.set(t,Sb(t));for(let t of xb){let n=document.getElementById(t);d(n)&&gb(n)&&e.set(n,Sb(n))}for(let t of document.querySelectorAll(`#movingDivs .floating_panel_close`)){if(!d(t)||!gb(t))continue;let n=t.closest(`#movingDivs > *`)||t;d(n)&&!e.has(n)&&e.set(n,Sb(n))}for(let{el:t}of Cb())e.has(t)||e.set(t,Sb(t));return e}function Tb({onlySnapshots:e=null}={}){let t=e instanceof Map,n=t?null:wb(),r=n=>t?!d(n)||!e.has(n)?!1:!xb.has(n.id)||e.get(n)===Sb(n):!0;w6(!1),b6(),mb();for(let e of[...document.querySelectorAll(`dialog[open]`)])if(!(a0.has(e.id)||_r(e)||!r(e)))try{let t=e.querySelector(`.popup-button-close, .popup-button-cancel`);d(t)&&gb(t)?t.click():typeof e.close==`function`&&e.close()}catch{}for(let[e,t]of yb){let n=document.getElementById(e);if(n&&gb(n)&&r(n)){let e=document.getElementById(t);if(d(e)&&gb(e))try{e.click()}catch{}}}for(let e of bb){let t=document.getElementById(e);t&&gb(t)&&r(t)&&(t.style.display=`none`)}for(let e of[...document.querySelectorAll(`#movingDivs .floating_panel_close`)]){if(!d(e)||!gb(e))continue;let t=e.closest(`#movingDivs > *`)||e;if(!_r(t)&&r(t))try{e.click()}catch{}}let i=Cb().filter(({el:e})=>r(e));if(i.length>0)try{document.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}for(let{el:e,coversViewport:t}of i){if(!gb(e))continue;let n=_b(e);if(n)try{n.click()}catch{}if(gb(e))try{e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}if(gb(e)&&t)try{e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}))}catch{}gb(e)&&(e.classList.remove(`open`,`is-open`,`show`,`active`,`visible`,`modal-open`),gb(e)&&(e.style.display=`none`,vb(e)))}let a=t&&([...document.querySelectorAll(`dialog[open]`)].some(t=>!a0.has(t.id)&&!e.has(t))||yb.some(([e])=>{let t=document.getElementById(e);return t&&gb(t)&&!r(t)})),o=document.body.classList.contains(`st-luker-cardapp`)||!!document.querySelector(`.wb-scrim, .wb-win`);if(!a&&!o){document.body.classList.remove(`modal-open`,`no-scroll`,`overflow-hidden`),document.body.style.overflow===`hidden`&&document.body.style.removeProperty(`overflow`),document.documentElement.style.overflow===`hidden`&&document.documentElement.style.removeProperty(`overflow`);let e=document.getElementById(`sheld`);e instanceof HTMLElement&&(e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.style.pointerEvents===`none`&&e.style.removeProperty(`pointer-events`))}if(n){for(let e of[...n.keys()])xb.has(e.id)&&!gb(e)&&n.delete(e);return n}return null}function Eb(){return mv?(cb(),!0):T0?(b6(),!0):z?.classList.contains(`is-mob-hub-open`)?(w6(!1),!0):!1}function e8(e=N(),t=window.innerWidth||390){let n=t>768,r=n?e.pcReadLayoutMode===`single`?`single`:`dual`:e.mobReadLayoutMode===`dual`?`dual`:`single`,i=n?e.pcReadAutoHide!==!1:e.mobReadAutoHide!==!1,a=n?e.pcReadScrollUpReveal!==!1:e.mobReadScrollUpReveal!==!1,o=n?e.pcReadIdleHideSec:e.mobReadIdleHideSec,s=Number.isFinite(Number(o))?Math.max(0,Math.round(Number(o))):5;return{isPcViewport:n,isSingle:r===`single`,pos:`reader`,autoHide:i,scrollUpReveal:a,idleHideSec:s}}function t8(e=N(),{compact:t=!1,isPcViewport:n=!1}={}){let r=e8(e,n?1024:390),i=[e.readSetFoldEnabled===!1?`0`:`1`,e.showWorkspaceFavorites===!1?`0`:`1`,(e.readSetOrder||[]).join(`,`),(e.readSetFolded||[]).join(`,`)].join(`/`);return r.isSingle?[n?`pc-single`:`mob-single`,r.pos,r.autoHide?`1`:`0`,r.scrollUpReveal?`1`:`0`,String(r.idleHideSec),e.readBlankTapMode||`single`,e.readExitTwoStep===!1?`0`:`1`,n?e.pcReadSettingsExpanded===!1?`0`:`1`:e.mobReadSettingsExpanded?`1`:`0`,i].join(`|`):t?n?[`pc-edge`,e.mobReadTabSide,e.mobReadTabOffset,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`):[`mob`,e.mobReadTabSide,e.mobReadTabOffset,e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,i].join(`|`):[`pc`,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`)}function n8(e,t,n){let r=`${e}x${t}|${n?`single`:G?`edge`:`dual`}`;if(b3&&x3===r)return b3;let i=0,a=0;if(V)try{let e=getComputedStyle(V);i=Math.max(0,Number.parseFloat(e.scrollMarginTop)||0),a=Math.max(0,Number.parseFloat(e.scrollMarginBottom)||0),b3={topInset:i,bottomInset:a},x3=r}catch{}return{topInset:i,bottomInset:a}}function r8(e,t){let n=e&&e.width>=120?e.left:Math.round(t*.2),r=e&&e.width>=120?e.right:Math.round(t*.8),i=Math.max(120,r-n),a=document.getElementById(`send_form`)?.getBoundingClientRect?.(),o=a&&a.width>=Math.max(200,i*.6)&&a.left>=n-2&&a.right<=r+2;return{sheldLeft:n,sheldRight:r,barLeft:o?a.left:n,barRight:o?a.right:r}}function i8(e=null){let t;if(e)t=e;else{let e=Math.max(260,window.innerWidth||document.documentElement.clientWidth||390),n=Math.max(320,window.innerHeight||document.documentElement.clientHeight||780),{topInset:r,bottomInset:i}=n8(e,n,W),a=document.getElementById(`form_sheld`)?.getBoundingClientRect(),o=a&&a.height>0&&a.top>120?a.top:n-i,{sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}=r8(document.getElementById(`sheld`)?.getBoundingClientRect(),e);t={width:e,height:n,topInset:r,bottomInset:i,formTop:o,sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}}let n=document.getElementById(`top-settings-holder`),r=n?[...n.querySelectorAll(`:scope > .drawer`)].filter(e=>!e.classList.contains(`st-btu-folded`)).length:6,i=(sv&&!sv.hidden&&!sv.classList.contains(`st-btu-folded`)?1:0)+(cv&&!cv.classList.contains(`st-btu-folded`)?1:0)+(lv&&!lv.hidden?1:0)+(fv&&!fv.hidden?1:0),a=Math.max(3,r+i),o=V?.querySelectorAll(`.st-rl-btn`).length||5,s=G?o:Math.max(3,o-1);return{viewport:t,measures:{navCount:s,setCount:a,usePcBars:t.width>768}}}function a8(){if(V){delete V.dataset.dir,delete V.dataset.edgeSide;for(let e of[`--st-rl-left`,`--st-rl-right`,`--st-rl-top`,`--st-rl-bottom`,`--st-rl-max-w`,`--st-rl-max-h`])V.style.removeProperty(e)}if(H){delete H.dataset.dir,delete H.dataset.singlePos;for(let e of[`--st-rr-left`,`--st-rr-right`,`--st-rr-top`,`--st-rr-bottom`,`--st-rr-max-w`,`--st-rr-max-h`])H.style.removeProperty(e)}}function o8(e,t,n,{isEar:r=!1,vw:i=window.innerWidth,vh:a=window.innerHeight,anchorRightVertical:o=!0}={}){if(!e||!n)return;if(r){let r=n.side===`right`,i=n.side===`bottom`,o=Math.max(0,Math.round(a-(n.y+n.h)));C4(e,`--${t}-left`,r?`auto`:`${n.x}px`),C4(e,`--${t}-right`,r?`0px`:`auto`),C4(e,`--${t}-top`,i?`auto`:`${n.y}px`),C4(e,`--${t}-bottom`,i?`${o}px`:`auto`);return}let s=n.dir===`horizontal`&&n.hAlign===`right`||o&&n.dir===`vertical`&&n.hAlign===`right`,c=n.v===`bottom`,l=Math.max(8,Math.round(i-(n.x+n.w))),u=Math.max(10,Math.round(a-(n.y+n.h)));C4(e,`--${t}-left`,s?`auto`:`${n.x}px`),C4(e,`--${t}-right`,s?`${l}px`:`auto`),C4(e,`--${t}-top`,c?`auto`:`${n.y}px`),C4(e,`--${t}-bottom`,c?`${u}px`:`auto`),C4(e,`--${t}-max-w`,`${n.maxW}px`),C4(e,`--${t}-max-h`,`${n.maxH}px`)}function s8(){if(!av&&!ov)return;let e=m(),t=`角色详情`,n=``,r=`fa-regular fa-id-card`;if(e?.groupId&&Array.isArray(e.groups)){let i=e.groups.find(t=>String(t?.id)===String(e.groupId));t=i?.name||`群聊`,i?.avatar_url&&(n=i.avatar_url),r=`fa-solid fa-users`}else if(e?.characterId!==void 0&&e?.characters?.[e.characterId]){let i=e.characters[e.characterId];t=i?.name||`角色详情`,n=b(i),r=`fa-regular fa-id-card`}else t=`临时聊天`,r=`fa-regular fa-comment-dots`;let i=av?.closest(`.st-rr-char-chip`)||ov?.closest(`.st-rr-char-chip`);if(i&&(i.title=`${t} · 角色详情与存档`,i.setAttribute(`aria-label`,`${t} 详情`)),av){if(n)av.dataset.src!==n&&(av.dataset.src=n,av.src=n),av.hidden=!1,ov&&(ov.hidden=!0);else if(av.hidden=!0,delete av.dataset.src,av.removeAttribute(`src`),ov){ov.hidden=!1;let e=ov.querySelector(`i`);e&&(e.className=r)}}}function c8(e){if(!V||!H)return;let{width:t,height:n,topInset:r,formTop:i,sheldLeft:a,sheldRight:o}=e,s=Number.isFinite(e.barLeft)?e.barLeft:a,c=Number.isFinite(e.barRight)?e.barRight:o,l=t<=768,u=l?Math.max(0,r):0,d=Math.max(0,Math.round(n-i));delete V.dataset.dir,delete V.dataset.edgeSide,delete H.dataset.dir,H.dataset.singlePos=`reader`;let f=8;if(l)H.dataset.aligned=`full`,H.style.setProperty(`--st-rr-left`,`0px`),H.style.setProperty(`--st-rr-right`,`0px`),H.style.setProperty(`--st-rr-top`,`0px`),H.style.setProperty(`--st-rr-width`,`100%`),H.style.setProperty(`--st-rr-max-w`,`100vw`),H.style.setProperty(`--st-rr-max-h`,`${48+u}px`);else{f=Math.max(8,Math.round(s)+8);let e=Math.max(280,Math.min(t-f-8,Math.round(c-s)-16));H.dataset.aligned=`sheld`,H.style.setProperty(`--st-rr-left`,`${f}px`),H.style.setProperty(`--st-rr-right`,`auto`),H.style.setProperty(`--st-rr-top`,`8px`),H.style.setProperty(`--st-rr-width`,`auto`),H.style.setProperty(`--st-rr-max-w`,`${e}px`),H.style.setProperty(`--st-rr-max-h`,`58px`)}H.style.setProperty(`--st-rr-bottom`,`auto`);let p=l?6:f+10,m=l?u+4:16;if(V.style.setProperty(`--st-rl-left`,`${p}px`),V.style.setProperty(`--st-rl-right`,`auto`),V.style.setProperty(`--st-rl-top`,`${m}px`),V.style.setProperty(`--st-rl-bottom`,`auto`),rv){let e=t-o;!l&&e>=54?(rv.style.setProperty(`--st-rj-left`,`${Math.round(o+10)}px`),rv.style.setProperty(`--st-rj-right`,`auto`),rv.dataset.side=`outer`):(rv.style.setProperty(`--st-rj-left`,`auto`),rv.style.setProperty(`--st-rj-right`,`10px`),rv.dataset.side=`inner`),rv.style.setProperty(`--st-rj-bottom`,`${d+10}px`)}}function l8(e=N(),t=null){if(!V||!H){a8();return}let{viewport:n,measures:r}=i8(t);if(W){c8(n),mv&&lb();return}if(delete H.dataset.singlePos,!G){let t=rn(e,n,r);delete V.dataset.edgeSide,V.dataset.dir=t.nav.dir,H.dataset.dir=t.set.dir,o8(V,`st-rl`,t.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),o8(H,`st-rr`,t.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),C4(V,`--st-read-left-x`,`${t.nav.x}px`),C4(H,`--st-read-right-x`,`${t.set.x}px`),mv&&lb();return}let i=nn(e,n,r);V.dataset.edgeSide=i.ear.side,u2?(delete V.dataset.dir,o8(V,`st-rl`,i.ear,{isEar:!0,vw:n.width,vh:n.height})):(V.dataset.dir=i.nav.dir,o8(V,`st-rl`,i.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0})),H.dataset.dir=i.set.dir,o8(H,`st-rr`,i.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0}),mv&&lb()}function u8(){clearTimeout(p2),V?.classList.remove(`is-idle`),(W&&wy||G&&u2)&&(p2=window.setTimeout(()=>{(W&&wy||G&&u2)&&V?.classList.add(`is-idle`)},2400))}function d8(){if(!rv)return;let e=W&&!wy;rv.classList.toggle(`is-show`,e)}function f8(){o2&&(clearTimeout(o2),o2=0),s2&&c2&&s2.removeEventListener(`animationend`,c2),c2=s2=null,H&&(H.classList.remove(`is-expanding`),H.style.removeProperty(`--st-rr-anim-w`),H.style.removeProperty(`--st-rr-dock-w`))}function p8(){if(!W||wy||!H||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches)return;let e=H.querySelector(`.st-rr-panel`),t=H.querySelector(`.st-rr-dock-row`);if(!e||!t||H.querySelector(`.drawer-content.openDrawer`))return;f8();let n=Math.ceil(e.getBoundingClientRect().width),r=Math.ceil(t.getBoundingClientRect().width);n<=48||r<=44||(H.style.setProperty(`--st-rr-anim-w`,`${n}px`),H.style.setProperty(`--st-rr-dock-w`,`${r}px`),e.offsetWidth,H.classList.add(`is-expanding`),s2=e,c2=t=>{t&&t.target!==e||f8()},e.addEventListener(`animationend`,c2),o2=window.setTimeout(f8,340))}function m8(){Ey&&(clearTimeout(Ey),Ey=0)}function h8(){if(m8(),!W||wy||Cy<=0||e2||mv)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||H?.querySelector(`.drawer-content.openDrawer`)||(Ey=window.setTimeout(()=>{if(Ey=0,!W||wy||Cy<=0||e2||mv)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||H?.querySelector(`.drawer-content.openDrawer`)||v8(!0)},Cy*1e3))}function g8(){if(!W||wy||Cy<=0)return;let e=performance.now();e-t2<250||(t2=e,h8())}function _8(e=null,t=!1){if(V&&H){if(t)l8(void 0,e);else if(document.body.classList.toggle(`st-read-single-mode`,W),document.body.classList.toggle(`st-read-edge-mode`,!W&&G),W){let t=!xy&&Cy<=0&&!wy,n=xy||Cy>0;document.body.classList.remove(`st-read-edge-collapsed`),document.body.classList.toggle(`st-read-single-collapsed`,wy),document.body.classList.toggle(`st-read-top-pinned`,t),document.body.classList.toggle(`st-read-top-overlay`,n),V.classList.toggle(`is-collapsed`,wy),V.classList.remove(`is-guided`),H.classList.toggle(`is-collapsed`,wy),wy?(f8(),cb(),m8()):h8(),s8(),l8(N(),e),d8(),u8(),wy||(S1(),C3())}else m8(),f8(),d8(),document.body.classList.remove(`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`),G?(P(document.body,`st-read-edge-collapsed`,u2),P(V,`is-collapsed`,u2),P(H,`is-collapsed`,u2),u2&&cb(),l8(void 0,e),u8(),u2||(S1(),C3())):(clearTimeout(p2),P(document.body,`st-read-edge-collapsed`,!1),V.classList.remove(`is-collapsed`,`is-idle`,`is-guided`),H.classList.remove(`is-collapsed`),l8(void 0,e),h2===`mob`&&w8(!1),S1())}}function v8(e){if(!W)return;let t=!!e;wy!==t&&(Ty=performance.now(),a2=i2=0,wy=t,_8(),t||p8())}function y8(e){W?v8(e):G&&(u2=!!e,_8())}function b8(){if(!n2)return;let e=n2.scrollTop,t=e-r2;if(r2=e,!W||mv||!xy&&!Sy)return;let n=document.body.classList;n.contains(`st-shelf-open`)||n.contains(`st-ws-open`)||n.contains(`st-modal-open`)||(performance.now()-Ty<360?a2=i2=0:t>0?(a2=0,xy&&!wy&&(i2+=t)>=44&&e>20&&(i2=0,v8(!0))):t<0&&(i2=0,Sy&&wy&&(a2+=-t)>=48&&(a2=0,v8(!1))))}function x8(e){if(!n2||!W||!Sy||!wy||e.touches?.length!==1){l2.active=!1;return}let t=e.touches[0];l2.active=!0,l2.startX=t.clientX,l2.startY=t.clientY;let n=Math.max(0,n2.scrollHeight-n2.clientHeight);l2.startAtBottom=n<=8||n2.scrollTop>=n-10,l2.startAtTop=n2.scrollTop<=6}function S8(e){if(!l2.active||(l2.active=!1,!W||!Sy||!wy||mv)||performance.now()-Ty<360)return;let t=document.body.classList;if(t.contains(`st-shelf-open`)||t.contains(`st-ws-open`)||t.contains(`st-modal-open`))return;let n=e.changedTouches?.[0];if(!n)return;let r=n.clientX-l2.startX,i=n.clientY-l2.startY;Math.abs(i)<52||Math.abs(i)<Math.abs(r)*1.4||(i<-52&&l2.startAtBottom||i>52&&l2.startAtTop)&&v8(!1)}function C8(){let e=document.getElementById(`chat`);e!==n2&&(n2?.removeEventListener(`scroll`,b8),n2?.removeEventListener(`touchstart`,x8),n2?.removeEventListener(`touchend`,S8),n2=e instanceof HTMLElement?e:null)&&(r2=n2.scrollTop,a2=i2=0,n2.addEventListener(`scroll`,b8,{passive:!0}),n2.addEventListener(`touchstart`,x8,{passive:!0}),n2.addEventListener(`touchend`,S8,{passive:!0}))}function w8(e=!0){clearTimeout(m2);let t=h2||(G?`mob`:`pc`);if(h2=null,gv&&gv.classList.remove(`is-show`),V?.classList.remove(`is-guided`),e)try{localStorage.setItem(t===`mob`?E1:t0,`1`)}catch{}}function T8(){if(!gv||document.body.classList.contains(`st-shelf-open`))return;let e=W?`single`:G?`mob`:`pc`,t=!1;try{t=e===`mob`||e===`single`?localStorage.getItem(E1)===`1`||localStorage.getItem(e0)===`1`:localStorage.getItem(t0)===`1`}catch{t=!1}if(t)return;let n=gv.querySelector(`.st-read-hint-text`);n&&(n.textContent=e===`single`?`点击空白处或上下滑动，可隐藏和展开阅读栏`:e===`mob`?`点击贴边按钮展开工具栏，点击空白处或「收起」隐藏`:`可在设置中调整阅读工具栏的位置与布局`),h2=e===`single`?`mob`:e,gv.classList.add(`is-show`),V?.classList.toggle(`is-guided`,e===`mob`),clearTimeout(m2),m2=window.setTimeout(()=>w8(!0),8500)}function E8(){_2.count=0,_2.lastUpTs=0,_2.validDown=!1}function ex(e){var t;if(document.body.classList.contains(`st-shelf-open`)){_2.validDown=!1;return}let n=N(),r=W?n.readBlankTapMode||`single`:`off`,i=W&&r!==`off`,a=!W&&G&&u2&&!!n.mobReadDoubleTap;if(!i&&!a||mv||performance.now()<g2||!e.isPrimary||e.pointerType===`mouse`&&e.button!==0){_2.validDown=!1;return}if(t=e.target,!u(t)||!t.closest(`#sheld`)||t.closest(`#form_sheld, #st-read-left, #st-read-right, #st-read-jumps, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, #st-settings-sheet-modal, #st-settings-pop, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"], .wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`)||t.closest(`a, button, input, textarea, select, label, summary, [onclick], [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow, .mes_reasoning_header, .mes_reasoning_arrow, .mes_reasoning_actions, .avatar, .mesAvatarWrapper, .note-btu-hl, .note-btu-badge`)){E8();return}let o=document.body.classList;o.contains(`st-ws-open`)||o.contains(`st-modal-open`)||(window.getSelection?.()?.toString?.().trim()||``).length>0?E8():(_2.downX=e.clientX,_2.downY=e.clientY,_2.downTime=performance.now(),_2.validDown=!0)}function tx(e){if(!_2.validDown)return;if(_2.validDown=!1,document.body.classList.contains(`st-shelf-open`)||mv||performance.now()<g2){E8();return}let t=N(),n=W?t.readBlankTapMode||`single`:`off`,r=W&&n!==`off`,i=!W&&G&&u2&&!!t.mobReadDoubleTap;if(!r&&!i){E8();return}let a=performance.now();if(Math.hypot(e.clientX-_2.downX,e.clientY-_2.downY)>12||a-_2.downTime>340||(window.getSelection?.()?.toString?.().trim()||``).length>0){E8();return}if(W&&n===`single`){E8(),w8(!0),v8(!wy);return}let o=Math.hypot(e.clientX-_2.lastX,e.clientY-_2.lastY);if(_2.count===1&&a-_2.lastUpTs<=290&&o<=28){E8();try{window.getSelection?.()?.removeAllRanges?.()}catch{}w8(!0),W?v8(!wy):y8(!1)}else _2.count=1,_2.lastUpTs=a,_2.lastX=e.clientX,_2.lastY=e.clientY}function nx(e){W||!G||u2||document.body.classList.contains(`st-shelf-open`)||e.target.closest(`#st-read-left, #st-read-right, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, .drawer-content.openDrawer, [data-btu-float-managed="1"], .wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`)||(g2=performance.now()+420,E8(),y8(!0))}function rx(e){document.body.classList.contains(`st-shelf-open`)||e.target?.closest?.(`[data-btu-float-managed="1"]`)&&(W&&!wy?v8(!0):G&&!u2&&y8(!0))}function ix(e){let t=e.target.closest(`#top-settings-holder > .drawer > .drawer-toggle`);if(!t){let t=e.target.closest(`#top-settings-holder > *`);t&&!ac.has(t.id)&&(uf()&&cf(),w6(!1));return}let n=t.closest(`.drawer`);if(!n?.id||!ac.has(n.id)){uf()&&cf(),w6(!1),!n?.querySelector(`:scope > .drawer-content`)&&G&&!document.body.classList.contains(`st-shelf-open`)&&y8(!0);return}mb(),cb(),w6(!1),b6(),e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation();let r=n.id===`WI-SP-button`?`worldinfo`:n.id;!document.body.classList.contains(`st-shelf-open`)&&!W&&G&&y8(!0),sf(r)}function ax(e){let t=e===!0||!!e?.force;by&&cancelAnimationFrame(by),by=requestAnimationFrame(()=>{if(by=0,!V||!H||document.body.classList.contains(`st-shelf-open`))return;let e=document.getElementById(`sheld`);if(!e)return;let n=e.getBoundingClientRect();if(n.width<120)return;let r=N(),i=window.innerWidth,a=window.innerHeight,o=e8(r,i),{topInset:s,bottomInset:c}=n8(i,a,o.isSingle),l=o.isSingle,u=!l&&(i<=768||n.left<64||i-n.right<64),d=Math.max(8,Math.round(n.left-46-12)),f=Math.min(i-46-8,Math.round(n.right+12)),p=document.getElementById(`form_sheld`)?.getBoundingClientRect(),m=p&&p.height>0&&p.top>120?Math.round(p.top):a-c,{sheldLeft:h,sheldRight:g,barLeft:_,barRight:v}=r8(n,i),y={width:Math.max(260,i),height:Math.max(320,a),topInset:s,bottomInset:c,formTop:m,sheldLeft:h,sheldRight:g,barLeft:_,barRight:v},b=Math.round(h),x=Math.round(g),S=Math.round(_),C=Math.round(v),w=Math.round(n.width),T=Math.round(n.height),E=t8(r,{compact:u,isPcViewport:i>768}),D=W,O=G;W=l,o.pos,xy=o.autoHide,Sy=o.scrollUpReveal,Cy=o.idleHideSec,G=u,W?((!D||d2)&&(wy=!1,Ty=performance.now(),a2=i2=0),C8()):G&&(!O||D||d2)&&(u2=!0);let k=d2;d2=!1,ab(r);let A=f2.leftX!==d||f2.rightX!==f||f2.compact!==u||f2.single!==W||f2.vw!==i||f2.vh!==a||f2.formTop===null||Math.abs(f2.formTop-m)>=1||f2.sheldL===null||Math.abs(f2.sheldL-b)>=1||f2.sheldR===null||Math.abs(f2.sheldR-x)>=1||f2.sheldW===null||Math.abs(f2.sheldW-w)>=1||f2.sheldH===null||Math.abs(f2.sheldH-T)>=1||f2.barL!==S||f2.barR!==C||f2.sig!==E;if(!t&&!A&&!k&&D===W&&O===G)return;let ee=f2.sig;f2={leftX:d,rightX:f,compact:u,single:W,vw:i,vh:a,formTop:m,sheldL:b,sheldR:x,sheldW:w,sheldH:T,barL:S,barR:C,sig:E},P(document.body,`st-read-compact`,u),C4(V,`--st-read-left-x`,`${d}px`),C4(H,`--st-read-right-x`,`${f}px`);let j=D!==W||O!==G||k||ee!==E;_8(y,!j&&!t),!j&&!t&&(W?!wy:!G||!u2)&&S1(),(j||t)&&T8()})}var ox=-1,sx=-1;function cx(e){if(window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`)||!document.body.classList.contains(`st-ws-open`))return;let t=e.target;t instanceof HTMLElement&&(t.classList.contains(`st-ws-stage`)||t.classList.contains(`st-wi-hub-scroll`)||t.classList.contains(`st-wi-entry-list`)||t.classList.contains(`st-wi-ed-scroll`))&&C6(t)}function lx(){let e=window.innerWidth,t=window.innerHeight;ox>=0&&Math.abs(e-ox)<1&&Math.abs(t-sx)<1||(ox=e,sx=t,b3=null,x3=``,ax(),mv&&lb(),T0&&T6(T0),e>768&&(x6(!1),z?.classList.contains(`is-mob-hub-open`)&&w6(!1)))}function ux(){let e=document.getElementById(`chat`);if(!e)return;let t=e.getBoundingClientRect(),n=[...e.querySelectorAll(`:scope > .mes`)].filter(e=>e.offsetHeight>0);if(n.length===0){e.scrollTo({top:0,behavior:`smooth`});return}let r=-1;for(let e=0;e<n.length;e++)if(n[e].getBoundingClientRect().bottom>t.top+20){r=e;break}r<0&&(r=n.length-1);let i=n[r].getBoundingClientRect().top-t.top,a=n[r];i>=-18&&i<=24&&r>0&&(a=n[r-1]);let o=a.getBoundingClientRect(),s=Math.max(0,e.scrollTop+(o.top-t.top)-8);e.scrollTo({top:s,behavior:`smooth`})}function dx(){let e=document.getElementById(`chat`);e&&e.scrollTo({top:e.scrollHeight,behavior:`smooth`})}function fx({onShelfHome:e,onOpenShelf:t,onCharDetail:n,onOpenReaderNotes:r,onOpenExtensionsManager:i}={}){if(z||document.getElementById(`st-rail`))return;_v=t||null,vv=n||null,yv=r||null,bv=i||null;let a=h();z=document.createElement(`nav`),z.id=`st-rail`,z.classList.add(`st-shell-root`),a&&z.classList.add(`is-tt`),z.dataset.mobHubLayout=N().mobHubLayout===`list`?`list`:`grid`,z.setAttribute(`aria-label`,`主导航`),z.innerHTML=`
        <div class="st-rail-head">
            <button type="button" class="st-rail-item is-active" data-act="home-shelf" title="角色卡书架" aria-label="角色卡">
                <i class="fa-solid fa-book-open"></i>
                <span class="st-rail-text">角色卡</span>
            </button>
        </div>
        <div class="st-rail-sep" aria-hidden="true"></div>
        <button type="button" class="st-rail-item st-mob-hub-btn" data-act="toggle-mob-hub" title="展开酒馆功能菜单" aria-label="酒馆功能">
            <i class="fa-solid fa-table-cells-large"></i>
            <span class="st-rail-text">酒馆</span>
        </button>
        <div class="st-rail-drawers" aria-label="酒馆功能模块">
            <button type="button" class="st-rail-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置" hidden>
                <i class="fa-solid fa-star"></i>
                <span class="st-rail-fav-label">收藏的设置</span>
                <em class="st-rail-fav-cnt"></em>
            </button>
        </div>
        <div class="st-rail-tail${a?` is-tt`:``}">
            ${a?`<button type="button" class="st-rail-item is-tt-menu" data-act="tt-menu" title="TauriTavern 工具" aria-label="TT 工具">
                           <i class="fa-solid fa-bolt"></i>
                           <span class="st-rail-text">TT</span>
                       </button>`:``}
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="扩展快捷菜单" aria-label="扩展快捷菜单">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span class="st-rail-text">插件</span>
            </button>
            <button type="button" class="st-rail-item" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
                <span class="st-rail-text">设置</span>
            </button>
        </div>`,document.body.appendChild(z),B=document.createElement(`div`),B.id=n0,B.className=`st-shell-root`,B.setAttribute(`role`,`menu`),B.setAttribute(`aria-hidden`,`true`),document.body.appendChild(B),V=document.createElement(`nav`),V.id=`st-read-left`,V.setAttribute(`aria-label`,`阅读导航`),V.innerHTML=`
        <button type="button" class="st-edge-tab st-edge-tab-left" data-act="expand-all" title="展开工具栏" aria-label="展开导航与设置栏">
            <i class="fa-solid fa-chevron-right"></i>
            <span class="st-edge-bar" aria-hidden="true"></span>
        </button>
        <button type="button" class="st-read-micro-btn" data-act="micro-expand" title="展开阅读栏" aria-label="展开阅读栏">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
        <div class="st-rl-panel">
            <button type="button" class="st-rl-btn" data-act="go-shelf" title="返回角色卡书架">
                <i class="fa-solid fa-chevron-left"></i>
                <span>角色卡</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="char-detail" title="角色详情与存档">
                <i class="fa-regular fa-id-card"></i>
                <span>详情</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="reader-notes" title="书签、笔记与全书搜索">
                <i class="fa-regular fa-bookmark"></i>
                <span>书签</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-top" title="回到本条顶部 / 上一条">
                <i class="fa-solid fa-chevron-up"></i>
                <span>顶部</span>
            </button>
            <button type="button" class="st-rl-btn" data-act="scroll-bottom" title="滚动到底部">
                <i class="fa-solid fa-chevron-down"></i>
                <span>底部</span>
            </button>
            <button type="button" class="st-rl-btn st-rl-collapse" data-act="collapse-all" title="收起工具栏">
                <i class="fa-solid fa-angles-left"></i>
                <span>收起</span>
            </button>
        </div>`,document.body.appendChild(V),rv=document.createElement(`div`),rv.id=`st-read-jumps`,rv.setAttribute(`aria-label`,`快速跳转`),rv.innerHTML=`
        <button type="button" class="st-rbj-btn" data-act="scroll-top" title="回到本条顶部 / 上一条" aria-label="回到本条顶部 / 上一条">
            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-rbj-btn" data-act="scroll-bottom" title="滚动到底部" aria-label="滚动到底部">
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>`,document.body.appendChild(rv),H=document.createElement(`nav`),H.id=`st-read-right`,H.setAttribute(`aria-label`,`阅读设置与酒馆工具`),H.innerHTML=`
        <div class="st-rr-panel">
            <div class="st-rr-dock-row">
                <div class="st-rr-top-nav" aria-label="返回书架">
                    <button type="button" class="st-rr-top-back" data-act="go-shelf" title="退出到角色卡书架" aria-label="退出">
                        <i class="fa-solid fa-chevron-left"></i>
                        <span class="st-rr-dock-lbl">退出</span>
                    </button>
                </div>
                <div class="st-rr-drawers">
                    <button type="button" class="st-rr-char-chip" data-act="char-detail" title="角色详情与存档" aria-label="角色详情">
                        <img class="st-rr-char-avatar" alt="" hidden>
                        <span class="st-rr-char-fallback" aria-hidden="true"><i class="fa-regular fa-id-card"></i></span>
                        <span class="st-rr-dock-lbl">详情</span>
                    </button>
                    <button type="button" class="st-rr-bookmark-btn" data-act="reader-notes" title="书签、笔记与全书搜索" aria-label="书签">
                        <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">书签</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-notif-btn" data-act="open-notifications" title="通知中心" aria-label="通知中心" hidden>
                        <i class="fa-regular fa-bell" aria-hidden="true"></i>
                        <span class="st-notif-dot" hidden aria-hidden="true"></span>
                        <span class="st-rr-dock-lbl">通知</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-more-btn" data-act="toggle-more" title="更多设置与扩展" aria-label="更多设置" hidden>
                        <i class="fa-solid fa-ellipsis" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">更多</span>
                    </button>
                    <span class="st-rr-group-sep" aria-hidden="true"></span>
                    <button type="button" class="st-rr-btn st-rr-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置">
                        <i class="fa-solid fa-star"></i>
                        <span class="st-rr-dock-lbl">收藏</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-settings-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                        <i class="fa-solid fa-gear"></i>
                        <span class="st-rr-dock-lbl">界面设置</span>
                    </button>
                </div>
                <div class="st-rr-tail">
                    <button type="button" class="st-rr-expand-btn" data-act="toggle-read-expand" title="展开设置项" aria-label="展开设置项" aria-expanded="false" hidden>
                        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>`,document.body.appendChild(H),U=document.createElement(`div`),U.id=`st-read-more`,U.setAttribute(`role`,`menu`),U.setAttribute(`aria-hidden`,`true`),document.body.appendChild(U),gv=document.createElement(`div`),gv.id=`st-read-hint`,gv.setAttribute(`role`,`status`),gv.innerHTML=`
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span class="st-read-hint-text">点击贴边按钮展开工具栏，点击空白处或「收起」隐藏</span>
        <div class="st-read-hint-acts">
            <button type="button" class="st-read-hint-btn" data-act="open-layout-settings">去调整</button>
            <button type="button" class="st-read-hint-btn st-read-hint-ok" data-act="dismiss-hint">知道了</button>
        </div>`,document.body.appendChild(gv),_0=z.querySelector(`.st-rail-drawers`),v0=z.querySelector(`[data-act="favorites"]`),y0=z.querySelector(`[data-act="home-shelf"]`),b0=z.querySelector(`[data-act="toggle-mob-hub"]`),x0=z.querySelector(`[data-act="tt-menu"]`),S0=z.querySelector(`[data-act="community-menu"]`),C0=z.querySelector(`[data-act="settings"]`),iv=H.querySelector(`.st-rr-drawers`),av=H.querySelector(`.st-rr-char-avatar`),ov=H.querySelector(`.st-rr-char-fallback`),sv=H.querySelector(`[data-act="favorites"]`),cv=H.querySelector(`[data-act="settings"]`),lv=H.querySelector(`[data-act="open-notifications"]`),uv=lv?.querySelector(`.st-notif-dot`)||null,fv=H.querySelector(`[data-act="toggle-more"]`),pv=H.querySelector(`[data-act="toggle-read-expand"]`),av?.addEventListener(`error`,()=>{av&&(av.hidden=!0),ov&&(ov.hidden=!1)}),_0.addEventListener(`click`,ix,!0),iv.addEventListener(`click`,ix,!0),y0.addEventListener(`click`,()=>{let t=!!df();w6(!1),b6(),mb(),cf(),e?.({closedWorkspace:t})}),b0?.addEventListener(`click`,()=>{w6(!z.classList.contains(`is-mob-hub-open`))}),x0?.addEventListener(`click`,()=>eb(`tt`)),S0?.addEventListener(`click`,()=>eb(`community`)),B.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-act]`);if(t){let e=t.dataset.rmAct;b6(),e===`open-ext-manager`?(mb(),bv?.()):e===`install-ext`&&(mb(),bv?.({openInstall:!0}));return}let n=e.target.closest(`[data-rm-idx]`);if(!n)return;let r=Number(n.dataset.rmIdx),i=E0[r];b6(),i&&(d(i.targetEl)&&i.targetEl.isConnected?i.targetEl.click():typeof i.fallback==`function`&&i.fallback().catch(e=>{v2(`执行快捷工具失败:`,i.label,e),globalThis.toastr?.error?.(`打开「${i.label}」失败：${e?.message??e}`)}))}),v0?.addEventListener(`click`,()=>{w6(!1),b6(),mb(),sf(ic)}),fb(),w0?.(),w0=pc(fb),C0.addEventListener(`click`,()=>{w6(!1),b6(),mb(),sf(`st-ui-settings`)}),sv?.addEventListener(`click`,()=>{mb(),cb(),!W&&G&&y8(!0),sf(ic)}),cv.addEventListener(`click`,()=>{mb(),cb(),!W&&G&&y8(!0),sf(`st-ui-settings`)}),lv?.addEventListener(`click`,()=>{mb(),cb(),!W&&G&&y8(!0),Eg()}),dv?.(),dv=Sh(e=>{lv&&(lv.hidden=!e.enabled,lv.title=e.showDot?`通知中心（${e.unreadCount} 条未读）`:`通知中心`),uv&&(uv.hidden=!e.showDot,uv.classList.toggle(`is-error`,!!e.hasError)),V&&(V.classList.toggle(`has-notif-dot`,!!e.showDot),V.classList.toggle(`has-notif-err`,!!(e.showDot&&e.hasError)))}),fv?.addEventListener(`click`,()=>{db()}),pv?.addEventListener(`click`,()=>{if(!W)return;let e=(window.innerWidth||390)<=768?`mobReadSettingsExpanded`:`pcReadSettingsExpanded`,t=!ob(N());nr(e,t),sb(N(),{scrollReveal:t}),h8(),mv&&lb()}),H.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act="go-shelf"], [data-act="char-detail"], [data-act="reader-notes"]`);if(!t)return;let n=t.dataset.act;n===`go-shelf`?(cb(),mb(),cf(),_v?.()):n===`char-detail`?(cb(),vv?.()):n===`reader-notes`&&(cb(),mb(),yv?.(`notes`))}),U.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rmore-act]`);if(t){let e=t.dataset.rmoreAct;if(cb(),e===`close-more`)return;e===`scroll-top`?ux():e===`scroll-bottom`?dx():e===`open-layout-settings`&&(mb(),!W&&G&&y8(!0),sf(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}));return}let n=e.target.closest(`[data-rmore-idx]`);if(!n)return;let r=hv[Number(n.dataset.rmoreIdx)];if(cb(),r){if(r.kind===`core`)mb(),!W&&G&&y8(!0),sf(r.id===`favorites`?ic:r.id===`WI-SP-button`?`worldinfo`:r.id);else if(r.kind===`3p`&&d(r.drawer)){uf()&&cf();let e=r.drawer.querySelector(`:scope > .drawer-toggle > .drawer-icon`),t=r.drawer.querySelector(`:scope > .drawer-toggle`);!r.drawer.querySelector(`:scope > .drawer-content`)&&!W&&G&&y8(!0),(e||t)?.click?.()}}}),rv.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`scroll-top`?ux():t===`scroll-bottom`&&dx()}),V.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`expand-all`?(w8(!0),y8(!1)):t===`collapse-all`?y8(!0):t===`collapse-single`?v8(!0):t===`micro-expand`?(w8(!0),v8(!1)):t===`micro-back`?(w8(!0),N().readExitTwoStep===!1?(cb(),mb(),cf(),_v?.()):v8(!1)):t===`go-shelf`?(cb(),mb(),cf(),_v?.()):t===`char-detail`?(cb(),G&&y8(!0),vv?.()):t===`reader-notes`?(cb(),mb(),G&&y8(!0),yv?.(`notes`)):t===`scroll-top`?ux():t===`scroll-bottom`&&dx()}),gv.addEventListener(`click`,e=>{e.target.closest(`[data-act="dismiss-hint"]`)?w8(!0):e.target.closest(`[data-act="open-layout-settings"]`)&&(w8(!0),mb(),G&&y8(!0),sf(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}))}),document.addEventListener(`pointerdown`,nx,{passive:!0}),document.addEventListener(`pointerdown`,ex,{passive:!0}),document.addEventListener(`pointerup`,tx,{passive:!0}),document.addEventListener(`pointerdown`,g8,{passive:!0}),document.addEventListener(`keydown`,g8,{passive:!0}),document.addEventListener(`wheel`,g8,{passive:!0}),document.addEventListener(`touchstart`,g8,{passive:!0}),document.addEventListener(`click`,rx,!0),document.addEventListener(`pointerdown`,rb,{passive:!0});let o=()=>{e2=!0,m8()},s=()=>{e2=!1,h8()};H.addEventListener(`pointerenter`,o),H.addEventListener(`pointerleave`,s),rv.addEventListener(`pointerenter`,o),rv.addEventListener(`pointerleave`,s),w1({enabled:!!N().manageFloatingWidgets,sideRail:!!N().sideRailFloatingWidgets,getReadLeft:()=>V,getReadRight:()=>H,isEdgeMode:()=>G}),a3(N()),yy=sr(e=>{C1(!!e.manageFloatingWidgets,!!e.sideRailFloatingWidgets),nb(e),w4({reauditIcons:!0}),fb(),a3(e),ab(e),C3(),document.body.classList.contains(`st-shelf-open`)||ax(!0)});let c=document.getElementById(`top-settings-holder`);c?(xv=c.parentElement,Sv=c.nextSibling,_0.append(c),tb(),typeof MutationObserver==`function`&&(ny=new MutationObserver(()=>{tb(),gy+=1,ab(),C3(),document.body.classList.contains(`st-shelf-open`)||ax(!0)})).observe(c,{childList:!0}),ab()):v2(`未找到 #top-settings-holder`),v6(),n6(),v3(),C3();let l=document.getElementById(`sheld`);l&&typeof ResizeObserver==`function`&&(Cv=new ResizeObserver(()=>ax())).observe(l);let u=document.getElementById(`form_sheld`),f=document.getElementById(`send_form`);(u||f)&&typeof ResizeObserver==`function`&&(wv=new ResizeObserver(()=>{document.body.classList.contains(`st-shelf-open`)||ax()}),u&&wv.observe(u),f&&wv.observe(f)),window.addEventListener(`resize`,lx,{passive:!0}),window.addEventListener(`btu:ws-rail-rendered`,_3),document.addEventListener(`scroll`,cx,{passive:!0,capture:!0})}function px(e){w6(!1),S6(null,{suppressMs:200}),b6(),cb(),mb();let t=document.getElementById(`top-settings-holder`),n=e===`shelf`?_0:iv;t&&n&&t.parentElement!==n&&n.append(t),pb(),ab(),C3(),e===`read`?(ui(),C8(),s8(),d2=!0,f2={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,sheldW:null,sheldH:null,barL:null,barR:null,sig:``},ax(!0),S1()):(d2=!1,m8(),f8(),document.body.classList.remove(`st-read-top-pinned`,`st-read-top-overlay`),w8(!1),(S3||!S0)&&g6())}function mx(){n2?.removeEventListener(`scroll`,b8),n2?.removeEventListener(`touchstart`,x8),n2?.removeEventListener(`touchend`,S8),n2=null,cb(),document.body.classList.remove(`st-read-single-mode`,`st-read-single-collapsed`,`st-read-edge-mode`,`st-read-edge-collapsed`),Cv?.disconnect(),Cv=null,wv?.disconnect(),wv=null,Tv?.disconnect(),Tv=null,Ev.clear(),_6(),ny?.disconnect(),ny=null,r6(),fy=!0,py=!1,my=null,hy=``,gy=0,_y=new WeakMap,ty&&(cancelAnimationFrame(ty),ty=0),window.removeEventListener(`resize`,lx),window.removeEventListener(`btu:ws-rail-rendered`,_3),document.removeEventListener(`scroll`,cx,!0),document.removeEventListener(`pointerdown`,nx),document.removeEventListener(`pointerdown`,ex),document.removeEventListener(`pointerup`,tx),document.removeEventListener(`pointerdown`,g8),document.removeEventListener(`keydown`,g8),document.removeEventListener(`wheel`,g8),document.removeEventListener(`touchstart`,g8),document.removeEventListener(`click`,rx,!0),document.removeEventListener(`pointerdown`,rb),m8(),e2=!1,E8(),yy?.(),yy=null,w0?.(),w0=null,T1(),by&&cancelAnimationFrame(by),clearTimeout(p2),clearTimeout(m2),f8(),tv&&(clearTimeout(tv),tv=0),ev=!1,nv=``;let e=document.getElementById(`top-settings-holder`);if(e){delete e.dataset.btuSampling;for(let t of e.querySelectorAll(`:scope > .drawer`))d(t)&&(t.style.removeProperty(`--btu-read-order`),t.classList.remove(`st-btu-folded`,`st-btu-3p`,`is-visual-last`));for(let t of e.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`))d(t)&&s3(t)}let t=document.getElementById(`top-bar`);t instanceof HTMLElement&&delete t.dataset.btuSampling,e&&xv&&(Sv&&Sv.parentElement===xv?xv.insertBefore(e,Sv):xv.appendChild(e)),z?.remove(),B?.remove(),V?.remove(),H?.remove(),rv?.remove(),U?.remove(),gv?.remove(),T0=B=C0=S0=x0=b0=y0=v0=_0=z=null,E0=[],ov=av=iv=rv=H=V=null,dv?.(),U=pv=fv=uv=lv=cv=sv=dv=null,mv=!1,hv=[],bv=yv=vv=_v=gv=null,u2=G=wy=W=!1,document.body.classList.remove(`st-read-compact`,`st-read-single-mode`,`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`,`st-read-theme-plugin`,`st-read-edge-mode`,`st-read-edge-collapsed`,`st-chrome-lock-visual`)}var hx=`0.11.2`,gx=`yunx738`,_x=`better-tavern-ui`,vx=`master`,yx=`https://github.com/${gx}/${_x}`,bx=`st-update-modal`,xx=`better-tavern-ui:update-check:v1`,Sx=216e5,Cx=9e5,wx=15e3,Tx=new Set,Ex=null,e5=null,t5=0,n5=null,r5=!1,i5=!1,a5=!1,o5=null,s5=0,q={status:`idle`,localVersion:hx,remoteVersion:``,hasUpdate:!1,source:``,commitHash:``,branch:vx,remoteUrl:yx,notes:``,notesLoaded:!1,error:``,checkedAt:0};function c5(...e){console.log(`%c[BetterTavern UI / Updater]`,`color:#4f8cff`,...e)}function l5(){let e=f5();for(let t of[...Tx])try{t(e)}catch{}}function u5(){try{let e=localStorage.getItem(xx);if(!e)return null;let t=JSON.parse(e);if(!t||typeof t!=`object`)return null;let n=Number(t.checkedAt)||0;return n<=0?null:{status:String(t.status||`idle`),localVersion:String(t.localVersion||``),remoteVersion:String(t.remoteVersion||``),hasUpdate:!!t.hasUpdate,source:String(t.source||``),commitHash:String(t.commitHash||``),branch:String(t.branch||vx),remoteUrl:String(t.remoteUrl||yx),error:String(t.error||``),checkedAt:n}}catch{return null}}function d5(e){try{localStorage.setItem(xx,JSON.stringify({status:e.status,localVersion:e.localVersion,remoteVersion:e.remoteVersion,hasUpdate:e.hasUpdate,source:e.source,commitHash:e.commitHash,branch:e.branch,remoteUrl:e.remoteUrl,error:e.error,checkedAt:e.checkedAt}))}catch{}}function f5(){return{...q,dismissed:a5}}function p5(e){return Tx.add(e),()=>Tx.delete(e)}function m5(e){let t=String(e??``).trim().replace(/^v/i,``);if(!t)return null;let[n,r=``]=t.split(`-`,2),i=n.split(`.`).map(e=>{let t=Number.parseInt(e,10);return Number.isFinite(t)?t:0});return i.length===0||i.every(e=>Number.isNaN(e))?null:{nums:i,pre:r.trim()}}function h5(e,t){let n=m5(e),r=m5(t);if(!n||!r)return 0;let i=Math.max(n.nums.length,r.nums.length);for(let e=0;e<i;e++){let t=n.nums[e]??0,i=r.nums[e]??0;if(t>i)return 1;if(t<i)return-1}return n.pre&&!r.pre?-1:!n.pre&&r.pre?1:n.pre===r.pre?0:n.pre.localeCompare(r.pre,void 0,{numeric:!0})}async function g5(){return Ex||(Ex=(async()=>{try{let e=import.meta.url,t=e.lastIndexOf(`/dist/`),n=new URL(t>=0?e.slice(0,t+1):`../`,e),r=new URL(`manifest.json`,n);r.searchParams.set(`t`,Date.now().toString(36));let i=await fetch(r.href,{cache:`no-store`});if(i.ok){let e=await i.json(),t=String(e?.version??``).trim()||hx;return q.localVersion=t,{version:t,displayName:String(e?.display_name??`BetterTavern UI`),homePage:String(e?.homePage??yx)||yx}}}catch{}return{version:hx,displayName:`BetterTavern UI`,homePage:yx}})())}function _5(){try{let e=decodeURIComponent(import.meta.url).match(/\/third-party\/([^/?#]+)\//);if(e?.[1])return e[1]}catch{}return`better-tavern-ui`}async function v5(){let e=_5(),t=``,n=`local`;try{let r=(await a(()=>import(`/scripts/extensions.js`),[],import.meta.url))?.extensionTypes;r&&typeof r==`object`&&(t=Object.keys(r).find(t=>t===`third-party/${e}`||t===e||t.startsWith(`third-party`)&&(t.endsWith(`/${e}`)||t.endsWith(`\\${e}`)))??``)&&(n=String(r[t]||`local`))}catch{}let r=t?t.replace(/^third-party/,``):e;return{folder:e,matchedId:t,externalId:r,extType:n,isGlobal:n===`global`}}function y5(){let e=m();return e?.currentUser&&typeof e.currentUser.admin==`boolean`?e.currentUser.admin:!0}async function b5(e,t=6e3){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.json()}finally{clearTimeout(r)}}async function x5(e,t=4500){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.text()}finally{clearTimeout(r)}}async function S5(e=6e3){let t=m();if(!t||typeof t.getRequestHeaders!=`function`)return null;let{externalId:n,isGlobal:r}=await v5(),i=typeof AbortController==`function`?new AbortController:null,a=i?window.setTimeout(()=>i.abort(),e):0;try{let e=await fetch(`/api/extensions/version`,{method:`POST`,headers:t.getRequestHeaders(),body:JSON.stringify({extensionName:n,global:r}),signal:i?.signal});if(!e.ok)return null;let a=await e.json();return{currentBranchName:String(a?.currentBranchName??``).trim(),currentCommitHash:String(a?.currentCommitHash??``).trim(),isUpToDate:!!a?.isUpToDate,remoteUrl:String(a?.remoteUrl??``).trim()}}finally{clearTimeout(a)}}async function C5({force:e=!1}={}){if(e5)return e5;let t=Date.now();if(e&&t5>0&&t-t5<wx)return{...f5(),throttled:!0};if(e)t5=t;else{let e=(await g5()).version||hx,n=q.checkedAt>0?q:u5();if(n&&n.checkedAt>0){let r=t-n.checkedAt,i=n.status===`error`?Cx:Sx;if(r>=0&&r<i){let t=n.remoteVersion===`新提交`,r=n.status===`error`?!1:t?n.localVersion===e&&!!n.hasUpdate:!!n.remoteVersion&&h5(n.remoteVersion,e)>0,i=n.status===`error`?`error`:r?`available`:`latest`;return q={...q,status:i,localVersion:e,remoteVersion:r?n.remoteVersion:n.remoteVersion||e,hasUpdate:r,source:n.source||q.source,commitHash:n.commitHash||q.commitHash,branch:n.branch||vx,remoteUrl:n.remoteUrl||yx,error:i===`error`&&n.error||``,checkedAt:n.checkedAt},l5(),f5()}}}return e5=(async()=>{let t=(await g5()).version||hx;q={...q,status:`checking`,localVersion:t,error:``},l5();let n=[{source:`github-raw`,url:`https://raw.githubusercontent.com/${gx}/${_x}/${vx}/manifest.json?t=${Date.now().toString(36)}`},{source:`jsdelivr`,url:`https://cdn.jsdelivr.net/gh/${gx}/${_x}@${vx}/manifest.json`}];for(let r of n)try{let n=await b5(r.url,6e3),i=String(n?.version??``).trim();if(!i)continue;let a=h5(i,t)>0;return e&&a&&(a5=!1),q={...q,status:a?`available`:`latest`,localVersion:t,remoteVersion:i,hasUpdate:a,source:r.source,error:``,checkedAt:Date.now()},d5(q),a&&c5(`发现新版本：v${t} → v${i} (${r.source})`),l5(),f5()}catch{}try{let n=await S5(6e3);if(n){let r=!n.isUpToDate;return e&&r&&(a5=!1),q={...q,status:r?`available`:`latest`,localVersion:t,remoteVersion:r?`新提交`:t,hasUpdate:r,source:`native-git`,commitHash:n.currentCommitHash,branch:n.currentBranchName||vx,remoteUrl:n.remoteUrl||yx,error:``,checkedAt:Date.now()},d5(q),l5(),f5()}}catch{}return q={...q,status:`error`,localVersion:t,hasUpdate:!1,error:`无法连接更新源，请检查网络或稍后再试`,checkedAt:Date.now()},d5(q),l5(),f5()})().finally(()=>{e5=null})}function w5(e,t){if(!e)return``;let n=String(e).split(/\r?\n/),r=String(t??``).replace(/^v/i,``),i=/^#{1,3}\s+.*$/,a=-1,o=n.length;for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)(!r||n[e].includes(r))&&(a=e);else{o=e;break}}if(a===-1){for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)a=e;else{o=e;break}}}return a===-1?n.slice(0,12).join(`
`).trim():n.slice(a,o).join(`
`).trim()}async function T5(){return q.notesLoaded?q.notes:o5||(o5=(async()=>{let e=Date.now().toString(36);for(let t of[`https://raw.githubusercontent.com/${gx}/${_x}/${vx}/CHANGELOG.md?t=${e}`,`https://cdn.jsdelivr.net/gh/${gx}/${_x}@${vx}/CHANGELOG.md`])try{let e=w5(await x5(t,3800),q.remoteVersion);if(e)return q.notes=e,q.notesLoaded=!0,e}catch{}try{let e=await b5(`https://api.github.com/repos/${gx}/${_x}/commits?sha=${vx}&per_page=5`,4e3);if(Array.isArray(e)&&e.length>0){let t=e.map(e=>{let t=String(e?.sha??``).slice(0,7),n=String(e?.commit?.message??``).split(/\r?\n/)[0].trim();return n?`• [${t}] ${n}`:``}).filter(Boolean);if(t.length>0)return q.notes=t.join(`
`),q.notesLoaded=!0,q.notes}}catch{}return q.notes=``,q.notesLoaded=!0,``})().finally(()=>{o5=null}))}async function E5(e){try{return(await e.text()).trim()||e.statusText||`HTTP ${e.status}`}catch{return e.statusText||`HTTP ${e.status}`}}async function e7(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await v5();if(n&&!y5())throw Error(`当前账号无管理员权限，无法更新全局扩展`);let r=await fetch(`/api/extensions/update`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!r.ok){let e=await E5(r);throw Error(e)}let i=await r.json();return i?.isUpToDate?(q={...q,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},d5(q),l5(),{isUpToDate:!0,shortCommitHash:String(i?.shortCommitHash??``)}):(q={...q,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},d5(q),{isUpToDate:!1,shortCommitHash:String(i?.shortCommitHash??``)})}async function t7(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await v5();if(n&&!y5())throw Error(`当前账号无管理员权限，无法重装全局扩展`);let r=q.remoteUrl||yx,i=q.branch||vx;try{let e=await S5();e?.remoteUrl&&(r=e.remoteUrl),e?.currentBranchName&&(i=e.currentBranchName)}catch{}let a=await fetch(`/api/extensions/delete`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!a.ok)throw Error(`卸载旧版本失败：${await E5(a)}`);let o=await fetch(`/api/extensions/install`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({url:r,global:n,branch:i})});if(!o.ok)throw Error(`重新安装失败：${await E5(o)}`);return q={...q,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},d5(q),{remoteUrl:r,branch:i}}function n7(){return n5&&document.body.contains(n5)||(n5=document.createElement(`div`),n5.id=bx,n5.className=`st-shell-root`,n5.setAttribute(`aria-hidden`,`true`),n5.addEventListener(`click`,e=>{if(e.target===n5&&!i5){o7();return}let t=e.target.closest(`[data-upd-act]`);if(!t)return;let n=t.dataset.updAct;n===`close`?i5||o7():n===`dismiss`?i5||(a5=!0,l5(),o7()):n===`confirm-update`?i7(!1):n===`reinstall`?i7(!0):n===`reload-now`&&(clearTimeout(s5),window.location.reload())}),document.body.appendChild(n5)),n5}function r7({phase:e=`confirm`,message:t=``,errorDetail:n=``,showNotesLoading:r=!1}={}){let i=n7(),a=q,o=a.localVersion?`v${a.localVersion.replace(/^v/i,``)}`:`v${hx}`,s=a.remoteVersion?a.remoteVersion===`新提交`?`最新版本`:`v${a.remoteVersion.replace(/^v/i,``)}`:`最新版本`,l=``;if(e===`confirm`){let e=r?`<div class="st-upd-notes is-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在获取更新说明…</div>`:a.notes?`<div class="st-upd-notes"><div class="st-upd-notes-h">最近更新内容</div><pre class="st-upd-notes-pre">${c(a.notes)}</pre></div>`:``;l=`
            <div class="st-upd-vers">
                <span class="st-upd-ver-pill">当前 ${c(o)}</span>
                <i class="fa-solid fa-arrow-right st-upd-arrow"></i>
                <span class="st-upd-ver-pill is-new">最新 ${c(s)}</span>
            </div>
            ${e}
            <p class="st-upd-tip">更新完成后将自动刷新页面，界面设置与世界书分组均会保留。</p>
        `}else e===`running`?l=`
            <div class="st-upd-progress">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <span>${c(t||`正在下载并应用更新，请稍候…`)}</span>
            </div>
        `:e===`done`?l=`
            <div class="st-upd-result is-ok">
                <i class="fa-solid fa-circle-check"></i>
                <span>${c(t||`更新完成，3 秒后自动刷新页面…`)}</span>
            </div>
        `:e===`uptodate`?l=`
            <div class="st-upd-result is-ok">
                <i class="fa-solid fa-circle-check"></i>
                <span>${c(t||`当前已是最新版本，无需更新。`)}</span>
            </div>
        `:e===`error`&&(l=`
            <div class="st-upd-result is-err">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>更新失败，可能是网络异常或本地文件存在冲突。</span>
            </div>
            ${n?`<pre class="st-upd-err-log">${c(n)}</pre>`:``}
            <p class="st-upd-tip">可点击「卸载并重装」重新安装最新版（界面设置与世界书分组不会丢失），或稍后在扩展管理中手动更新。</p>
        `);let u=``;e===`confirm`?u=`
            <button type="button" class="st-upd-link" data-upd-act="dismiss">本次不再提示</button>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" data-upd-act="close">暂不更新</button>
                <button type="button" class="st-btn st-btn-primary" data-upd-act="confirm-update">
                    <i class="fa-solid fa-cloud-arrow-down"></i> 确认更新
                </button>
            </div>
        `:e===`running`?u=`
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" disabled>正在执行…</button>
            </div>
        `:e===`done`?u=`
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-primary" data-upd-act="reload-now">立即刷新页面</button>
            </div>
        `:e===`uptodate`?u=`
            <span></span>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-primary" data-upd-act="close">知道了</button>
            </div>
        `:e===`error`&&(u=`
            <button type="button" class="st-btn st-btn-danger" data-upd-act="reinstall">卸载并重装</button>
            <div class="st-upd-foot-btns">
                <button type="button" class="st-btn st-btn-ghost" data-upd-act="close">关闭</button>
                <button type="button" class="st-btn st-btn-primary" data-upd-act="confirm-update">重试更新</button>
            </div>
        `),i.innerHTML=`
        <div class="st-upd-card" role="dialog" aria-modal="true" aria-label="BetterTavern UI 更新">
            <header class="st-upd-head">
                <div class="st-upd-title-wrap">
                    <span class="st-upd-ico"><i class="fa-solid fa-cloud-arrow-down"></i></span>
                    <h3>发现 BetterTavern UI 新版本</h3>
                </div>
                <button type="button" class="st-icon-btn" data-upd-act="close" title="关闭"${i5?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-upd-body">${l}</div>
            <footer class="st-upd-foot">${u}</footer>
        </div>
    `}async function i7(e){if(!i5){i5=!0,r7({phase:`running`,message:e?`正在重新安装最新版本，请勿关闭页面…`:`正在下载并应用更新，请稍候…`});try{if(e){await t7(),i5=!1,r7({phase:`done`,message:`已重新安装最新版本，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 已重装完成，即将刷新页面`),clearTimeout(s5),s5=window.setTimeout(()=>window.location.reload(),3e3);return}let t=await e7();if(i5=!1,t.isUpToDate){r7({phase:`uptodate`,message:`当前已是最新版本；若版本号未刷新，重新加载页面即可。`}),globalThis.toastr?.info?.(`BetterTavern UI 已是最新版本`);return}let n=t.shortCommitHash?`（${t.shortCommitHash}）`:``;r7({phase:`done`,message:`已成功更新至最新版本${n}，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 更新成功${n}，即将刷新页面`),clearTimeout(s5),s5=window.setTimeout(()=>window.location.reload(),3e3)}catch(e){i5=!1,c5(`更新失败:`,e),r7({phase:`error`,errorDetail:e?.message||String(e)})}}}function a7(){let e=n7();r5=!0,e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`);let t=!q.notesLoaded;r7({phase:`confirm`,showNotesLoading:t}),t&&T5().then(()=>{r5&&!i5&&r7({phase:`confirm`,showNotesLoading:!1})})}function o7(){n5&&!i5&&(r5=!1,n5.classList.remove(`is-open`),n5.setAttribute(`aria-hidden`,`true`))}function s7(){return r5?(i5||o7(),!0):!1}var c7={id:`theme`,label:`跟随主题`,icon:`fa-solid fa-circle-half-stroke`,category:`native`,description:`跟随酒馆当前主题与自定义样式`,preview:{bg:`#232630`,card:`#f4f6fa`,accent:`#4e94ff`,style:`split`},capabilities:{shell:!1,reader:!1}};function l7(e,t,n){return Math.min(n,Math.max(t,e))}function u7(e,t=`#6ca8ff`){let n=String(e??``).trim().replace(/^#/,``);return/^[0-9a-f]{3}$/i.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`.toLowerCase():/^[0-9a-f]{6}$/i.test(n)?`#${n}`.toLowerCase():t}function d7(e){let t=u7(e,`#6ca8ff`).slice(1);return{r:Number.parseInt(t.slice(0,2),16),g:Number.parseInt(t.slice(2,4),16),b:Number.parseInt(t.slice(4,6),16)}}function f7({r:e,g:t,b:n}){let r=e=>l7(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function p7({r:e,g:t,b:n}){let r=l7(e,0,255)/255,i=l7(t,0,255)/255,a=l7(n,0,255)/255,o=Math.max(r,i,a),s=Math.min(r,i,a),c=(o+s)/2;if(o===s)return{h:0,s:0,l:c};let l=o-s,u=c>.5?l/(2-o-s):l/(o+s),d=0;return d=o===r?((i-a)/l+(i<a?6:0))*60:o===i?((a-r)/l+2)*60:((r-i)/l+4)*60,{h:(d+360)%360,s:u,l:c}}function m7({h:e,s:t,l:n}){let r=(e%360+360)%360,i=l7(t,0,1),a=l7(n,0,1);if(i===0){let e=Math.round(a*255);return{r:e,g:e,b:e}}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o,c=e=>{let t=e;return t<0&&(t+=1),t>1&&--t,t<1/6?s+(o-s)*6*t:t<.5?o:t<2/3?s+(o-s)*(2/3-t)*6:s},l=r/360;return{r:Math.round(c(l+1/3)*255),g:Math.round(c(l)*255),b:Math.round(c(l-1/3)*255)}}function h7(e,t,n){let r=l7(n,0,1);return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r)}}function g7(e,t,n){return f7(h7(d7(e),d7(t),n))}function _7(e,t=1){let n=typeof e==`string`?d7(e):e,r=l7(Number(t),0,1),i=r>=1?`1`:Number(r.toFixed(3)).toString();return`rgba(${Math.round(n.r)}, ${Math.round(n.g)}, ${Math.round(n.b)}, ${i})`}function v7(e){let t=typeof e==`string`?d7(e):e,n=e=>{let t=l7(e,0,255)/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*n(t.r)+.7152*n(t.g)+.0722*n(t.b)}function y7(e,t){let n=v7(e),r=v7(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function b7(e,t,n=4.5,r=null){let i=d7(t),a=d7(e);if(y7(a,i)>=n)return f7(a);let o=p7(a),s=r===null?v7(i)>.42:r,c=s?-.025:.025,l=o.l;for(let e=0;e<40;e++){l=l7(l+c,.06,.96);let e=m7({h:o.h,s:o.s,l});if(y7(e,i)>=n)return f7(e);if(l<=.06||l>=.96)break}return s?`#141923`:`#f4f7fb`}function x7(e,t=`#121722`,n=`#ffffff`){let r=d7(e);return y7(d7(t),r)>=y7(d7(n),r)?t:n}var S7=[{id:`snow`,label:`纯净雪白`,title:`清爽高对比浅灰白，经典极简默认配色`,tone:`light`,swatch:`linear-gradient(135deg, #ffffff 0%, #e9edf4 100%)`,accent:`#0066cc`,bgSolid:`#f7f8fa`,bgRail:`#eff1f5`,bgSide:`#f5f7fa`,bgMain:`#ffffff`,bgCard:`#ffffff`,bgCardHover:`#f7f9fc`,bgInput:`#f1f4f9`,fg:`#181c24`,fg2:`#525a68`,fg3:`#838c9c`,line:`#e3e7ef`,lineStrong:`#cdd3df`,hover:`#eceff5`,bootBg:`#f3f4f7`},{id:`ivory`,label:`暖米象牙`,title:`柔和低蓝光暖象牙白，长时间浏览更护眼`,tone:`light`,swatch:`linear-gradient(135deg, #fdfcf8 0%, #ede8dc 100%)`,accent:`#3b6998`,bgSolid:`#f6f3ec`,bgRail:`#ede9df`,bgSide:`#f3f0e8`,bgMain:`#fbf9f4`,bgCard:`#ffffff`,bgCardHover:`#f6f3ec`,bgInput:`#efece3`,fg:`#25231f`,fg2:`#5c584f`,fg3:`#8c867a`,line:`#e6e1d5`,lineStrong:`#d2cbbd`,hover:`#ebe6db`,bootBg:`#f5f2ea`},{id:`sage`,label:`清岚薄荷`,title:`淡雅薄荷雾青，静谧柔和不刺眼`,tone:`light`,swatch:`linear-gradient(135deg, #f6fbf8 0%, #d8eae2 100%)`,accent:`#237860`,bgSolid:`#eef4f1`,bgRail:`#e4ede8`,bgSide:`#ebf2ee`,bgMain:`#f6faf8`,bgCard:`#ffffff`,bgCardHover:`#eff6f2`,bgInput:`#e7f0eb`,fg:`#182420`,fg2:`#4a6058`,fg3:`#7a9087`,line:`#d8e5de`,lineStrong:`#bfd2c8`,hover:`#e3ede8`,bootBg:`#eef4f1`},{id:`mist`,label:`微薰雾蓝`,title:`淡冷灰蓝极简风，通透理性`,tone:`light`,swatch:`linear-gradient(135deg, #f6f8fd 0%, #dce4f4 100%)`,accent:`#3560c4`,bgSolid:`#eef2f8`,bgRail:`#e5ebf5`,bgSide:`#ecf0f7`,bgMain:`#f7f9fd`,bgCard:`#ffffff`,bgCardHover:`#f0f4fb`,bgInput:`#e8eef7`,fg:`#192030`,fg2:`#4d5870`,fg3:`#7e8aa3`,line:`#dce3f0`,lineStrong:`#c4cfe3`,hover:`#e4ebf6`,bootBg:`#eef2f8`},{id:`slate`,label:`深空石板`,title:`现代极简中性深灰，耐看百搭`,tone:`dark`,swatch:`linear-gradient(135deg, #2b303b 0%, #171920 100%)`,accent:`#5496ff`,bgSolid:`#181a20`,bgRail:`#13151a`,bgSide:`#171920`,bgMain:`#1c1f26`,bgCard:`#232730`,bgCardHover:`#2a2f3a`,bgInput:`#14161c`,fg:`#eceef3`,fg2:`rgba(236, 238, 243, 0.72)`,fg3:`rgba(236, 238, 243, 0.48)`,line:`rgba(255, 255, 255, 0.085)`,lineStrong:`rgba(255, 255, 255, 0.16)`,hover:`rgba(255, 255, 255, 0.065)`,bootBg:`#181a20`},{id:`carbon`,label:`纯黑曜碳`,title:`深邃高对比炭黑，适合 OLED 与夜间阅读`,tone:`dark`,swatch:`linear-gradient(135deg, #22252b 0%, #0d0e11 100%)`,accent:`#68a4ff`,bgSolid:`#0f1013`,bgRail:`#0a0b0d`,bgSide:`#101216`,bgMain:`#131519`,bgCard:`#1a1d23`,bgCardHover:`#22262e`,bgInput:`#0c0d10`,fg:`#f0f2f6`,fg2:`rgba(240, 242, 246, 0.72)`,fg3:`rgba(240, 242, 246, 0.46)`,line:`rgba(255, 255, 255, 0.09)`,lineStrong:`rgba(255, 255, 255, 0.17)`,hover:`rgba(255, 255, 255, 0.07)`,bootBg:`#0f1013`},{id:`nord`,label:`北欧极夜`,title:`冷调黛蓝灰极简配色，温润沉静`,tone:`dark`,swatch:`linear-gradient(135deg, #3b4456 0%, #232834 100%)`,accent:`#82bdd9`,bgSolid:`#232834`,bgRail:`#1d212b`,bgSide:`#212632`,bgMain:`#272d3a`,bgCard:`#2f3646`,bgCardHover:`#374052`,bgInput:`#1d222c`,fg:`#e6ecf5`,fg2:`rgba(230, 236, 245, 0.74)`,fg3:`rgba(230, 236, 245, 0.5)`,line:`rgba(216, 226, 244, 0.1)`,lineStrong:`rgba(216, 226, 244, 0.19)`,hover:`rgba(130, 189, 217, 0.1)`,bootBg:`#232834`},{id:`espresso`,label:`暖棕咖墨`,title:`低蓝光深褐暖墨，夜间舒适不冷冽`,tone:`dark`,swatch:`linear-gradient(135deg, #3c342d 0%, #1d1916 100%)`,accent:`#d2935e`,bgSolid:`#1d1a17`,bgRail:`#161411`,bgSide:`#1b1815`,bgMain:`#211e1a`,bgCard:`#2a2621`,bgCardHover:`#332e28`,bgInput:`#171412`,fg:`#ebe5dc`,fg2:`rgba(235, 229, 220, 0.74)`,fg3:`rgba(235, 229, 220, 0.48)`,line:`rgba(235, 225, 210, 0.1)`,lineStrong:`rgba(235, 225, 210, 0.19)`,hover:`rgba(210, 147, 94, 0.1)`,bootBg:`#1d1a17`}],C7=new Map(S7.map(e=>[e.id,e])),w7={preset:`snow`,accent:`#0066cc`};function T7(e){let t=C7.get(e?.preset)||S7[0],n=t.tone===`light`,r=u7(e?.accent,t.accent),i=b7(r,t.bgMain,n?4.2:4.6,n),a=n?b7(g7(i,`#000000`,.1),t.bgSide,4.8,!0):b7(g7(i,`#ffffff`,.14),t.bgMain,5.2,!1),o=n?b7(r,`#ffffff`,3.8,!0):i,s=g7(o,n?`#000000`:`#ffffff`,.12),c=x7(o,`#12151c`,`#ffffff`),l={"--sh-bg-solid":t.bgSolid,"--sh-bg-rail":t.bgRail,"--sh-bg-side":t.bgSide,"--sh-bg-main":t.bgMain,"--sh-bg-card":t.bgCard,"--sh-bg-card-hover":t.bgCardHover,"--sh-bg-input":t.bgInput,"--sh-fg":t.fg,"--sh-fg2":t.fg2,"--sh-fg3":t.fg3,"--sh-line":t.line,"--sh-line-strong":t.lineStrong,"--sh-hover":t.hover,"--sh-inset-hi":n?`rgba(255, 255, 255, 0.94)`:`rgba(255, 255, 255, 0.05)`,"--sh-accent":i,"--sh-accent-fg":a,"--sh-ring":_7(i,n?.22:.3),"--sh-sel-bg":_7(i,n?.1:.16),"--sh-sel-line":_7(i,n?.42:.48),"--sh-sel-fg":t.fg,"--sh-primary":o,"--sh-primary-fg":c,"--sh-primary-hover":s,"--sh-danger":n?`#d9383a`:`#ef6668`,"--sh-danger-bg":n?`rgba(217, 56, 58, 0.09)`:`rgba(239, 102, 104, 0.15)`,"--sh-danger-line":n?`rgba(217, 56, 58, 0.3)`:`rgba(239, 102, 104, 0.38)`,"--sh-warn":n?`#b8640b`:`#e5a44c`,"--sh-shadow-xs":n?`0 1px 2px rgba(15, 23, 42, 0.06)`:`0 1px 2px rgba(0, 0, 0, 0.34)`,"--sh-shadow-sm":n?`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)`:`0 2px 8px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":n?`0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)`:`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":n?`rgba(15, 23, 42, 0.28)`:`rgba(4, 6, 12, 0.6)`},u={"--SmartThemeBlurTintColor":t.bgCard,"--SmartThemeChatTintColor":t.bgSide,"--SmartThemeUserMesBlurTintColor":t.bgInput,"--SmartThemeBotMesBlurTintColor":t.bgCard,"--chat-tint-color":t.bgMain,"--blur-tint-color":t.bgSide};return{tone:t.tone,bootBg:t.bootBg,preview:{bg:t.bgRail,card:t.bgCard,accent:i,style:`flat`},vars:l,nativeOverrides:u,preset:t}}var E7={id:`light`,label:`极简`,icon:`fa-regular fa-sun`,category:`minimal`,surfaceStyle:`flat`,iconSet:`default`,description:`简洁纯色风格，内置多套明暗配色，仅美化书架与设置页`,optionsTitle:`极简配色`,preview:{bg:`#eff1f5`,card:`#ffffff`,accent:`#0066cc`,style:`flat`},capabilities:{shell:!0,reader:!1},defaultOptions:w7,normalizeOptions(e){let t=C7.has(e?.preset)?e.preset:w7.preset,n=C7.get(t);return{preset:t,accent:u7(e?.accent,n.accent)}},controls:[{type:`swatches`,key:`preset`,label:`精选纯色`,desc:`选择浅色或深色极简基调`,items:S7.map(e=>({id:e.id,label:e.label,title:e.title,swatch:e.swatch,accent:e.accent,patch:{accent:e.accent}}))},{type:`color`,key:`accent`,label:`强调色`,desc:`自定义按钮与高亮颜色`}],getLabel(e){return`极简 · ${(C7.get(e?.preset)||S7[0]).label}`},getIcon(e){return(C7.get(e?.preset)||S7[0]).tone===`dark`?`fa-solid fa-moon`:`fa-regular fa-sun`},getPreview(e){return T7(e).preview},getBootBg(e){return T7(e).bootBg},resolveTokens(e){let t=T7(e);return{tone:t.tone,vars:t.vars,nativeOverrides:t.nativeOverrides}}};function e9({name:e,commentTitle:t,colorScheme:n,rev:r=5,ril:i,rd:a,scrollbarColor:o,chatBg:s,avatarShadow:c,mesBlockShadow:l,dashFillHex:u,dashFillOpacity:d,blockquoteNestedBg:f,blockquoteNestedBorder:p,linkUnderlineColor:m,codeBg:h,codeBorder:g,preBg:_,preBorder:v,hljs:y,thBg:b,selectionBg:x,reasoningHeaderBg:S,reasoningBodyBg:C,sendFormBg:w,sendFormShadow:T,textareaBg:E,textareaBorder:D,textareaPlaceholder:O,qrBtnBg:k,nativeColors:A}){let ee=encodeURIComponent(u),j=`/* BetterTavern Built-in Theme: ${t} [btu-rev:${r}] */
:root {
    --ril-paper:         ${i.paper};
    --ril-paper-soft:    ${i.paperSoft};
    --ril-paper-deep:    ${i.paperDeep};
    --ril-ink:           ${i.ink};
    --ril-ink-soft:      ${i.inkSoft};
    --ril-ink-faint:     ${i.inkFaint};
    --ril-navy:          ${i.navy};
    --ril-navy-faint:    ${i.navyFaint};
    --ril-apricot:       ${i.apricot};
    --ril-apricot-faint: ${i.apricotFaint};
    --ril-rule:          ${i.rule};
    --ril-note-bg:       ${i.noteBg};
    --ril-note-shadow:   ${i.noteShadow};
}

body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint) {
    --rd-surface:       ${a.surface};
    --rd-hover:         ${a.hover};
    --rd-fg:            ${a.fg};
    --rd-fg-muted:      ${a.fgMuted};
    --rd-border:        ${a.border};
    --rd-accent:        ${a.accent};
    --rd-accent-bg:     ${a.accentBg};
    --rd-accent-border: ${a.accentBorder};
    --rd-shadow:        ${a.shadow};
}

body:not(.st-shelf-open) {
    background-color: var(--ril-paper);
}

#sheld,
#chat,
#form_sheld {
    color-scheme: ${n};
    color: var(--ril-ink);
    text-shadow: none;
}

#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 10px;
    height: 10px;
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
}

#sheld::-webkit-scrollbar-button,
#chat::-webkit-scrollbar-button,
#form_sheld::-webkit-scrollbar-button,
#chat *::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

#sheld::-webkit-scrollbar-track,
#sheld::-webkit-scrollbar-track:hover,
#sheld::-webkit-scrollbar-track-piece,
#chat::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track:hover,
#chat::-webkit-scrollbar-track-piece,
#form_sheld::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track:hover,
#form_sheld::-webkit-scrollbar-track-piece,
#chat *::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track:hover,
#chat *::-webkit-scrollbar-track-piece {
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
    box-shadow: none !important;
    border: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#sheld::-webkit-scrollbar-thumb:vertical,
#sheld::-webkit-scrollbar-thumb:horizontal,
#chat::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb:vertical,
#chat::-webkit-scrollbar-thumb:horizontal,
#form_sheld::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb:vertical,
#form_sheld::-webkit-scrollbar-thumb:horizontal,
#chat *::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb:vertical,
#chat *::-webkit-scrollbar-thumb:horizontal {
    background-color: ${o} !important;
    box-shadow: none !important;
    border-radius: 999px !important;
    border: 2px solid var(--ril-paper) !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: ${n===`light`?`#676872`:`#93949f`} !important;
}

#sheld::-webkit-scrollbar-corner,
#chat::-webkit-scrollbar-corner,
#form_sheld::-webkit-scrollbar-corner,
#chat *::-webkit-scrollbar-corner {
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
}

@media (max-width: 768px), (pointer: coarse) {
    #sheld::-webkit-scrollbar,
    #chat::-webkit-scrollbar,
    #form_sheld::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }

    #sheld::-webkit-scrollbar-thumb,
    #sheld::-webkit-scrollbar-thumb:vertical,
    #chat::-webkit-scrollbar-thumb,
    #chat::-webkit-scrollbar-thumb:vertical {
        border-width: 1px !important;
    }
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: ${o} var(--ril-paper);
        scrollbar-width: thin;
    }
}

#chat {
    background-color: ${s} !important;
    background-image: none !important;
    border-color: var(--ril-ink-faint) !important;
    color: var(--ril-ink) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes {
    position: relative;
    flex-direction: column !important;
    gap: 4px;
    padding-top: 56px !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes .mesAvatarWrapper {
    position: absolute !important;
    left: 34px;
    top: 72px;
    z-index: 3;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    align-items: center;
    gap: 10px;
    width: auto;
    min-width: min(380px, calc(100% - 68px));
    max-width: calc(100% - 68px);
    height: 42px;
    box-sizing: border-box;
    padding: 0 16px 0 6px;
    border: 1px solid var(--ril-ink-faint);
    border-left: 2px solid var(--ril-apricot);
    border-radius: 0;
    background: var(--ril-note-bg);
    box-shadow: var(--ril-note-shadow);
    /* 移除长聊天百条消息下的独立 transform 合成层开销 */
    transform: none;
}

#chat .mes .mesAvatarWrapper::before {
    display: none !important;
    content: none !important;
}

#chat .mes .mesAvatarWrapper > * {
    order: 0 !important;
}

#chat .mes[is_user='true'] .mesAvatarWrapper {
    transform: none;
}

#chat .mes .mesAvatarWrapper .avatar,
#chat .mes .mesAvatarWrapper .avatar img {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 50%;
}

#chat .mes .mesAvatarWrapper .avatar {
    transform: none;
    box-shadow: ${c};
}

#chat .mes[is_user='true'] .mesAvatarWrapper .avatar {
    transform: none;
}

#chat .mes .mesAvatarWrapper .mesIDDisplay {
    width: 46px;
    flex: none;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: var(--ril-navy);
    opacity: 1;
}

#chat .mes .mesAvatarWrapper .tokenCounterDisplay {
    margin-left: auto;
    padding-left: 10px;
    font-size: 11px;
    color: var(--ril-ink-soft);
}

#chat .mes .mesAvatarWrapper .mes_timer,
#chat .mes .timestamp-icon {
    display: none;
}

#chat .mes.smallSysMes {
    padding-top: 10px !important;
}

#chat .mes.smallSysMes .mes_block {
    padding-top: 20px !important;
}

#chat .mes .mes_block {
    position: relative;
    border-radius: 0 !important;
    padding: 62px 26px 30px !important;
    background: var(--ril-paper-deep) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    box-shadow: ${l} !important;
}

#chat .mes[is_user='true'] .mes_block {
    background: var(--ril-paper-soft) !important;
}

#chat .mes .ch_name {
    position: static;
    height: 0;
    min-height: 0;
    margin: 0;
    padding: 0;
}

#chat .mes .ch_name .name_text {
    display: none;
}

#chat .mes .ch_name .mes_buttons {
    position: absolute;
    top: 17px;
    right: 26px;
    z-index: 4;
}

#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    top: 17px;
    right: 78px;
    z-index: 4;
}

#chat .mes .mes_button,
#chat .mes .swipe_left,
#chat .mes .swipe_right,
#chat .mes .swipes-counter {
    color: var(--ril-ink-soft);
    text-shadow: none;
}

#chat .mes .mes_button:hover,
#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    color: var(--ril-navy);
}

#chat .mes .ch_name .mes_ghost {
    position: absolute;
    top: 19px;
    left: 26px;
    z-index: 4;
    font-size: 12px;
    color: var(--ril-ink-soft);
}

#chat .mes .ch_name .timestamp {
    position: absolute;
    left: 142px;
    top: 33px;
    z-index: 4;
    line-height: 16px;
    font-size: 11px;
    color: var(--ril-ink-soft);
    white-space: nowrap;
    transform: none;
}

#chat .mes[is_user='true'] .ch_name .timestamp {
    transform: none;
}

#chat .mes .mes_text {
    padding: 4px 6px;
    font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'Yu Mincho', 'Hiragino Mincho ProN', SimSun, serif;
    font-size: calc(var(--mainFontSize, 15px) * 1.12);
    font-size: round(calc(var(--mainFontSize, 15px) * 1.12), 1px);
    font-weight: 500;
    line-height: 1.85;
    letter-spacing: 0;
    color: var(--ril-ink) !important;
    text-align: justify;
    text-shadow: none !important;
}

#chat .mes .mes_text p {
    margin: 0 0 0.6em;
    text-indent: 2em;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='40' viewBox='0 0 9 40' preserveAspectRatio='none'%3E%3Crect x='0' y='33' width='4' height='1.5' fill='${ee}' fill-opacity='${d}'/%3E%3C/svg%3E");
    background-size: 9px 1.85em;
    background-repeat: repeat;
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text blockquote p,
#chat .mes .mes_text li p,
#chat .mes .mes_text td p,
#chat .mes .mes_text th p,
#chat .mes .mes_text details p {
    text-indent: 0;
    margin: 0;
    background-image: none;
}

#chat .mes .mes_text q {
    color: var(--ril-navy) !important;
}

#chat .mes .mes_text em {
    color: var(--ril-navy);
}

#chat .mes .mes_text > p:first-of-type::first-letter {
    font-size: 1.5em;
    line-height: 1;
    font-weight: 700;
    color: var(--ril-navy);
    margin-right: 0.06em;
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--ril-navy);
    font-weight: 700;
    letter-spacing: 0.05em;
    margin: 1.1em 0 0.5em;
}

#chat .mes .mes_text h1::before,
#chat .mes .mes_text h2::before {
    content: "";
    display: inline-block;
    width: 3px;
    height: 0.95em;
    margin-right: 0.5em;
    vertical-align: -0.08em;
    border-radius: 0;
    background: var(--ril-apricot);
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 9px 14px 9px 16px;
    border-left: 2px solid var(--ril-navy);
    border-radius: 0;
    background: var(--ril-navy-faint);
}

#chat .mes .mes_text blockquote blockquote {
    background: ${f};
    border-left-color: ${p};
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    opacity: 0.55;
    margin: 22px 12%;
    background: repeating-linear-gradient(90deg, var(--ril-apricot) 0 4px, transparent 4px 10px);
}

#chat .mes .mes_text mark {
    background: var(--ril-apricot-faint);
    color: inherit;
    padding: 0 0.15em;
    border-radius: 0;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(198, 130, 99, 0.7);
    text-underline-offset: 4px;
}

#chat .mes .mes_text a {
    color: var(--ril-navy);
    text-decoration-color: ${m};
    text-underline-offset: 4px;
}

#chat .mes .mes_text code {
    background: ${h};
    border: 1px solid ${g};
    border-radius: 0;
    padding: 0.08em 0.35em;
    color: var(--ril-ink);
}

#chat .mes .mes_text pre {
    background: ${_};
    border: 1px solid ${v};
    border-radius: 0;
    padding: 12px 14px;
}

#chat .mes .mes_text pre code {
    background: transparent;
    border: none;
    padding: 0;
}

#chat .mes .mes_text pre,
#chat .mes .mes_text pre code,
#chat .mes .mes_reasoning pre,
#chat .mes .mes_reasoning pre code {
    max-height: none !important;
    height: auto !important;
    overflow: visible !important;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.7;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: ${y.comment}; font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-doctag,
#chat .mes .mes_text pre code .hljs-name { color: ${y.keyword}; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: ${y.string}; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: ${y.number}; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: ${y.title}; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: ${y.type}; }
#chat .mes .mes_text pre code .hljs-subst,
#chat .mes .mes_text pre code .hljs-params,
#chat .mes .mes_text pre code .hljs-property,
#chat .mes .mes_text pre code .hljs-attr,
#chat .mes .mes_text pre code .hljs-variable,
#chat .mes .mes_text pre code .hljs-template-variable { color: ${y.variable}; }
#chat .mes .mes_text pre code .hljs-deletion { color: ${y.deletion}; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid var(--ril-ink-faint);
    padding: 5px 10px;
}

#chat .mes .mes_text th {
    background: ${b};
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: ${x};
}

#chat .mes_reasoning_header {
    background: ${S} !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes_reasoning_body {
    background: ${C} !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes[mesid='0'] .mes_text p {
    text-indent: 0;
    background-image: none;
    margin: 0 0 0.5em;
}

#chat .mes[mesid='0'] .mes_text > p:first-of-type::first-letter {
    font-size: inherit;
    line-height: inherit;
    font-weight: inherit;
    color: inherit;
    margin-right: 0;
}

#chat .mes[mesid='0'] .mes_text .flex-container {
    justify-content: center;
    gap: 8px;
    margin-top: 14px;
}

#form_sheld {
    background: transparent !important;
}

#send_form {
    position: relative;
    background: ${w} !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    box-shadow: ${T} !important;
    color: var(--ril-ink) !important;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

#send_form .interactable,
#send_form #send_but,
#send_form #options_button,
#send_form #extensionsMenuButton {
    color: var(--ril-ink) !important;
    text-shadow: none !important;
}

#send_textarea {
    background: ${E} !important;
    color: var(--ril-ink) !important;
    border: 1px solid ${D} !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

#send_textarea::placeholder {
    color: ${O} !important;
}

#qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

#qr--bar {
    max-height: 0;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(4px);
    overflow-y: hidden;
    position: absolute !important;
    bottom: 100%;
    left: 0;
    right: 0;
    z-index: 0;
    border-radius: 0;
    border: 1px solid var(--ril-ink-faint);
    border-bottom: none;
    background: var(--ril-paper) !important;
    transition: opacity 0.16s ease, transform 0.16s ease, visibility 0s linear 0.16s;
}

#send_form:focus-within #qr--bar,
#qr--bar:hover,
#qr--bar:focus-within {
    max-height: 80px;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
    z-index: 100;
    overflow-y: auto;
    transition: opacity 0.16s ease, transform 0.16s ease, visibility 0s;
}

#qr--bar .menu_button {
    background: ${k} !important;
    color: var(--ril-ink) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

@media screen and (max-width: 1000px) {
    #chat .mes {
        padding-top: 68px !important;
    }

    #chat .mes .mesAvatarWrapper {
        top: 84px;
        left: 20px;
    }

    #chat .mes .mes_block {
        padding-top: 70px !important;
    }

    #chat .mes .mesAvatarWrapper .tokenCounterDisplay {
        display: none;
    }

    #chat .mes .ch_name .timestamp {
        font-size: 10px;
    }
}`;return{name:e,blur_strength:0,main_text_color:A.mainText,italics_text_color:A.italicsText,underline_text_color:A.underlineText,quote_text_color:A.quoteText,blur_tint_color:A.blurTint,chat_tint_color:A.chatTint,user_mes_blur_tint_color:A.userMesBlurTint,bot_mes_blur_tint_color:A.botMesBlurTint,shadow_color:`rgba(0, 0, 0, 0)`,shadow_width:0,border_color:A.border,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:0,chat_display:0,noShadows:!0,chat_width:50,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:j}}var t9=`BetterTavern - 文库纸`,n9=`BetterTavern - 暮色纸`,r9=5;function i9(){return e9({name:t9,commentTitle:`文库纸 (Paper)`,colorScheme:`light`,rev:r9,ril:{paper:`#e4dfd5`,paperSoft:`rgba(236, 232, 224, 0.94)`,paperDeep:`rgba(220, 214, 202, 0.94)`,ink:`#2c3036`,inkSoft:`rgba(44, 48, 54, 0.58)`,inkFaint:`rgba(44, 48, 54, 0.16)`,navy:`#4a6984`,navyFaint:`rgba(74, 105, 132, 0.09)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.22)`,rule:`#4a6984`,noteBg:`rgba(255, 253, 248, 0.42)`,noteShadow:`0 1px 2px rgba(44, 48, 54, 0.1)`},rd:{surface:`rgba(245, 242, 235, 0.95)`,hover:`rgba(232, 227, 217, 0.98)`,fg:`#2c3036`,fgMuted:`rgba(44, 48, 54, 0.68)`,border:`rgba(44, 48, 54, 0.18)`,accent:`#4a6984`,accentBg:`rgba(74, 105, 132, 0.14)`,accentBorder:`rgba(74, 105, 132, 0.46)`,shadow:`0 4px 14px rgba(44, 48, 54, 0.1), inset 0 1px 0 rgba(255, 253, 248, 0.88)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(228, 223, 213, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(44, 48, 54, 0.16)`,mesBlockShadow:`0 1px 2px rgba(44, 48, 54, 0.04)`,dashFillHex:`#4A6984`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(74, 105, 132, 0.05)`,blockquoteNestedBorder:`rgba(74, 105, 132, 0.45)`,linkUnderlineColor:`rgba(74, 105, 132, 0.4)`,codeBg:`rgba(44, 48, 54, 0.06)`,codeBorder:`rgba(44, 48, 54, 0.1)`,preBg:`rgba(44, 48, 54, 0.05)`,preBorder:`rgba(44, 48, 54, 0.12)`,hljs:{comment:`#98938a`,keyword:`#4a6984`,string:`#5f7a57`,number:`#b4714f`,title:`#35566e`,type:`#7a5a8e`,variable:`#2c3036`,deletion:`#a85d5d`},thBg:`rgba(74, 105, 132, 0.09)`,selectionBg:`rgba(74, 105, 132, 0.25)`,reasoningHeaderBg:`rgba(74, 105, 132, 0.14)`,reasoningBodyBg:`rgba(74, 105, 132, 0.07)`,sendFormBg:`rgba(236, 232, 224, 0.97)`,sendFormShadow:`0 -1px 4px rgba(44, 48, 54, 0.05)`,textareaBg:`rgba(255, 255, 255, 0.55)`,textareaBorder:`rgba(44, 48, 54, 0.14)`,textareaPlaceholder:`rgba(44, 48, 54, 0.42)`,qrBtnBg:`rgba(255, 253, 248, 0.72)`,nativeColors:{mainText:`rgba(44, 48, 54, 1)`,italicsText:`rgba(74, 105, 132, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(74, 105, 132, 1)`,blurTint:`rgba(236, 232, 224, 0.97)`,chatTint:`rgba(228, 223, 213, 0.95)`,userMesBlurTint:`rgba(236, 232, 224, 0.94)`,botMesBlurTint:`rgba(220, 214, 202, 0.94)`,border:`rgba(44, 48, 54, 0.16)`}})}function a9(){return e9({name:n9,commentTitle:`暮色纸 (Dusk)`,colorScheme:`dark`,rev:r9,ril:{paper:`#1a1e24`,paperSoft:`rgba(38, 44, 52, 0.94)`,paperDeep:`rgba(29, 34, 41, 0.94)`,ink:`#c9c5be`,inkSoft:`rgba(201, 197, 190, 0.54)`,inkFaint:`rgba(201, 197, 190, 0.14)`,navy:`#7395b3`,navyFaint:`rgba(115, 149, 179, 0.1)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.26)`,rule:`#7395b3`,noteBg:`rgba(255, 255, 255, 0.04)`,noteShadow:`0 1px 3px rgba(0, 0, 0, 0.35)`},rd:{surface:`rgba(32, 37, 45, 0.95)`,hover:`rgba(44, 51, 61, 0.98)`,fg:`#d4d0c8`,fgMuted:`rgba(201, 197, 190, 0.72)`,border:`rgba(201, 197, 190, 0.16)`,accent:`#7395b3`,accentBg:`rgba(115, 149, 179, 0.18)`,accentBorder:`rgba(115, 149, 179, 0.48)`,shadow:`0 4px 16px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.05)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(26, 30, 36, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(0, 0, 0, 0.32)`,mesBlockShadow:`0 1px 2px rgba(0, 0, 0, 0.18)`,dashFillHex:`#7395B3`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(115, 149, 179, 0.06)`,blockquoteNestedBorder:`rgba(115, 149, 179, 0.5)`,linkUnderlineColor:`rgba(115, 149, 179, 0.45)`,codeBg:`rgba(201, 197, 190, 0.06)`,codeBorder:`rgba(201, 197, 190, 0.13)`,preBg:`rgba(201, 197, 190, 0.05)`,preBorder:`rgba(201, 197, 190, 0.13)`,hljs:{comment:`#837e76`,keyword:`#7395b3`,string:`#9dbe8e`,number:`#d9a184`,title:`#8fb0ce`,type:`#b39bc9`,variable:`#c9c5be`,deletion:`#c98a8a`},thBg:`rgba(115, 149, 179, 0.14)`,selectionBg:`rgba(115, 149, 179, 0.3)`,reasoningHeaderBg:`rgba(115, 149, 179, 0.14)`,reasoningBodyBg:`rgba(115, 149, 179, 0.08)`,sendFormBg:`rgba(28, 32, 39, 0.97)`,sendFormShadow:`0 -1px 6px rgba(0, 0, 0, 0.28)`,textareaBg:`rgba(201, 197, 190, 0.07)`,textareaBorder:`rgba(201, 197, 190, 0.14)`,textareaPlaceholder:`rgba(201, 197, 190, 0.38)`,qrBtnBg:`rgba(38, 44, 52, 0.9)`,nativeColors:{mainText:`rgba(201, 197, 190, 1)`,italicsText:`rgba(115, 149, 179, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(115, 149, 179, 1)`,blurTint:`rgba(28, 32, 39, 0.97)`,chatTint:`rgba(26, 30, 36, 0.95)`,userMesBlurTint:`rgba(38, 44, 52, 0.94)`,botMesBlurTint:`rgba(29, 34, 41, 0.94)`,border:`rgba(201, 197, 190, 0.14)`}})}var o9={"--sh-bg-solid":`#e4dfd5`,"--sh-bg-rail":`#dcd6ca`,"--sh-bg-side":`#e7e2d8`,"--sh-bg-main":`#ece8e0`,"--sh-bg-card":`#f5f2eb`,"--sh-bg-card-hover":`#ebe6dc`,"--sh-bg-input":`#e2ddd2`,"--sh-fg":`#2c3036`,"--sh-fg2":`#555c66`,"--sh-fg3":`#7c828c`,"--sh-line":`rgba(44, 48, 54, 0.14)`,"--sh-line-strong":`rgba(44, 48, 54, 0.24)`,"--sh-hover":`rgba(74, 105, 132, 0.085)`,"--sh-inset-hi":`rgba(255, 253, 248, 0.85)`,"--sh-accent":`#4a6984`,"--sh-accent-fg":`#3b5870`,"--sh-ring":`rgba(74, 105, 132, 0.24)`,"--sh-sel-bg":`rgba(74, 105, 132, 0.12)`,"--sh-sel-line":`rgba(74, 105, 132, 0.44)`,"--sh-sel-fg":`#2c3036`,"--sh-primary":`#4a6984`,"--sh-primary-fg":`#fffdf8`,"--sh-primary-hover":`#3b5870`,"--sh-danger":`#b84440`,"--sh-danger-bg":`rgba(184, 68, 64, 0.1)`,"--sh-danger-line":`rgba(184, 68, 64, 0.34)`,"--sh-warn":`#b66c49`,"--sh-shadow-xs":`0 1px 2px rgba(44, 48, 54, 0.07)`,"--sh-shadow-sm":`0 2px 8px rgba(44, 48, 54, 0.09), inset 0 1px 0 rgba(255, 253, 248, 0.8)`,"--sh-shadow-md":`0 10px 28px rgba(44, 48, 54, 0.14), inset 0 1px 0 rgba(255, 253, 248, 0.88)`,"--sh-backdrop":`rgba(44, 48, 54, 0.32)`},s9={"--SmartThemeEmColor":`#4a6984`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#4a6984`,"--SmartThemeBorderColor":`rgba(44, 48, 54, 0.2)`,"--SmartThemeBlurTintColor":`#f5f2eb`,"--SmartThemeChatTintColor":`#ece8e0`,"--SmartThemeUserMesBlurTintColor":`#e7e2d8`,"--SmartThemeBotMesBlurTintColor":`#f5f2eb`,"--black30a":`rgba(44, 48, 54, 0.05)`,"--black50a":`rgba(44, 48, 54, 0.085)`,"--black70a":`rgba(44, 48, 54, 0.13)`,"--black90a":`rgba(44, 48, 54, 0.19)`,"--grey10":`#e3ded4`,"--grey30":`#cdc7ba`,"--grey30a":`rgba(44, 48, 54, 0.085)`,"--grey50":`#9398a0`,"--grey70":`#606770`,"--grey7070a":`rgba(44, 48, 54, 0.15)`,"--white20a":`rgba(44, 48, 54, 0.055)`,"--white30a":`rgba(44, 48, 54, 0.095)`,"--white50a":`rgba(44, 48, 54, 0.48)`,"--white70a":`rgba(44, 48, 54, 0.72)`,"--italics-text-color":`#4a6984`,"--quote-text-color":`#4a6984`,"--chat-tint-color":`#ece8e0`,"--blur-tint-color":`#f5f2eb`,"--border-color":`rgba(44, 48, 54, 0.22)`,"--button-hover-bg":`#e2ddd2`},c9={"--sh-bg-solid":`#1a1e24`,"--sh-bg-rail":`#14181e`,"--sh-bg-side":`#191d23`,"--sh-bg-main":`#1d2229`,"--sh-bg-card":`#262c34`,"--sh-bg-card-hover":`#2e3540`,"--sh-bg-input":`#15191f`,"--sh-fg":`#d4d0c8`,"--sh-fg2":`rgba(201, 197, 190, 0.74)`,"--sh-fg3":`rgba(201, 197, 190, 0.5)`,"--sh-line":`rgba(201, 197, 190, 0.11)`,"--sh-line-strong":`rgba(201, 197, 190, 0.2)`,"--sh-hover":`rgba(115, 149, 179, 0.11)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.045)`,"--sh-accent":`#7395b3`,"--sh-accent-fg":`#8fb0ce`,"--sh-ring":`rgba(115, 149, 179, 0.3)`,"--sh-sel-bg":`rgba(115, 149, 179, 0.16)`,"--sh-sel-line":`rgba(115, 149, 179, 0.45)`,"--sh-sel-fg":`#e2ded6`,"--sh-primary":`#6387a7`,"--sh-primary-fg":`#f6f4ef`,"--sh-primary-hover":`#7395b3`,"--sh-danger":`#d97875`,"--sh-danger-bg":`rgba(217, 120, 117, 0.14)`,"--sh-danger-line":`rgba(217, 120, 117, 0.36)`,"--sh-warn":`#c68263`,"--sh-shadow-xs":`0 1px 2px rgba(0, 0, 0, 0.36)`,"--sh-shadow-sm":`0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":`rgba(8, 11, 16, 0.62)`},l9={"--SmartThemeEmColor":`#7395b3`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#7395b3`,"--SmartThemeBorderColor":`rgba(201, 197, 190, 0.18)`,"--grey30a":`rgba(201, 197, 190, 0.1)`,"--grey7070a":`rgba(201, 197, 190, 0.16)`,"--white20a":`rgba(201, 197, 190, 0.08)`,"--white30a":`rgba(201, 197, 190, 0.14)`,"--white50a":`rgba(201, 197, 190, 0.5)`,"--white70a":`rgba(201, 197, 190, 0.74)`};function u9(e){return e?.variant===`dusk`}var d9={id:`paper`,label:`纸质`,icon:`fa-solid fa-book-open`,category:`editorial`,surfaceStyle:`matte`,iconSet:`editorial`,description:`温暖再生纸与深色暮色双配色，支持同步至聊天页`,optionsTitle:`纸质配色`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`10px`},variants:[{id:`paper`,label:`文库纸`,icon:`fa-solid fa-book-open`,swatch:`#e4dfd5`,preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},{id:`dusk`,label:`暮色纸`,icon:`fa-regular fa-moon`,swatch:`#1c2026`,preview:{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}}],preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/paper/shell.css`,defaultOptions:{variant:`paper`},normalizeOptions(e){return{variant:e?.variant===`dusk`?`dusk`:`paper`}},controls:[],nativeThemeName:t9,nativeThemeNames:[t9,n9],nativeThemeRev:r9,getLabel(e){return u9(e)?`暮色纸`:`文库纸`},getIcon(e){return u9(e)?`fa-regular fa-moon`:`fa-solid fa-book-open`},getPreview(e){return u9(e)?{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},getNativeThemeName(e){return u9(e)?n9:t9},matchNativeThemeOptions(e){return e===`BetterTavern - 暮色纸`?{variant:`dusk`}:e===`BetterTavern - 文库纸`?{variant:`paper`}:null},getBootBg(e){return u9(e)?`#1a1e24`:`#ece8e0`},resolveTokens(e){return u9(e)?{tone:`dark`,vars:c9,nativeOverrides:l9}:{tone:`light`,vars:o9,nativeOverrides:s9}},buildNativeTheme(e){return u9(e)?a9():i9()}},f9=new URL(new URL(`wutong-rain.webp`,import.meta.url).href,``+import.meta.url).href,p9=new URL(new URL(`wutong-night.webp`,import.meta.url).href,``+import.meta.url).href,m9=[{id:`wutong-rain`,label:`梧桐雨`,type:`image`,srcUrl:f9,glassTint:[16,32,18],glassTintDeep:[10,22,12],highlightRoll:.1,topShade:.06,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`}},{id:`wutong-night`,label:`梧桐夜雨`,type:`image`,srcUrl:p9,glassTint:[10,22,14],glassTintDeep:[6,15,10],highlightRoll:0,topShade:0,preview:{bg:`#142419`,card:`rgba(255, 255, 255, 0.16)`,accent:`#ffffff`}},{id:`wallpaper`,label:`酒馆壁纸`,type:`wallpaper`,openModule:`backgrounds-button`,glassTint:[14,18,20],glassTintDeep:[10,14,16],highlightRoll:0,topShade:0,preview:{bg:`#161a1e`,card:`rgba(255, 255, 255, 0.14)`,accent:`#ffffff`}}],h9=new Map(m9.map(e=>[e.id,e])),g9=`wutong-rain`;function _9(e){return h9.has(String(e??``))}function v9(e){return h9.get(String(e??``))||m9[0]}var y9=`BetterTavern - 玻璃`;function b9(){return{name:y9,blur_strength:0,main_text_color:`rgba(244, 247, 249, 1)`,italics_text_color:`rgba(255, 255, 255, 0.74)`,underline_text_color:`rgba(255, 255, 255, 0.86)`,quote_text_color:`rgba(255, 255, 255, 1)`,blur_tint_color:`rgba(13, 24, 22, 0.62)`,chat_tint_color:`rgba(10, 18, 16, 0.0)`,user_mes_blur_tint_color:`rgba(255, 255, 255, 0.16)`,bot_mes_blur_tint_color:`rgba(13, 28, 24, 0.52)`,shadow_color:`rgba(0, 0, 0, 0.34)`,shadow_width:1,border_color:`rgba(255, 255, 255, 0.22)`,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:2,chat_display:0,noShadows:!1,chat_width:52,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!1,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:`/* BetterTavern Built-in Theme: 玻璃 (Glass) [btu-rev:4] */
:root {
    --gl-rd-tint: 13, 32, 27;
    --gl-rd-tint-deep: 8, 22, 18;
    --gl-rd-a1: 0.44;
    --gl-rd-a2: 0.56;
    --gl-rd-a3: 0.50;
    --gl-rd-user-base-a: 0.34;
    --gl-rd-input-a1: 0.50;
    --gl-rd-input-a2: 0.60;
    --gl-rd-fg: #f4f7f9;
    --gl-rd-fg-strong: #ffffff;
    --gl-rd-fg-soft: rgba(255, 255, 255, 0.74);
    --gl-rd-fg-muted: rgba(255, 255, 255, 0.56);
    --gl-rd-line: rgba(255, 255, 255, 0.22);
    --gl-rd-line-strong: rgba(255, 255, 255, 0.36);
    --gl-rd-groove: rgba(4, 10, 12, 0.34);
}

/* L3 阅读悬浮工具栏兜底令牌（与书架玻璃体系一致，通透强磨砂晶玻防透字又不发黑） */
body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint, #st-read-jumps, #st-read-more) {
    --rd-surface: rgba(16, 22, 24, 0.50);
    --rd-blur: blur(20px) saturate(142%);
    --rd-hover: rgba(255, 255, 255, 0.14);
    --rd-fg: #ffffff;
    --rd-fg-muted: rgba(255, 255, 255, 0.82);
    --rd-border: rgba(255, 255, 255, 0.24);
    --rd-accent: #ffffff;
    --rd-accent-bg: rgba(255, 255, 255, 0.22);
    --rd-accent-border: rgba(255, 255, 255, 0.46);
    --rd-shadow: 0 10px 28px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.28);
}

/* L0 透明阅读舞台（无缝承接 #st-glass-bg 共用画布或酒馆原生 #bg1） */
body:not(.st-shelf-open) {
    background-color: transparent;
}

#sheld,
#chat,
#form_sheld {
    color-scheme: dark;
    color: var(--gl-rd-fg);
}

#sheld {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat {
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    padding: 14px 12px 18px;
}

/* 细透白玻滚动条 */
#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 7px;
    height: 7px;
    background: transparent !important;
}

#sheld::-webkit-scrollbar-button,
#chat::-webkit-scrollbar-button,
#form_sheld::-webkit-scrollbar-button,
#chat *::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

#sheld::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.24) !important;
    border-radius: 999px !important;
    border: 1px solid transparent !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: rgba(255, 255, 255, 0.44) !important;
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        scrollbar-width: thin;
    }
}

/* ==================================================================
 * L1 极简头体分离 + 微染晶玻消息卡（零 DOM 改动 · 零 backdrop-filter）
 * ================================================================== */

#chat .mes {
    position: relative;
    display: flex;
    align-items: flex-start;
    padding: 12px 6px 8px !important;
    margin: 0 0 6px 0 !important;
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    color: var(--gl-rd-fg);
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes.selected {
    background: rgba(255, 110, 118, 0.16) !important;
    border-radius: 18px;
    box-shadow: inset 0 0 0 1px rgba(255, 134, 140, 0.42) !important;
}

#chat .mes[is_system='true']:not(.smallSysMes) .mes_text {
    opacity: 0.72;
}

/* 批量删除复选框：与左上悬浮头像错开互不遮挡 */
#chat .mes input[type='checkbox'].del_checkbox {
    flex: 0 0 auto;
    position: relative;
    z-index: 6;
    margin: 12px 10px 0 2px !important;
    opacity: 0.92;
}

#chat .mes:has(.del_checkbox[style*='block']) .mesAvatarWrapper {
    left: 38px;
}

/* 外部悬浮头部 · AI 角色圆角方形头像 */
#chat .mes:not([is_user='true']) .mesAvatarWrapper {
    position: absolute !important;
    top: 12px;
    left: 8px;
    z-index: 3;
    flex-direction: row;
    align-items: center;
    gap: 6px;
    width: auto;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 10px !important;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.34);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
    margin: 0 !important;
}

#chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar img {
    width: 36px;
    height: 36px;
    border-radius: 10px !important;
    object-fit: cover;
    object-position: center top;
}

#chat .mes .mesAvatarWrapper .mesIDDisplay,
#chat .mes .mesAvatarWrapper .mes_timer,
#chat .mes .mesAvatarWrapper .tokenCounterDisplay,
#chat .mes .timestamp-icon {
    display: none;
}

/* 消息主体列：保留完整标准盒模型（兼容 TT 虚拟化与酒馆助手前端卡片） */
#chat .mes .mes_block {
    position: relative;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    margin: 0 !important;
    padding: 0 0 32px 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    overflow: visible !important;
}

/* 外部悬浮头部 · 名称与时间戳 */
#chat .mes:not([is_user='true']) .ch_name {
    position: static !important;
    display: flex;
    align-items: center;
    min-height: 38px;
    margin: 0 0 8px 0 !important;
    padding: 0 4px 0 48px !important;
    background: transparent !important;
    border: none !important;
}

body.hideChatAvatars #chat .mes:not([is_user='true']) .ch_name {
    padding-left: 4px !important;
    min-height: 24px;
}

#chat .mes:not([is_user='true']) .ch_name > .flex-container:first-child > .flex-container {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    align-items: baseline;
    column-gap: 6px;
    row-gap: 2px;
}

#chat .mes .ch_name .name_text {
    font-size: calc(var(--mainFontSize, 15px) * 0.98);
    font-weight: 600;
    line-height: 1.25;
    color: var(--gl-rd-fg-strong);
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    letter-spacing: 0.01em;
}

#chat .mes .ch_name .mes_ghost {
    font-size: 12px;
    color: var(--gl-rd-fg-muted);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

#chat .mes .ch_name .timestamp {
    flex-basis: 100%;
    margin: 0;
    font-size: 11.5px;
    font-weight: 400;
    line-height: 1.2;
    color: var(--gl-rd-fg-muted);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.42);
}

/* AI 消息独立通透微染晶玻卡（零 backdrop-filter） */
#chat .mes:not([is_user='true']) .mes_text {
    width: 100%;
    box-sizing: border-box;
    padding: 16px 20px !important;
    border-radius: 16px;
    background:
        radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.13), transparent 50%),
        linear-gradient(
            158deg,
            rgba(var(--gl-rd-tint), var(--gl-rd-a1)),
            rgba(var(--gl-rd-tint-deep), var(--gl-rd-a2)) 60%,
            rgba(var(--gl-rd-tint), var(--gl-rd-a3))
        ) !important;
    border: 1px solid var(--gl-rd-line) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.26),
        inset 0 0 0 0.5px rgba(255, 255, 255, 0.06),
        0 8px 24px rgba(0, 0, 0, 0.22) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes .mes_text:empty {
    display: none;
}

/* 小型系统提示胶囊 */
#chat .mes.smallSysMes .mesAvatarWrapper {
    display: none !important;
}

#chat .mes.smallSysMes .mes_block {
    align-items: center;
    padding-bottom: 10px !important;
}

#chat .mes.smallSysMes .ch_name {
    padding-left: 0 !important;
    min-height: 0;
    margin-bottom: 4px !important;
}

#chat .mes.smallSysMes .mes_text {
    width: fit-content;
    max-width: min(92%, 620px);
    padding: 8px 16px !important;
    border-radius: 999px;
    font-size: calc(var(--mainFontSize, 15px) * 0.9);
    text-align: center;
}

/* 用户消息 · 靠右紧凑亮白玻璃小气泡 */
#chat .mes[is_user='true'] .mesAvatarWrapper {
    display: none !important;
}

#chat .mes[is_user='true'] .mes_block {
    align-items: flex-end;
}

#chat .mes[is_user='true'] .ch_name {
    position: static !important;
    height: 0;
    min-height: 0;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible;
}

#chat .mes[is_user='true'] .ch_name .name_text,
#chat .mes[is_user='true'] .ch_name .timestamp {
    display: none;
}

#chat .mes[is_user='true'] .ch_name .mes_ghost {
    position: absolute;
    right: 68px;
    bottom: 7px;
    font-size: 12px;
    color: var(--gl-rd-fg-muted);
}

#chat .mes[is_user='true'] .mes_text {
    width: fit-content;
    max-width: min(78%, 680px);
    box-sizing: border-box;
    padding: 11px 16px !important;
    border-radius: 16px 16px 4px 16px;
    background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.21), rgba(255, 255, 255, 0.09)),
        rgba(var(--gl-rd-tint), var(--gl-rd-user-base-a)) !important;
    border: 1px solid rgba(255, 255, 255, 0.30) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.36),
        0 6px 18px rgba(0, 0, 0, 0.20) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes[is_user='true'] .mes_text:has(.edit_textarea) {
    width: 100%;
    max-width: min(92%, 720px);
}

/* 下置极简线性操作栏（保持原生 display 显隐机制，不覆盖 display: none） */
#chat .mes .ch_name .mes_buttons {
    position: absolute;
    bottom: 2px;
    left: 2px;
    z-index: 5;
    align-items: center;
    gap: 2px;
    padding: 2px;
    border-radius: 999px;
    opacity: 0.45;
    transition: opacity 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
}

#chat .mes[is_user='true'] .ch_name .mes_buttons {
    left: auto;
    right: 2px;
}

#chat .mes:hover .ch_name .mes_buttons,
#chat .mes:focus-within .ch_name .mes_buttons,
#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    opacity: 1;
}

#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    background: rgba(var(--gl-rd-tint-deep), 0.78);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22), 0 6px 16px rgba(0, 0, 0, 0.28);
    flex-wrap: wrap;
    max-width: calc(100% - 4px);
    z-index: 8;
}

#chat .mes .extraMesButtons {
    align-items: center;
    gap: 2px;
    flex-wrap: wrap;
}

#chat .mes .mes_button,
#chat .mes .extraMesButtons > div {
    width: 26px;
    height: 26px;
    line-height: 26px;
    text-align: center;
    padding: 0 !important;
    border-radius: 8px;
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.84) !important;
    opacity: 0.9 !important;
    filter: none !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36) !important;
    transition: background-color 140ms ease, color 140ms ease;
}

#chat .mes .mes_button:hover,
#chat .mes .extraMesButtons > div:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #ffffff !important;
    opacity: 1 !important;
}

/* 编辑态操作栏与编辑框 */
#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    bottom: 2px;
    left: 2px;
    z-index: 7;
    align-items: center;
    gap: 4px;
    float: none;
}

#chat .mes[is_user='true'] .ch_name .mes_edit_buttons {
    left: auto;
    right: 2px;
}

#chat .mes .mes_edit_buttons .menu_button,
#chat .mes .mes_reasoning_actions .edit_button {
    width: 26px;
    height: 26px;
    min-width: 26px;
    padding: 0 !important;
    border-radius: 8px !important;
    background: rgba(var(--gl-rd-tint-deep), 0.72) !important;
    border: 1px solid rgba(255, 255, 255, 0.24) !important;
    color: rgba(255, 255, 255, 0.9) !important;
    opacity: 0.92 !important;
    font-size: 12px !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
}

#chat .mes .mes_edit_buttons .menu_button:hover,
#chat .mes .mes_reasoning_actions .edit_button:hover {
    background: rgba(255, 255, 255, 0.2) !important;
    color: #ffffff !important;
    opacity: 1 !important;
}

#chat .mes .edit_textarea,
#chat .mes .reasoning_edit_textarea {
    width: 100%;
    padding: 10px 12px !important;
    border-radius: 12px !important;
    background: rgba(4, 10, 12, 0.48) !important;
    border: 1px solid rgba(255, 255, 255, 0.26) !important;
    color: #ffffff !important;
    line-height: 1.65;
    box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.28);
}

#chat .mes .edit_textarea:focus,
#chat .mes .reasoning_edit_textarea:focus {
    border-color: rgba(255, 255, 255, 0.5) !important;
}

/* Swipe 切回复控件统一停靠底部右侧，与左侧操作栏对称且零碰撞 */
#chat .mes .swipeRightBlock {
    position: absolute;
    right: 8px;
    bottom: 8px;
    z-index: 4;
    display: flex;
    flex-direction: row-reverse !important;
    align-items: center;
    gap: 2px;
    height: 26px;
}

#chat .mes .swipe_left {
    position: absolute;
    left: auto !important;
    right: 82px !important;
    bottom: 9px !important;
    z-index: 4;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.78);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
    transition: opacity 150ms ease, background-color 140ms ease, color 140ms ease;
}

#chat .mes .swipe_right {
    position: static;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.78);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
    transition: opacity 150ms ease, background-color 140ms ease, color 140ms ease;
}

#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #ffffff;
    opacity: 1 !important;
}

#chat .mes .swipes-counter {
    min-width: 44px;
    height: 24px;
    margin: 0 !important;
    padding: 0 4px;
    align-items: center;
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.74);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
}

/* ==================================================================
 * 简洁高对比排版与正文元素（不内置字体，沿用酒馆/系统现代无衬线字体）
 * ================================================================== */

#chat .mes .mes_text {
    font-size: var(--mainFontSize, 15px);
    font-weight: 450;
    line-height: 1.75;
    color: var(--gl-rd-fg) !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.34) !important;
}

#chat .mes .mes_text p {
    margin: 0 0 0.72em;
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text strong,
#chat .mes .mes_text b {
    color: var(--gl-rd-fg-strong);
    font-weight: 600;
}

#chat .mes .mes_text q {
    color: var(--gl-rd-fg-strong) !important;
}

#chat .mes .mes_text em,
#chat .mes .mes_text i {
    color: var(--gl-rd-fg-soft);
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--gl-rd-fg-strong);
    font-weight: 650;
    line-height: 1.38;
    margin: 1.05em 0 0.45em;
}

#chat .mes .mes_text h1:first-child,
#chat .mes .mes_text h2:first-child,
#chat .mes .mes_text h3:first-child {
    margin-top: 0;
}

#chat .mes .mes_text ul,
#chat .mes .mes_text ol {
    margin: 0.45em 0 0.75em;
    padding-left: 1.55em;
}

#chat .mes .mes_text li {
    margin-bottom: 0.3em;
}

#chat .mes .mes_text li:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text a {
    color: #ffffff;
    text-decoration: underline;
    text-decoration-color: rgba(255, 255, 255, 0.46);
    text-underline-offset: 3px;
}

#chat .mes .mes_text a:hover {
    text-decoration-color: #ffffff;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(255, 255, 255, 0.56);
    text-underline-offset: 3px;
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    margin: 16px 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.26) 15%, rgba(255, 255, 255, 0.26) 85%, transparent);
    opacity: 1;
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 10px 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-left: 3px solid rgba(255, 255, 255, 0.48);
    border-radius: 12px;
    background: var(--gl-rd-groove);
    color: rgba(255, 255, 255, 0.88);
}

#chat .mes .mes_text code {
    padding: 0.12em 0.4em;
    border-radius: 6px;
    background: var(--gl-rd-groove);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #ffffff;
    font-size: 0.9em;
    text-shadow: none !important;
}

#chat .mes .mes_text pre {
    margin: 10px 0;
    padding: 12px 14px;
    border-radius: 12px;
    background: rgba(4, 10, 12, 0.46) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    overflow-x: auto;
    text-shadow: none !important;
}

#chat .mes .mes_text pre code {
    padding: 0;
    border: none;
    background: transparent;
    color: #edf2f5;
    line-height: 1.65;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: rgba(255, 255, 255, 0.48); font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-name { color: #9ad1ff; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: #a7e3b7; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: #ffd08a; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: #b7e2ff; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: #d5baff; }
#chat .mes .mes_text pre code .hljs-deletion { color: #ff9aa0; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
    width: auto;
    max-width: 100%;
    overflow: hidden;
    border-radius: 10px;
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 6px 12px;
}

#chat .mes .mes_text th {
    background: rgba(255, 255, 255, 0.10);
    color: #ffffff;
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: rgba(255, 255, 255, 0.28);
    color: #ffffff;
}

/* 思维链折叠胶囊（位于外部头部与正文卡片之间） */
#chat .mes .mes_reasoning_details {
    width: 100%;
    margin: 0 0 8px 0 !important;
    border-radius: 12px;
    background: var(--gl-rd-groove);
    border: 1px solid rgba(255, 255, 255, 0.15);
    overflow: hidden;
}

#chat .mes .mes_reasoning_details .mes_reasoning_summary {
    padding: 6px 10px;
    align-items: center;
}

#chat .mes .mes_reasoning_header {
    background: transparent !important;
    border: none !important;
    padding: 2px 4px !important;
    color: rgba(255, 255, 255, 0.78) !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.88);
    text-shadow: none !important;
}

#chat .mes .mes_reasoning {
    margin: 0 !important;
    padding: 8px 14px 12px !important;
    border-top: 1px solid rgba(255, 255, 255, 0.10);
    background: transparent !important;
    color: rgba(255, 255, 255, 0.76) !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.92);
    line-height: 1.65;
    text-shadow: none !important;
}

/* 媒体附件、文件附件与 TauriTavern 元信息条 */
#chat .mes .mes_media_wrapper,
#chat .mes .mes_file_wrapper {
    margin-top: 8px;
}

#chat .mes .mes_media_wrapper img,
#chat .mes .mes_media_wrapper video {
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.24);
}

#chat .mes .mes_generation_info,
#chat .mes .mes_tool_calls {
    margin-top: 6px;
    border-radius: 12px;
    background: var(--gl-rd-groove);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.76);
}

/* ==================================================================
 * L2 底部一体式大圆角玻璃输入框（纯 CSS Grid · 上输入下操作栏）
 * ================================================================== */

#form_sheld {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 4px 12px 12px !important;
    box-sizing: border-box;
}

#send_form {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    margin: 0 auto !important;
    padding: 0 !important;
    border-radius: 20px !important;
    background:
        radial-gradient(ellipse at 4% -20%, rgba(255, 255, 255, 0.14), transparent 52%),
        linear-gradient(
            160deg,
            rgba(var(--gl-rd-tint), var(--gl-rd-input-a1)),
            rgba(var(--gl-rd-tint-deep), var(--gl-rd-input-a2))
        ) !important;
    border: 1px solid rgba(255, 255, 255, 0.28) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.34),
        0 10px 30px rgba(0, 0, 0, 0.28) !important;
    backdrop-filter: var(--btu-glass-filter, blur(16px) saturate(135%)) !important;
    -webkit-backdrop-filter: var(--btu-glass-filter, blur(16px) saturate(135%)) !important;
    transition: border-color 180ms ease, box-shadow 180ms ease;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

#send_form:has(#send_textarea:focus),
#send_form:has(#send_textarea:focus-visible) {
    border-color: rgba(255, 255, 255, 0.52) !important;
    outline: none !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.42),
        0 0 0 3px rgba(255, 255, 255, 0.10),
        0 12px 32px rgba(0, 0, 0, 0.32) !important;
}

#file_form {
    width: 100%;
    order: 10;
}

#file_form:not(:empty) .file_preview,
#file_form .file_preview:not(.displayNone) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    padding: 6px 12px;
    background: transparent;
}

#nonQRFormItems {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    row-gap: 6px;
    column-gap: 8px;
    align-items: center;
    width: 100%;
    padding: 10px 12px 8px !important;
    box-sizing: border-box;
    order: 25;
}

#send_textarea {
    grid-column: 1 / -1;
    grid-row: 1;
    order: unset !important;
    width: 100% !important;
    min-height: 54px !important;
    height: auto;
    max-height: 36dvh !important;
    padding: 4px 32px 4px 4px !important;
    margin: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    color: #ffffff !important;
    font-size: var(--mainFontSize, 15px);
    line-height: 1.55;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.28) !important;
    resize: none;
}

#form_sheld:not(.isExecutingCommandsFromChatInput) #send_textarea {
    border: 0 !important;
    clip-path: none !important;
}

#send_textarea::placeholder {
    color: rgba(255, 255, 255, 0.48) !important;
    text-align: left;
}

#leftSendForm {
    grid-column: 1;
    grid-row: 2;
    order: unset !important;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    padding: 0 !important;
}

#rightSendForm {
    grid-column: 2;
    grid-row: 2;
    order: unset !important;
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    padding: 0 !important;
}

#leftSendForm > div,
#rightSendForm > div:not(#send_but):not(.mes_stop) {
    width: 30px !important;
    height: 30px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 10px;
    font-size: 14px !important;
    color: rgba(255, 255, 255, 0.78) !important;
    opacity: 1 !important;
    text-shadow: none !important;
    transition: background-color 140ms ease, color 140ms ease;
}

#leftSendForm > div:hover,
#rightSendForm > div:not(#send_but):not(.mes_stop):hover {
    background: rgba(255, 255, 255, 0.14) !important;
    color: #ffffff !important;
    filter: none !important;
}

/* 右下纯白实心圆形发送钮（与书架主操作同源） */
#send_form #send_but {
    width: 32px !important;
    height: 32px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 50% !important;
    background: rgba(255, 255, 255, 0.92) !important;
    color: #121619 !important;
    font-size: 13.5px !important;
    opacity: 1 !important;
    text-shadow: none !important;
    box-shadow: inset 0 1px 0 #ffffff, 0 3px 10px rgba(0, 0, 0, 0.26);
    transition: transform 180ms cubic-bezier(0.2, 0.94, 0.32, 1.16), background-color 140ms ease, box-shadow 140ms ease;
}

#send_form #send_but:hover {
    background: #ffffff !important;
    color: #0d1114 !important;
    filter: none !important;
    transform: scale(1.06);
}

#send_form #send_but:active {
    transform: scale(0.94);
}

/* 停止生成 · 柔和红玻圆钮（不覆写原生 display） */
#send_form .mes_stop {
    width: 32px !important;
    height: 32px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 50% !important;
    background: rgba(255, 102, 112, 0.24) !important;
    border: 1px solid rgba(255, 134, 140, 0.48) !important;
    color: #ff9aa0 !important;
    font-size: 14px !important;
    opacity: 1 !important;
    text-shadow: none !important;
    align-items: center;
    justify-content: center;
}

#send_form .mes_stop:hover {
    background: rgba(255, 102, 112, 0.36) !important;
    color: #ffd4d7 !important;
    filter: none !important;
}

/* TauriTavern 输入框右上角放大编辑角标 */
#nonQRFormItems .tt-chat-input-expand-corner {
    top: 8px;
    right: 10px;
    border-radius: 8px;
    color: rgba(255, 255, 255, 0.64);
    background: transparent;
}

#nonQRFormItems .tt-chat-input-expand-corner:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.14);
}

/* 快速回复栏（#qr--bar）：常态收纳隐藏，仅点击输入框时向上浮出展开 */
#qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

#qr--bar {
    position: absolute !important;
    bottom: calc(100% + 6px);
    left: 0;
    right: 0;
    z-index: 0;
    min-height: 0 !important;
    max-height: 0 !important;
    padding: 0 10px !important;
    overflow: hidden !important;
    opacity: 0 !important;
    gap: 6px;
    border-radius: 16px !important;
    border: 0 solid transparent !important;
    background:
        radial-gradient(ellipse at 6% -20%, rgba(255, 255, 255, 0.14), transparent 52%),
        linear-gradient(
            160deg,
            rgba(var(--gl-rd-tint), 0.76),
            rgba(var(--gl-rd-tint-deep), 0.86)
        ) !important;
    box-shadow: none;
    backdrop-filter: var(--btu-glass-filter, blur(18px) saturate(135%)) !important;
    -webkit-backdrop-filter: var(--btu-glass-filter, blur(18px) saturate(135%)) !important;
    box-sizing: border-box;
    transition: max-height 240ms ease, padding 240ms ease, opacity 180ms ease, border-color 180ms ease;
}

#send_form:has(#send_textarea:focus-within) #qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding: 8px 10px !important;
    z-index: 100;
    overflow-y: auto !important;
    opacity: 1 !important;
    border: 1px solid rgba(255, 255, 255, 0.28) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.30),
        0 8px 24px rgba(0, 0, 0, 0.30);
}

#send_form:has(#send_textarea:focus-within) #qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    padding-right: 2.5em !important;
}

#qr--bar:empty {
    display: none;
}

#qr--bar .menu_button,
#qr--bar .qr--button {
    border-radius: 999px !important;
    padding: 4px 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    color: rgba(255, 255, 255, 0.92) !important;
    text-shadow: none !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
}

#qr--bar .menu_button:hover,
#qr--bar .qr--button:hover {
    background: rgba(255, 255, 255, 0.22) !important;
    border-color: rgba(255, 255, 255, 0.38) !important;
    color: #ffffff !important;
}

/* ==================================================================
 * 移动端与窄屏适配（<= 768px）
 * ================================================================== */

@media screen and (max-width: 768px) {
    #chat {
        padding: 10px 6px 14px;
    }

    #chat .mes {
        padding: 10px 2px 6px !important;
    }

    #chat .mes:not([is_user='true']) .mesAvatarWrapper {
        top: 10px;
        left: 4px;
    }

    #chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar,
    #chat .mes:not([is_user='true']) .mesAvatarWrapper .avatar img {
        width: 32px;
        height: 32px;
        border-radius: 9px !important;
    }

    #chat .mes:not([is_user='true']) .ch_name {
        padding: 0 2px 0 42px !important;
        min-height: 34px;
        margin-bottom: 6px !important;
    }

    #chat .mes:not([is_user='true']) .mes_text {
        padding: 13px 15px !important;
        border-radius: 14px;
    }

    #chat .mes[is_user='true'] .mes_text {
        max-width: 88%;
        padding: 10px 14px !important;
    }

    #chat .mes .ch_name .mes_buttons {
        opacity: 0.78;
    }

    #form_sheld {
        padding: 2px 8px 8px !important;
    }

    #send_form {
        border-radius: 18px !important;
    }

    #nonQRFormItems {
        padding: 8px 10px 6px !important;
        row-gap: 4px;
    }

    #send_textarea {
        min-height: 38px !important;
        max-height: 28dvh !important;
    }
}`}}var x9=new Set([`frosted`,`clear`]),S9=new Set([`off`,`drizzle`,`light`,`normal`,`heavy`]),C9={material:`clear`,rain:`drizzle`,wired:!1,artwork:g9};function w9(e,t){if(!t||typeof t!=`object`)return e;let n={...e};return!Object.hasOwn(t,`material`)&&Object.hasOwn(t,`frost`)?n.material=t.frost===`clear`||t.frost===`off`?`clear`:`frosted`:(t.material===`fine`||t.material===`coarse`)&&(n.material=`frosted`),!Object.hasOwn(t,`rain`)&&(Object.hasOwn(t,`weather`)||Object.hasOwn(t,`fx`)||Object.hasOwn(t,`fxIntensity`))&&(n.rain=t.weather===`none`||t.fx===`none`?`off`:t.fxIntensity===`low`?`drizzle`:t.fxIntensity===`high`?`heavy`:`drizzle`),!Object.hasOwn(t,`wired`)&&typeof t.pattern==`string`&&(n.wired=t.pattern===`wired`),!Object.hasOwn(t,`artwork`)&&t.backdrop===`wallpaper`&&(n.artwork=`wallpaper`),n}function T9(e){let t=e.material===`clear`,n=v9(e.artwork),r=t?`0px`:`18px`,i=t?`10px`:`26px`,a=t?`118%`:`138%`,o=`#121518`,s=t?`rgba(10, 14, 16, 0.22)`:`rgba(14, 18, 20, 0.44)`,c=t?`rgba(10, 14, 16, 0.20)`:`rgba(14, 18, 20, 0.42)`,l=t?`rgba(10, 14, 16, 0.16)`:`rgba(14, 18, 20, 0.36)`,u=t?`rgba(10, 14, 16, 0.14)`:`rgba(12, 16, 18, 0.18)`,d=t?`rgba(255, 255, 255, 0.08)`:`rgba(255, 255, 255, 0.10)`,f=t?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.16)`,p=t?`rgba(6, 10, 12, 0.26)`:`rgba(6, 10, 12, 0.34)`,m=t?`linear-gradient(158deg, rgba(16, 20, 22, 0.34), rgba(10, 14, 16, 0.46) 59%, rgba(12, 16, 18, 0.40))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,h=t?`linear-gradient(158deg, rgba(14, 18, 20, 0.78), rgba(10, 14, 16, 0.86) 59%, rgba(12, 16, 18, 0.82))`:`linear-gradient(158deg, rgba(14, 18, 20, 0.82), rgba(10, 14, 16, 0.90) 59%, rgba(12, 16, 18, 0.86))`,g={"--sh-bg-solid":o,"--sh-bg-main":o,"--sh-bg-rail":s,"--sh-bg-side":c,"--sh-bg-card":d,"--sh-bg-card-hover":f,"--sh-bg-input":p,"--sh-bg-bar-float":`rgba(16, 22, 24, 0.50)`,"--sh-bg-drawer":`rgba(16, 21, 24, 0.58)`,"--sh-bar-blur":`blur(20px) saturate(142%)`,"--sh-bg-popover":`rgba(14, 17, 20, 0.93)`,"--sh-bg-modal":`rgba(14, 17, 20, 0.94)`,"--sh-scroll-track-main":`#121518`,"--sh-scroll-track-side":`#14181b`,"--sh-scroll-track-rail":`#121518`,"--sh-scroll-track-card":`#161a1e`,"--sh-scroll-track-input":`#101316`,"--sh-fg":`#ffffff`,"--sh-fg2":`rgba(255, 255, 255, 0.80)`,"--sh-fg3":`rgba(255, 255, 255, 0.54)`,"--sh-line":`rgba(255, 255, 255, 0.16)`,"--sh-line-strong":`rgba(255, 255, 255, 0.28)`,"--sh-hover":`rgba(255, 255, 255, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.28)`,"--sh-accent":`#ffffff`,"--sh-accent-fg":`#ffffff`,"--sh-ring":`rgba(255, 255, 255, 0.30)`,"--sh-sel-bg":`rgba(255, 255, 255, 0.20)`,"--sh-sel-line":`rgba(255, 255, 255, 0.46)`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`rgba(255, 255, 255, 0.92)`,"--sh-primary-fg":`#121619`,"--sh-primary-hover":`#ffffff`,"--sh-danger":`#ff868c`,"--sh-danger-bg":`rgba(255, 110, 118, 0.18)`,"--sh-danger-line":`rgba(255, 134, 140, 0.44)`,"--sh-warn":`#ffd089`,"--sh-shadow-xs":`inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.16)`,"--sh-shadow-sm":`inset 0 0 0 1px rgba(255, 255, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 8px 24px rgba(0, 0, 0, 0.24)`,"--sh-shadow-md":`0 18px 46px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.22)`,"--sh-backdrop":`rgba(4, 7, 9, 0.42)`,"--gl-ui-blur":r,"--gl-ui-blur-lg":i,"--gl-ui-sat":a,"--gl-spring":`cubic-bezier(0.2, 0.94, 0.32, 1.16)`,"--gl-settle":`cubic-bezier(0.22, 1, 0.36, 1)`,"--gl-text-shadow":`0 1px 3px rgba(0, 0, 0, 0.42)`,"--gl-surface-rail":s,"--gl-surface-side":c,"--gl-surface-head":l,"--gl-surface-ws-backdrop":u,"--gl-surface-float-glass":`linear-gradient(160deg, rgba(20, 26, 28, 0.42), rgba(12, 16, 18, 0.52))`,"--gl-surface-drawer-glass":`linear-gradient(158deg, rgba(22, 28, 30, 0.48), rgba(12, 16, 18, 0.60) 60%, rgba(16, 22, 24, 0.54))`,"--gl-surface-ws-shell":m,"--gl-surface-ws-read":h,"--gl-surface-tile":`linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))`,"--gl-surface-tile-hover":`linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.09))`,"--gl-surface-pill":`linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.06))`,"--gl-surface-active":`rgba(255, 255, 255, 0.22)`,"--gl-surface-groove":`rgba(4, 10, 12, 0.28)`,"--gl-surface-pop-shelf":t?`linear-gradient(158deg, rgba(18, 22, 24, 0.36), rgba(10, 14, 16, 0.48) 59%, rgba(12, 16, 18, 0.42))`:`linear-gradient(158deg, rgba(18, 22, 24, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,"--gl-surface-modal-shelf":t?`linear-gradient(158deg, rgba(16, 20, 22, 0.44), rgba(10, 14, 16, 0.58) 59%, rgba(12, 16, 18, 0.50))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.54), rgba(10, 14, 16, 0.68) 59%, rgba(12, 16, 18, 0.60))`,"--gl-surface-pop":t?`rgba(14, 18, 20, 0.86)`:`rgba(14, 18, 20, 0.90)`,"--gl-surface-modal":h,"--gl-edge":`inset 0 0 0 1px rgba(255, 255, 255, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.28)`,"--gl-edge-strong":`inset 0 0 0 1px rgba(255, 255, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.46), inset 0 -1px 0 rgba(255, 255, 255, 0.10)`,"--gl-rim-grad":`linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.12) 51%, rgba(255, 255, 255, 0.54) 91%, rgba(255, 255, 255, 0.82))`,"--gl-bloom":`radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.20), transparent 52%)`,"--gl-group-sep":`rgba(255, 255, 255, 0.22)`},_={"--gl-rd-tint":Array.isArray(n.glassTint)?n.glassTint.join(`, `):`14, 18, 20`,"--gl-rd-tint-deep":Array.isArray(n.glassTintDeep)?n.glassTintDeep.join(`, `):`10, 14, 16`,"--gl-rd-a1":t?`0.44`:`0.50`,"--gl-rd-a2":t?`0.56`:`0.62`,"--gl-rd-a3":t?`0.50`:`0.56`,"--gl-rd-user-base-a":t?`0.34`:`0.40`,"--gl-rd-input-a1":t?`0.50`:`0.54`,"--gl-rd-input-a2":t?`0.60`:`0.64`};return{tone:`dark`,bootBg:o,preview:{bg:n.preview?.bg||`#34522f`,card:n.preview?.card||`rgba(255, 255, 255, 0.18)`,accent:n.preview?.accent||`#ffffff`,style:`glass`},vars:g,readerVars:_,nativeOverrides:{"--SmartThemeBlurTintColor":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--SmartThemeChatTintColor":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--SmartThemeUserMesBlurTintColor":t?`rgba(255, 255, 255, 0.09)`:`rgba(255, 255, 255, 0.11)`,"--SmartThemeBotMesBlurTintColor":t?`rgba(10, 16, 18, 0.26)`:`rgba(12, 18, 20, 0.34)`,"--chat-tint-color":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--blur-tint-color":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--grey10":`rgba(255, 255, 255, 0.10)`,"--grey30":`rgba(255, 255, 255, 0.18)`,"--greyCAIbg":`rgba(10, 16, 18, 0.30)`,"--black30a":`rgba(8, 12, 14, 0.20)`,"--black50a":`rgba(8, 12, 14, 0.34)`,"--black70a":`rgba(8, 12, 14, 0.48)`,"--black90a":`rgba(8, 12, 14, 0.62)`}}}var E9={id:`glass`,label:`玻璃`,badge:`耗性能`,icon:`fa-solid fa-droplet`,category:`fx`,surfaceStyle:`glass`,iconSet:`rounded`,keepFxBehindWorkspace:!0,keepFxInReader:!0,description:`通透磨砂玻璃与雨窗氛围，书架与聊天页同步生效（较耗性能）`,optionsTitle:`玻璃`,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`,style:`glass`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/glass/shell.css`,nativeThemeName:y9,nativeThemeNames:[y9],nativeThemeRev:4,defaultOptions:C9,normalizeOptions(e,t=null){let n=w9(e||{},t);return{material:x9.has(n.material)?n.material:C9.material,rain:S9.has(n.rain)?n.rain:C9.rain,wired:typeof n.wired==`boolean`?n.wired:C9.wired,artwork:_9(n.artwork)?n.artwork:g9}},controls:[{type:`segment`,key:`material`,label:`玻璃质感`,desc:`切换界面的磨砂或透明效果`,options:[{value:`frosted`,label:`磨砂`},{value:`clear`,label:`透明`}]},{type:`segment`,key:`rain`,label:`窗面雨滴`,desc:`调整窗面雨滴的疏密程度`,options:[{value:`off`,label:`关闭`},{value:`drizzle`,label:`细雨`},{value:`light`,label:`小雨`},{value:`normal`,label:`中雨`},{value:`heavy`,label:`大雨`}]},{type:`toggle`,key:`wired`,label:`夹丝网格`,desc:`在玻璃背景上叠加细密的网格纹理`},{type:`segment`,key:`artwork`,label:`背景画面`,desc:`选择玻璃背后的风景画面`,options:m9.map(e=>({value:e.id,label:e.label,...e.openModule?{openModule:e.openModule}:null}))}],getBootBg(e){return T9(e).bootBg},getPreview(e){return T9(e).preview},getBodyAttrs(e){return{"data-glass-material":x9.has(e.material)?e.material:C9.material,"data-glass-rain":S9.has(e.rain)?e.rain:C9.rain,"data-glass-wired":e.wired?`1`:`0`,"data-glass-artwork":_9(e.artwork)?e.artwork:g9}},resolveTokens(e){let t=T9(e);return{tone:t.tone,vars:t.vars,readerVars:t.readerVars,nativeOverrides:t.nativeOverrides}},buildNativeTheme(){return b9()},async mountFx(e,t){let{mountGlassStage:n}=await a(async()=>{let{mountGlassStage:e}=await import(`./chunks/gl-stage.yh-54FBy.js`);return{mountGlassStage:e}},__vite__mapDeps([0,1]),import.meta.url),r=n(e,t.getState());return r.setPaused(t.isPaused()),r}},eS={"--sh-bg-solid":`#f6efe3`,"--sh-bg-rail":`#ede2cf`,"--sh-bg-side":`#f3eadb`,"--sh-bg-main":`#faf4ea`,"--sh-bg-card":`#fffbf3`,"--sh-bg-card-hover":`#f7eedf`,"--sh-bg-input":`#efe4d3`,"--sh-fg":`#3b2b20`,"--sh-fg2":`#6d5443`,"--sh-fg3":`#967c68`,"--sh-line":`rgba(116, 79, 51, 0.16)`,"--sh-line-strong":`rgba(116, 79, 51, 0.28)`,"--sh-hover":`rgba(201, 109, 59, 0.09)`,"--sh-inset-hi":`rgba(255, 252, 245, 0.9)`,"--sh-accent":`#c96d3b`,"--sh-accent-fg":`#a65326`,"--sh-ring":`rgba(201, 109, 59, 0.26)`,"--sh-sel-bg":`rgba(201, 109, 59, 0.14)`,"--sh-sel-line":`rgba(201, 109, 59, 0.48)`,"--sh-sel-fg":`#3b2b20`,"--sh-primary":`#c96d3b`,"--sh-primary-fg":`#fffaf2`,"--sh-primary-hover":`#b45a2a`,"--sh-danger":`#c24343`,"--sh-danger-bg":`rgba(194, 67, 67, 0.11)`,"--sh-danger-line":`rgba(194, 67, 67, 0.35)`,"--sh-warn":`#c97b32`,"--sh-shadow-xs":`0 1px 2px rgba(72, 46, 26, 0.08)`,"--sh-shadow-sm":`0 3px 10px rgba(72, 46, 26, 0.09), inset 0 1px 0 rgba(255, 252, 245, 0.85)`,"--sh-shadow-md":`0 12px 30px rgba(72, 46, 26, 0.14)`,"--sh-backdrop":`rgba(59, 43, 32, 0.32)`},tS={"--SmartThemeEmColor":`#c96d3b`,"--SmartThemeUnderlineColor":`#d88c52`,"--SmartThemeQuoteColor":`#b45a2a`,"--SmartThemeBorderColor":`rgba(116, 79, 51, 0.22)`,"--SmartThemeBlurTintColor":`#fffbf3`,"--SmartThemeChatTintColor":`#faf4ea`,"--SmartThemeUserMesBlurTintColor":`#f3eadb`,"--SmartThemeBotMesBlurTintColor":`#fffbf3`,"--black30a":`rgba(72, 46, 26, 0.05)`,"--black50a":`rgba(72, 46, 26, 0.09)`,"--black70a":`rgba(72, 46, 26, 0.14)`,"--black90a":`rgba(72, 46, 26, 0.2)`,"--grey10":`#efe5d6`,"--grey30":`#decbb3`,"--grey30a":`rgba(116, 79, 51, 0.1)`,"--grey50":`#9c8370`,"--grey70":`#6d5443`,"--grey7070a":`rgba(116, 79, 51, 0.16)`,"--white20a":`rgba(116, 79, 51, 0.06)`,"--white30a":`rgba(116, 79, 51, 0.1)`,"--white50a":`rgba(116, 79, 51, 0.45)`},nS={"--sh-bg-solid":`#192030`,"--sh-bg-rail":`#131926`,"--sh-bg-side":`#171d2c`,"--sh-bg-main":`#1b2232`,"--sh-bg-card":`#232c41`,"--sh-bg-card-hover":`#2a354e`,"--sh-bg-input":`#141a28`,"--sh-fg":`#e6eefb`,"--sh-fg2":`#a8bad8`,"--sh-fg3":`#7689ab`,"--sh-line":`rgba(130, 174, 240, 0.16)`,"--sh-line-strong":`rgba(130, 174, 240, 0.28)`,"--sh-hover":`rgba(109, 182, 255, 0.11)`,"--sh-inset-hi":`rgba(216, 232, 255, 0.07)`,"--sh-accent":`#6db6ff`,"--sh-accent-fg":`#8ac7ff`,"--sh-ring":`rgba(109, 182, 255, 0.28)`,"--sh-sel-bg":`rgba(109, 182, 255, 0.16)`,"--sh-sel-line":`rgba(109, 182, 255, 0.48)`,"--sh-sel-fg":`#e6eefb`,"--sh-primary":`#58a4f2`,"--sh-primary-fg":`#0b1422`,"--sh-primary-hover":`#72b4f8`,"--sh-danger":`#ec6f78`,"--sh-danger-bg":`rgba(236, 111, 120, 0.14)`,"--sh-danger-line":`rgba(236, 111, 120, 0.36)`,"--sh-warn":`#e5aa58`,"--sh-shadow-xs":`0 1px 3px rgba(6, 10, 18, 0.35)`,"--sh-shadow-sm":`0 4px 14px rgba(6, 10, 18, 0.4), inset 0 1px 0 rgba(216, 232, 255, 0.06)`,"--sh-shadow-md":`0 14px 32px rgba(6, 10, 18, 0.56)`,"--sh-backdrop":`rgba(6, 10, 18, 0.56)`},rS={"--SmartThemeEmColor":`#6db6ff`,"--SmartThemeUnderlineColor":`#f0a6ca`,"--SmartThemeQuoteColor":`#8ac7ff`,"--SmartThemeBorderColor":`rgba(130, 174, 240, 0.2)`,"--SmartThemeBlurTintColor":`#232c41`,"--SmartThemeChatTintColor":`#1b2232`,"--SmartThemeUserMesBlurTintColor":`#28334c`,"--SmartThemeBotMesBlurTintColor":`#20283b`,"--black30a":`rgba(6, 10, 18, 0.24)`,"--black50a":`rgba(6, 10, 18, 0.38)`,"--black70a":`rgba(6, 10, 18, 0.54)`,"--black90a":`rgba(6, 10, 18, 0.72)`,"--grey10":`#29334a`,"--grey30":`#3b4866`,"--grey30a":`rgba(130, 174, 240, 0.14)`,"--grey50":`#697c9e`,"--grey70":`#99add0`,"--grey7070a":`rgba(130, 174, 240, 0.22)`,"--white20a":`rgba(216, 232, 255, 0.08)`,"--white30a":`rgba(216, 232, 255, 0.14)`,"--white50a":`rgba(216, 232, 255, 0.48)`};function iS(e){return e9(e===`bluecat`?{name:`BetterTavern - 蓝色猫`,commentTitle:`蓝色猫夜空物语`,colorScheme:`dark`,rev:`cat-blue-1`,ril:{paper:`#1b2232`,paperSoft:`#222b3e`,paperDeep:`#151b28`,ink:`#e4ecfa`,inkSoft:`#9fb3d4`,inkFaint:`rgba(130, 174, 240, 0.18)`,navy:`#6db6ff`,navyFaint:`rgba(109, 182, 255, 0.12)`,apricot:`#f0a6ca`,apricotFaint:`rgba(240, 166, 202, 0.12)`,rule:`rgba(130, 174, 240, 0.12)`,noteBg:`rgba(35, 44, 65, 0.94)`,noteShadow:`0 2px 6px rgba(6, 10, 18, 0.28)`},rd:{surface:`rgba(23, 29, 44, 0.94)`,hover:`rgba(109, 182, 255, 0.14)`,fg:`#e6eefb`,fgMuted:`#a8bad8`,border:`rgba(130, 174, 240, 0.22)`,accent:`#8ac7ff`,accentBg:`rgba(109, 182, 255, 0.18)`,accentBorder:`rgba(109, 182, 255, 0.48)`,shadow:`0 4px 16px rgba(6, 10, 18, 0.44)`},scrollbarColor:`#5c7094`,chatBg:`rgba(27, 34, 50, 0.96)`,avatarShadow:`0 0 0 2px rgba(109, 182, 255, 0.28), 0 2px 6px rgba(6, 10, 18, 0.36)`,mesBlockShadow:`0 1px 3px rgba(6, 10, 18, 0.22)`,dashFillHex:`#6db6ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(109, 182, 255, 0.08)`,blockquoteNestedBorder:`rgba(109, 182, 255, 0.5)`,linkUnderlineColor:`rgba(109, 182, 255, 0.45)`,codeBg:`rgba(216, 232, 255, 0.07)`,codeBorder:`rgba(130, 174, 240, 0.16)`,preBg:`rgba(19, 25, 38, 0.9)`,preBorder:`rgba(130, 174, 240, 0.18)`,hljs:{comment:`#7689ab`,keyword:`#6db6ff`,string:`#8fd9b6`,number:`#f0b889`,title:`#9bd0ff`,type:`#f0a6ca`,variable:`#e4ecfa`,deletion:`#ec6f78`},thBg:`rgba(109, 182, 255, 0.16)`,selectionBg:`rgba(109, 182, 255, 0.32)`,reasoningHeaderBg:`rgba(109, 182, 255, 0.16)`,reasoningBodyBg:`rgba(109, 182, 255, 0.08)`,sendFormBg:`rgba(23, 29, 44, 0.97)`,sendFormShadow:`0 -1px 8px rgba(6, 10, 18, 0.32)`,textareaBg:`rgba(216, 232, 255, 0.07)`,textareaBorder:`rgba(130, 174, 240, 0.18)`,textareaPlaceholder:`rgba(168, 186, 216, 0.42)`,qrBtnBg:`rgba(35, 44, 65, 0.92)`,nativeColors:{mainText:`rgba(228, 236, 250, 1)`,italicsText:`rgba(109, 182, 255, 1)`,underlineText:`rgba(240, 166, 202, 1)`,quoteText:`rgba(138, 199, 255, 1)`,blurTint:`rgba(23, 29, 44, 0.96)`,chatTint:`rgba(27, 34, 50, 0.96)`,userMesBlurTint:`rgba(40, 51, 76, 0.94)`,botMesBlurTint:`rgba(32, 40, 59, 0.94)`,border:`rgba(130, 174, 240, 0.18)`}}:{name:`BetterTavern - 艾露猫`,commentTitle:`艾露猫暖棕日记`,colorScheme:`light`,rev:`cat-palico-1`,ril:{paper:`#faf4ea`,paperSoft:`#f3eadb`,paperDeep:`#ebe0ce`,ink:`#3b2b20`,inkSoft:`#6d5443`,inkFaint:`rgba(116, 79, 51, 0.16)`,navy:`#c96d3b`,navyFaint:`rgba(201, 109, 59, 0.1)`,apricot:`#d88c52`,apricotFaint:`rgba(216, 140, 82, 0.12)`,rule:`rgba(116, 79, 51, 0.12)`,noteBg:`rgba(255, 251, 243, 0.94)`,noteShadow:`0 2px 6px rgba(72, 46, 26, 0.08)`},rd:{surface:`rgba(246, 239, 227, 0.95)`,hover:`rgba(201, 109, 59, 0.1)`,fg:`#3b2b20`,fgMuted:`#6d5443`,border:`rgba(116, 79, 51, 0.24)`,accent:`#a65326`,accentBg:`rgba(201, 109, 59, 0.14)`,accentBorder:`rgba(201, 109, 59, 0.44)`,shadow:`0 4px 16px rgba(72, 46, 26, 0.12)`},scrollbarColor:`#b79e89`,chatBg:`rgba(250, 244, 234, 0.96)`,avatarShadow:`0 0 0 2px rgba(201, 109, 59, 0.24), 0 2px 5px rgba(72, 46, 26, 0.12)`,mesBlockShadow:`0 1px 3px rgba(72, 46, 26, 0.06)`,dashFillHex:`#c96d3b`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(201, 109, 59, 0.06)`,blockquoteNestedBorder:`rgba(201, 109, 59, 0.46)`,linkUnderlineColor:`rgba(201, 109, 59, 0.42)`,codeBg:`rgba(116, 79, 51, 0.06)`,codeBorder:`rgba(116, 79, 51, 0.15)`,preBg:`rgba(243, 234, 219, 0.85)`,preBorder:`rgba(116, 79, 51, 0.16)`,hljs:{comment:`#967c68`,keyword:`#c96d3b`,string:`#5e8855`,number:`#b85c2e`,title:`#8a4c28`,type:`#9d627d`,variable:`#3b2b20`,deletion:`#c24343`},thBg:`rgba(201, 109, 59, 0.12)`,selectionBg:`rgba(201, 109, 59, 0.24)`,reasoningHeaderBg:`rgba(201, 109, 59, 0.12)`,reasoningBodyBg:`rgba(201, 109, 59, 0.06)`,sendFormBg:`rgba(246, 239, 227, 0.97)`,sendFormShadow:`0 -1px 6px rgba(72, 46, 26, 0.08)`,textareaBg:`rgba(255, 251, 243, 0.9)`,textareaBorder:`rgba(116, 79, 51, 0.18)`,textareaPlaceholder:`rgba(116, 79, 51, 0.4)`,qrBtnBg:`rgba(255, 251, 243, 0.92)`,nativeColors:{mainText:`rgba(59, 43, 32, 1)`,italicsText:`rgba(201, 109, 59, 1)`,underlineText:`rgba(216, 140, 82, 1)`,quoteText:`rgba(180, 90, 42, 1)`,blurTint:`rgba(246, 239, 227, 0.96)`,chatTint:`rgba(250, 244, 234, 0.96)`,userMesBlurTint:`rgba(243, 234, 219, 0.94)`,botMesBlurTint:`rgba(255, 251, 243, 0.94)`,border:`rgba(116, 79, 51, 0.2)`}})}var aS={id:`cat`,label:`猫猫物语`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-cat`,category:`themed`,surfaceStyle:`plush`,iconSet:`cat`,description:`猫咪手账风格，含专属萌系图标与双配色，支持同步聊天页`,optionsTitle:`猫猫系列定制`,shelfLayout:{aspectRatio:`4 / 5`,radiusCard:`16px`,cardBorder:`1.5px solid var(--sh-line-strong)`},variants:[{id:`palico`,label:`艾露猫`,swatch:`#f6efe3`,defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},{id:`bluecat`,label:`蓝色猫`,swatch:`#1b2232`,defaultFx:`sparkles`,preview:{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星光`},{id:`petals`,label:`樱瓣`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/cat/shell.css`,defaultOptions:{variant:`palico`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`bluecat`?`bluecat`:`palico`,fx:e?.fx===`petals`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`cat-2`,getLabel(e){return e?.variant===`bluecat`?`蓝色猫`:`艾露猫`},getPreview(e){return e?.variant===`bluecat`?{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},getBootBg(e){return e?.variant===`bluecat`?`#1b2232`:`#faf4ea`},resolveTokens(e){return e?.variant===`bluecat`?{tone:`dark`,vars:nS,nativeOverrides:rS}:{tone:`light`,vars:eS,nativeOverrides:tS}},buildNativeTheme(e){return iS(e?.variant===`bluecat`?`bluecat`:`palico`)}},oS={"--sh-bg-solid":`#f3f7fd`,"--sh-bg-rail":`#e7eef9`,"--sh-bg-side":`#edf3fc`,"--sh-bg-main":`#f6f9fe`,"--sh-bg-card":`#ffffff`,"--sh-bg-card-hover":`#eef5ff`,"--sh-bg-input":`#e9f0fb`,"--sh-fg":`#141c2e`,"--sh-fg2":`#3b4b6b`,"--sh-fg3":`#697a9c`,"--sh-line":`rgba(20, 28, 46, 0.18)`,"--sh-line-strong":`rgba(20, 28, 46, 0.34)`,"--sh-hover":`rgba(0, 136, 255, 0.1)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.95)`,"--sh-accent":`#0088ff`,"--sh-accent-fg":`#006bd6`,"--sh-ring":`rgba(0, 136, 255, 0.28)`,"--sh-sel-bg":`rgba(0, 136, 255, 0.14)`,"--sh-sel-line":`#0088ff`,"--sh-sel-fg":`#141c2e`,"--sh-primary":`#0088ff`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#0072db`,"--sh-danger":`#e62e6b`,"--sh-danger-bg":`rgba(230, 46, 107, 0.11)`,"--sh-danger-line":`rgba(230, 46, 107, 0.42)`,"--sh-warn":`#e58e00`,"--sh-shadow-xs":`2px 2px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-sm":`3px 3px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-md":`5px 5px 0 rgba(20, 28, 46, 0.18)`,"--sh-backdrop":`rgba(14, 20, 34, 0.36)`},sS={"--SmartThemeEmColor":`#0088ff`,"--SmartThemeUnderlineColor":`#ff3d7f`,"--SmartThemeQuoteColor":`#006bd6`,"--SmartThemeBorderColor":`rgba(20, 28, 46, 0.25)`,"--SmartThemeBlurTintColor":`#ffffff`,"--SmartThemeChatTintColor":`#f6f9fe`,"--SmartThemeUserMesBlurTintColor":`#edf3fc`,"--SmartThemeBotMesBlurTintColor":`#ffffff`,"--black30a":`rgba(20, 28, 46, 0.05)`,"--black50a":`rgba(20, 28, 46, 0.09)`,"--black70a":`rgba(20, 28, 46, 0.15)`,"--black90a":`rgba(20, 28, 46, 0.22)`,"--grey10":`#e8effa`,"--grey30":`#cfdaf0`,"--grey30a":`rgba(20, 28, 46, 0.1)`,"--grey50":`#7a8caf`,"--grey70":`#465778`,"--grey7070a":`rgba(20, 28, 46, 0.18)`,"--white20a":`rgba(20, 28, 46, 0.06)`,"--white30a":`rgba(20, 28, 46, 0.1)`,"--white50a":`rgba(20, 28, 46, 0.5)`},cS={"--sh-bg-solid":`#131420`,"--sh-bg-rail":`#0e0f18`,"--sh-bg-side":`#161827`,"--sh-bg-main":`#151725`,"--sh-bg-card":`#1e2034`,"--sh-bg-card-hover":`#262943`,"--sh-bg-input":`#10121e`,"--sh-fg":`#f4f6ff`,"--sh-fg2":`#b2b8d6`,"--sh-fg3":`#7c84ab`,"--sh-line":`rgba(255, 79, 154, 0.22)`,"--sh-line-strong":`rgba(56, 214, 255, 0.36)`,"--sh-hover":`rgba(255, 79, 154, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.08)`,"--sh-accent":`#ff4f9a`,"--sh-accent-fg":`#ff77b3`,"--sh-ring":`rgba(255, 79, 154, 0.34)`,"--sh-sel-bg":`rgba(255, 79, 154, 0.18)`,"--sh-sel-line":`#ff4f9a`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`#ff4f9a`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#ff68a8`,"--sh-danger":`#ff5b6e`,"--sh-danger-bg":`rgba(255, 91, 110, 0.16)`,"--sh-danger-line":`rgba(255, 91, 110, 0.42)`,"--sh-warn":`#ffd159`,"--sh-shadow-xs":`2px 2px 0 rgba(56, 214, 255, 0.22)`,"--sh-shadow-sm":`3px 3px 0 rgba(255, 79, 154, 0.28)`,"--sh-shadow-md":`5px 5px 0 rgba(255, 79, 154, 0.36)`,"--sh-backdrop":`rgba(6, 7, 14, 0.62)`},lS={"--SmartThemeEmColor":`#ff4f9a`,"--SmartThemeUnderlineColor":`#38d6ff`,"--SmartThemeQuoteColor":`#ff77b3`,"--SmartThemeBorderColor":`rgba(56, 214, 255, 0.28)`,"--SmartThemeBlurTintColor":`#1e2034`,"--SmartThemeChatTintColor":`#151725`,"--SmartThemeUserMesBlurTintColor":`#252742`,"--SmartThemeBotMesBlurTintColor":`#1b1d30`,"--black30a":`rgba(6, 7, 14, 0.26)`,"--black50a":`rgba(6, 7, 14, 0.42)`,"--black70a":`rgba(6, 7, 14, 0.58)`,"--black90a":`rgba(6, 7, 14, 0.76)`,"--grey10":`#252740`,"--grey30":`#35395a`,"--grey30a":`rgba(56, 214, 255, 0.16)`,"--grey50":`#6f77a0`,"--grey70":`#a8b0d4`,"--grey7070a":`rgba(56, 214, 255, 0.22)`,"--white20a":`rgba(244, 246, 255, 0.08)`,"--white30a":`rgba(244, 246, 255, 0.14)`,"--white50a":`rgba(244, 246, 255, 0.5)`};function uS(e){return e9(e===`neon`?{name:`BetterTavern - 霓虹漫`,commentTitle:`霓虹夜街分镜`,colorScheme:`dark`,rev:`anime-neon-1`,ril:{paper:`#151725`,paperSoft:`#1b1d30`,paperDeep:`#10121d`,ink:`#f4f6ff`,inkSoft:`#b2b8d6`,inkFaint:`rgba(56, 214, 255, 0.2)`,navy:`#ff4f9a`,navyFaint:`rgba(255, 79, 154, 0.12)`,apricot:`#38d6ff`,apricotFaint:`rgba(56, 214, 255, 0.12)`,rule:`rgba(56, 214, 255, 0.16)`,noteBg:`rgba(30, 32, 52, 0.95)`,noteShadow:`3px 3px 0 rgba(255, 79, 154, 0.24)`},rd:{surface:`rgba(22, 24, 39, 0.95)`,hover:`rgba(255, 79, 154, 0.14)`,fg:`#f4f6ff`,fgMuted:`#b2b8d6`,border:`rgba(56, 214, 255, 0.3)`,accent:`#ff77b3`,accentBg:`rgba(255, 79, 154, 0.2)`,accentBorder:`#ff4f9a`,shadow:`3px 3px 0 rgba(255, 79, 154, 0.28)`},scrollbarColor:`#6972a0`,chatBg:`rgba(21, 23, 37, 0.96)`,avatarShadow:`2px 2px 0 #ff4f9a`,mesBlockShadow:`0 1px 3px rgba(6, 7, 14, 0.24)`,dashFillHex:`#ff4f9a`,dashFillOpacity:`0.6`,blockquoteNestedBg:`rgba(56, 214, 255, 0.08)`,blockquoteNestedBorder:`#38d6ff`,linkUnderlineColor:`rgba(56, 214, 255, 0.5)`,codeBg:`rgba(244, 246, 255, 0.07)`,codeBorder:`rgba(56, 214, 255, 0.2)`,preBg:`rgba(14, 15, 24, 0.92)`,preBorder:`rgba(56, 214, 255, 0.24)`,hljs:{comment:`#7c84ab`,keyword:`#ff4f9a`,string:`#7df5b8`,number:`#ffd159`,title:`#38d6ff`,type:`#b894ff`,variable:`#f4f6ff`,deletion:`#ff5b6e`},thBg:`rgba(255, 79, 154, 0.16)`,selectionBg:`rgba(255, 79, 154, 0.34)`,reasoningHeaderBg:`rgba(56, 214, 255, 0.14)`,reasoningBodyBg:`rgba(56, 214, 255, 0.07)`,sendFormBg:`rgba(16, 18, 30, 0.97)`,sendFormShadow:`0 -2px 0 rgba(56, 214, 255, 0.24)`,textareaBg:`rgba(244, 246, 255, 0.06)`,textareaBorder:`rgba(56, 214, 255, 0.26)`,textareaPlaceholder:`rgba(178, 184, 214, 0.42)`,qrBtnBg:`rgba(30, 32, 52, 0.94)`,nativeColors:{mainText:`rgba(244, 246, 255, 1)`,italicsText:`rgba(255, 79, 154, 1)`,underlineText:`rgba(56, 214, 255, 1)`,quoteText:`rgba(255, 119, 179, 1)`,blurTint:`rgba(22, 24, 39, 0.96)`,chatTint:`rgba(21, 23, 37, 0.96)`,userMesBlurTint:`rgba(37, 39, 66, 0.94)`,botMesBlurTint:`rgba(27, 29, 48, 0.94)`,border:`rgba(56, 214, 255, 0.26)`}}:{name:`BetterTavern - 青空漫`,commentTitle:`青空少年漫分镜`,colorScheme:`light`,rev:`anime-cyan-1`,ril:{paper:`#f6f9fe`,paperSoft:`#edf3fc`,paperDeep:`#e2ecfa`,ink:`#141c2e`,inkSoft:`#3b4b6b`,inkFaint:`rgba(20, 28, 46, 0.18)`,navy:`#0088ff`,navyFaint:`rgba(0, 136, 255, 0.1)`,apricot:`#ff3d7f`,apricotFaint:`rgba(255, 61, 127, 0.1)`,rule:`rgba(20, 28, 46, 0.14)`,noteBg:`rgba(255, 255, 255, 0.96)`,noteShadow:`3px 3px 0 rgba(20, 28, 46, 0.12)`},rd:{surface:`rgba(237, 243, 252, 0.96)`,hover:`rgba(0, 136, 255, 0.12)`,fg:`#141c2e`,fgMuted:`#3b4b6b`,border:`rgba(20, 28, 46, 0.28)`,accent:`#006bd6`,accentBg:`rgba(0, 136, 255, 0.14)`,accentBorder:`#0088ff`,shadow:`3px 3px 0 rgba(20, 28, 46, 0.14)`},scrollbarColor:`#7a90b8`,chatBg:`rgba(246, 249, 254, 0.97)`,avatarShadow:`2px 2px 0 #141c2e`,mesBlockShadow:`0 1px 2px rgba(20, 28, 46, 0.08)`,dashFillHex:`#0088ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(0, 136, 255, 0.06)`,blockquoteNestedBorder:`#0088ff`,linkUnderlineColor:`rgba(0, 136, 255, 0.45)`,codeBg:`rgba(20, 28, 46, 0.06)`,codeBorder:`rgba(20, 28, 46, 0.18)`,preBg:`rgba(237, 243, 252, 0.9)`,preBorder:`rgba(20, 28, 46, 0.2)`,hljs:{comment:`#697a9c`,keyword:`#0088ff`,string:`#0e8f65`,number:`#ff3d7f`,title:`#005bb5`,type:`#6f42c1`,variable:`#141c2e`,deletion:`#e62e6b`},thBg:`rgba(0, 136, 255, 0.12)`,selectionBg:`rgba(0, 136, 255, 0.22)`,reasoningHeaderBg:`rgba(0, 136, 255, 0.11)`,reasoningBodyBg:`rgba(0, 136, 255, 0.05)`,sendFormBg:`rgba(237, 243, 252, 0.98)`,sendFormShadow:`0 -2px 0 rgba(20, 28, 46, 0.14)`,textareaBg:`#ffffff`,textareaBorder:`rgba(20, 28, 46, 0.24)`,textareaPlaceholder:`rgba(59, 75, 107, 0.45)`,qrBtnBg:`#ffffff`,nativeColors:{mainText:`rgba(20, 28, 46, 1)`,italicsText:`rgba(0, 136, 255, 1)`,underlineText:`rgba(255, 61, 127, 1)`,quoteText:`rgba(0, 107, 214, 1)`,blurTint:`rgba(237, 243, 252, 0.96)`,chatTint:`rgba(246, 249, 254, 0.97)`,userMesBlurTint:`rgba(237, 243, 252, 0.95)`,botMesBlurTint:`rgba(255, 255, 255, 0.95)`,border:`rgba(20, 28, 46, 0.22)`}})}var dS={id:`anime`,label:`动漫 Pop`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-bolt`,category:`pop`,surfaceStyle:`comic`,iconSet:`pop`,description:`明快漫画分镜风格，提供青空与霓虹双配色，支持同步聊天页`,optionsTitle:`动漫 Pop 定制`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`9px`,cardBorder:`2px solid var(--sh-line-strong)`,cardShadow:`3px 3px 0 var(--sh-line)`},variants:[{id:`cyan`,label:`青空漫`,swatch:`#f3f7fd`,defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},{id:`neon`,label:`霓虹漫`,swatch:`#151725`,defaultFx:`sparkles`,preview:{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星闪`},{id:`snow`,label:`流光`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/anime/shell.css`,defaultOptions:{variant:`cyan`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`neon`?`neon`:`cyan`,fx:e?.fx===`snow`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`anime-1`,getLabel(e){return e?.variant===`neon`?`霓虹漫`:`青空漫`},getPreview(e){return e?.variant===`neon`?{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},getBootBg(e){return e?.variant===`neon`?`#151725`:`#f6f9fe`},resolveTokens(e){return e?.variant===`neon`?{tone:`dark`,vars:cS,nativeOverrides:lS}:{tone:`light`,vars:oS,nativeOverrides:sS}},buildNativeTheme(e){return uS(e?.variant===`neon`?`neon`:`cyan`)}},fS=new Map,pS=new Set;function mS(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({...r,id:e,label:String(r.label??e).trim()||e}))}return t}function hS(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(typeof r==`string`){let e=r.trim();if(!e||n.has(e))continue;n.add(e),t.push({id:e,label:e});continue}if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({id:e,label:String(r.label??e).trim()||e,hint:r.hint?String(r.hint):``}))}return t}function gS(e){if(!e||typeof e!=`object`)return null;let t=String(e.id??``).trim();if(!t||!/^[a-z0-9_-]+$/i.test(t))return null;let n=String(e.label??t).trim()||t,r={shell:!!e.capabilities?.shell,reader:!!e.capabilities?.reader,nativeSync:!!(e.capabilities?.nativeSync??e.capabilities?.reader)},i=mS(e.variants),a=hS(e.fxPresets),o=e.defaultOptions&&typeof e.defaultOptions==`object`?{...e.defaultOptions}:{};i.length>0&&!o.variant&&(o.variant=i[0].id);let s=typeof e.defaultFx==`string`&&e.defaultFx.trim()?e.defaultFx.trim():`none`;return a.length>0&&o.fx===void 0&&(o.fx=s),{...e,id:t,label:n,badge:String(e.badge??``).trim(),locked:!!e.locked,lockedReason:String(e.lockedReason??`该主题尚未完成，敬请期待`).trim()||`该主题尚未完成，敬请期待`,icon:String(e.icon??`fa-solid fa-palette`),description:String(e.description??``),category:String(e.category??`custom`),inTopbarCycle:!e.locked&&e.inTopbarCycle!==!1,surfaceStyle:String(e.surfaceStyle??`default`),iconSet:String(e.iconSet??`default`),variants:i,fxPresets:a,defaultFx:s,shelfLayout:e.shelfLayout&&typeof e.shelfLayout==`object`?{...e.shelfLayout}:null,preview:e.preview&&typeof e.preview==`object`?{...e.preview}:null,capabilities:r,defaultOptions:o,controls:Array.isArray(e.controls)?e.controls:[]}}function _S(){for(let e of[...pS])try{e()}catch{}}function vS(e,{replace:t=!0}={}){let n=gS(e);return n?!t&&fS.has(n.id)?!1:(fS.set(n.id,n),_S(),!0):(console.warn(`[BetterTavern UI] 无效的皮肤描述符，已忽略:`,e),!1)}function yS(e){return!e||e===`theme`||!fS.has(e)?!1:(fS.delete(e),_S(),!0)}function bS(){return[...fS.values()]}function xS(e,{includeLocked:t=!1}={}){let n=String(e??``),r=fS.get(n);return r&&(t||!r.locked)?r:fS.get(`theme`)??[...fS.values()].find(e=>!e.locked)??[...fS.values()][0]??null}function SS(){let e=new Set([`BetterTavern UI`]);for(let t of fS.values())if(t.capabilities?.reader&&(t.nativeThemeName&&e.add(t.nativeThemeName),Array.isArray(t.nativeThemeNames)))for(let n of t.nativeThemeNames)n&&e.add(String(n));return e}function CS(e){let t=String(e??``).trim();if(!t)return null;for(let e of fS.values())if(e.capabilities?.reader){if(typeof e.matchNativeThemeOptions==`function`){let n=e.matchNativeThemeOptions(t);if(n)return{skin:e,optionsPatch:n}}if(e.nativeThemeName===t||Array.isArray(e.nativeThemeNames)&&e.nativeThemeNames.includes(t))return{skin:e,optionsPatch:null}}return null}function wS(e,t=null){let n=e?.defaultOptions??{},r={...n};if(t&&typeof t==`object`&&!Array.isArray(t)){for(let[e,i]of Object.entries(t))if(Object.hasOwn(n,e)){let t=n[e];if(typeof t==`boolean`)r[e]=!!i;else if(typeof t==`number`){let t=Number(i);Number.isFinite(t)&&(r[e]=t)}else typeof t==`string`&&typeof i==`string`&&i.length>0&&(r[e]=i)}}return typeof e?.normalizeOptions==`function`?e.normalizeOptions(r,t):r}function TS(e,t={}){let n=Array.isArray(e?.variants)?e.variants:[];if(!n.length)return null;let r=String(t?.variant??e?.defaultOptions?.variant??n[0]?.id??``).trim();return n.find(e=>e.id===r)||n[0]||null}function ES(e,t={},n=null){let r=Array.isArray(e?.fxPresets)?e.fxPresets:[];if(!r.length)return`none`;let i=new Set(r.map(e=>e.id)),a=String(t?.fx??``).trim();if(a&&i.has(a))return a;let o=String(n?.defaultFx??``).trim();if(o&&i.has(o))return o;let s=String(e?.defaultFx??``).trim();return s&&i.has(s)?s:`none`}function eC(e,t={}){if(!e)return{options:{},variant:null,fxPreset:`none`,label:`跟随主题`,icon:`fa-solid fa-palette`,surfaceStyle:`default`,iconSet:`default`,shelfLayout:{},preview:{}};let n=wS(e,t),r=TS(e,n);return{options:n,variant:r,fxPreset:ES(e,n,r),label:typeof e.getLabel==`function`?e.getLabel(n,r):r?.label?`${e.label} · ${r.label}`:e.label,icon:typeof e.getIcon==`function`?e.getIcon(n,r):r?.icon||e.icon||`fa-solid fa-palette`,surfaceStyle:String(n.surfaceStyle||r?.surfaceStyle||e.surfaceStyle||`default`),iconSet:String(n.iconSet||r?.iconSet||e.iconSet||`default`),shelfLayout:{...e.shelfLayout||{},...r?.shelfLayout||{}},preview:{...e.preview||{},...r?.preview||{}}}}vS(c7),vS(E7),vS(E9),vS(d9),vS(aS),vS(dS);var tC=`input, textarea, select, [contenteditable="true"], .neo-range-slider, .st-col-resizer, .st-pc-frame, .st-phone-frame, .st-mob-chips, .st-ws-mob-tabs, .st-ws-mrail, .st-wi-mob-chips, .st-wi-hub-tools, .st-cbar-left, .st-d-tabs, .st-wi-ed-banner`,nC=`input, textarea, select, [contenteditable="true"], .neo-range-slider`;function rC(e,t){let n=u(e)?e:null;for(;n&&n!==t&&n!==document.body;){if(n.scrollWidth>n.clientWidth+2){let e=getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`)return!0}n=n.parentElement}return!1}function iC(e,{maxWidth:t=768,isOpen:n,canOpen:r=()=>!0,canClose:i=()=>!0,onOpen:a,onClose:o,extraExcludeSelector:s=``}={}){if(!e||typeof n!=`function`)return()=>{};let c=!1,l=``,d=!1,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=s?`${tC}, ${s}`:tC,b=()=>{c=!1,l=``,f=!1},x=(a,o,s,f)=>{if(b(),window.innerWidth>t)return!1;let v=!!n();if(v?!i():!r())return!1;let x=u(o)?o:null;if(x){if(v){if(x.closest(nC))return!1}else if(x.closest(y)||rC(x,e))return!1}return c=!0,l=a,d=v,p=s,m=f,h=s,g=f,_=performance.now(),!0},S=(e,t)=>{h=e,g=t;let n=h-p,r=g-m;if(!f){let e=Math.abs(n),t=Math.abs(r);if(e<14&&t<14)return;if(t*1.35>=e||!d&&n<0||d&&n>0){b();return}f=!0}},C=()=>{if(!c||!f){b();return}let e=h-p,s=g-m,l=Math.max(1,performance.now()-_),u=Math.abs(e),v=Math.abs(s),y=u/l,x=d;b(),window.innerWidth>t||l>700||(x?e<0&&(u>=48||u>=32&&y>=.32)&&u>=v*1.35&&v<=72&&n()&&i()&&o?.():e>0&&(u>=56||u>=36&&y>=.36)&&u>=v*1.5&&v<=64&&!n()&&r()&&a?.())},w=e=>{if(v=performance.now(),!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];x(`touch`,e.target,t.clientX,t.clientY)},T=e=>{if(!c||l!==`touch`)return;if(!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];S(t.clientX,t.clientY)},E=()=>{l===`touch`&&C()},D=e=>{e.button===0&&(performance.now()-v<700||(document.documentElement?.classList.contains(`__tt-touch-active`)||(navigator.maxTouchPoints||0)>1||window.matchMedia?.(`(pointer: coarse)`)?.matches)&&x(`mouse`,e.target,e.clientX,e.clientY))},O=e=>{c&&l===`mouse`&&(e.buttons&1?S(e.clientX,e.clientY):C())},k=()=>{l===`mouse`&&C()};return e.addEventListener(`touchstart`,w,{passive:!0}),e.addEventListener(`touchmove`,T,{passive:!0}),e.addEventListener(`touchend`,E,{passive:!0}),e.addEventListener(`touchcancel`,b,{passive:!0}),e.addEventListener(`mousedown`,D,{passive:!0}),window.addEventListener(`mousemove`,O,{passive:!0}),window.addEventListener(`mouseup`,k,{passive:!0}),window.addEventListener(`blur`,b),()=>{b(),e.removeEventListener(`touchstart`,w),e.removeEventListener(`touchmove`,T),e.removeEventListener(`touchend`,E),e.removeEventListener(`touchcancel`,b),e.removeEventListener(`mousedown`,D),window.removeEventListener(`mousemove`,O),window.removeEventListener(`mouseup`,k),window.removeEventListener(`blur`,b)}}var aC=`st-shelf`,oC=`st-tag-manager`,sC=`st-batch-tag-modal`,cC=`st-batch-del-modal`,lC=`st-batch-lore-modal`,uC=150,dC=48,fC=5,pC=8,mC=6500,hC=32,gC=36,_C=12,vC=4,yC=600,bC=420,xC=8,SC=768,CC=`better-tavern-ui:mob-shelf-folded:v1`,wC=`better-tavern-ui:mob-chips-collapsed:v1`,TC=20,EC=24,ew=220,tw=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],nw=[{id:`recent`,label:`最近聊天`},{id:`name_asc`,label:`A - Z`},{id:`name_desc`,label:`Z - A`},{id:`newest`,label:`最新创建`},{id:`oldest`,label:`最旧创建`},{id:`fav`,label:`收藏夹优先`},{id:`most_chats`,label:`最多聊天`},{id:`least_chats`,label:`最少聊天`},{id:`most_tokens`,label:`最多词符`},{id:`least_tokens`,label:`最少词符`},{id:`random`,label:`随机排序`},{id:`play`,label:`游玩时长`},{id:`words`,label:`聊天字数`}],J={mounted:!1,els:null,tagMgrEl:null,batchTagEl:null,batchDelEl:null,batchLoreEl:null,filter:`all`,onlyFav:!1,selectedFilterTags:new Set,tagFilterMode:`and`,query:``,sort:N().shelfSort||`recent`,randomRanks:new Map,openMenu:null,enteringRead:!1,cachedSnap:null,lastVisibleRows:[],lastVisibleAvatars:[],hasVisibleWorldSlot:!1,hiddenSummary:{count:0,tags:[],hasQuery:!1},hiddenJumpTimer:0,searchFilterTimer:0,resizeRafId:0,unsubUpdater:null,onWindowResizeHandler:null,onCacheClearedHandler:null,unbindSwipe:null,draggingCharAvatars:[],draggingTagIds:[],charSelectMode:!1,selectedCharAvatars:new Set,lastSelectedCharAvatar:null,suppressCardClickUntil:0,tagSelectMode:!1,selectedTagIds:new Set,lastSelectedTagId:null,tagBatchColorOpen:!1,suppressTagClickUntil:0,tagMgrOpen:!1,tagMgrQuery:``,tagMgrSelected:new Set,tagMgrColorId:null,batchTagOpen:!1,batchTagQuery:``,batchTagChanges:new Map,batchDelOpen:!1,batchDelBusy:!1,batchDelAvatars:[],batchDelWorlds:[],batchLoreOpen:!1,batchLoreBusy:!1,batchLoreScanning:!1,batchLoreScanSeq:0,batchLoreCancel:!1,batchLoreScope:`all`,batchLoreQuery:``,batchLoreRenderLimit:120,batchLoreIncludeDangling:!0,batchLoreItems:[],batchLoreBookCache:new Map,batchLoreSelected:new Set,batchLoreSkippedBound:0,batchLoreDanglingCount:0,batchLoreTotalScanned:0,batchLoreSourceAvatars:null,onSkinCycle:null,onOpenWorldInfo:null,onOpenBatchImport:null,onOpenNativeChars:null};function Y(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function rw(...e){console.log(`%c[BetterTavern UI / 书架]`,`color:#4f8cff`,...e)}function iw(){let e=m()?.characters;return Array.isArray(e)?e:[]}function aw(){let e=m()?.characterId;if(e==null||e===``)return-1;let t=Number(e);return Number.isFinite(t)?t:-1}function ow(){let e=m();if(!e)return;let t=aw(),n=t>=0?e.characters?.[t]:null;n?.avatar&&(no(),va(),aa({avatar:n.avatar,name:n.name,chat:String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``)}))}var sw=null;function cw(e=m()){return e?aw()>=0||e.groupId||document.getElementById(`chat`)?.getAttribute(`data-tt-chat-surface`)===`bounded`?!0:!document.querySelector(`#chat > .welcomePanel`)&&Array.isArray(e.chat)&&e.chat.length>0:!1}async function lw({alreadyCaptured:e=!1}={}){if(sw)return sw;let t=m();if(!t||(e||ow(),!cw(t)))return!0;let n=(async()=>{document.body.classList.add(`st-shelf-exiting`);try{try{let e=await a(()=>import(`/script.js`),[],import.meta.url);if(typeof e.closeCurrentChat==`function`)return await e.closeCurrentChat()!==!1}catch(e){rw(`调用 closeCurrentChat 失败，尝试兜底按钮:`,e)}let e=document.getElementById(`option_close_chat`);return e instanceof HTMLElement&&e.click(),!0}finally{document.body.classList.remove(`st-shelf-exiting`)}})();sw=n;try{return await n}finally{sw===n&&(sw=null)}}function uw(e){return window.innerWidth<=768?e.cardWidthMobile:e.cardWidthDesktop}function dw(e){let t=!!e;J.els?.shelf?.classList.toggle(`is-side-open`,t),t&&x6(!1)}var fw=new WeakMap;function pw(e){let t=Number(e?.date_added);if(Number.isFinite(t)&&t>0)return t;let n=e?.create_date;if(typeof n==`number`&&Number.isFinite(n))return n;if(typeof n==`string`&&n.trim()){let e=n.match(/(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s/);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),Number(e[4]),Number(e[5]),Number(e[6])).getTime();let t=Date.parse(n);if(Number.isFinite(t))return t}return 0}function mw(e){let t=String(e.name??``),n=String(e?.data?.creator??e?.creator??``),r=String(e?.data?.extensions?.world??``),i=e?.date_added,a=e?.create_date,o=fw.get(e);if(o&&o.nameStr===t&&o.creator===n&&o.world===r&&o.dateAdded===i&&o.createDate===a)return o;let s={nameStr:t,creator:n,world:r,dateAdded:i,createDate:a,createTs:pw(e),baseHay:[t,n,r].filter(Boolean).join(`
`).toLowerCase()};return fw.set(e,s),s}function hw(){J.cachedSnap=null}function gw(e=m()){let t=Array.isArray(e?.characters)?e.characters:[],n=Array.isArray(e?.tags)?e.tags:[],r=e?.tagMap&&typeof e.tagMap==`object`?e.tagMap:null,i=w(e),a=new Map;for(let e=0;e<n.length;e++){let t=n[e];if(!t?.name||a.has(t.name))continue;let r=t.sort_order,i=r==null||r===``?999999:Number.isFinite(Number(r))?Number(r):999999;a.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:i})}let o=[],s=new Map,c=0,l=0;for(let e=0;e<t.length;e++){let n=t[e];if(!n)continue;let u=String(n.avatar??``),d=C(n),f=Number(n.date_last_chat)||0;d&&(c+=1),f>0&&(l+=1);let p=mw(n),m=[],h=u&&r?r[u]:null,g=``;if(Array.isArray(h)&&h.length>0){let e=h.length>1?new Set:null;for(let t=0;t<h.length;t++){let n=h[t];if(e){if(e.has(n))continue;e.add(n)}let r=i.get(n);if(!r?.name)continue;let o={id:r.id,name:r.name,color:r.color||``};m.push(o),g+=g?`
${r.name}`:r.name;let s=a.get(r.name);s?(s.count+=1,!s.color&&r.color&&(s.color=r.color)):a.set(r.name,{id:r.id,name:r.name,color:r.color||``,count:1,sortOrder:999999})}}let _=g?p.baseHay?`${p.baseHay}
${g.toLowerCase()}`:g.toLowerCase():p.baseHay,v={ch:n,idx:e,avatar:u,nameStr:p.nameStr,creator:p.creator,world:p.world,hasWorld:!!p.world,fav:d,lastChatTs:f,createTs:p.createTs,chatSize:Number(n.chat_size)||0,dataSize:Number(n.data_size)||0,tags:m,stats:Ca(u),searchHaystack:_};o.push(v),u&&s.set(u,v)}let u=[...a.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name)),d={charsRef:t,charsLen:t.length,tagsRef:n,tagsLen:n.length,totalCount:t.length,favCount:c,recentCount:l,items:o,byAvatar:s,tagById:i,tagList:u};return J.cachedSnap=d,d}function _w(){let e=m(),t=e?.characters,n=e?.tags;return J.cachedSnap&&J.cachedSnap.charsRef===t&&J.cachedSnap.charsLen===(Array.isArray(t)?t.length:0)&&J.cachedSnap.tagsRef===n&&J.cachedSnap.tagsLen===(Array.isArray(n)?n.length:0)?J.cachedSnap:gw(e)}function vw(e){let t=String(e??``);return J.randomRanks.has(t)||J.randomRanks.set(t,Math.random()),J.randomRanks.get(t)}function yw(e,t){if(e.length<t.length)return!1;for(let n=0;n<t.length;n++){let r=t[n],i=!1;for(let t=0;t<e.length;t++)if(e[t].name===r){i=!0;break}if(!i)return!1}return!0}function bw(e,t){for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<e.length;t++)if(e[t].name===r)return!0}return!1}function xw(e=N()){return new Set(Array.isArray(e?.hiddenTags)?e.hiddenTags:[])}function Sw(e,t,n=J.selectedFilterTags){if(!t||t.size===0||!e?.tags?.length)return!1;let r=!1;for(let i=0;i<e.tags.length;i++){let a=e.tags[i].name;if(t.has(a)){if(n&&n.has(a))return!1;r=!0}}return r}function Cw(e,t=null){if(!e)return;let n=er(`hiddenTags`),r=n.includes(e),i=t===null?!r:!!t;if(i===r)return;nr(`hiddenTags`,i?[...n,e]:n.filter(t=>t!==e));let a=e.replace(/\u200B/g,``);Y(`info`,i?`已在首页隐藏标签「${a}」`:`已取消隐藏标签「${a}」`),J.tagMgrOpen&&xO()}function ww(e){if(!Array.isArray(e)||e.length===0)return``;let t=e.map(e=>e.name.replace(/\u200B/g,``));return t.length===1?`「${t[0]}」`:t.length===2?`「${t[0]}」「${t[1]}」`:`「${t[0]}」「${t[1]}」等 ${t.length} 个标签`}function Tw(){let e=J.els;if(!e)return;let t=window.innerWidth<=SC;t&&dw(!0);let n=()=>{let t=e.sideScroll?.querySelector(`.st-col-hidden-tags`)||e.sideScroll?.querySelector(`.st-col-tags-zone`);t&&(t.scrollIntoView?.({behavior:`smooth`,block:`nearest`}),t.classList.remove(`is-jump-highlight`),t.offsetWidth,t.classList.add(`is-jump-highlight`),window.clearTimeout(J.hiddenJumpTimer),J.hiddenJumpTimer=window.setTimeout(()=>{t.classList.remove(`is-jump-highlight`)},1600))};t?window.setTimeout(n,120):requestAnimationFrame(n)}function Ew(e=_w()){let t=J.query.trim().toLowerCase(),n=J.selectedFilterTags.size>0?[...J.selectedFilterTags]:null,r=J.tagFilterMode===`or`,i=J.onlyFav,a=J.filter===`recent`,o=xw(),s=e.items,c=[],l=0,u=new Map;for(let e=0;e<s.length;e++){let d=s[e];if((!i||d.fav)&&(!a||d.lastChatTs>0)&&(!n||d.tags.length!==0&&(r?bw(d.tags,n):yw(d.tags,n)))&&(!t||d.searchHaystack.includes(t))){if(o.size>0&&Sw(d,o,J.selectedFilterTags)){l+=1;for(let e=0;e<d.tags.length;e++){let t=d.tags[e];if(!o.has(t.name))continue;let n=u.get(t.name);n?n.count+=1:u.set(t.name,{count:1,color:t.color||``})}}else c.push(d)}}let d=[...u.entries()].map(([e,t])=>({name:e,count:t.count,color:t.color})).sort((e,t)=>t.count-e.count||S.compare(e.name,t.name));J.hiddenSummary={count:l,tags:d,hasQuery:!!t};let f=(e,t)=>S.compare(e.nameStr,t.nameStr),p=(e,t)=>S.compare(t.nameStr,e.nameStr),m=(e,t)=>t.lastChatTs-e.lastChatTs,h=(e,t)=>t.createTs-e.createTs,g=(e,t)=>e.createTs-t.createTs,_=(e,t)=>t.chatSize-e.chatSize,v=(e,t)=>e.chatSize-t.chatSize,y=(e,t)=>t.dataSize-e.dataSize,b=(e,t)=>e.dataSize-t.dataSize,x=(e,t)=>(t.stats?.playSeconds||0)-(e.stats?.playSeconds||0),C=(e,t)=>(t.stats?.totalChars||0)-(e.stats?.totalChars||0);switch(J.sort){case`name_asc`:case`name`:c.sort(f);break;case`name_desc`:c.sort(p);break;case`newest`:case`added`:c.sort((e,t)=>h(e,t)||f(e,t));break;case`oldest`:c.sort((e,t)=>g(e,t)||f(e,t));break;case`fav`:c.sort((e,t)=>Number(t.fav)-Number(e.fav)||m(e,t)||f(e,t));break;case`most_chats`:c.sort((e,t)=>_(e,t)||f(e,t));break;case`least_chats`:c.sort((e,t)=>v(e,t)||f(e,t));break;case`most_tokens`:c.sort((e,t)=>y(e,t)||f(e,t));break;case`least_tokens`:c.sort((e,t)=>b(e,t)||f(e,t));break;case`random`:c.sort((e,t)=>vw(e.avatar)-vw(t.avatar));break;case`play`:c.sort((e,t)=>x(e,t)||m(e,t)||f(e,t));break;case`words`:c.sort((e,t)=>C(e,t)||m(e,t)||f(e,t));break;default:c.sort((e,t)=>m(e,t)||f(e,t))}return c}function eT(){let e=iw(),t=aw();if(t>=0&&e[t])return{idx:t,ch:e[t],chat:null};let n=oa();if(!n?.avatar)return null;let r=e.findIndex(e=>e?.avatar===n.avatar);return r<0?null:{idx:r,ch:e[r],chat:n.chat||null}}function tT(){let e=J.els;if(!e)return;let t=eT();t?(e.resumeBtn.hidden=!1,e.resumeBtn.dataset.resumeIdx=String(t.idx),e.resumeBtn.dataset.resumeChat=t.chat??``,e.resumeImg.src=b(t.ch),e.resumeName.textContent=t.ch.name??`上次阅读`):e.resumeBtn.hidden=!0;let{skin:n,skinScope:r,skinOptions:i}=N(),a=xS(n),o=wS(a,i?.[a?.id]),s=typeof a?.getLabel==`function`?a.getLabel(o):a?.label||`跟随主题`,c=typeof a?.getIcon==`function`?a.getIcon(o):a?.icon||`fa-solid fa-palette`,l=a?.capabilities?.reader?r===`shell`?` · 仅书架`:` · 全部界面`:``;e.skinBtn.title=`当前外观：${s}${l}（点击切换）`,e.skinBtn.innerHTML=`<i class="${c}"></i>`,e.searchClear.hidden=!J.query}function nT(e=_w()){let t=[];for(let n of[...J.selectedCharAvatars]){let r=e.byAvatar.get(n);r?.ch?t.push(r.ch):J.selectedCharAvatars.delete(n)}return t}function rT(){let e=Array.isArray(m()?.tags)?m().tags:[],t=new Set,n=[];for(let r of e)r?.id&&(t.add(r.id),J.selectedTagIds.has(r.id)&&n.push(r));for(let e of[...J.selectedTagIds])t.has(e)||J.selectedTagIds.delete(e);return n}function iT(e=_w()){let t=J.els;if(!t)return;let n=xw(),r=e.totalCount,i=e.favCount,a=e.recentCount;if(n.size>0){a=i=r=0;for(let t=0;t<e.items.length;t++){let o=e.items[t];Sw(o,n,null)||(r+=1,o.fav&&(i+=1),o.lastChatTs>0&&(a+=1))}}let o=e.tagList,s=[],l=[];for(let e of o)n.has(e.name)?l.push(e):s.push(e);rT(),t.shelf.classList.toggle(`is-tag-selecting`,J.tagSelectMode);let u=J.draggingCharAvatars.length,d=u>1?`+ 收藏 ${u} 张`:`+ 收藏`,f=u>1?`+ 添加 ${u} 张`:`+ 添加`,p=J.filter===`all`&&!J.onlyFav&&J.selectedFilterTags.size===0,m=`
        <div class="st-col-group">
            <button type="button" class="st-shelf-item${p?` is-active`:``}" data-filter="all">
                <span class="st-shelf-item-name">角色卡</span>
                <span class="st-shelf-item-count">${r}</span>
            </button>
            <button type="button" class="st-shelf-item${J.onlyFav?` is-active`:``}" data-filter="fav" data-drop-fav="1" title="仅看收藏">
                <i class="fa-solid fa-star st-shelf-item-ico is-star"></i>
                <span class="st-shelf-item-name">我的收藏</span>
                <span class="st-shelf-drop-badge">${d}</span>
                <span class="st-shelf-item-count">${i}</span>
            </button>
            <button type="button" class="st-shelf-item${J.filter===`recent`?` is-active`:``}" data-filter="recent">
                <i class="fa-regular fa-clock st-shelf-item-ico"></i>
                <span class="st-shelf-item-name">最近阅读</span>
                <span class="st-shelf-item-count">${a}</span>
            </button>
        </div>`;m+=`
        <div class="st-col-tags-zone">
            <div class="st-col-label-row">
                <span class="st-col-label">${J.tagSelectMode?`已选 ${J.selectedTagIds.size}`:`标签`}</span>
                <div class="st-col-tag-ops">
                    <button type="button" class="st-col-add st-col-select-btn${J.tagSelectMode?` is-active`:``}" data-act="toggle-tag-select" title="${J.tagSelectMode?`退出标签多选`:`多选标签`}">
                        <i class="fa-regular fa-square-check"></i><span>${J.tagSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-col-add" data-act="create-tag" data-drop-create-tag="1" title="新建标签">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                    <button type="button" class="st-col-add st-col-manage" data-act="manage-tags" title="管理标签">
                        <i class="fa-solid fa-sliders"></i><span>管理</span>
                    </button>
                </div>
            </div>
            <div class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> ${u>1?`拖到下方标签，为 ${u} 张角色卡添加标签`:`拖到下方标签或「新建」添加标签`}</div>`;let h=(e,t)=>{let n=J.selectedFilterTags.has(e.name),r=ie(e.name),i=J.tagSelectMode&&J.selectedTagIds.has(e.id),a=e.name.replace(/\u200B/g,``),o=t?`点击单独显示「${a}」（已在首页隐藏）`:r?`自动备份标签（不可删除）`:a;return`
            <div class="st-shelf-item st-shelf-tag-item${n?` is-active`:``}${i?` is-tag-selected`:``}${r?` is-protected`:``}${t?` is-hidden-tag`:``}" role="button" tabindex="0" draggable="true" data-tag="${c(e.name)}" data-tag-id="${c(e.id)}" data-drop-tag="${c(e.name)}" data-drop-tag-order="${c(e.id)}" title="${c(o)}">
                <span class="st-sel-chk st-tag-sel-chk${i?` is-checked`:``}" aria-hidden="true">${i?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                <span class="st-shelf-item-name">${c(e.name)}</span>
                <span class="st-shelf-drop-badge">${f}</span>
                <span class="st-shelf-item-count">${e.count}</span>
            </div>`};if(s.length>0?m+=`<div class="st-col-group">${s.map(e=>h(e,!1)).join(``)}</div>`:l.length===0&&(m+=`
            <button type="button" class="st-col-drop-empty" data-act="create-tag" data-drop-create-tag="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有标签，点击新建或拖入角色卡创建</span>
            </button>`),l.length>0&&(m+=`
            <div class="st-col-hidden-tags">
                <div class="st-col-hidden-head">
                    <span class="st-col-hidden-lab">
                        <i class="fa-regular fa-eye-slash" aria-hidden="true"></i>
                        <span>已隐藏（${l.length}）</span>
                    </span>
                    <button type="button" class="st-col-hidden-all" data-act="manage-tags" title="在标签管理中取消隐藏">取消隐藏</button>
                </div>
                <div class="st-col-group">${l.map(e=>h(e,!0)).join(``)}</div>
            </div>`),m+=`</div>`,t.sideScroll.innerHTML=m,t.mobChips){let e=o.filter(e=>!n.has(e.name)||J.selectedFilterTags.has(e.name)),s=[`<button type="button" class="st-mchip${p?` is-active`:``}" data-filter="all">全部 (${r})</button>`,`<button type="button" class="st-mchip${J.onlyFav?` is-active`:``}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${i})</button>`,`<button type="button" class="st-mchip${J.filter===`recent`?` is-active`:``}" data-filter="recent">最近 (${a})</button>`,...e.slice(0,12).map(e=>`<button type="button" class="st-mchip${J.selectedFilterTags.has(e.name)?` is-active`:``}" data-tag="${c(e.name)}">${e.color?`<span class="st-tag-dot" style="background:${c(e.color)}"></span>`:``}${c(e.name)}</button>`)];t.mobChips.innerHTML=s.join(``)}aT(o),pT({relayoutVirtual:!0})}function aT(e=_w().tagList){let t=J.els?.tagBatchBar;if(!t)return;let n=J.tagSelectMode||J.draggingTagIds.length>0;if(t.hidden=!n,!n)return;let r=J.selectedTagIds.size,i=e.length>0&&e.every(e=>J.selectedTagIds.has(e.id)),a=J.charSelectMode?J.selectedCharAvatars.size:0,o=xw(),s=r>0?rT():[],c=s.length>0&&s.every(e=>o.has(e.name)),l=J.tagBatchColorOpen&&r>0?`<div class="st-tbar-palette">
               ${tw.map(e=>`<button type="button" class="st-tbar-swatch" data-tbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
               <button type="button" class="st-tbar-clear-color" data-tbar-color="">清除颜色</button>
           </div>`:``;t.innerHTML=`
        ${J.draggingTagIds.length>0?`<div class="st-drop-trash is-tag-trash" data-drop-delete-tags="1">
               <i class="fa-solid fa-trash-can"></i>
               <span>拖到此处删除 ${J.draggingTagIds.length} 个标签</span>
           </div>`:``}
        ${l}
        ${J.tagSelectMode?`<div class="st-tbar-top">
                       <span class="st-tbar-count">已选 <strong>${r}</strong> 个</span>
                       <div class="st-tbar-top-ops">
                           <button type="button" class="st-tbar-link" data-tbar="toggle-all">${i?`取消全选`:`全选`}</button>
                           <button type="button" class="st-tbar-link" data-tbar="exit">完成</button>
                       </div>
                   </div>
                   <div class="st-tbar-actions">
                       ${a>0?`<button type="button" class="st-tbar-btn is-accent" data-tbar="apply-to-chars"${r===0?` disabled`:``} title="为已选的 ${a} 张角色卡添加所选标签">
                                      <i class="fa-solid fa-tags"></i><span>应用到已选(${a})</span>
                                  </button>`:``}
                       <button type="button" class="st-tbar-btn${J.tagBatchColorOpen?` is-active`:``}" data-tbar="color"${r===0?` disabled`:``} title="批量设置颜色">
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="toggle-hide"${r===0?` disabled`:``} title="${c?`在首页取消隐藏所选标签`:`在首页隐藏所选标签`}">
                           <i class="fa-regular ${c?`fa-eye`:`fa-eye-slash`}"></i><span>${c?`取消隐藏`:`隐藏`}</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="merge"${r<2?` disabled`:``} title="合并选中的多个标签">
                           <i class="fa-solid fa-code-merge"></i><span>合并</span>
                       </button>
                       <button type="button" class="st-tbar-btn" data-tbar="unbind"${r===0?` disabled`:``} title="移除选中标签上的全部角色关联">
                           <i class="fa-solid fa-link-slash"></i><span>解绑</span>
                       </button>
                       <button type="button" class="st-tbar-btn is-danger" data-tbar="delete"${r===0?` disabled`:``} title="批量删除选中的标签">
                           <i class="fa-solid fa-trash-can"></i><span>删除</span>
                       </button>
                   </div>`:``}`}var X={active:!1,renderSeq:0,lastRenderedSeq:-1,lastStartIdx:0,lastEndIdx:0,lastFocusIdx:0,visStartIdx:0,visEndIdx:0,scrollDir:1,rows:[],totalRows:0,cols:1,rowStride:0,basePadTop:0,basePadBot:0,view:`cover`,lastAvatar:``,hasWorldSlot:!1,prefsSnap:null,layoutKey:``,strideCache:new Map,baseStyleCache:new Map,fastScrollIdleTimer:0,scrollRafId:0,lastScrollTop:0,lastScrollAt:0,isFastScrolling:!1,resizeObs:null,tpl:null,warmedUrls:new Set,warmupQueue:[],warmupActive:0,warmupIdleId:0,warmupUseRic:!1},Z={mode:`scroll`,isMobile:!1,trayHeight:0,pinnedExtra:0,scrollCollapsed:!1,scrollFloating:!1,scrollVisualRaf:0,lastScrollTop:0,scrollDir:0,scrollAccum:0,suppressScrollUntil:0,chipsCollapsed:!1,buttonFolded:!1,buttonAnimTimer:0,buttonAnimRaf:0,trayResizeObs:null,pinnedResizeObs:null};function oT(){X.active&&!J.resizeRafId&&(J.resizeRafId=requestAnimationFrame(()=>{J.resizeRafId=0,J.els&&nk()&&X.active&&(X.prefsSnap={...N()},aE({forceFull:!1}))}))}function sT(){Z.scrollVisualRaf&&(cancelAnimationFrame(Z.scrollVisualRaf),Z.scrollVisualRaf=0)}function cT(){window.clearTimeout(Z.buttonAnimTimer),Z.buttonAnimTimer=0,Z.buttonAnimRaf&&(cancelAnimationFrame(Z.buttonAnimRaf),Z.buttonAnimRaf=0),J.els?.mobTray?.classList.remove(`is-mob-tray-animating`)}function lT(){let e=J.els?.mobFoldBtn;if(!e)return;let t=Z.mode===`button`&&Z.buttonFolded;e.classList.toggle(`is-folded`,t),e.setAttribute(`aria-expanded`,t?`false`:`true`),e.title=t?`展开工具栏`:`收起工具栏`}function uT(){let e=J.els;if(!e?.mobChipsBar)return;let t=!!Z.chipsCollapsed;e.mobChipsBar.classList.toggle(`is-chips-collapsed`,t),e.mobChipsToggle&&(e.mobChipsToggle.setAttribute(`aria-expanded`,t?`false`:`true`),e.mobChipsToggle.title=`收起标签栏`),e.mobChipsTab&&(e.mobChipsTab.hidden=!t,e.mobChipsTab.setAttribute(`aria-expanded`,`false`))}function dT(e,{persist:t=!0,relayoutVirtual:n=!0}={}){let r=!!e;Z.chipsCollapsed=r,t&&function(e){try{localStorage.setItem(wC,e?`1`:`0`)}catch{}}(r),uT(),Z.isMobile&&Z.mode===`scroll`?(Z.suppressScrollUntil=performance.now()+260,Z.scrollDir=0,Z.scrollAccum=0,r||(Z.scrollCollapsed=!1),Z.lastScrollTop=Math.max(0,J.els?.mainScroll?.scrollTop||0),pT({relayoutVirtual:n}),fT()):n&&X.active&&oT()}function fT(){let e=J.els;if(!e?.mobTray||!e?.shelf)return;if(!Z.isMobile||Z.mode!==`scroll`){e.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),e.mainHeading?.classList.remove(`has-mob-tray-floating`),Z.isMobile&&Z.mode===`button`&&Z.buttonFolded||e.mainHeading?.classList.remove(`has-mob-tray-scrolled`);return}let t=Z.scrollCollapsed,n=!t&&Z.scrollFloating;e.mobTray.classList.toggle(`is-mob-tray-collapsed`,t),e.mobTray.classList.toggle(`is-mob-tray-floating`,n),e.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,t),e.mainHeading?.classList.toggle(`has-mob-tray-floating`,n)}function pT({relayoutVirtual:e=!0}={}){if(J.rendering)return;let t=J.els;if(!t?.shelf||!t?.mobTray||!nk()||!Z.isMobile||Z.mode!==`scroll`)return;let n=Math.round(t.mobTrayInner?.offsetHeight||t.mobTray.offsetHeight||0),r=(t.mainHead?.offsetTop||0)+(t.mainHead?.offsetHeight||0),i=t.mainScroll?Math.max(0,Math.round(t.mainScroll.offsetTop-r)):0,a=!1;if(n>0&&Math.abs(n-Z.trayHeight)>=1&&(Z.trayHeight=n,t.shelf.style.setProperty(`--st-mob-tray-h`,`${n}px`),a=!0),Math.abs(i-Z.pinnedExtra)>=1&&(Z.pinnedExtra=i,t.shelf.style.setProperty(`--st-mob-pinned-extra`,`${i}px`)),a){let n=Math.max(0,t.mainScroll?.scrollTop||0);Z.suppressScrollUntil=Math.max(Z.suppressScrollUntil,performance.now()+260),Z.lastScrollTop=n,Z.scrollDir=0,Z.scrollAccum=0,n<=8&&(Z.scrollCollapsed=!1,Z.scrollFloating=!1),fT(),e&&X.active&&oT()}}function mT(){sT(),Z.scrollCollapsed=!1,Z.scrollFloating=!1,Z.scrollDir=0,Z.scrollAccum=0,Z.lastScrollTop=Math.max(0,J.els?.mainScroll?.scrollTop||0),Z.isMobile&&Z.mode===`scroll`&&fT(),S6(J.els?.mainScroll)}function hT(){if(!Z.isMobile||Z.mode!==`scroll`)return;let e=Math.max(0,J.els?.mainScroll?.scrollTop||0);Z.lastScrollTop=e,Z.scrollAccum=0,e<=8&&(Z.scrollCollapsed=!1,Z.scrollFloating=!1,fT(),S6(J.els?.mainScroll))}function gT(e,{animate:t=!0,persist:n=!0}={}){let r=J.els,i=!!e;i&&J.openMenu!==null&&TO(null),Z.buttonFolded=i,n&&function(e){try{localStorage.setItem(CC,e?`1`:`0`)}catch{}}(i),lT(),r?.mobTray&&(!Z.isMobile||Z.mode!==`button`?(cT(),r.mobTray.classList.remove(`is-mob-tray-folded`)):!t||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches||!nk()?(cT(),r.mobTray.classList.toggle(`is-mob-tray-folded`,i),r.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i),X.active&&oT()):(cT(),r.mobTray.classList.add(`is-mob-tray-animating`),r.mobTray.offsetHeight,Z.buttonAnimRaf=requestAnimationFrame(()=>{Z.buttonAnimRaf=0,J.els?.mobTray&&(J.els.mobTray.classList.toggle(`is-mob-tray-folded`,i),J.els.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i))}),Z.buttonAnimTimer=window.setTimeout(()=>{Z.buttonAnimTimer=0,J.els?.mobTray?.classList.remove(`is-mob-tray-animating`),X.active&&oT()},ew)))}function _T({resetFold:e=!1,relayoutVirtual:t=!0}={}){var n;let r=J.els;if(!r?.shelf||!r?.mobTray)return;let i=window.innerWidth<=SC,a=(n=N().shelfMobToolbarMode,sn.has(n)?n:`scroll`),o=Z.mode!==a||Z.isMobile!==i;Z.isMobile=i,Z.mode=a,r.shelf.dataset.mobToolbarMode=a,uT(),(o||e)&&(sT(),cT()),!i||a===`fixed`?(Z.scrollCollapsed=!1,Z.scrollFloating=!1,Z.trayHeight=0,Z.pinnedExtra=0,Z.scrollDir=0,Z.scrollAccum=0,Z.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`),r.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),lT(),t&&o&&X.active&&oT()):a===`button`?(Z.scrollCollapsed=!1,Z.scrollFloating=!1,Z.trayHeight=0,Z.pinnedExtra=0,Z.scrollDir=0,Z.scrollAccum=0,r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),gT(Z.buttonFolded,{animate:!1,persist:!1}),t&&o&&X.active&&oT()):(r.mobTray.classList.remove(`is-mob-tray-folded`,`is-mob-tray-animating`),lT(),(e||o)&&(Z.scrollCollapsed=!1,Z.scrollFloating=!1,Z.scrollDir=0,Z.scrollAccum=0),Z.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),pT({relayoutVirtual:t}),fT(),nk()&&Z.trayHeight<=0&&requestAnimationFrame(()=>{J.mounted&&nk()&&(pT({relayoutVirtual:!0}),fT())}))}function vT(e){let t=J.els?.mainScroll;if(!t||!Z.isMobile||Z.mode!==`scroll`)return;let n=Math.max(0,e);if(performance.now()<Z.suppressScrollUntil){Z.lastScrollTop=n,Z.scrollDir=0,Z.scrollAccum=0;return}let r=n-Z.lastScrollTop;if(Z.lastScrollTop=n,Math.abs(r)<.5||Z.trayHeight<=0&&(pT({relayoutVirtual:!1}),Z.trayHeight<=0))return;let i=Z.scrollCollapsed,a=Z.scrollFloating;if(n<=8)Z.scrollDir=0,Z.scrollAccum=0,a=i=!1;else{let e=r>0?1:-1;if(e!==Z.scrollDir&&(Z.scrollDir=e,Z.scrollAccum=0),Z.scrollAccum+=Math.abs(r),e>0){J.openMenu!==null&&TO(null);let e=Math.max(24,Z.trayHeight*.45);!i&&n>=e&&Z.scrollAccum>=TC&&(i=!0,a=!1,Z.scrollAccum=0)}else!(t.scrollHeight-t.clientHeight-n<=6)&&i&&Z.scrollAccum>=EC&&(i=!1,a=n>12,Z.scrollAccum=0);i||(a=n>12)}(i!==Z.scrollCollapsed||a!==Z.scrollFloating)&&(Z.scrollCollapsed=i,Z.scrollFloating=a,Z.scrollVisualRaf||(Z.scrollVisualRaf=requestAnimationFrame(()=>{Z.scrollVisualRaf=0,fT()})))}function yT(){let e=J.els?.grid;e&&(e.style.paddingTop=``,e.style.paddingBottom=``)}function bT(){X.warmupQueue.length=0,X.warmupIdleId&&(X.warmupUseRic&&typeof window.cancelIdleCallback==`function`?window.cancelIdleCallback(X.warmupIdleId):window.clearTimeout(X.warmupIdleId),X.warmupIdleId=0)}function xT(e){if(!e||X.warmedUrls.has(e))return!1;if(X.warmedUrls.size>=yC){let e=X.warmedUrls.values().next().value;e!==void 0&&X.warmedUrls.delete(e)}return X.warmedUrls.add(e),!0}function ST(){if(J.mounted&&nk()&&X.active&&!X.isFastScrolling)for(;X.warmupActive<vC&&X.warmupQueue.length>0;){let e=X.warmupQueue.shift();if(!e||e.seq!==X.renderSeq||Math.abs(e.idx-X.lastFocusIdx)>160||!xT(e.url))continue;X.warmupActive+=1;let t=new Image;t.decoding=`async`;let n=!1,r=()=>{n||(n=!0,window.clearTimeout(i),X.warmupActive=Math.max(0,X.warmupActive-1),X.warmupQueue.length>0&&J.mounted&&nk()&&!X.isFastScrolling&&ST())},i=window.setTimeout(r,8e3);t.onload=()=>{typeof t.decode==`function`?t.decode().catch(()=>{}).finally(r):r()},t.onerror=r,t.src=e.url}}function CT(e,t,n){if(bT(),!X.active||X.isFastScrolling||!nk()||e.length<=n-t)return;let r=X.scrollDir>=0?1:-1,i=X.renderSeq,a=gC,o=_C,s=[],c=t=>{let n=e[t],r=n?.ch?b(n.ch):``;r&&!X.warmedUrls.has(r)&&s.push({url:r,idx:t,seq:i})};if(r>=0){let r=Math.min(e.length,n+a);for(let e=n;e<r;e++)c(e);let i=Math.max(0,t-o);for(let e=t-1;e>=i;e--)c(e)}else{let r=Math.max(0,t-a);for(let e=t-1;e>=r;e--)c(e);let i=Math.min(e.length,n+o);for(let e=n;e<i;e++)c(e)}s.length!==0&&(X.warmupQueue=s,typeof window.requestIdleCallback==`function`?(X.warmupUseRic=!0,X.warmupIdleId=window.requestIdleCallback(()=>{X.warmupIdleId=0,ST()},{timeout:60})):(X.warmupUseRic=!1,X.warmupIdleId=window.setTimeout(()=>{X.warmupIdleId=0,ST()},12)))}function wT(e,t=!1){let n=e.dataset.src;n&&(t&&`fetchPriority`in e&&(e.fetchPriority=`high`),e.src=n,e.removeAttribute(`data-src`),e.removeAttribute(`data-prio`),xT(n))}function TT(){window.clearTimeout(X.fastScrollIdleTimer),X.fastScrollIdleTimer=0,X.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`);let e=J.els?.grid;if(!e)return;let t=e.querySelectorAll(`img.st-book-img[data-src][data-prio="high"]`);for(let e=0;e<t.length;e++)wT(t[e],!0);let n=e.querySelectorAll(`img.st-book-img[data-src]`);for(let e=0;e<n.length;e++)wT(n[e],!1);X.active&&X.rows.length>0&&CT(X.rows,X.lastStartIdx,X.lastEndIdx)}function ET(e,{deferImg:t=!1,highPriority:n=!1}={}){let r=c(e);return t?`<img class="st-book-img" data-src="${r}"${n?` data-prio="high"`:``} alt="" decoding="async" draggable="false">`:(e&&xT(e),`<img class="st-book-img" src="${r}"${n?` fetchpriority="high"`:``} alt="" decoding="async" draggable="false">`)}function eE(e,t,n,r,i,{deferImg:a=!1,hasWorldSlot:o=!1,highStart:s=-1,highEnd:c=-1}={}){let l=``;if(i.view===`list`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=uE(t.hiddenSummary,`list`,{hasWorldSlot:o}):l+=lE(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else if(i.view===`grid`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=uE(t.hiddenSummary,`grid`,{hasWorldSlot:o}):l+=cE(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else for(let u=t;u<n;u++){let t=e[u];t?.isHiddenTail?l+=uE(t.hiddenSummary,`cover`,{hasWorldSlot:o}):l+=sE(t,r,i,{deferImg:a,hasWorldSlot:o,highPriority:u>=s&&u<c})}return l}function tE(e){return X.tpl||(X.tpl=document.createElement(`template`)),X.tpl.innerHTML=e,X.tpl.content}function nE(e,t){let n=`${t}|${+(window.innerWidth<=768)}`;if(X.baseStyleCache.has(n))return X.baseStyleCache.get(n);let r=e.style.paddingTop,i=e.style.paddingBottom;r&&(e.style.paddingTop=``),i&&(e.style.paddingBottom=``);let a=getComputedStyle(e),o={basePadTop:Number.parseFloat(a.paddingTop)||0,basePadBot:Number.parseFloat(a.paddingBottom)||0,padLeft:Number.parseFloat(a.paddingLeft)||0,padRight:Number.parseFloat(a.paddingRight)||0,rowGap:Number.parseFloat(a.rowGap)||0,colGap:Number.parseFloat(a.columnGap)||0};return r&&(e.style.paddingTop=r),i&&(e.style.paddingBottom=i),X.baseStyleCache.set(n,o),o}function rE(e,t,n,r){let i=J.els,a=i.grid,o=i.mainScroll,s=nE(a,e),c=window.innerWidth<=768,l=a.clientWidth||o.clientWidth||Math.max(320,window.innerWidth-(c?0:280)),u=Math.max(160,l-s.padLeft-s.padRight),d=Math.max(240,o.clientHeight||window.innerHeight||640),f=1,p=u;if(e===`grid`)f=c?1:Math.max(1,Math.floor((u+s.colGap)/(300+s.colGap))),p=(u-s.colGap*(f-1))/f;else if(e===`cover`){let e=Math.max(64,uw(t));f=Math.max(1,Math.floor((u+s.colGap)/(e+s.colGap))),p=(u-s.colGap*(f-1))/f}else p=Math.min(1020,u);let m=Math.ceil(n.length/f),h=String(t.skinOptions?.[t.skin]?.variant||``),g=`${e}|${c?`m`:`d`}|${f}|${Math.round(p*2)}|${+!!r}|${+!!t.showTime}|${+!!t.showBadge}|${t.skin}|${h}|${t.skinScope}`,_=X.strideCache.get(g),v=_||0;return v||(v=e===`list`?78+s.rowGap:e===`grid`?118+s.rowGap:Math.round(p*7/5)+7+20+(r?26:0)+s.rowGap),{...s,viewportH:d,cols:f,colW:p,totalRows:m,layoutKey:g,rowStride:Math.max(40,v),hasMeasuredStride:!!_}}function iE(e,t,n){let r=e.children;if(!r||r.length===0)return 0;if(r.length>t){let e=r[t].offsetTop-r[0].offsetTop;if(Number.isFinite(e)&&e>20)return e}let i=r[0].getBoundingClientRect();return Number.isFinite(i.height)&&i.height>20?i.height+n:0}function aE({forceFull:e=!1}={}){if(!X.active||!J.els)return;let{grid:t,mainScroll:n}=J.els,r=X.rows;if(r.length===0)return;let i=X.prefsSnap||N(),a=rE(i.view,i,r,X.hasWorldSlot),o=X.cols,s=t.offsetTop||0,c=a.layoutKey!==X.layoutKey,l=!1;if(c&&!e&&X.lastRenderedSeq===X.renderSeq&&o!==a.cols&&n.scrollTop>0){let e=Math.min(r.length-1,X.lastStartIdx+o),t=Math.floor(e/a.cols);n.scrollTop=Math.max(0,s+a.basePadTop+t*a.rowStride),Z.lastScrollTop=Math.max(0,n.scrollTop),l=!0}X.cols=a.cols,X.totalRows=a.totalRows,X.basePadTop=a.basePadTop,X.basePadBot=a.basePadBot,X.rowStride=a.rowStride,X.layoutKey=a.layoutKey;let u=n.scrollTop,d=Math.max(0,u-s-a.basePadTop),f=Math.floor(d/a.rowStride),p=Math.max(1,Math.ceil(a.viewportH/a.rowStride)),m=Math.min(a.totalRows,f+p),h=X.scrollDir<0?pC:fC,g=X.scrollDir>=0?pC:fC,_=Math.max(0,Math.min(a.totalRows-1,f-h)),v=Math.max(_+1,Math.min(a.totalRows,m+g)),y=_*a.cols,b=Math.min(r.length,v*a.cols),x=Math.min(r.length,f*a.cols),S=Math.min(r.length,m*a.cols);X.visStartIdx=x,X.visEndIdx=S,X.lastFocusIdx=Math.floor((x+S)/2);let C=!e&&!c&&X.lastRenderedSeq===X.renderSeq&&y<X.lastEndIdx&&b>X.lastStartIdx;if(C&&y===X.lastStartIdx&&b===X.lastEndIdx)return;let w=a.basePadTop+_*a.rowStride,T=a.basePadBot+Math.max(0,a.totalRows-v)*a.rowStride;if(C){let e=X.lastStartIdx,n=X.lastEndIdx,a=Math.max(e,y),o=Math.min(n,b);for(let n=e;n<a;n++)t.firstElementChild?.remove();for(let e=o;e<n;e++)t.lastElementChild?.remove();if(y<a){let e=eE(r,y,a,X.lastAvatar,i,{deferImg:X.isFastScrolling,hasWorldSlot:X.hasWorldSlot,highStart:x,highEnd:S});t.prepend(tE(e))}if(o<b){let e=eE(r,o,b,X.lastAvatar,i,{deferImg:X.isFastScrolling,hasWorldSlot:X.hasWorldSlot,highStart:x,highEnd:S});t.append(tE(e))}}else t.innerHTML=eE(r,y,b,X.lastAvatar,i,{deferImg:X.isFastScrolling,hasWorldSlot:X.hasWorldSlot,highStart:x,highEnd:S});if(t.style.paddingTop=`${w}px`,t.style.paddingBottom=`${T}px`,X.lastRenderedSeq=X.renderSeq,X.lastStartIdx=y,X.lastEndIdx=b,!a.hasMeasuredStride&&t.children.length>0){let e=iE(t,a.cols,a.rowGap);e>20&&(X.strideCache.set(a.layoutKey,e),X.rowStride=e,Math.abs(e-a.rowStride)>=.5&&(t.style.paddingTop=`${a.basePadTop+_*e}px`,t.style.paddingBottom=`${a.basePadBot+Math.max(0,a.totalRows-v)*e}px`))}l&&hT(),CT(r,y,b)}function oE(){let e=J.els?.mainScroll;if(!e)return;let t=e.scrollTop;if(vT(t),C6(e),!X.active)return;let n=performance.now(),r=t-X.lastScrollTop,i=Math.max(1,n-X.lastScrollAt),a=i<250?Math.abs(r)/i*1e3:0;Math.abs(r)>=2&&(X.scrollDir=r>0?1:-1),X.lastScrollTop=t,X.lastScrollAt=n,a>mC?(X.isFastScrolling=!0,N().fxLevel===`dynamic`&&document.body?.classList.add(`st-vgrid-scrolling`),bT(),window.clearTimeout(X.fastScrollIdleTimer),X.fastScrollIdleTimer=window.setTimeout(TT,hC)):X.isFastScrolling&&(a<=2400?TT():(window.clearTimeout(X.fastScrollIdleTimer),X.fastScrollIdleTimer=window.setTimeout(TT,hC))),aE({forceFull:!1})}function sE({ch:e,idx:t,tags:n,stats:r},i,a,{deferImg:o=!1,hasWorldSlot:s=!1,highPriority:l=!1}={}){let u=e.name??`未命名`,d=C(e),f=p(e.date_last_chat)||`未开始`,m=e?.data?.extensions?.world??``,h=e.avatar&&e.avatar===i,g=a.showBadge&&n.length>0?`<span class="st-book-tags">${n.slice(0,2).map(e=>`<span class="st-book-tag">${e.color?`<i class="st-book-tag-dot" style="background:${c(e.color)}"></i>`:``}${c(e.name)}</span>`).join(``)}</span>`:``,_=wa(r?.totalChars),v=Ta(r?.playSeconds),y=_||v,x=r?.totalChars>0?` · 角色 ${r.charPct}% / 用户 ${r.userPct}%`:``,S=J.charSelectMode&&!!e.avatar&&J.selectedCharAvatars.has(e.avatar);return`
        <article class="st-book-card${h?` is-last`:``}${S?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${c(u)}">
                <span class="st-sel-chk st-card-sel-chk${S?` is-checked`:``}" aria-hidden="true">${S?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-book-fallback">${c(String(u).slice(0,1))}</span>
                ${ET(b(e),{deferImg:o,highPriority:l})}
                <span class="st-book-scrim" aria-hidden="true"></span>
                ${d?`<span class="st-book-fav" title="已收藏"><i class="fa-solid fa-star"></i></span>`:``}
                <div class="st-book-quick">
                    <button type="button" class="st-qbtn" data-act="detail" title="查看角色详情、存档与统计">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                </div>
                <div class="st-book-overlay">
                    <div class="st-book-title">${c(u)}</div>
                    ${g}
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    ${a.showTime?`<span class="st-bf-time" title="最近聊天时间">${c(f)}</span>`:`<span></span>`}
                    ${y?`<button type="button" class="st-bf-stat" data-act="chats" title="查看统计与存档${c(x)}">${c(y)}</button>`:`<button type="button" class="st-bf-stat is-muted" data-act="chats" title="查看历史存档与分支">存档</button>`}
                </div>
                ${m?`<button type="button" class="st-bf-world" data-act="open-world" data-world="${c(m)}" title="点击打开绑定世界书：${c(m)}">
                               <i class="fa-solid fa-book-atlas"></i>
                               <span>${c(m)}</span>
                           </button>`:s?`<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`:``}
            </div>
        </article>`}function cE({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=[p(e.date_last_chat)||`未开始`,wa(r?.totalChars),Ta(r?.playSeconds)].filter(Boolean).join(` · `),f=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),m=J.charSelectMode&&!!e.avatar&&J.selectedCharAvatars.has(e.avatar);return`
        <div class="st-gcard${e.avatar===i?` is-current`:``}${m?` is-selected`:``}" role="button" tabindex="0" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-gcard-sel-chk${m?` is-checked`:``}" aria-hidden="true">${m?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-gcard-thumb">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${ET(b(e),{deferImg:a,highPriority:o})}
            </span>
            <span class="st-gcard-body">
                <span class="st-gcard-head">
                    <span class="st-gcard-name">${c(s)}</span>
                    ${C(e)?`<i class="fa-solid fa-star st-inline-star" title="已收藏"></i>`:``}
                </span>
                <span class="st-gcard-sub">${c([l,d].filter(Boolean).join(` · `))}</span>
                ${u?`<button type="button" class="st-gcard-world" data-act="open-world" data-world="${c(u)}" title="打开绑定世界书">
                               <i class="fa-solid fa-book-atlas"></i> ${c(u)}
                           </button>`:``}
                ${f?`<span class="st-gcard-tags">${f}</span>`:``}
            </span>
            <span class="st-gcard-ops">
                <button type="button" class="st-icon-btn" data-act="detail" title="角色详情、存档与统计"><i class="fa-solid fa-circle-info"></i></button>
            </span>
        </div>`}function lE({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=p(e.date_last_chat)||`未开始`,f=wa(r?.totalChars),m=Ta(r?.playSeconds),h=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),g=[l,d,f,m].filter(Boolean).join(` · `),_=J.charSelectMode&&!!e.avatar&&J.selectedCharAvatars.has(e.avatar);return`
        <div class="st-row${e.avatar===i?` is-current`:``}${_?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-row-sel-chk${_?` is-checked`:``}" aria-hidden="true">${_?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-row-cover">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${ET(b(e),{deferImg:a,highPriority:o})}
            </span>
            <span class="st-row-main">
                <span class="st-row-title">
                    <span class="st-row-name">${c(s)}</span>
                    ${C(e)?`<i class="fa-solid fa-star st-inline-star"></i>`:``}
                    ${h}
                    ${u?`<button type="button" class="st-row-world" data-act="open-world" data-world="${c(u)}" title="打开绑定世界书：${c(u)}">
                                   <i class="fa-solid fa-book-atlas"></i>
                                   <span>${c(u)}</span>
                               </button>`:``}
                </span>
                <span class="st-row-meta">${c(g)}</span>
            </span>
            <span class="st-row-actions">
                <button type="button" class="st-btn st-btn-ghost" data-act="chats">存档/统计</button>
                <button type="button" class="st-btn st-btn-primary" data-act="open">阅读</button>
            </span>
        </div>`}function uE(e,t,{hasWorldSlot:n=!1}={}){let r=Number(e?.count)||0,i=Array.isArray(e?.tags)?e.tags:[],a=ww(i),o=e?.hasQuery?`已隐藏 ${r} 张匹配角色卡`:`已隐藏 ${r} 张角色卡`,s=a?`来自 ${a}`:`来自已隐藏标签`,l=i.slice(0,2).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),u=i.length>2?`<span class="st-chip">+${i.length-2}</span>`:``;return t===`list`?`
            <div class="st-row st-hidden-tail-card st-htail-row" role="button" tabindex="0" data-act="jump-hidden-sidebar" draggable="false" title="${c(o)}，点击前往侧边栏查看或取消隐藏">
                <span class="st-row-cover st-htail-rcover" aria-hidden="true">
                    <i class="fa-regular fa-eye-slash"></i>
                </span>
                <span class="st-row-main">
                    <span class="st-row-title">
                        <span class="st-row-name">${c(o)}</span>
                        ${l}${u}
                    </span>
                    <span class="st-row-meta">${c(s)} · 可在侧边栏单独显示或取消隐藏</span>
                </span>
                <span class="st-row-actions">
                    <span class="st-btn st-btn-ghost st-htail-list-btn">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                </span>
            </div>`:t===`grid`?`
            <div class="st-gcard st-hidden-tail-card st-htail-gcard" role="button" tabindex="0" data-act="jump-hidden-sidebar" draggable="false" title="${c(o)}，点击前往侧边栏查看或取消隐藏">
                <span class="st-gcard-thumb st-htail-thumb" aria-hidden="true">
                    <i class="fa-regular fa-eye-slash"></i>
                </span>
                <span class="st-gcard-body st-htail-gbody">
                    <span class="st-gcard-head">
                        <span class="st-gcard-name">${c(o)}</span>
                    </span>
                    <span class="st-gcard-sub">${c(s)} · 在侧边栏查看或恢复</span>
                    <span class="st-gcard-tags">
                        ${l}${u}
                        <span class="st-htail-inline-cta">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                    </span>
                </span>
            </div>`:`
        <article class="st-book-card st-hidden-tail-card st-htail-cover" data-act="jump-hidden-sidebar" draggable="false">
            <div class="st-book st-hidden-tail-book" role="button" tabindex="0" title="${c(o)}，点击前往侧边栏查看或取消隐藏">
                <div class="st-htail-cover-body">
                    <span class="st-htail-ico" aria-hidden="true"><i class="fa-regular fa-eye-slash"></i></span>
                    <div class="st-htail-title">${c(o)}</div>
                    <div class="st-htail-sub">${c(s)}</div>
                    <span class="st-htail-cta">前往侧栏 <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
            <div class="st-book-foot">
                <div class="st-book-foot-row">
                    <span class="st-bf-time">可在侧栏单独查看</span>
                </div>
                ${n?`<span class="st-bf-world is-placeholder" aria-hidden="true"><i class="fa-solid fa-book-atlas"></i><span>&nbsp;</span></span>`:``}
            </div>
        </article>`}function dE(){let e=J.els?.activeTagsBar;if(!e)return;let t=[...J.selectedFilterTags],n=t.length>0;if(e.hidden=!n,!n){e.innerHTML=``,pT({relayoutVirtual:!1});return}let r=m(),i=xw(),a=new Map;for(let e of r?.tags??[])e?.name&&e.color&&a.set(e.name,e.color);let o=(J.onlyFav?`<span class="st-atag-pill is-fav">
               <i class="fa-solid fa-star" style="color:#f5b73b"></i>
               <span>仅收藏</span>
               <button type="button" class="st-atag-rm" data-atag-rm-fav="1" title="取消仅看收藏" aria-label="取消仅看收藏">
                   <i class="fa-solid fa-xmark"></i>
               </button>
           </span>`:``)+t.map(e=>{let t=a.get(e)||``,n=i.has(e),r=e.replace(/\u200B/g,``);return`
                <span class="st-atag-pill${n?` is-hidden-tag`:``}">
                    ${n?`<i class="fa-regular fa-eye-slash st-atag-hico" title="已在首页隐藏"></i>`:``}
                    ${t?`<span class="st-tag-dot" style="background:${c(t)}"></span>`:``}
                    <span>${c(e)}</span>
                    ${n?`<button type="button" class="st-atag-unhide" data-atag-unhide="${c(e)}" title="在首页取消隐藏「${c(r)}」">取消隐藏</button>`:``}
                    <button type="button" class="st-atag-rm" data-atag-rm="${c(e)}" title="移除标签筛选「${c(r)}」" aria-label="移除 ${c(r)}">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </span>`}).join(``),s=t.length>=2?`<div class="st-atag-mode" role="group" aria-label="多标签匹配模式">
                   <button type="button" class="st-atag-mbtn${J.tagFilterMode===`or`?``:` is-active`}" data-atag-mode="and" title="须同时包含所有已选标签">全部匹配</button>
                   <button type="button" class="st-atag-mbtn${J.tagFilterMode===`or`?` is-active`:``}" data-atag-mode="or" title="包含任意一个已选标签即可">任一匹配</button>
               </div>`:``;e.innerHTML=`
        <span class="st-atag-lab"><i class="fa-solid fa-filter"></i> ${J.onlyFav?`组合筛选`:`已选标签`}</span>
        <div class="st-atag-pills">${o}</div>
        ${s}
        <button type="button" class="st-atag-clear" data-atag-clear="1">清空筛选</button>`,pT({relayoutVirtual:!1})}function fE(){let e=J.els?.charSelectBtns;if(!Array.isArray(e)||e.length===0)return;let t=J.charSelectMode,n=t?`<i class="fa-solid fa-check-double"></i><span class="st-csel-txt">退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span class="st-csel-txt">多选</span>`;for(let r of e)r.classList.toggle(`is-active`,t),r.innerHTML=n,r.title=t?`退出多选模式`:`多选角色卡`}function pE(e=_w(),{resetScroll:t=!1}={}){let n=J.els;if(!n)return;let r=N(),i=Ew(e);J.lastVisibleRows=i,J.lastVisibleAvatars=i.map(e=>e.avatar).filter(Boolean),J.hasVisibleWorldSlot=i.some(e=>e.hasWorld);let a=e.totalCount,o=eT()?.ch?.avatar??``,s=[...J.selectedFilterTags],c=s.length===0?``:s.length===1?s[0]:`多标签筛选 (${s.length})`;J.onlyFav&&c?n.title.textContent=`收藏 · ${c}`:J.onlyFav?n.title.textContent=J.filter===`recent`?`收藏 · 最近阅读`:`我的收藏`:c?n.title.textContent=J.filter===`recent`?`最近 · ${c}`:c:J.filter===`recent`?n.title.textContent=`最近阅读`:n.title.textContent=`角色卡`,n.count.textContent=`${i.length} 张`,dE(),n.grid.dataset.view=r.view,n.grid.classList.toggle(`has-world-slot`,J.hasVisibleWorldSlot),n.grid.style.setProperty(`--st-card-w`,`${uw(r)}px`),EO(),t&&n.mainScroll&&(n.mainScroll.scrollTop=0,mT());let l=J.hiddenSummary,u=l?.count>0?[...i,{isHiddenTail:!0,hiddenSummary:l}]:i;if(u.length===0){X.active=!1,X.rows=[],X.renderSeq+=1,bT(),yT();let e=a===0?`还没有角色卡`:`没有找到匹配的角色卡`,t=a===0?`点击右上角「导入文件」或直接将文件拖入页面即可导入角色卡。`:`换个关键词试试，或点击左侧「角色卡」查看全部。`;n.grid.innerHTML=`
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${e}</div>
                <div class="st-empty-desc">${t}</div>
            </div>`}else u.length<=dC?(X.active=!1,X.rows=u,X.renderSeq+=1,bT(),yT(),n.grid.innerHTML=eE(u,0,u.length,o,r,{deferImg:!1,hasWorldSlot:J.hasVisibleWorldSlot,highStart:0,highEnd:Math.min(u.length,18)})):(X.active=!0,X.rows=u,X.view=r.view,X.lastAvatar=o,X.hasWorldSlot=J.hasVisibleWorldSlot,X.prefsSnap={...r},X.renderSeq+=1,t&&(X.scrollDir=1),X.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`),window.clearTimeout(X.fastScrollIdleTimer),X.fastScrollIdleTimer=0,aE({forceFull:!0}));for(let e of n.viewBtns)e.classList.toggle(`is-active`,e.dataset.view===r.view);let d=nw.find(e=>e.id===J.sort)??nw[0];n.sortLabel.textContent=d.label;for(let e of n.sortMenu.querySelectorAll(`[data-sort]`))e.classList.toggle(`is-active`,e.dataset.sort===J.sort);n.shelf.classList.toggle(`is-char-selecting`,J.charSelectMode),fE(),hE(i,e),t||hT()}function mE(e=_w()){let t=J.els?.dragTrashDock;if(!t)return;let n=J.draggingCharAvatars.length;if(t.hidden=n===0,n===0){t.classList.remove(`is-drop-over`);return}let r=`松手删除已拖动的 ${n} 张角色卡（需确认）`;if(n===1){let t=e.byAvatar.get(J.draggingCharAvatars[0])?.ch;r=t?.name?`松手删除「${t.name}」（需确认）`:`松手删除此角色卡（需确认）`}t.innerHTML=`
        <span class="st-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-trash-dock-txt">${c(r)}</span>`}function hE(e=J.lastVisibleRows,t=_w()){mE(t);let n=J.els?.charBatchBar;if(!n)return;let r=J.charSelectMode;if(n.hidden=!r,!r){pT({relayoutVirtual:!1});return}let i=nT(t),a=i.length,o=e===J.lastVisibleRows&&J.lastVisibleAvatars.length===e.length?J.lastVisibleAvatars:e.map(e=>e.ch?.avatar).filter(Boolean),s=o.length>0&&o.every(e=>J.selectedCharAvatars.has(e)),l=a>0&&i.every(C),u=J.selectedFilterTags.size===1?[...J.selectedFilterTags][0]:``,d=!!u;n.innerHTML=`
        <div class="st-cbar-left">
            <span class="st-cbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${a}</strong> 张
            </span>
            <button type="button" class="st-cbar-link" data-cbar="select-all">${s?`取消全选`:`全选(${o.length})`}</button>
            <button type="button" class="st-cbar-link" data-cbar="invert">反选</button>
            ${a>0?`<button type="button" class="st-cbar-link" data-cbar="clear">清空</button>`:``}
            <span class="st-cbar-drag-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动卡片到左侧标签、收藏或上方删除区</span>
        </div>
        <div class="st-cbar-ops">
            <div class="st-tool-group" data-group="batch-ops">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="tags"${a===0?` disabled`:``}>
                    <i class="fa-solid fa-tags"></i><span>添加标签</span>
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="bind-embedded-worlds"${a===0?` disabled`:``} title="为未绑定世界书的选中角色导入内嵌世界书">
                    <i class="fa-solid fa-book-bookmark"></i><span>绑定内嵌世界书</span>
                </button>
                ${d?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="remove-cur-tag"${a===0?` disabled`:``} title="将已选角色卡移出当前标签「${c(u)}」">
                               <i class="fa-solid fa-tag"></i><span>移出此标签</span>
                           </button>`:``}
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-cbar="fav"${a===0?` disabled`:``}>
                    <i class="fa-${l?`regular`:`solid`} fa-star"></i><span>${l?`取消收藏`:`收藏`}</span>
                </button>
            </div>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-cbar="delete"${a===0?` disabled`:``}>
                <i class="fa-solid fa-trash-can"></i><span>删除${a>0?`(${a})`:``}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs" data-cbar="exit">完成</button>
        </div>`,pT({relayoutVirtual:!1})}function gE(){if(!J.els)return;go(m()),hw();let e=_w(),t=J.els.mainScroll.scrollTop;J.rendering=!0;try{tT(),iT(e),pE(e)}finally{J.rendering=!1}pT({relayoutVirtual:!1}),J.els.mainScroll.scrollTop!==t&&(J.els.mainScroll.scrollTop=t),hT(),X.active&&aE({forceFull:!1})}async function _E(e,t=null,{scrollToMesId:n=null}={}){let r=m(),i=iw()[e];if(!r||!i)return;J.enteringRead=!0;let a=tk();try{let i=t?String(t).replace(/\.jsonl$/i,``):null;aw()!==e&&await r.selectCharacterById(e,{switchMenu:!1}),i&&String(m()?.chatId??``).replace(/\.jsonl$/i,``)!==i&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(i),va(),requestAnimationFrame(()=>{Tb({onlySnapshots:a}),Number.isInteger(n)&&n>=0&&window.setTimeout(()=>{let e=document.querySelector(`#chat .mes[mesid="${n}"]`);e instanceof HTMLElement&&(e.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.add(`st-tl-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-tl-jump-flash`),1600))},140)})}catch(e){rw(`切换角色/存档失败:`,e),await ek({skipCloseChat:!0})}finally{J.enteringRead=!1}}async function vE(e){let t=m(),n=iw()[e];if(!t||!n)return;J.enteringRead=!0;let r=tk();try{aw()!==e&&await t.selectCharacterById(e,{switchMenu:!1});let n=await a(()=>import(`/script.js`),[],import.meta.url);typeof n.doNewChat==`function`?await n.doNewChat({deleteCurrentChat:!1}):document.getElementById(`option_start_new_chat`)?.click(),va(),requestAnimationFrame(()=>Tb({onlySnapshots:r}))}catch(e){rw(`新建对话失败:`,e)}finally{J.enteringRead=!1}}async function yE(){let e=m(),t;if(!e||(t=typeof e.callGenericPopup==`function`&&e.POPUP_TYPE?await e.callGenericPopup(`输入新角色卡名称：`,e.POPUP_TYPE.INPUT,``,{okButton:`创建`,cancelButton:`取消`}):window.prompt(`输入新角色卡名称：`,``))===!1||t==null)return;let n=String(t).trim();if(n)try{let t=new FormData;t.append(`ch_name`,n),t.append(`description`,``),t.append(`personality`,``),t.append(`scenario`,``),t.append(`first_mes`,``),t.append(`mes_example`,``),t.append(`creator_notes`,``),t.append(`system_prompt`,``),t.append(`post_history_instructions`,``),t.append(`creator`,``),t.append(`character_version`,``),t.append(`tags`,``),t.append(`talkativeness`,`0.5`),t.append(`extensions`,`{}`);let r=await fetch(`/api/characters/create`,{method:`POST`,headers:y(e),body:t,cache:`no-cache`});if(!r.ok)throw Error(`HTTP ${r.status}`);let i=(await r.text()).trim(),o=await a(()=>import(`/script.js`),[],import.meta.url);typeof o.getCharacters==`function`?await o.getCharacters():typeof e.getCharacters==`function`&&await e.getCharacters(),gE();try{globalThis.toastr?.success?.(`已新建角色卡「${n}」`)}catch{}let s=iw(),c=i?s.findIndex(e=>e?.avatar===i):-1;c<0&&(c=s.findIndex(e=>e?.name===n)),c>=0&&dd(c,{tab:`overview`})}catch(e){rw(`新建空角色卡失败:`,e);try{globalThis.toastr?.error?.(`新建角色卡失败：${e?.message||e}`)}catch{}}else try{globalThis.toastr?.warning?.(`请输入角色名称`)}catch{}}async function bE(){J.enteringRead=!0;let e=tk();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.newAssistantChat==`function`?await t.newAssistantChat({temporary:!0}):document.getElementById(`temporary_chat_button`)?.click(),requestAnimationFrame(()=>Tb({onlySnapshots:e})),window.innerWidth>768&&document.getElementById(`send_textarea`)?.focus()}catch(e){rw(`启动临时聊天失败:`,e),await ek({skipCloseChat:!0})}finally{J.enteringRead=!1}}function xE(e,t,n=null){if(t===`open-world`){let e=n?.dataset.world||``;J.onOpenWorldInfo?.(e)}else{if(t===`chats`||t===`detail`)return void dd(e,{tab:`chats`});if(t===`open`)return void _E(e,null);if(N().clickAction===`detail`)return void dd(e,{tab:`chats`});_E(e,null)}}function SE(e,t=m()){let n=String(e??``).trim();if(!n||!t||!Array.isArray(t.tags))return null;let r=t.tags.find(e=>e?.name?.toLowerCase()===n.toLowerCase());if(r)return{tag:r,created:!1};let i={id:typeof t.uuidv4==`function`?t.uuidv4():`tag-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:n,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...t.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()};return t.tags.push(i),t.saveSettingsDebounced?.(),{tag:i,created:!0}}async function CE({attachToChar:e=null,attachToChars:t=null}={}){let n=m();if(!n)return;let r=Array.isArray(t)?t.filter(Boolean):e?[e]:[],i=r.length>1?`为选中的 ${r.length} 张角色卡新建并添加标签：`:r.length===1?`为「${r[0].name}」新建并添加标签：`:`输入新标签名称：`,a=``;if(typeof n.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(i,n.POPUP_TYPE.INPUT,``,{okButton:r.length>0?`创建并添加`:`创建`,cancelButton:`取消`});a=typeof e==`string`?e.trim():``}else a=String(window.prompt(i)??``).trim();if(!a)return;let o=SE(a,n);o?.tag&&(r.length>0?await uD([o.tag],r):(J.filter=`all`,J.selectedFilterTags.clear(),J.selectedFilterTags.add(o.tag.name),gE()))}async function wE(e,t=`确认删除`){let n=m();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(e,n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}function TE(e){let t=m();if(!t||!Array.isArray(t.tags))return 0;let n=new Set;for(let e of t.tags)e?.id&&ie(e.name)&&n.add(e.id);let r=new Set((e??[]).filter(e=>e&&!n.has(e)));if(r.size===0)return 0;let i=new Set;for(let e of t.tags)e?.id&&r.has(e.id)&&e.name&&i.add(e.name);for(let e of Object.keys(t.tagMap??{}))Array.isArray(t.tagMap[e])&&(t.tagMap[e]=t.tagMap[e].filter(e=>!r.has(e)));let a=0;for(let e=t.tags.length-1;e>=0;e--)r.has(t.tags[e]?.id)&&(t.tags.splice(e,1),a+=1);for(let e of r){J.tagMgrSelected.delete(e),J.selectedTagIds.delete(e),J.tagMgrColorId===e&&(J.tagMgrColorId=null);try{document.querySelectorAll(`.tag[id="${CSS.escape(e)}"]`).forEach(e=>e.remove())}catch{}}if(J.selectedFilterTags.size>0)for(let e of i)J.selectedFilterTags.delete(e);let o=er(`hiddenTags`),s=o.filter(e=>!i.has(e));return s.length!==o.length&&nr(`hiddenTags`,s),t.saveSettingsDebounced?.(),gE(),J.tagMgrOpen&&xO(),a}function EE(e){let t=m();if(!t?.tagMap||!e)return 0;let n=0;for(let r of Object.keys(t.tagMap)){let i=t.tagMap[r];Array.isArray(i)&&i.includes(e)&&(t.tagMap[r]=i.filter(t=>t!==e),n+=1)}return t.saveSettingsDebounced?.(),gE(),J.tagMgrOpen&&xO(),n}async function eD(e){let t=(m()?.tags??[]).find(t=>t?.id===e);t&&(ie(t.name)?Y(`info`,`自动备份标签不可删除`):await wE(`确定删除标签「${t.name}」吗？
仅移除此标签及角色卡上的标记，不会删除任何角色卡。`,`删除标签`)&&TE([e])>0&&Y(`success`,`已删除标签「${t.name}」`))}function tD(){let e=J.els;if(!e)return;e.shelf.classList.toggle(`is-char-selecting`,J.charSelectMode),fE();let t=e.grid.querySelectorAll(`[data-idx]`);for(let e of t){let t=e.dataset.avatar||``,n=J.charSelectMode&&!!t&&J.selectedCharAvatars.has(t);e.classList.toggle(`is-selected`,n);let r=e.querySelector(`.st-sel-chk`);r&&r.classList.contains(`is-checked`)!==n&&(r.classList.toggle(`is-checked`,n),r.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}hE(),aT()}function nD(e=null){J.charSelectMode=!0,e&&(J.selectedCharAvatars.add(e),J.lastSelectedCharAvatar=e),tD()}function rD(){(J.charSelectMode||J.selectedCharAvatars.size!==0)&&(J.charSelectMode=!1,J.selectedCharAvatars.clear(),J.lastSelectedCharAvatar=null,bD(),ED(),dO(),tD())}function iD(e,{shiftKey:t=!1}={}){if(e){if(J.charSelectMode||(J.charSelectMode=!0),t&&J.lastSelectedCharAvatar&&J.lastSelectedCharAvatar!==e){let t=J.lastVisibleRows.length>0?J.lastVisibleRows:Ew(),n=t.findIndex(e=>e.ch?.avatar===J.lastSelectedCharAvatar),r=t.findIndex(t=>t.ch?.avatar===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!J.selectedCharAvatars.has(e);for(let e=i;e<=a;e++){let n=t[e]?.ch?.avatar;n&&(o?J.selectedCharAvatars.add(n):J.selectedCharAvatars.delete(n))}J.lastSelectedCharAvatar=e,tD();return}}J.selectedCharAvatars.has(e)?J.selectedCharAvatars.delete(e):J.selectedCharAvatars.add(e),J.lastSelectedCharAvatar=e,tD()}}function aD(e=null){J.tagSelectMode=!0,J.tagBatchColorOpen=!1,e&&(J.selectedTagIds.add(e),J.lastSelectedTagId=e),iT()}function oD(){(J.tagSelectMode||J.selectedTagIds.size!==0)&&(J.tagSelectMode=!1,J.selectedTagIds.clear(),J.lastSelectedTagId=null,J.tagBatchColorOpen=!1,iT())}function sD(e,{shiftKey:t=!1}={}){if(e){if(J.tagSelectMode||(J.tagSelectMode=!0),t&&J.lastSelectedTagId&&J.lastSelectedTagId!==e){let t=_w().tagList,n=t.findIndex(e=>e.id===J.lastSelectedTagId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!J.selectedTagIds.has(e);for(let e=i;e<=a;e++)o?J.selectedTagIds.add(t[e].id):J.selectedTagIds.delete(t[e].id);J.lastSelectedTagId=e,iT();return}}J.selectedTagIds.has(e)?J.selectedTagIds.delete(e):J.selectedTagIds.add(e),J.lastSelectedTagId=e,iT()}}function cD(e,{selector:t,ignoreSelector:n=`button, input, a, label`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},bC))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>xC&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}function lD(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}async function uD(e,t){let n=m(),r=(e??[]).filter(e=>e?.id),i=(t??[]).filter(e=>e?.avatar);if(!n||r.length===0||i.length===0)return;n.tagMap=n.tagMap||{};let a=0,o=0;for(let e=0;e<i.length;e++){let t=i[e].avatar,s=Array.isArray(n.tagMap[t])?n.tagMap[t]:[],c=null;for(let e=0;e<r.length;e++){let t=r[e].id;(c??s).includes(t)||(c||(c=[...s]),c.push(t),a+=1)}c&&(n.tagMap[t]=c,o+=1)}a===0?Y(`info`,i.length===1&&r.length===1?`「${i[0].name}」已有标签「${r[0].name}」`:`选中的角色卡均已拥有这些标签`):(n.saveSettingsDebounced?.(),i.length===1&&r.length===1?Y(`success`,`已为「${i[0].name}」添加标签「${r[0].name}」`):r.length===1?Y(`success`,`已为 ${o} 张角色卡添加标签「${r[0].name}」`):Y(`success`,`已为 ${o} 张角色卡批量添加 ${r.length} 个标签`),gE(),J.tagMgrOpen&&xO())}function dD(e,t){let n=m();if(!n?.tagMap||!e?.id)return 0;let r=(t??[]).filter(e=>e?.avatar),i=0;for(let t of r){let r=n.tagMap[t.avatar];Array.isArray(r)&&r.includes(e.id)&&(n.tagMap[t.avatar]=r.filter(t=>t!==e.id),i+=1)}return i>0?(n.saveSettingsDebounced?.(),Y(`success`,`已将 ${i} 张角色卡移出标签「${e.name}」`),gE(),J.tagMgrOpen&&xO()):Y(`info`,`选中的角色卡均不在此标签中`),i}async function fD(e,t=!0){let n=m(),r=(e??[]).filter(e=>e?.avatar);if(!n||r.length===0)return;let i=r.filter(e=>C(e)!==!!t);if(i.length===0){Y(`info`,t?`选中的角色卡均已在收藏夹中`:`选中的角色卡均未收藏`);return}let a=0,o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=0,c=Math.min(4,i.length);await Promise.all(Array.from({length:c},async()=>{for(;s<i.length;){let e=i[s++];try{if(!(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:o,body:JSON.stringify({avatar:e.avatar,fav:!!t,data:{extensions:{fav:!!t}}})})).ok)continue;e.fav=!!t,e.data?.extensions&&(e.data.extensions.fav=!!t),a+=1}catch{}}})),a>0?(Y(`success`,a===1&&r.length===1?t?`已将「${i[0].name}」加入收藏`:`已取消收藏「${i[0].name}」`:t?`已将 ${a} 张角色卡加入收藏`:`已取消收藏 ${a} 张角色卡`),gE()):Y(`error`,t?`批量加入收藏失败`:`批量取消收藏失败`)}function pD(e,t){let n=m();if(!n||!Array.isArray(n.tags))return 0;let r=new Set((e??[]).filter(Boolean)),i=0;for(let e of n.tags)e?.id&&r.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&(n.saveSettingsDebounced?.(),gE(),J.tagMgrOpen&&xO()),i}function mD(e){let t=m();if(!t?.tagMap)return 0;let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=0;for(let e of Object.keys(t.tagMap)){let i=t.tagMap[e];if(!Array.isArray(i))continue;let a=i.filter(e=>!n.has(e));a.length!==i.length&&(t.tagMap[e]=a,r+=1)}return t.saveSettingsDebounced?.(),gE(),J.tagMgrOpen&&xO(),r}async function hD(e){let t=m();if(!t||!Array.isArray(t.tags))return;let n=t.tags.filter(t=>t?.id&&e.includes(t.id));if(n.length<2)return;let r=n[0].name,i=``,a=`将选中的 ${n.length} 个标签合并为一个标签，请输入合并后的名称：`;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(a,t.POPUP_TYPE.INPUT,r,{okButton:`确认合并`,cancelButton:`取消`});i=typeof e==`string`?e.trim():``}else i=String(window.prompt(a,r)??``).trim();if(!i)return;let o=t.tags.find(e=>e?.name?.toLowerCase()===i.toLowerCase());o||(o=n[0],o.name=i);let s=new Set(n.map(e=>e.id).filter(e=>e!==o.id));t.tagMap=t.tagMap||{};for(let e of Object.keys(t.tagMap)){let n=t.tagMap[e];if(!Array.isArray(n)||!n.some(e=>s.has(e)))continue;let r=n.filter(e=>!s.has(e));r.includes(o.id)||r.push(o.id),t.tagMap[e]=r}for(let e=t.tags.length-1;e>=0;e--)s.has(t.tags[e]?.id)&&t.tags.splice(e,1);if(J.selectedTagIds.clear(),J.selectedTagIds.add(o.id),J.selectedFilterTags.size>0){let e=!1;for(let t of n)J.selectedFilterTags.delete(t.name)&&(e=!0);e&&J.selectedFilterTags.add(o.name)}let c=er(`hiddenTags`),l=new Set(n.map(e=>e.name));if(c.some(e=>l.has(e))){let e=c.filter(e=>!l.has(e));c.includes(o.name)&&!e.includes(o.name)&&e.push(o.name),nr(`hiddenTags`,e)}t.saveSettingsDebounced?.(),Y(`success`,`已将 ${n.length} 个标签合并为「${o.name}」`),gE(),J.tagMgrOpen&&xO()}function gD(e,t,n=`before`){let r=m();if(!r||!Array.isArray(r.tags))return!1;let i=new Set((e??[]).filter(Boolean));if(i.size===0||!t||i.has(t))return!1;let a=O(iw(),r).map(e=>e.id),o=a.filter(e=>i.has(e));if(o.length===0)return!1;let s=a.filter(e=>!i.has(e)),c=s.indexOf(t);if(c<0)return!1;s.splice(n===`after`?c+1:c,0,...o);let l=new Map(s.map((e,t)=>[e,t+1]));for(let e of r.tags)e?.id&&l.has(e.id)&&(e.sort_order=l.get(e.id));return r.saveSettingsDebounced?.(),iT(),!0}function _D(){let e=J.draggingCharAvatars.length>0;J.draggingCharAvatars=[],document.body.classList.remove(`st-dragging-card`),J.els?.shelf?.querySelectorAll(`.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),J.els?.shelf?.querySelectorAll(`.is-drop-over`).forEach(e=>e.classList.remove(`is-drop-over`)),e&&(iT(),hE())}function vD(){let e=J.draggingTagIds.length>0;J.draggingTagIds=[],document.body.classList.remove(`st-dragging-tag`),J.els?.shelf?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after, .is-tag-drop-target`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`,`is-tag-drop-target`)),e&&aT()}function yD(){if(nT().length===0)return;J.batchTagEl||CD(),J.batchTagOpen=!0,J.batchTagQuery=``,J.batchTagChanges.clear();let e=J.batchTagEl.querySelector(`.st-bt-search`);e&&(e.value=``),J.batchTagEl.classList.add(`is-open`),J.batchTagEl.setAttribute(`aria-hidden`,`false`),SD()}function bD(){J.batchTagEl&&(J.batchTagOpen=!1,J.batchTagChanges.clear(),J.batchTagEl.classList.remove(`is-open`),J.batchTagEl.setAttribute(`aria-hidden`,`true`))}function xD(e,t,n){let r=0;for(let i of t){let t=n?.tagMap?.[i.avatar];Array.isArray(t)&&t.includes(e)&&(r+=1)}return r===0?{state:`none`,count:r}:r===t.length?{state:`all`,count:r}:{state:`partial`,count:r}}function SD(){let e=J.batchTagEl;if(!e||!J.batchTagOpen)return;let t=m(),n=_w(),r=nT(n),i=n.tagList,a=J.batchTagQuery.trim().toLowerCase(),o=a?i.filter(e=>e.name.toLowerCase().includes(a)):i,s=new Map,l=t?.tagMap;if(l&&typeof l==`object`)for(let e=0;e<r.length;e++){let t=l[r[e].avatar];if(Array.isArray(t))for(let e=0;e<t.length;e++){let n=t[e];s.set(n,(s.get(n)??0)+1)}}let u=e.querySelector(`.st-bt-sub`);u&&(u.textContent=`已选 ${r.length} 张角色卡`);let d=e.querySelector(`[data-bt="apply"]`);if(d){let e=J.batchTagChanges.size;d.disabled=e===0,d.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}let f=e.querySelector(`.st-bt-list`);f&&(f.innerHTML=o.length===0?`<div class="st-tm-empty">${i.length===0?`还没有标签，在上方新建并自动勾选。`:`没有匹配的标签。`}</div>`:o.map(e=>{let t=s.get(e.id)??0,n=t===0?`none`:t===r.length?`all`:`partial`,i=J.batchTagChanges.get(e.id)||null,a=i===`add`?`all`:i===`remove`?`none`:n,o=i===`add`?`<span class="st-bt-diff is-add">+ 批量添加</span>`:i===`remove`?`<span class="st-bt-diff is-rm">- 批量移除</span>`:n===`partial`?`<span class="st-bt-diff is-mix">${t}/${r.length} 已有</span>`:n===`all`?`<span class="st-bt-diff is-done">全部已有</span>`:``;return`
                <button type="button" class="st-bt-row${a===`all`?` is-all`:a===`partial`?` is-partial`:``}" data-bt-tag="${c(e.id)}">
                    <span class="st-bt-box">
                        ${a===`all`?`<i class="fa-solid fa-check"></i>`:a===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                    <span class="st-bt-name">${c(e.name)}</span>
                    ${o}
                </button>`}).join(``))}function CD(){document.getElementById(sC)?.remove();let e=document.createElement(`div`);e.id=sC,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-bt-card" role="dialog" aria-label="批量管理角色卡标签">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-tags"></i>
                    <h3>批量设置标签</h3>
                    <span class="st-tm-total st-bt-sub">已选 0 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bt="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-tm-toolbar">
                <div class="st-tm-create-row">
                    <input type="text" class="st-tm-new-in st-bt-new-in" placeholder="输入新标签名，按回车创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-bt="create">
                        <i class="fa-solid fa-plus"></i> 新建
                    </button>
                </div>
                <input type="search" class="st-tm-search st-bt-search" placeholder="筛选已有标签…" autocomplete="off" spellcheck="false">
            </div>
            <div class="st-bt-list"></div>
            <footer class="st-tm-foot">
                <span class="st-tm-foot-hint">点击标签切换添加或移除</span>
                <div class="st-bt-foot-ops">
                    <button type="button" class="st-btn st-btn-ghost" data-bt="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-bt="apply" disabled>应用更改</button>
                </div>
            </footer>
        </div>`,document.body.appendChild(e),J.batchTagEl=e;let t=e.querySelector(`.st-bt-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=SE(e);n?.tag&&(t.value=``,J.batchTagChanges.set(n.tag.id,`add`),iT(),SD())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-bt-search`);r?.addEventListener(`input`,()=>{J.batchTagQuery=r.value,SD()}),e.addEventListener(`click`,async t=>{if(t.target===e)return bD();let r=t.target.closest(`[data-bt]`)?.dataset.bt;if(r===`close`)return bD();if(r===`create`)return n();if(r===`apply`){let e=m(),t=nT();if(!e||t.length===0)return bD();e.tagMap=e.tagMap||{};let n=0,r=0;for(let[i,a]of J.batchTagChanges.entries())for(let o of t){let t=Array.isArray(e.tagMap[o.avatar])?e.tagMap[o.avatar]:[];a===`add`?t.includes(i)||(e.tagMap[o.avatar]=[...t,i],n+=1):a===`remove`&&t.includes(i)&&(e.tagMap[o.avatar]=t.filter(e=>e!==i),r+=1)}e.saveSettingsDebounced?.(),bD();let i=[];n>0&&i.push(`添加 ${n} 项`),r>0&&i.push(`移除 ${r} 项`),Y(`success`,i.length>0?`标签已更新（${i.join(`，`)}）`:`标签无变更`),gE(),J.tagMgrOpen&&xO();return}let i=t.target.closest(`[data-bt-tag]`);if(i){let e=i.dataset.btTag,t=xD(e,nT(),m()),n=J.batchTagChanges.get(e)||null;n===`add`?t.state===`none`?J.batchTagChanges.delete(e):J.batchTagChanges.set(e,`remove`):n===`remove`?t.state===`all`?J.batchTagChanges.delete(e):J.batchTagChanges.set(e,`add`):t.state===`all`?J.batchTagChanges.set(e,`remove`):J.batchTagChanges.set(e,`add`),SD()}})}function wD(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}async function TD(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;J.batchDelEl||nO(),J.batchDelAvatars=t,J.batchDelOpen=!0,J.batchDelBusy=!1,J.batchDelWorlds=[];let n=iw(),r=new Set(t),i=n.filter(e=>e?.avatar&&r.has(e.avatar));if(i.length===0)return;let o=null;try{o=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)}catch{o=null}let s=Array.isArray(o?.world_names)?o.world_names:[],c=s.length>0?new Set(s):null,l=Array.isArray(o?.world_info?.charLore)?o.world_info.charLore:[],u=new Map;for(let e of l)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.length>0&&u.set(e.name,e.extraBooks);let d=new Set,f=[];for(let e of i){let t=String(e?.data?.extensions?.world??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t));let n=wD(e),r=u.get(n);if(r)for(let e of r){let t=String(e??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t))}}let p=new Map;if(d.size>0)for(let e=0;e<n.length;e++){let t=n[e];if(!t?.avatar||r.has(t.avatar))continue;let i=t.name||t.avatar,a=String(t?.data?.extensions?.world??``).trim();a&&d.has(a)&&(p.has(a)||p.set(a,[]),p.get(a).push(i));let o=wD(t),s=u.get(o);if(s)for(let e=0;e<s.length;e++){let t=String(s[e]??``).trim();t&&t!==a&&d.has(t)&&(p.has(t)||p.set(t,[]),p.get(t).push(i))}}J.batchDelWorlds=f.map(e=>({name:e,sharedWith:p.get(e)??[]})),J.batchDelEl.classList.add(`is-open`),J.batchDelEl.setAttribute(`aria-hidden`,`false`),eO()}function ED(){J.batchDelEl&&!J.batchDelBusy&&(J.batchDelOpen=!1,J.batchDelAvatars=[],J.batchDelWorlds=[],J.batchDelEl.classList.remove(`is-open`),J.batchDelEl.setAttribute(`aria-hidden`,`true`))}function eO(){let e=J.batchDelEl;if(!e||!J.batchDelOpen)return;let t=new Set(J.batchDelAvatars),n=iw().filter(e=>e?.avatar&&t.has(e.avatar)),r=n.slice(0,8).map(e=>e.name||e.avatar),i=Math.max(0,n.length-r.length),a=J.batchDelWorlds.filter(e=>e.sharedWith.length===0);e.innerHTML=`
        <div class="st-bd-card" role="alertdialog" aria-label="批量删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>确认批量删除 ${n.length} 张角色卡？</h4>
                    <p>此操作不可撤销。默认仅删除角色卡，<strong>聊天记录</strong>与<strong>关联世界书</strong>可按需勾选。</p>
                </div>
            </div>

            <div class="st-bd-preview">
                ${r.map(e=>`<span class="st-bd-pill">${c(e)}</span>`).join(``)}
                ${i>0?`<span class="st-bd-pill is-more">+ 其余 ${i} 张</span>`:``}
            </div>

            <div class="st-del-opts">
                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-regular fa-comments"></i> 聊天记录</span>
                        <em>可选</em>
                    </div>
                    <label class="st-del-opt">
                        <input type="checkbox" name="bdel-chats">
                        <div>
                            <span class="st-del-opt-t">同步删除这 ${n.length} 个角色的全部聊天记录</span>
                            <span class="st-del-opt-s">不勾选则保留聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 关联世界书（${J.batchDelWorlds.length} 本）</span>
                        ${a.length>0?`<button type="button" class="st-bd-sel-exc" data-bd="select-exclusive">全选未共用 (${a.length})</button>`:J.batchDelWorlds.length>0?`<em>均与其他角色共用</em>`:`<em>无关联世界书</em>`}
                    </div>
                    ${J.batchDelWorlds.length>0?`<div class="st-bd-world-list">
                                   ${J.batchDelWorlds.map(e=>`
                                       <label class="st-del-opt">
                                           <input type="checkbox" name="bdel-world" value="${c(e.name)}" data-exclusive="${e.sharedWith.length===0?`1`:`0`}">
                                           <div>
                                               <span class="st-del-opt-t">同步删除世界书「${c(e.name)}」</span>
                                               ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 另有 ${e.sharedWith.length} 张角色卡（${c(e.sharedWith.slice(0,2).join(`、`))}${e.sharedWith.length>2?` 等`:``}）也在使用</span>`:`<span class="st-del-opt-s">仅所选角色使用 · 不勾选则保留</span>`}
                                           </div>
                                       </label>`).join(``)}
                               </div>`:`<div class="st-del-note">所选角色卡未绑定独立世界书。</div>`}
                </div>
            </div>

            <div class="st-del-acts">
                <span class="st-bd-progress"></span>
                <button type="button" class="st-btn st-btn-ghost" data-bd="cancel">取消</button>
                <button type="button" class="st-btn st-btn-danger" data-bd="confirm">
                    <i class="fa-solid fa-trash-can"></i> 确认删除 ${n.length} 张角色卡
                </button>
            </div>
        </div>`}async function tO(){let e=J.batchDelEl;if(!e||J.batchDelBusy)return;let t=[...J.batchDelAvatars];if(t.length===0)return ED();let n=!!e.querySelector(`input[name="bdel-chats"]`)?.checked,r=[...e.querySelectorAll(`input[name="bdel-world"]:checked`)].map(e=>e.value).filter(Boolean);J.batchDelBusy=!0;let i=e.querySelector(`[data-bd="confirm"]`),a=e.querySelector(`[data-bd="cancel"]`),o=e.querySelector(`.st-bd-progress`);i&&(i.disabled=!0),a&&(a.disabled=!0);let s=0,c=0,l=[];try{let{deleted:e,failed:i}=await k(t,{deleteChats:n,onProgress:(e,t)=>{o&&(o.textContent=`正在删除角色 ${e+1} / ${t}…`)}});s=e.length,c=i.length;for(let t of e)J.selectedCharAvatars.delete(t);if(i.length>0&&rw(`批量删除部分失败:`,i),r.length>0)try{let e=await bf(r,{onProgress:(e,t)=>{o&&(o.textContent=`正在清理世界书 ${e+1} / ${t}…`)}});l.push(...e.deleted),e.failed.length>0&&rw(`删除世界书部分失败:`,e.failed),e.syncError&&rw(`删除世界书后同步失败:`,e.syncError)}catch(e){rw(`删除世界书异常:`,e)}let a=[`已删除 ${s} 张角色卡`];n&&a.push(`已删聊天记录`),l.length>0&&a.push(`已删 ${l.length} 本世界书`),c>0&&a.push(`${c} 张失败`),Y(c>0?`warning`:`success`,a.join(` · `))}catch(e){Y(`error`,`批量删除失败：${e.message}`)}finally{J.batchDelBusy=!1,ED(),J.selectedCharAvatars.size===0&&(J.charSelectMode=!1),gE()}}function nO(){document.getElementById(cC)?.remove();let e=document.createElement(`div`);e.id=cC,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),J.batchDelEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return ED();let n=t.target.closest(`[data-bd]`)?.dataset.bd;if(n===`cancel`)return ED();if(n===`confirm`)return void tO();if(n===`select-exclusive`){let t=[...e.querySelectorAll(`input[name="bdel-world"][data-exclusive="1"]`)],n=t.length>0&&t.every(e=>e.checked);for(let e of t)e.checked=!n}})}function rO(e){let t=e?.data?.character_book??e?.character_book;if(!t||typeof t!=`object`||!t.entries)return null;let n=Array.isArray(t.entries)?t.entries.length:typeof t.entries==`object`?Object.keys(t.entries).length:0;return n<=0?null:{book:t,entryCount:n,rawName:String(t.name??``).trim()}}function iO(e,t=null){let n=new Set,r=e?.world_info?.charLore;if(!Array.isArray(r))return n;for(let e of r)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.some(e=>{let n=String(e??``).trim();return n?!t||t.has(n):!1})&&n.add(String(e.name));return n}function aO(e,t,n){let r=String(e?.data?.extensions?.world??``).trim();if(r!==``)return!n||n.has(r)?{status:`bound`,primary:r}:{status:`dangling`,primary:r};let i=String(e?.avatar??``).replace(/\.[^.]+$/,``);return i&&t.has(i)?{status:`bound`,primary:``}:{status:`unbound`,primary:``}}async function oO(e,t){try{let n=await fetch(`/api/characters/get`,{method:`POST`,headers:t,body:JSON.stringify({avatar_url:e})});return n.ok?await n.json():null}catch{return null}}function sO(e,t){let n=String(e??``).trim()||`内嵌世界书`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!1};let r=n.replace(/\s*\(\d+\)$/,``)||n;for(let e=1;e<1e5;e++){let n=`${r} (${e})`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!0}}let i=`${r} (${Date.now()})`;return t.add(i.toLowerCase()),{targetName:i,renamed:!0}}function cO(e,t){let n=J.batchLoreEl;if(!n||!J.batchLoreOpen)return;let r=t>0?Math.min(100,Math.round(e/t*100)):0,i=n.querySelector(`.st-bl-scan-num`),a=n.querySelector(`.st-bl-prog-fill`);i&&a?(i.textContent=`${e} / ${t}`,a.style.width=`${r}%`):n.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="取消">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-bl-loading is-scanning">
                <div class="st-bl-prog-row">
                    <span><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描内嵌世界书…</span>
                    <span class="st-bl-scan-num">${e} / ${t}</span>
                </div>
                <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${r}%"></span></div>
            </div>
            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">取消</button>
            </footer>
        </div>`}async function lO(e){let t=++J.batchLoreScanSeq;J.batchLoreScanning=!0,J.batchLoreBookCache.clear();let n=null,r=null;try{await(n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)).updateWorldInfoList?.(),Array.isArray(n.world_names)&&(r=new Set(n.world_names.map(e=>String(e??``))))}catch{r=n=null}if(t!==J.batchLoreScanSeq||!J.batchLoreOpen)return;let i=new Set((Array.isArray(n?.world_names)?n.world_names:[]).map(e=>String(e??``).trim().toLowerCase()).filter(Boolean)),o=iO(n,r),s=iw(),c=s;if(e===`selected`&&J.batchLoreSourceAvatars instanceof Set)c=s.filter(e=>e?.avatar&&J.batchLoreSourceAvatars.has(e.avatar));else if(e===`visible`){let e=new Set(J.lastVisibleAvatars);c=s.filter(t=>t?.avatar&&e.has(t.avatar))}let l=[],u=0;for(let e=0;e<c.length;e++){let t=c[e];if(!t?.avatar)continue;let n=aO(t,o,r);n.status===`bound`?u+=1:l.push({ch:t,danglingWorld:n.status===`dangling`?n.primary:``})}let d=l.filter(e=>!!e.ch.shallow),f=new Map;if(d.length>0){let e=m(),n=typeof e?.getRequestHeaders==`function`?e.getRequestHeaders():{"Content-Type":`application/json`},r=0,i=0,a=0;if(cO(0,d.length),await Promise.all(Array.from({length:Math.min(6,d.length)},async()=>{for(;i<d.length;){if(t!==J.batchLoreScanSeq||!J.batchLoreOpen)return;let e=d[i++],o=await oO(e.ch.avatar,n);if(t!==J.batchLoreScanSeq||!J.batchLoreOpen)return;let s=o?rO(o):null;f.set(e.ch.avatar,s),r+=1;let c=performance.now();(r===d.length||c-a>=80)&&(a=c,cO(r,d.length))}})),t!==J.batchLoreScanSeq||!J.batchLoreOpen)return}let p=[],h=0;for(let e=0;e<l.length;e++){let{ch:t,danglingWorld:n}=l[e],r=t.shallow?f.get(t.avatar):rO(t);if(!r)continue;let{targetName:a,renamed:o}=sO(r.rawName||`${t.name||`角色`} 内嵌世界书`,i);n&&(h+=1),p.push({avatar:t.avatar,name:String(t.name||t.avatar),entryCount:r.entryCount,rawName:r.rawName,targetName:a,renamed:o,danglingWorld:n}),p.length<=80&&r.book&&J.batchLoreBookCache.set(t.avatar,r.book)}J.batchLoreScanning=!1,J.batchLoreScope=e,J.batchLoreIncludeDangling=!0,J.batchLoreItems=p,J.batchLoreSelected=new Set(p.map(e=>e.avatar)),J.batchLoreSkippedBound=u,J.batchLoreDanglingCount=h,J.batchLoreTotalScanned=c.length,J.batchLoreRenderLimit=120}async function uO({scope:e=`all`,avatars:t=null,onDone:n=null}={}){if(J.batchLoreBusy)return;J.batchLoreEl||vO(),J.batchLoreSourceAvatars=Array.isArray(t)&&t.length>0?new Set(t):null,J.batchLoreOnDone=typeof n==`function`?n:null;let r=J.batchLoreSourceAvatars?`selected`:e;J.batchLoreQuery=``,J.batchLoreCancel=!1,J.batchLoreOpen=!0,J.batchLoreEl.classList.add(`is-open`),J.batchLoreEl.setAttribute(`aria-hidden`,`false`),J.batchLoreEl.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <div class="st-bl-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描角色卡内嵌世界书…</div>
        </div>`,await lO(r),J.batchLoreOpen&&!J.batchLoreScanning&&gO()}function dO(){J.batchLoreEl&&!J.batchLoreBusy&&(J.batchLoreScanSeq+=1,J.batchLoreScanning=!1,J.batchLoreOpen=!1,J.batchLoreCancel=!1,J.batchLoreItems=[],J.batchLoreBookCache.clear(),J.batchLoreSelected.clear(),J.batchLoreSourceAvatars=null,J.batchLoreOnDone=null,J.batchLoreQuery=``,J.batchLoreEl.classList.remove(`is-open`),J.batchLoreEl.setAttribute(`aria-hidden`,`true`))}function fO(){return J.batchLoreIncludeDangling?J.batchLoreItems:J.batchLoreItems.filter(e=>!e.danglingWorld)}function pO(){let e=fO(),t=J.batchLoreQuery.trim().toLowerCase();return t?e.filter(e=>e.name.toLowerCase().includes(t)||e.targetName.toLowerCase().includes(t)):e}function mO(){let e=J.batchLoreEl;if(!e||!J.batchLoreOpen)return;let t=fO(),n=pO(),r=t.filter(e=>J.batchLoreSelected.has(e.avatar)).length,i=n.length>0&&n.every(e=>J.batchLoreSelected.has(e.avatar)),a=e.querySelector(`[data-bl="toggle-all"]`);a instanceof HTMLInputElement&&(a.checked=i,a.disabled=n.length===0||J.batchLoreBusy);let o=e.querySelector(`.st-bl-sel-stat`);o&&(o.textContent=`已选 ${r} / ${t.length}`);let s=e.querySelector(`[data-bl="confirm"]`);s instanceof HTMLButtonElement&&!J.batchLoreBusy&&(s.disabled=r===0,s.innerHTML=`<i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}`)}function hO(){let e=J.batchLoreEl?.querySelector(`.st-bl-list`);if(!e)return;let t=fO(),n=pO();if(n.length===0){e.innerHTML=`<div class="st-bl-empty">${c(t.length===0?J.batchLoreSkippedBound>0?`所有携带内嵌世界书的角色卡均已绑定，无需处理。`:J.batchLoreDanglingCount>0&&!J.batchLoreIncludeDangling?`暂无未绑定的角色卡；勾选「含失效绑定」可修复已丢失的世界书绑定。`:`没有需要绑定内嵌世界书的角色卡。`:`没有匹配的角色卡或世界书。`)}</div>`,mO();return}let r=J.batchLoreRenderLimit,i=n.slice(0,r),a=n.length-i.length,o=i.map(e=>{let t=J.batchLoreSelected.has(e.avatar),n=e.danglingWorld?`绑定已失效 · ${e.entryCount} 条`:`${e.entryCount} 条`,r=e.renamed?`已有同名世界书，将保存为「${e.targetName}」`:`将导入并绑定「${e.targetName}」`;return`
                <label class="st-bl-row${t?` is-checked`:``}">
                    <input type="checkbox" class="st-bl-chk" data-bl-avatar="${c(e.avatar)}"${t?` checked`:``}${J.batchLoreBusy?` disabled`:``}>
                    <div class="st-bl-row-info">
                        <div class="st-bl-row-top">
                            <span class="st-bl-char">${c(e.name)}</span>
                            <span class="st-bl-meta">${c(n)}</span>
                        </div>
                        <div class="st-bl-target" title="${c(r)}">
                            <i class="fa-solid fa-book-open"></i>
                            <span>${c(e.targetName)}</span>
                        </div>
                    </div>
                </label>`}).join(``);a>0&&(o+=`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-bl-more-btn" data-bl="show-more">展开更多（还有 ${a} 张）</button>`),e.innerHTML=o,mO()}function gO(){let e=J.batchLoreEl;if(!e||!J.batchLoreOpen)return;let t=fO(),n=J.batchLoreItems.length,r=t.filter(e=>J.batchLoreSelected.has(e.avatar)).length,i=!J.batchLoreSourceAvatars&&(J.filter!==`all`||J.onlyFav||J.selectedFilterTags.size>0||!!J.query.trim()),a=[`为未绑定的角色卡导入内置世界书，已有绑定保持不变`];J.batchLoreSkippedBound>0&&a.push(`已跳过 ${J.batchLoreSkippedBound} 张`),e.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                    <span class="st-tm-total">${t.length} 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="关闭"${J.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>

            <div class="st-bl-top">
                <div class="st-bl-meta-row">
                    <p class="st-bl-desc">${c(a.join(` · `))}</p>
                    ${i?`<div class="st-bl-scope-seg">
                                   <button type="button" class="${J.batchLoreScope===`all`?`is-active`:``}" data-bl-scope="all"${J.batchLoreBusy?` disabled`:``}>全部</button>
                                   <button type="button" class="${J.batchLoreScope===`visible`?`is-active`:``}" data-bl-scope="visible"${J.batchLoreBusy?` disabled`:``}>当前筛选</button>
                               </div>`:``}
                </div>
                ${n>8?`<input type="search" class="st-bl-search" placeholder="搜索角色卡或世界书…" value="${c(J.batchLoreQuery)}" autocomplete="off" spellcheck="false"${J.batchLoreBusy?` disabled`:``}>`:``}
                ${n>0?`<div class="st-bl-bar">
                               <div class="st-bl-bar-left">
                                   <label class="st-bl-all-chk">
                                       <input type="checkbox" class="st-bl-chk" data-bl="toggle-all">
                                       <span>全选</span>
                                   </label>
                                   <span class="st-bl-sel-stat">已选 ${r} / ${t.length}</span>
                               </div>
                               ${J.batchLoreDanglingCount>0?`<label class="st-bl-all-chk st-bl-dangling-chk" title="原绑定世界书已被删除的角色卡">
                                              <input type="checkbox" class="st-bl-chk" data-bl="toggle-dangling"${J.batchLoreIncludeDangling?` checked`:``}${J.batchLoreBusy?` disabled`:``}>
                                              <span>含失效绑定 (${J.batchLoreDanglingCount})</span>
                                          </label>`:``}
                           </div>`:``}
            </div>

            <div class="st-bl-list"></div>

            <div class="st-bl-progress" hidden></div>

            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">${J.batchLoreBusy?`停止剩余`:`取消`}</button>
                <button type="button" class="st-btn st-btn-primary" data-bl="confirm"${r===0||J.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}
                </button>
            </footer>
        </div>`;let o=e.querySelector(`.st-bl-search`);o?.addEventListener(`input`,()=>{J.batchLoreQuery=o.value,J.batchLoreRenderLimit=120,hO()}),hO()}async function _O(){if(J.batchLoreBusy||!J.batchLoreOpen)return;let e=fO().filter(e=>J.batchLoreSelected.has(e.avatar));if(e.length===0)return;let t=m();if(!t)return;J.batchLoreBusy=!0,J.batchLoreCancel=!1;let n=J.batchLoreEl,r=n?.querySelector(`.st-bl-progress`),i=n?.querySelector(`[data-bl="confirm"]`),o=[...n?.querySelectorAll(`[data-bl="cancel"]`)??[]],s=n?.querySelector(`.st-tm-head [data-bl="cancel"]`),l=n?.querySelector(`.st-tm-foot [data-bl="cancel"]`);s instanceof HTMLButtonElement&&(s.disabled=!0),l instanceof HTMLButtonElement&&(l.textContent=`停止剩余`),i instanceof HTMLButtonElement&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在绑定…`);for(let e of n?.querySelectorAll(`.st-bl-list input, .st-bl-bar input, [data-bl-scope]`)??[])(e instanceof HTMLInputElement||e instanceof HTMLButtonElement)&&(e.disabled=!0);let u=(e,t,n)=>{if(!r)return;let i=t>0?Math.min(100,Math.round(e/t*100)):0;r.hidden=!1,r.innerHTML=`
            <div class="st-bl-prog-row">
                <span class="st-bl-prog-txt"><i class="fa-solid fa-spinner fa-spin"></i> ${c(n)}</span>
                <span class="st-bl-prog-num">${e} / ${t}</span>
            </div>
            <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${i}%"></span></div>`},d=0,f=0,p=[];try{let n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),r=null;try{r=(await a(()=>import(`/scripts/util/AccountStorage.js`),[],import.meta.url))?.accountStorage??null}catch{r=null}let i=Array.isArray(n.world_names)?new Set(n.world_names.map(e=>String(e??``))):null,o=iO(n,i),s=new Map;for(let e of iw())e?.avatar&&s.set(e.avatar,e);let c=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`};for(let t=0;t<e.length&&!J.batchLoreCancel;t++){let a=e[t];u(t,e.length,`正在绑定「${a.name}」…`);let l=s.get(a.avatar);if(!l){p.push({name:a.name,error:`角色卡不存在`});continue}let m=aO(l,o,i);if(m.status===`bound`||m.status===`dangling`&&!J.batchLoreIncludeDangling){f+=1;continue}let h=J.batchLoreBookCache.get(l.avatar)??rO(l)?.book??null;if(J.batchLoreBookCache.delete(l.avatar),!h&&l.shallow){let e=await oO(l.avatar,c);h=e?rO(e)?.book??null:null}if(!h)f+=1;else try{let e=Array.isArray(h.entries)?h:{...h,entries:Object.values(h.entries)},t=typeof n.convertCharacterBook==`function`?n.convertCharacterBook(e):{entries:{}};if(typeof n.saveWorldInfo!=`function`)throw Error(`当前酒馆版本暂不支持保存世界书`);let o=await fs(a.targetName,t,{wiMod:n,updateList:!1}),s=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:c,body:JSON.stringify({avatar:l.avatar,data:{extensions:{world:o}}})});if(!s.ok)throw Error(`HTTP ${s.status}`);l.data=l.data||{},l.data.extensions=l.data.extensions||{},l.data.extensions.world=o,i?.add(o);try{r?.setItem?.(`AlertWI_${l.avatar}`,`true`)}catch{}d+=1}catch(e){console.warn(`[BetterTavern UI] 批量绑定内嵌世界书失败:`,a.name,e),p.push({name:a.name,error:e?.message||String(e)})}}u(e.length,e.length,`正在刷新世界书列表…`);try{await n.updateWorldInfoList?.()}catch(e){console.warn(`[BetterTavern UI] 批量绑定后刷新世界书列表失败:`,e)}let l=[];d>0&&l.push(`已绑定 ${d} 张`),f>0&&l.push(`跳过 ${f} 张`),J.batchLoreCancel&&l.push(`已停止剩余任务`),p.length>0&&l.push(`失败 ${p.length} 张`),p.length>0?Y(`warning`,`内嵌世界书绑定完成：${l.join(`，`)}`):d>0?Y(`success`,`已为 ${d} 张角色卡导入并绑定内嵌世界书${J.batchLoreCancel?`（已停止剩余）`:``}`):Y(`info`,l.join(`，`)||`没有需要更新的绑定`)}catch(e){Y(`error`,`批量绑定内嵌世界书失败：${e?.message||e}`)}finally{J.batchLoreBusy=!1,J.batchLoreCancel=!1;for(let e of o)e instanceof HTMLButtonElement&&(e.disabled=!1);let e=J.batchLoreOnDone;dO(),hw(),gE();try{e?.()}catch{}}}function vO(){document.getElementById(lC)?.remove();let e=document.createElement(`div`);e.id=lC,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),J.batchLoreEl=e,e.addEventListener(`change`,e=>{if(J.batchLoreBusy)return;let t=e.target;if(!(t instanceof HTMLInputElement))return;if(t.dataset.bl===`toggle-dangling`){J.batchLoreIncludeDangling=t.checked,J.batchLoreRenderLimit=120,gO();return}if(t.dataset.bl===`toggle-all`){let e=pO();if(t.checked)for(let t of e)J.batchLoreSelected.add(t.avatar);else for(let t of e)J.batchLoreSelected.delete(t.avatar);hO();return}let n=t.dataset.blAvatar;n&&(t.checked?J.batchLoreSelected.add(n):J.batchLoreSelected.delete(n),t.closest(`.st-bl-row`)?.classList.toggle(`is-checked`,t.checked),mO())}),e.addEventListener(`click`,async t=>{if(t.target===e){J.batchLoreBusy||dO();return}let n=t.target.closest(`[data-bl-scope]`);if(n&&!J.batchLoreBusy){let e=n.dataset.blScope;e&&e!==J.batchLoreScope&&(await lO(e),J.batchLoreOpen&&!J.batchLoreScanning&&gO());return}let r=t.target.closest(`[data-bl]`)?.dataset.bl;if(r===`cancel`){if(J.batchLoreBusy){J.batchLoreCancel=!0;let t=e.querySelector(`.st-tm-foot [data-bl="cancel"]`);t instanceof HTMLButtonElement&&(t.disabled=!0,t.textContent=`正在停止…`)}else dO()}else{if(r===`confirm`)return void _O();r===`show-more`&&(J.batchLoreRenderLimit+=120,hO())}})}function yO(){J.tagMgrEl||SO(),J.tagMgrOpen=!0,J.tagMgrQuery=``,J.tagMgrSelected.clear(),J.tagMgrColorId=null,J.tagMgrEl.classList.add(`is-open`),J.tagMgrEl.setAttribute(`aria-hidden`,`false`),xO()}function bO(){J.tagMgrEl&&(J.tagMgrOpen=!1,J.tagMgrColorId=null,J.tagMgrSelected.clear(),J.tagMgrEl.classList.remove(`is-open`),J.tagMgrEl.setAttribute(`aria-hidden`,`true`))}function xO(){let e=J.tagMgrEl;if(!e||!J.tagMgrOpen)return;let t=m(),n=O(iw(),t),r=J.tagMgrQuery.trim().toLowerCase(),i=r?n.filter(e=>e.name.toLowerCase().includes(r)):n,a=n.filter(e=>e.count===0&&!ie(e.name)),o=i.filter(e=>!ie(e.name)),s=o.length>0&&o.every(e=>J.tagMgrSelected.has(e.id)),l=e.querySelector(`.st-tm-total`);l&&(l.textContent=`${n.length} 个`);let u=e.querySelector(`.st-tm-search-wrap`);u&&(u.hidden=n.length<6);let d=e.querySelector(`[data-tm="toggle-all"]`);d&&(d.checked=s,d.disabled=i.length===0);let f=e.querySelector(`[data-tm="clean-unused"]`);f&&(f.disabled=a.length===0,f.innerHTML=`<i class="fa-solid fa-broom"></i> 清理空标签（${a.length}）`);let p=e.querySelector(`[data-tm="delete-selected"]`);p&&(p.disabled=J.tagMgrSelected.size===0,p.innerHTML=`<i class="fa-solid fa-trash-can"></i> 批量删除（${J.tagMgrSelected.size}）`);let h=e.querySelector(`.st-tm-list`);if(!h)return;if(i.length===0){h.innerHTML=`<div class="st-tm-empty">${n.length===0?`还没有标签，在上方输入名称即可创建。`:`没有匹配的标签。`}</div>`;return}let g=xw();h.innerHTML=i.map(e=>{let t=ie(e.name),n=g.has(e.name),r=e.name.replace(/\u200B/g,``),i=!t&&J.tagMgrSelected.has(e.id),a=J.tagMgrColorId===e.id?`<div class="st-tm-palette">
                       ${tw.map(t=>`<button type="button" class="st-tm-swatch${e.color===t?` is-active`:``}" data-tm-set-color="${c(e.id)}" data-color="${t}" style="background:${t}" title="选择颜色"></button>`).join(``)}
                       <label class="st-tm-custom-color" title="自定义颜色">
                           <i class="fa-solid fa-eye-dropper"></i>
                           <input type="color" data-tm-color-pick="${c(e.id)}" value="${c(e.color||`#4f8cff`)}">
                       </label>
                       <button type="button" class="st-tm-clear-color" data-tm-set-color="${c(e.id)}" data-color="">清除颜色</button>
                   </div>`:``;return`
                <div class="st-tm-item${i?` is-selected`:``}${t?` is-protected`:``}${n?` is-hidden-tag`:``}" data-tm-id="${c(e.id)}">
                    <div class="st-tm-row">
                        <input type="checkbox" class="st-tm-chk" data-tm-chk="${c(e.id)}"${i?` checked`:``}${t?` disabled title="系统备份标签不可批量删除"`:``}>
                        <button type="button" class="st-tm-color-btn" data-tm-color-toggle="${c(e.id)}" title="点击修改标签颜色" style="${e.color?`background:${c(e.color)}`:``}"></button>
                        <input type="text" class="st-tm-name-in" data-tm-rename="${c(e.id)}" value="${c(e.name)}" aria-label="标签名称"${t?` readonly title="自动备份标签不可改名"`:``}>
                        <button type="button" class="st-tm-count${e.count===0?` is-zero`:``}" data-tm-jump="${c(e.name)}" title="在书架中筛选此标签">
                            ${e.count} 张卡
                        </button>
                        <button type="button" class="st-icon-btn st-tm-op st-tm-hide-btn${n?` is-hidden`:``}" data-tm-hide="${c(e.name)}" title="${n?`取消首页隐藏「${c(r)}」`:`在首页隐藏「${c(r)}」`}">
                            <i class="fa-regular ${n?`fa-eye`:`fa-eye-slash`}"></i>
                        </button>
                        ${e.count>0&&!t?`<button type="button" class="st-icon-btn st-tm-op" data-tm-unbind="${c(e.id)}" title="清空此标签下的角色绑定（保留标签）">
                                       <i class="fa-solid fa-link-slash"></i>
                                   </button>`:`<span class="st-tm-op-ph"></span>`}
                        ${t?`<span class="st-icon-btn st-tm-op" title="自动备份标签不可删除" aria-label="自动备份标签不可删除"><i class="fa-solid fa-lock"></i></span>`:`<button type="button" class="st-icon-btn st-tm-op is-danger" data-tm-del="${c(e.id)}" title="删除标签「${c(r)}」">
                                       <i class="fa-solid fa-trash-can"></i>
                                   </button>`}
                    </div>
                    ${a}
                </div>`}).join(``)}function SO(){document.getElementById(oC)?.remove();let e=document.createElement(`div`);e.id=oC,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
        <div class="st-tm-card" role="dialog" aria-label="标签管理">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-tags"></i>
                    <h3>标签管理</h3>
                    <span class="st-tm-total">0 个</span>
                </div>
                <button type="button" class="st-icon-btn" data-tm="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>

            <div class="st-tm-toolbar">
                <div class="st-tm-create-row">
                    <input type="text" class="st-tm-new-in" placeholder="输入新标签名，回车或点击创建…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-btn st-btn-primary st-btn-xs" data-tm="create">
                        <i class="fa-solid fa-plus"></i> 新建标签
                    </button>
                </div>
                <div class="st-tm-batch-row">
                    <label class="st-tm-all-chk">
                        <input type="checkbox" data-tm="toggle-all">
                        <span>全选</span>
                    </label>
                    <div class="st-tm-search-wrap" hidden>
                        <input type="search" class="st-tm-search" placeholder="搜索标签…" autocomplete="off" spellcheck="false">
                    </div>
                    <div class="st-tm-batch-ops">
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-tm="clean-unused" disabled>
                            <i class="fa-solid fa-broom"></i> 清理空标签（0）
                        </button>
                        <button type="button" class="st-btn st-btn-danger st-btn-xs" data-tm="delete-selected" disabled>
                            <i class="fa-solid fa-trash-can"></i> 批量删除（0）
                        </button>
                    </div>
                </div>
            </div>

            <div class="st-tm-list"></div>

            <footer class="st-tm-foot">
                <span class="st-tm-foot-hint">可直接修改名称与颜色，也可将角色卡拖到左侧标签快速分类</span>
                <button type="button" class="st-btn st-btn-primary" data-tm="close">完成</button>
            </footer>
        </div>`,document.body.appendChild(e),J.tagMgrEl=e;let t=e.querySelector(`.st-tm-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=SE(e);n?.tag&&(t.value=``,Y(n.created?`success`:`info`,n.created?`已创建标签「${n.tag.name}」`:`标签「${n.tag.name}」已存在`),gE(),xO())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-tm-search`);r?.addEventListener(`input`,()=>{J.tagMgrQuery=r.value,xO()}),e.addEventListener(`click`,async t=>{if(t.target===e){bO();return}let r=t.target.closest(`[data-tm]`)?.dataset.tm;if(r===`close`)return bO();if(r===`create`)return n();if(r===`clean-unused`){let e=O(iw(),m()).filter(e=>e.count===0&&!ie(e.name));if(e.length===0||!await wE(`确定清理全部 ${e.length} 个空标签吗？`,`清理 ${e.length} 个空标签`))return;let t=TE(e.map(e=>e.id));t>0&&Y(`success`,`已清理 ${t} 个空标签`);return}if(r===`delete-selected`){let e=[...J.tagMgrSelected];if(e.length===0||!await wE(`确定批量删除选中的 ${e.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${e.length} 个标签`))return;let t=TE(e);t>0&&Y(`success`,`已批量删除 ${t} 个标签`);return}let i=t.target.closest(`[data-tm-color-toggle]`);if(i){let e=i.dataset.tmColorToggle;J.tagMgrColorId=J.tagMgrColorId===e?null:e,xO();return}let a=t.target.closest(`[data-tm-set-color]`);if(a){let e=a.dataset.tmSetColor,t=a.dataset.color||``,n=m(),r=(n?.tags??[]).find(t=>t?.id===e);r&&(r.color=t,n.saveSettingsDebounced?.(),gE(),xO());return}let o=t.target.closest(`[data-tm-hide]`);if(o){Cw(o.dataset.tmHide);return}let s=t.target.closest(`[data-tm-jump]`);if(s){J.filter=`all`,J.selectedFilterTags.clear(),J.selectedFilterTags.add(s.dataset.tmJump),bO(),dw(!1),gE();return}let c=t.target.closest(`[data-tm-unbind]`);if(c){let e=c.dataset.tmUnbind,t=(m()?.tags??[]).find(t=>t?.id===e);if(!t)return;if(ie(t.name)){Y(`info`,`自动备份标签不可批量清空`);return}if(!await wE(`确定移除所有角色卡上的「${t.name}」标签吗？（标签本身会保留）`,`清空关联`))return;Y(`success`,`已从 ${EE(e)} 张角色卡移除标签「${t.name}」`);return}let l=t.target.closest(`[data-tm-del]`);l&&await eD(l.dataset.tmDel)}),e.addEventListener(`change`,e=>{if(e.target.matches(`[data-tm="toggle-all"]`)){let t=O(iw(),m()),n=J.tagMgrQuery.trim().toLowerCase(),r=n?t.filter(e=>e.name.toLowerCase().includes(n)):t;if(e.target.checked)for(let e of r)ie(e.name)||J.tagMgrSelected.add(e.id);else for(let e of r)J.tagMgrSelected.delete(e.id);xO();return}let t=e.target.closest(`[data-tm-chk]`);if(t){let e=t.dataset.tmChk;t.checked?J.tagMgrSelected.add(e):J.tagMgrSelected.delete(e),xO();return}let n=e.target.closest(`[data-tm-color-pick]`);if(n){let e=n.dataset.tmColorPick,t=m(),r=(t?.tags??[]).find(t=>t?.id===e);r&&(r.color=n.value,t.saveSettingsDebounced?.(),gE(),xO());return}let r=e.target.closest(`[data-tm-rename]`);if(r){let e=r.dataset.tmRename,t=r.value.trim(),n=m(),i=(n?.tags??[]).find(t=>t?.id===e);if(!i)return;if(ie(i.name)){r.value=i.name,Y(`info`,`自动备份标签不可重命名`);return}if(!t){r.value=i.name;return}if(t===i.name)return;if((n.tags??[]).find(n=>n?.id!==e&&n?.name?.toLowerCase()===t.toLowerCase())){Y(`warning`,`已存在同名标签「${t}」`),r.value=i.name;return}let a=i.name;i.name=t,J.selectedFilterTags.has(a)&&(J.selectedFilterTags.delete(a),J.selectedFilterTags.add(t));let o=er(`hiddenTags`);o.includes(a)&&nr(`hiddenTags`,o.map(e=>e===a?t:e)),n.saveSettingsDebounced?.(),Y(`success`,`标签已重命名为「${t}」`),gE(),xO()}})}function CO(e){if(TO(null),e===`batch`)J.onOpenBatchImport?.({tab:`local`});else if(e===`url`)J.onOpenBatchImport?.({tab:`url`});else if(e===`file`){let e=document.getElementById(`character_import_file`);e instanceof HTMLElement&&e.click()}else e===`create-empty`?yE():e===`temp-chat`?bE():e===`bind-embedded-worlds`?uO({scope:`all`}):e===`native-manage`&&J.onOpenNativeChars?.()}function wO(){let e=J.els,t=J.openMenu;if(!e||!t)return;let n=window.innerWidth<=SC,r=null,i=null,a=n?`start`:`end`;t===`width`?(r=e.widthMenu,i=e.widthBtn):t===`sort`?(r=e.sortMenu,i=e.sortBtn):t===`import`&&(r=e.importMenu,i=e.importCaret?.closest(`.st-split-btn`)||e.importCaret,a=n?`center`:`end`),r&&i&&ee(r,i,{align:a,preferSide:`bottom`,gap:6,margin:8,safeBottom:n?66:12,maxHeight:420})}function TO(e){if(J.openMenu=e,!J.els)return;if(J.els.sortMenu.classList.toggle(`is-open`,e===`sort`),J.els.importMenu.classList.toggle(`is-open`,e===`import`),J.els.widthMenu?.classList.toggle(`is-open`,e===`width`),J.els.mobTray?.classList.toggle(`has-open-menu`,!!e),!e){A(J.els.sortMenu),A(J.els.importMenu),A(J.els.widthMenu);return}x6(!1);let t=!1;Z.isMobile&&(Z.mode===`scroll`?(t=!!Z.scrollCollapsed,sT(),Z.scrollCollapsed=!1,Z.scrollAccum=0,fT()):Z.mode===`button`&&!Z.buttonFolded&&(t=!!J.els.mobTray?.classList.contains(`is-mob-tray-folded`),cT(),J.els.mobTray?.classList.remove(`is-mob-tray-folded`),J.els.mainHeading?.classList.remove(`has-mob-tray-scrolled`))),e===`width`&&EO(),wO(),t&&requestAnimationFrame(()=>{J.openMenu===e&&wO()})}function EO(){let e=J.els;if(!e?.widthMenu)return;let t=N(),n=window.innerWidth<=768,r=n?t.cardWidthMobile:t.cardWidthDesktop;e.widthBtnVal&&(e.widthBtnVal.textContent=`${r}px`),e.widthPcIn&&(e.widthPcIn.value=String(t.cardWidthDesktop)),e.widthPcVal&&(e.widthPcVal.textContent=`${t.cardWidthDesktop}px`),e.widthMobIn&&(e.widthMobIn.value=String(t.cardWidthMobile)),e.widthMobVal&&(e.widthMobVal.textContent=`${t.cardWidthMobile}px`),e.widthPcNow&&(e.widthPcNow.hidden=n),e.widthMobNow&&(e.widthMobNow.hidden=!n)}async function ek({resetFilter:e=!1,skipCloseChat:t=!1}={}){if(!J.mounted)return;hb(),pd(),dw(!1),e&&(window.clearTimeout(J.searchFilterTimer),J.searchFilterTimer=0,J.filter=`all`,J.onlyFav=!1,J.selectedFilterTags.clear(),J.query=``,J.els&&(J.els.search.value=``));let n=!t&&cw();n&&(ow(),document.body.classList.add(`st-shelf-exiting`));try{document.body.classList.add(`st-shelf-open`),oi(),ck(!0),px(`shelf`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),J.dirty=!1,gE(),_T({resetFold:!0,relayoutVirtual:!0}),n&&(await lw({alreadyCaptured:!0}),tT())}finally{n&&!sw&&document.body.classList.remove(`st-shelf-exiting`)}}function tk(){if(!J.mounted)return new Map;hb(),pd(),bO(),bD(),ED(),dO(),rD(),oD(),_D(),vD(),TO(null),sT(),cT(),bT();let e=Tb()??new Map;return document.body.classList.remove(`st-shelf-open`),oi(),ck(!1),px(`read`),e}function nk(){return document.body.classList.contains(`st-shelf-open`)}async function rk(){nk()&&!J.enteringRead&&(aw()>=0||m()?.groupId)&&(await lw(),tT())}function ik(){J.mounted&&(nk()?(J.dirty=!1,gE()):J.dirty=!0)}function ak(){J.filter=`all`,J.onlyFav=!1,J.selectedFilterTags.clear(),J.els&&(J.els.mainScroll.scrollTop=0),mT(),gE()}function ok(){return J.mounted?J.openMenu?(TO(null),!0):J.batchLoreOpen?(dO(),!0):J.batchDelOpen?(ED(),!0):J.batchTagOpen?(bD(),!0):J.tagMgrOpen?(bO(),!0):yd&&_d?.handleBack?.()?!0:hd()?(md(),!0):!1:!1}function sk(){return!J.mounted||!nk()?!1:J.els?.shelf?.classList.contains(`is-side-open`)?(dw(!1),!0):J.charSelectMode?(rD(),!0):J.tagSelectMode?(oD(),!0):J.query.trim()?(window.clearTimeout(J.searchFilterTimer),J.searchFilterTimer=0,J.query=``,J.els?.search&&(J.els.search.value=``),J.els?.searchClear&&(J.els.searchClear.hidden=!0),pE(_w(),{resetScroll:!0}),!0):J.filter!==`all`||J.onlyFav||J.selectedFilterTags.size>0?(ak(),!0):!1}function ck(e){let t=document.getElementById(`sheld`);t&&(t.inert=e,t.style.visibility=e?`hidden`:``)}function lk(e){let t=e=>{let t=Math.max(180,Math.min(360,Math.round(e)));return J.els?.shelf&&J.els.shelf.style.setProperty(`--st-col-w`,`${t}px`),t};t(N().sidebarWidth),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let r=parseInt(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`),10)||64,i=N().sidebarWidth,a=e=>{i=t(e.clientX-r)},o=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerup`,o),nr(`sidebarWidth`,i)};window.addEventListener(`pointermove`,a),window.addEventListener(`pointerup`,o)})}function uk(){let e=document.createElement(`div`);e.id=aC,e.className=`st-shell-root`,e.setAttribute(`role`,`main`),e.setAttribute(`aria-label`,`角色卡书架`),e.innerHTML=`
        <div class="st-shelf-fx" aria-hidden="true"></div>
        <header class="st-topbar">
            <div class="st-brand">
                <span class="st-brand-mark" aria-hidden="true"><i class="fa-solid fa-book-open"></i></span>
                <span class="st-brand-name">${h()?`TauriTavern`:`SillyTavern`}</span>
            </div>

            <div class="st-top-search-wrap">
                <label class="st-top-search">
                    <input type="search" placeholder="搜索角色卡、标签或设置…" autocomplete="off" spellcheck="false">
                    <button type="button" class="st-search-clear" title="清空搜索" hidden><i class="fa-solid fa-xmark"></i></button>
                    <i class="fa-solid fa-magnifying-glass st-search-ico" aria-hidden="true"></i>
                </label>
                <div class="st-search-pop" hidden role="listbox" aria-label="匹配的设置"></div>
            </div>

            <div class="st-top-actions">
                <button type="button" class="st-resume-btn" title="继续上次阅读的角色对话" hidden>
                    <img class="st-resume-img" alt="" draggable="false">
                    <span class="st-resume-label">继续阅读</span>
                    <span class="st-resume-name"></span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
                <button type="button" class="st-top-icon-btn st-notif-btn" title="通知中心" aria-label="通知中心">
                    <i class="fa-regular fa-bell" aria-hidden="true"></i>
                    <span class="st-notif-dot" hidden aria-hidden="true"></span>
                </button>
                <button type="button" class="st-top-icon-btn st-skin-cycle" title="切换外观"></button>
            </div>
        </header>

        <div class="st-body">
            <div class="st-col-veil" aria-hidden="true"></div>
            <aside class="st-col" aria-label="角色卡分类">
                <div class="st-col-head">
                    <span class="st-col-title">书架分类</span>
                    <button type="button" class="st-icon-btn st-col-close" data-act="close-side" title="收起侧栏">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="st-col-scroll"></div>
                <div class="st-col-batch-bar" hidden></div>
                <div class="st-col-resizer" title="拖动调整侧栏宽度" aria-hidden="true"><span></span></div>
            </aside>

            <section class="st-main">
                <header class="st-main-head">
                    <div class="st-main-heading">
                        <h1 class="st-main-title">角色卡</h1>
                        <span class="st-main-count"></span>
                        <button type="button" class="st-update-pill" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                            <span class="st-upd-pill-txt">发现新版本</span>
                        </button>
                        <button type="button" class="st-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span class="st-csel-txt">多选</span>
                        </button>
                    </div>

                    <div class="st-mob-tray">
                        <div class="st-mob-tray-inner">
                            <div class="st-tools">
                        <button type="button" class="st-icon-btn st-mob-menu-btn" data-act="toggle-side" title="展开分类与标签">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <button type="button" class="st-mob-fold-btn" data-act="toggle-mob-tray" aria-expanded="true" title="收起工具栏">
                            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                        </button>
                        <div class="st-tool-group" data-group="shelf-view">
                        <div class="st-view-seg" role="group" aria-label="视图模式">
                            <button type="button" data-view="cover" title="封面墙"><i class="fa-regular fa-image"></i></button>
                            <button type="button" data-view="grid" title="详情网格"><i class="fa-solid fa-table-cells-large"></i></button>
                            <button type="button" data-view="list" title="列表视图"><i class="fa-solid fa-bars-staggered"></i></button>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-width-btn" title="调整视图与卡片宽度">
                                <i class="fa-solid fa-sliders"></i>
                                <span class="st-width-btn-val">156px</span>
                            </button>
                            <div class="st-pop-menu st-width-menu">
                                <div class="st-wpop-view-section">
                                    <div class="st-wpop-head">
                                        <span>展示方式</span>
                                    </div>
                                    <div class="st-wpop-view-seg" role="group" aria-label="视图模式">
                                        <button type="button" data-view="cover"><i class="fa-regular fa-image"></i><span>封面墙</span></button>
                                        <button type="button" data-view="grid"><i class="fa-solid fa-table-cells-large"></i><span>网格</span></button>
                                        <button type="button" data-view="list"><i class="fa-solid fa-bars-staggered"></i><span>列表</span></button>
                                    </div>
                                </div>
                                <div class="st-wpop-head">
                                    <span>卡片宽度</span>
                                    <button type="button" class="st-wpop-reset" data-wpop-reset="1">恢复默认</button>
                                </div>
                                <div class="st-wpop-row">
                                    <div class="st-wpop-meta">
                                        <span class="st-wpop-lab">电脑端 <em class="st-wpop-now st-wpop-pc-now">当前</em></span>
                                        <span class="st-wpop-val st-wpop-pc-val">156px</span>
                                    </div>
                                    <input type="range" class="st-wpop-range st-wpop-pc-in" min="124" max="260" step="4" value="156">
                                </div>
                                <div class="st-wpop-row">
                                    <div class="st-wpop-meta">
                                        <span class="st-wpop-lab">手机端 <em class="st-wpop-now st-wpop-mob-now" hidden>当前</em></span>
                                        <span class="st-wpop-val st-wpop-mob-val">108px</span>
                                    </div>
                                    <input type="range" class="st-wpop-range st-wpop-mob-in" min="86" max="186" step="4" value="108">
                                </div>
                                <div class="st-wpop-presets">
                                    <button type="button" data-wpreset="compact">紧凑</button>
                                    <button type="button" data-wpreset="normal">标准</button>
                                    <button type="button" data-wpreset="large">大封面</button>
                                </div>
                            </div>
                        </div>

                        <div class="st-pop-wrap">
                            <button type="button" class="st-sort-btn" title="切换排序方式">
                                <span class="st-sort-label">最近聊天</span>
                            </button>
                            <div class="st-pop-menu st-sort-menu">
                                ${nw.map(e=>`<button type="button" data-sort="${e.id}">${e.label}</button>`).join(``)}
                            </div>
                        </div>
                        </div>

                        <div class="st-pop-wrap st-tools-import-wrap">
                            <div class="st-split-btn">
                                <button type="button" class="st-split-main" data-import="batch">导入文件</button>
                                <button type="button" class="st-split-caret" title="更多操作" aria-label="更多导入与新建选项">
                                    <i class="fa-solid fa-chevron-down"></i>
                                </button>
                            </div>
                            <div class="st-pop-menu st-import-menu">
                                <button type="button" data-import="batch"><i class="fa-solid fa-file-arrow-up"></i>批量导入文件</button>
                                <button type="button" data-import="file"><i class="fa-solid fa-file-import"></i>直接导入角色卡</button>
                                <button type="button" data-import="url"><i class="fa-solid fa-link"></i>从外部链接导入</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="create-empty"><i class="fa-solid fa-user-plus"></i>新建角色卡</button>
                                <button type="button" data-import="temp-chat"><i class="fa-regular fa-comment-dots"></i>临时聊天</button>
                                <div class="st-pop-sep"></div>
                                <button type="button" data-import="bind-embedded-worlds"><i class="fa-solid fa-book-bookmark"></i>绑定内嵌世界书</button>
                                <button type="button" data-import="native-manage"><i class="fa-solid fa-address-card"></i>打开角色管理</button>
                            </div>
                        </div>
                        <button type="button" class="st-mob-update-btn" data-act="open-update" title="发现新版本，点击查看更新" hidden>
                            <span class="st-upd-dot" aria-hidden="true"></span>
                            <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="st-char-select-btn st-mob-char-select-btn" data-act="toggle-char-select" title="多选角色卡">
                            <i class="fa-regular fa-square-check"></i>
                            <span class="st-csel-txt">多选</span>
                        </button>
                            </div>
                            <div class="st-mob-chips-bar">
                                <button type="button" class="st-mob-chips-toggle" data-act="toggle-mob-chips" aria-expanded="true" title="收起标签栏">
                                    <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                                </button>
                                <div class="st-mob-chips" aria-label="快捷筛选"></div>
                            </div>
                            <button type="button" class="st-mob-chips-tab" data-act="expand-mob-chips" aria-expanded="false" title="展开标签栏" hidden>
                                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>
                </header>

                <div class="st-active-tags-bar" hidden></div>
                <div class="st-char-batch-bar" hidden></div>
                <div class="st-drag-trash-dock" data-drop-delete-chars="1" hidden></div>

                <div class="st-main-scroll">
                    <div class="st-mob-head-spacer" aria-hidden="true"></div>
                    <div class="st-grid" data-view="cover"></div>
                </div>
            </section>
        </div>`,document.body.appendChild(e);let t={shelf:e,searchWrap:e.querySelector(`.st-top-search-wrap`),search:e.querySelector(`.st-top-search input`),searchClear:e.querySelector(`.st-search-clear`),searchPop:e.querySelector(`.st-search-pop`),resumeBtn:e.querySelector(`.st-resume-btn`),resumeImg:e.querySelector(`.st-resume-img`),resumeName:e.querySelector(`.st-resume-name`),notifBtn:e.querySelector(`.st-notif-btn`),notifDot:e.querySelector(`.st-notif-btn .st-notif-dot`),skinBtn:e.querySelector(`.st-skin-cycle`),col:e.querySelector(`.st-col`),sideScroll:e.querySelector(`.st-col-scroll`),sideVeil:e.querySelector(`.st-col-veil`),tagBatchBar:e.querySelector(`.st-col-batch-bar`),updatePill:e.querySelector(`.st-update-pill`),updatePillTxt:e.querySelector(`.st-upd-pill-txt`),mobUpdateBtn:e.querySelector(`.st-mob-update-btn`),mainHead:e.querySelector(`.st-main-head`),mainHeading:e.querySelector(`.st-main-heading`),mobFoldBtn:e.querySelector(`.st-mob-fold-btn`),mobTray:e.querySelector(`.st-mob-tray`),mobTrayInner:e.querySelector(`.st-mob-tray-inner`),mobHeadSpacer:e.querySelector(`.st-mob-head-spacer`),charSelectBtns:[...e.querySelectorAll(`.st-char-select-btn`)],charBatchBar:e.querySelector(`.st-char-batch-bar`),dragTrashDock:e.querySelector(`.st-drag-trash-dock`),mobChipsBar:e.querySelector(`.st-mob-chips-bar`),mobChipsToggle:e.querySelector(`.st-mob-chips-toggle`),mobChipsTab:e.querySelector(`.st-mob-chips-tab`),mobChips:e.querySelector(`.st-mob-chips`),activeTagsBar:e.querySelector(`.st-active-tags-bar`),resizer:e.querySelector(`.st-col-resizer`),title:e.querySelector(`.st-main-title`),count:e.querySelector(`.st-main-count`),viewBtns:[...e.querySelectorAll(`.st-view-seg [data-view], .st-wpop-view-seg [data-view]`)],widthBtn:e.querySelector(`.st-width-btn`),widthBtnVal:e.querySelector(`.st-width-btn-val`),widthMenu:e.querySelector(`.st-width-menu`),widthPcIn:e.querySelector(`.st-wpop-pc-in`),widthPcVal:e.querySelector(`.st-wpop-pc-val`),widthPcNow:e.querySelector(`.st-wpop-pc-now`),widthMobIn:e.querySelector(`.st-wpop-mob-in`),widthMobVal:e.querySelector(`.st-wpop-mob-val`),widthMobNow:e.querySelector(`.st-wpop-mob-now`),sortBtn:e.querySelector(`.st-sort-btn`),sortLabel:e.querySelector(`.st-sort-label`),sortMenu:e.querySelector(`.st-sort-menu`),importCaret:e.querySelector(`.st-split-caret`),importMenu:e.querySelector(`.st-import-menu`),mainScroll:e.querySelector(`.st-main-scroll`),grid:e.querySelector(`.st-grid`)};J.els=t,lk(t.resizer);let n=[],r=-1,i=0,a={module:`模块`,outline:`分组`,"sub-outline":`子分组`,setting:`设置项`},o=(e,t)=>{let n=String(e??``),r=String(t??``).trim();if(!r)return c(n);let i=r.split(/\s+/).filter(Boolean).sort((e,t)=>t.length-e.length);if(i.length===0)return c(n);let a=RegExp(`(${i.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`ig`),o=``,s=0;for(let e of n.matchAll(a)){let t=e.index??0;t>s&&(o+=c(n.slice(s,t))),o+=`<mark>${c(e[0])}</mark>`,s=t+e[0].length}return s<n.length&&(o+=c(n.slice(s))),o},s=e=>{let t=[];e.moduleTitle&&t.push(e.moduleTitle),e.outlineTitle&&e.outlineTitle!==e.moduleTitle&&e.outlineTitle!==e.title&&t.push(e.outlineTitle),e.subOutlineTitle&&e.subOutlineTitle!==e.outlineTitle&&e.subOutlineTitle!==e.title&&t.push(e.subOutlineTitle);let n=t.join(` › `);return e.level===`setting`&&e.desc&&e.desc!==n?n?`${n} · ${e.desc}`:e.desc:n||e.desc||e.moduleTitle},l=()=>{if(t.searchPop&&!t.searchPop.hidden&&t.searchWrap){if(window.innerWidth<=SC){A(t.searchPop);let e=t.searchWrap.getBoundingClientRect(),n=window.innerHeight||780,r=Math.max(8,Math.round(e.bottom+6)),i=Math.max(120,Math.min(420,n-r-66));t.searchPop.style.top=`${r}px`,t.searchPop.style.maxHeight=`${i}px`}else ee(t.searchPop,t.searchWrap,{align:`center`,preferSide:`bottom`,gap:6,margin:10,safeBottom:12,maxHeight:460})}},u=()=>{clearTimeout(i),i=0,n=[],r=-1,t.searchPop&&(t.searchPop.hidden=!0,t.searchPop.innerHTML=``,A(t.searchPop))},d=()=>{t.searchPop&&t.searchPop.querySelectorAll(`.st-search-hit`).forEach((e,t)=>{let n=t===r;e.classList.toggle(`is-active`,n),n&&e.scrollIntoView?.({block:`nearest`})})},f=()=>{let e=J.query.trim();if(!e||!t.searchPop||document.activeElement!==t.search){e||u();return}let i=tf?Ed:null;i?(n=i.searchWorkspaceEntries(e,12),r=-1,n.length===0?u():(t.searchPop.innerHTML=`
            <div class="st-search-pop-head">
                <span><i class="fa-solid fa-sliders"></i> 相关设置</span>
                <span class="st-search-pop-tip">点击直达 (${n.length})</span>
            </div>
            <div class="st-search-pop-list">
                ${n.map((t,n)=>`
                    <button type="button" class="st-search-hit" data-hit-idx="${n}" role="option">
                        <span class="st-search-hit-ico"><i class="${c(t.moduleIcon||`fa-solid fa-gear`)}" aria-hidden="true"></i></span>
                        <span class="st-search-hit-main">
                            <span class="st-search-hit-title">${o(t.title,e)}</span>
                            <span class="st-search-hit-path">${o(s(t),e)}</span>
                        </span>
                        <span class="st-search-hit-kind is-${c(t.level)}">${c(a[t.level]||`设置`)}</span>
                    </button>`).join(``)}
            </div>`,t.searchPop.hidden=!1,l())):af().then(n=>{n&&J.mounted&&document.activeElement===t.search&&J.query.trim()===e&&f()})},p=e=>{let r=n[e];r&&(u(),t.search.blur(),sf(r.moduleId,{forceOpen:!0,target:r}))},g=()=>{clearTimeout(i),J.query.trim()?i=window.setTimeout(()=>{i=0,f()},uC):u()},_=()=>{window.clearTimeout(J.searchFilterTimer),J.query.trim()?J.searchFilterTimer=window.setTimeout(()=>{J.searchFilterTimer=0,pE(_w(),{resetScroll:!0})},uC):(J.searchFilterTimer=0,pE(_w(),{resetScroll:!0}))};t.searchPop?.addEventListener(`mousedown`,e=>{e.preventDefault()}),t.searchPop?.addEventListener(`click`,e=>{let t=e.target.closest(`.st-search-hit`);t&&p(Number(t.dataset.hitIdx))}),t.search.addEventListener(`focus`,()=>{hb(),af(),J.query.trim()&&f()}),t.search.addEventListener(`input`,()=>{hb(),J.query=t.search.value,t.searchClear.hidden=!J.query,_(),g()}),t.search.addEventListener(`keydown`,e=>{t.searchPop&&!t.searchPop.hidden&&n.length!==0&&(e.key===`ArrowDown`?(e.preventDefault(),r=(r+1)%n.length,d()):e.key===`ArrowUp`?(e.preventDefault(),r=r<=0?n.length-1:r-1,d()):e.key===`Enter`&&r>=0?(e.preventDefault(),p(r)):e.key===`Escape`&&(e.stopPropagation(),u()))}),t.searchClear.addEventListener(`click`,()=>{window.clearTimeout(J.searchFilterTimer),J.searchFilterTimer=0,J.query=``,t.search.value=``,t.searchClear.hidden=!0,u(),t.search.focus(),pE(_w(),{resetScroll:!0})}),document.addEventListener(`pointerdown`,e=>{t.searchPop&&!t.searchPop.hidden&&(t.searchWrap?.contains(e.target)||u())}),t.resumeBtn.addEventListener(`click`,()=>{let e=Number(t.resumeBtn.dataset.resumeIdx),n=t.resumeBtn.dataset.resumeChat||null;Number.isFinite(e)&&e>=0&&_E(e,n)}),t.notifBtn?.addEventListener(`click`,()=>{Eg()}),J.unsubNotifBadge?.(),J.unsubNotifBadge=Sh(e=>{t.notifBtn&&(t.notifBtn.hidden=!e.enabled,t.notifBtn.title=e.showDot?`通知中心（${e.unreadCount} 条未读）`:`通知中心`),t.notifDot&&(t.notifDot.hidden=!e.showDot,t.notifDot.classList.toggle(`is-error`,!!e.hasError))}),t.skinBtn.addEventListener(`click`,()=>{nr(`skin`,function(e){let t=[...fS.values()].filter(e=>e.inTopbarCycle&&!e.locked);return t.length===0?`theme`:t[(t.findIndex(t=>t.id===e)+1+t.length)%t.length].id}(N().skin)),J.onSkinCycle?.(),tT()});let v=e=>{let n=!(!e?.hasUpdate||e?.dismissed);if(t.updatePill&&(t.updatePill.hidden=!n),t.mobUpdateBtn&&(t.mobUpdateBtn.hidden=!n),!n)return;let r=e.remoteVersion&&e.remoteVersion!==`新提交`?`v${e.remoteVersion.replace(/^v/i,``)}`:`新版本`,i=`发现 BetterTavern UI ${r}（当前 v${e.localVersion}），点击查看更新`;t.updatePillTxt&&(t.updatePillTxt.textContent=`有更新 ${r}`),t.updatePill&&(t.updatePill.title=i),t.mobUpdateBtn&&(t.mobUpdateBtn.title=i)};v(f5()),J.unsubUpdater?.(),J.unsubUpdater=p5(v),t.updatePill?.addEventListener(`click`,()=>a7()),t.mobUpdateBtn?.addEventListener(`click`,()=>a7()),t.mobFoldBtn?.addEventListener(`click`,()=>{Z.isMobile&&Z.mode===`button`&&gT(!Z.buttonFolded,{animate:!0,persist:!0})}),t.mobChipsToggle?.addEventListener(`click`,()=>{dT(!0,{persist:!0,relayoutVirtual:!0})}),t.mobChipsTab?.addEventListener(`click`,()=>{dT(!1,{persist:!0,relayoutVirtual:!0})});for(let e of t.charSelectBtns)e.addEventListener(`click`,()=>{J.charSelectMode?rD():nD()});e.querySelector(`[data-act="toggle-side"]`)?.addEventListener(`click`,()=>{dw(!e.classList.contains(`is-side-open`))}),e.querySelector(`[data-act="close-side"]`)?.addEventListener(`click`,()=>dw(!1)),t.sideVeil?.addEventListener(`click`,()=>dw(!1)),J.unbindSwipe?.(),J.unbindSwipe=iC(e,{maxWidth:SC,isOpen:()=>!!J.els?.shelf?.classList.contains(`is-side-open`),canOpen:()=>nk()&&!document.body.classList.contains(`st-ws-open`)&&!document.body.classList.contains(`st-modal-open`)&&!J.tagMgrOpen&&!J.batchTagOpen&&!J.batchDelOpen&&!J.batchLoreOpen&&J.draggingCharAvatars.length===0&&J.draggingTagIds.length===0&&J.openMenu===null,canClose:()=>nk()&&!J.tagMgrOpen&&!J.batchTagOpen&&!J.batchDelOpen&&!J.batchLoreOpen,onOpen:()=>dw(!0),onClose:()=>dw(!1)}),cD(t.grid,{selector:`[data-idx]`,ignoreSelector:`button, input, a, label`,onTrigger:e=>{let t=e.dataset.avatar||iw()[Number(e.dataset.idx)]?.avatar;t&&(J.suppressCardClickUntil=Date.now()+550,J.charSelectMode?iD(t):nD(t))}}),cD(t.sideScroll,{selector:`.st-shelf-tag-item`,ignoreSelector:`button, input`,onTrigger:e=>{let t=e.dataset.tagId;t&&(J.suppressTagClickUntil=Date.now()+550,J.tagSelectMode?sD(t):aD(t))}});let y=e=>{let n=e.target.closest(`[data-act]`);if(n){let e=n.dataset.act;if(e===`toggle-tag-select`){J.tagSelectMode?oD():aD();return}if(e===`create-tag`){CE();return}if(e===`manage-tags`){yO();return}}let r=e.target.closest(`[data-tag]`);if(r){if(e.currentTarget===t.sideScroll){if(Date.now()<J.suppressTagClickUntil)return;if(J.tagSelectMode){let t=r.dataset.tagId;t&&sD(t,{shiftKey:e.shiftKey});return}}let n=r.dataset.tag;if(!n)return;let i=xw().has(n);J.selectedFilterTags.has(n)?J.selectedFilterTags.delete(n):(J.selectedFilterTags.add(n),i&&e.currentTarget===t.sideScroll&&dw(!1));let a=_w();iT(a),pE(a,{resetScroll:!0});return}let i=e.target.closest(`[data-filter]`);if(i){let e=i.dataset.filter;e===`fav`?J.onlyFav=!J.onlyFav:e===`recent`?J.filter=J.filter===`recent`?`all`:`recent`:(J.filter=`all`,J.onlyFav=!1,J.selectedFilterTags.clear()),dw(!1);let t=_w();iT(t),pE(t,{resetScroll:!0})}};t.sideScroll.addEventListener(`click`,y),t.sideScroll.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target.closest(`.st-shelf-tag-item`);t&&!e.target.closest(`button`)&&(e.preventDefault(),t.click())}),t.mobChips?.addEventListener(`click`,y),t.activeTagsBar?.addEventListener(`click`,e=>{if(e.target.closest(`[data-atag-rm-fav]`)){J.onlyFav=!1;let e=_w();iT(e),pE(e,{resetScroll:!0});return}let t=e.target.closest(`[data-atag-unhide]`);if(t){Cw(t.dataset.atagUnhide,!1);return}let n=e.target.closest(`[data-atag-rm]`);if(n){J.selectedFilterTags.delete(n.dataset.atagRm);let e=_w();iT(e),pE(e,{resetScroll:!0});return}let r=e.target.closest(`[data-atag-mode]`);if(r)J.tagFilterMode=r.dataset.atagMode===`or`?`or`:`and`,pE(_w(),{resetScroll:!0});else if(e.target.closest(`[data-atag-clear]`)){J.selectedFilterTags.clear(),J.onlyFav=!1,J.filter=`all`;let e=_w();iT(e),pE(e,{resetScroll:!0})}}),t.tagBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-tbar-color]`);if(t){let e=[...J.selectedTagIds];if(e.length===0)return;let n=pD(e,t.dataset.tbarColor||``);J.tagBatchColorOpen=!1,n>0&&Y(`success`,`已更新 ${n} 个标签颜色`),iT();return}let n=e.target.closest(`[data-tbar]`)?.dataset.tbar;if(!n)return;if(n===`exit`)return oD();if(n===`toggle-all`){let e=_w().tagList;if(e.length>0&&e.every(e=>J.selectedTagIds.has(e.id)))J.selectedTagIds.clear();else for(let t of e)J.selectedTagIds.add(t.id);iT();return}if(n===`color`){J.tagBatchColorOpen=!J.tagBatchColorOpen,aT();return}let r=[...J.selectedTagIds];if(r.length!==0){if(n===`apply-to-chars`)await uD(rT(),nT());else if(n===`toggle-hide`){let e=rT();if(e.length===0)return;let t=er(`hiddenTags`),n=new Set(t),r=e.every(e=>n.has(e.name));nr(`hiddenTags`,r?t.filter(t=>!e.some(e=>e.name===t)):[...t,...e.map(e=>e.name).filter(e=>!n.has(e))]),Y(`info`,r?`已取消隐藏 ${e.length} 个标签`:`已在首页隐藏 ${e.length} 个标签`),J.tagMgrOpen&&xO()}else if(n===`merge`)await hD(r);else if(n===`unbind`){if(!await wE(`确定清空选中的 ${r.length} 个标签下的全部角色关联吗？（标签本身会保留）`,`清空关联`))return;Y(`success`,`已移除 ${mD(r)} 张角色卡的所选标签`)}else if(n===`delete`){if(!await wE(`确定批量删除选中的 ${r.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${r.length} 个标签`))return;let e=TE(r);e>0&&Y(`success`,`已批量删除 ${e} 个标签`),J.selectedTagIds.size===0&&oD()}}}),t.charBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-cbar]`)?.dataset.cbar;if(!t)return;if(t===`exit`)return rD();if(t===`clear`){J.selectedCharAvatars.clear(),tD();return}if(t===`select-all`){let e=J.lastVisibleAvatars;if(e.length>0&&e.every(e=>J.selectedCharAvatars.has(e)))for(let t of e)J.selectedCharAvatars.delete(t);else for(let t of e)J.selectedCharAvatars.add(t);tD();return}if(t===`invert`){let e=J.lastVisibleAvatars;for(let t of e)J.selectedCharAvatars.has(t)?J.selectedCharAvatars.delete(t):J.selectedCharAvatars.add(t);tD();return}let n=nT();if(n.length!==0){if(t===`tags`)return yD();if(t===`bind-embedded-worlds`)uO({scope:`selected`,avatars:n.map(e=>e.avatar).filter(Boolean)});else if(t===`remove-cur-tag`){if(J.selectedFilterTags.size!==1)return;let e=[...J.selectedFilterTags][0],t=(m()?.tags??[]).find(t=>t?.name===e);t&&dD(t,n)}else t===`fav`?await fD(n,!n.every(C)):t===`delete`&&await TD(n.map(e=>e.avatar))}}),t.grid.addEventListener(`dragstart`,e=>{let n=e.target.closest(`[data-idx]`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=Number(n.dataset.idx),i=iw()[r];if(!Number.isFinite(r)||!i?.avatar){e.preventDefault();return}let a=J.charSelectMode&&J.selectedCharAvatars.has(i.avatar)?[...J.selectedCharAvatars]:[i.avatar];if(J.draggingCharAvatars=a,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-char-idx`,String(r)),e.dataTransfer.setData(`application/x-st-char-avatars`,JSON.stringify(a)),a.length>1)){let t=lD(`正在拖动 ${a.length} 张角色卡`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let o=new Set(a);t.grid.querySelectorAll(`[data-avatar]`).forEach(e=>{o.has(e.dataset.avatar)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-card`),requestAnimationFrame(()=>{J.draggingCharAvatars.length!==0&&(iT(),hE())})}),t.sideScroll.addEventListener(`dragstart`,e=>{let n=e.target.closest(`.st-shelf-tag-item`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=n.dataset.tagId;if(!r){e.preventDefault();return}let i=J.tagSelectMode&&J.selectedTagIds.has(r)?[...J.selectedTagIds]:[r];if(J.draggingTagIds=i,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-tag-ids`,JSON.stringify(i)),i.length>1)){let t=lD(`正在拖动 ${i.length} 个标签`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let a=new Set(i);t.sideScroll.querySelectorAll(`.st-shelf-tag-item`).forEach(e=>{a.has(e.dataset.tagId)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-tag`),requestAnimationFrame(()=>{J.draggingTagIds.length!==0&&aT()})});let b=()=>{_D(),vD()};t.grid.addEventListener(`dragend`,b),t.sideScroll.addEventListener(`dragend`,b),window.addEventListener(`dragend`,b),window.addEventListener(`blur`,b);let x=e=>{let t=[...J.draggingCharAvatars];if(t.length===0)try{let n=JSON.parse(e.dataTransfer?.getData(`application/x-st-char-avatars`)||`[]`);Array.isArray(n)&&(t=n.filter(Boolean))}catch{}if(t.length===0){let n=Number(e.dataTransfer?.getData(`application/x-st-char-idx`)),r=Number.isFinite(n)?iw()[n]:null;r?.avatar&&(t=[r.avatar])}let n=new Set(t);return iw().filter(e=>e?.avatar&&n.has(e.avatar))},S=e=>{if(J.draggingTagIds.length>0)return[...J.draggingTagIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-tag-ids`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},w=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag]`;t.col.addEventListener(`dragover`,e=>{if(J.draggingCharAvatars.length>0||document.body.classList.contains(`st-dragging-card`)){let n=e.target.closest(w);if(t.col.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==n&&e.classList.remove(`is-drop-over`)}),!n)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-drop-over`)}else if(J.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.col.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),n){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),n.classList.add(`is-drop-over`);return}if(r&&!J.draggingTagIds.includes(r.dataset.tagId)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=r.getBoundingClientRect(),n=e.clientY>t.top+t.height/2;r.classList.add(n?`is-drop-after`:`is-drop-before`)}}}),t.col.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${w}, [data-drop-delete-tags], [data-drop-tag-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),t.col.addEventListener(`drop`,async e=>{if(J.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let t=S(e),n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.tagId;if(vD(),n){if(await wE(`确定删除拖入的 ${t.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${t.length} 个标签`)){let e=TE(t);e>0&&Y(`success`,`已删除 ${e} 个标签`)}return}a&&!t.includes(a)&&gD(t,a,i?`after`:`before`);return}let t=e.target.closest(w);if(!t)return;let n=x(e);if(n.length===0)return;if(e.preventDefault(),e.stopPropagation(),_D(),t.dataset.dropFav){fD(n,!0);return}if(t.dataset.dropCreateTag){CE({attachToChars:n});return}let r=t.dataset.tagId,i=t.dataset.dropTag,a=m(),o=(a?.tags??[]).find(e=>e?.id===r)??(a?.tags??[]).find(e=>e?.name===i);o&&uD([o],n)}),t.dragTrashDock?.addEventListener(`dragover`,e=>{(J.draggingCharAvatars.length!==0||document.body.classList.contains(`st-dragging-card`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.dragTrashDock.classList.add(`is-drop-over`))}),t.dragTrashDock?.addEventListener(`dragleave`,e=>{t.dragTrashDock.contains(e.relatedTarget)||t.dragTrashDock.classList.remove(`is-drop-over`)}),t.dragTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),_D(),TD(t.map(e=>e.avatar)))}),t.grid.addEventListener(`dragover`,e=>{if(J.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let n=e.target.closest(`[data-idx]`);t.grid.querySelectorAll(`.is-tag-drop-target`).forEach(e=>{e!==n&&e.classList.remove(`is-tag-drop-target`)}),n&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-tag-drop-target`))}),t.grid.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-idx]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-tag-drop-target`)}),t.grid.addEventListener(`drop`,e=>{if(J.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let t=e.target.closest(`[data-idx]`);if(!t)return;let n=S(e);if(n.length===0)return;e.preventDefault(),e.stopPropagation(),vD();let r=Number(t.dataset.idx),i=iw()[r];if(!i?.avatar)return;let a=(m()?.tags??[]).filter(e=>e?.id&&n.includes(e.id));a.length!==0&&uD(a,J.charSelectMode&&J.selectedCharAvatars.has(i.avatar)?nT():[i])}),t.mainScroll.addEventListener(`scroll`,oE,{passive:!0}),Z.buttonFolded=function(){try{return localStorage.getItem(CC)===`1`}catch{return!1}}(),Z.chipsCollapsed=function(){try{return localStorage.getItem(wC)===`1`}catch{return!1}}(),_T({resetFold:!0,relayoutVirtual:!1}),typeof ResizeObserver==`function`&&(X.resizeObs?.disconnect(),X.resizeObs=new ResizeObserver(()=>{J.els&&nk()&&oT()}),X.resizeObs.observe(t.mainScroll),Z.trayResizeObs?.disconnect(),Z.trayResizeObs=new ResizeObserver(()=>{J.els&&nk()&&pT({relayoutVirtual:!0})}),t.mobTrayInner&&Z.trayResizeObs.observe(t.mobTrayInner),Z.pinnedResizeObs?.disconnect(),Z.pinnedResizeObs=new ResizeObserver(()=>{J.els&&nk()&&pT({relayoutVirtual:!1})}),t.mainHead&&Z.pinnedResizeObs.observe(t.mainHead),t.activeTagsBar&&Z.pinnedResizeObs.observe(t.activeTagsBar),t.charBatchBar&&Z.pinnedResizeObs.observe(t.charBatchBar)),J.onWindowResizeHandler=()=>{J.els&&nk()&&(J.els.grid.style.setProperty(`--st-card-w`,`${uw(N())}px`),EO(),_T({resetFold:window.innerWidth>SC,relayoutVirtual:!0}),J.openMenu&&wO(),J.els.searchPop&&!J.els.searchPop.hidden&&l(),oT())},window.addEventListener(`resize`,J.onWindowResizeHandler,{passive:!0}),J.onCacheClearedHandler=()=>{Z.buttonFolded=!1,gT(!1,{animate:!1,persist:!1}),dT(!1,{persist:!1,relayoutVirtual:!0})},window.addEventListener(`btu:local-cache-cleared`,J.onCacheClearedHandler);for(let e of t.viewBtns)e.addEventListener(`click`,()=>nr(`view`,e.dataset.view));t.widthBtn?.addEventListener(`click`,e=>{e.stopPropagation(),TO(J.openMenu===`width`?null:`width`)}),t.widthMenu?.addEventListener(`click`,e=>{if(e.stopPropagation(),e.target.closest(`[data-wpop-reset]`)){nr(`cardWidthDesktop`,156),nr(`cardWidthMobile`,108),EO();return}let t=e.target.closest(`[data-wpreset]`);if(t){let e=t.dataset.wpreset;window.innerWidth<=768?nr(`cardWidthMobile`,e===`compact`?92:e===`large`?148:108):nr(`cardWidthDesktop`,e===`compact`?132:e===`large`?204:156),EO()}}),t.widthPcIn?.addEventListener(`input`,()=>{nr(`cardWidthDesktop`,Number(t.widthPcIn.value)),EO()}),t.widthMobIn?.addEventListener(`input`,()=>{nr(`cardWidthMobile`,Number(t.widthMobIn.value)),EO()}),t.sortBtn.addEventListener(`click`,e=>{e.stopPropagation(),TO(J.openMenu===`sort`?null:`sort`)}),t.sortMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sort]`);if(!t)return;let n=t.dataset.sort,r=n===J.sort;n===`random`&&J.randomRanks.clear(),J.sort=n,nr(`shelfSort`,n),TO(null),r&&pE(_w(),{resetScroll:!0})}),e.querySelector(`.st-split-main`).addEventListener(`click`,()=>CO(`batch`)),t.importCaret.addEventListener(`click`,e=>{e.stopPropagation(),TO(J.openMenu===`import`?null:`import`)}),t.importMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-import]`);t&&CO(t.dataset.import)}),document.addEventListener(`click`,()=>{J.openMenu&&TO(null)}),t.grid.addEventListener(`click`,e=>{if(Date.now()<J.suppressCardClickUntil){e.preventDefault();return}if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),e.stopPropagation(),Tw();return}let t=e.target.closest(`[data-idx]`);if(!t)return;let n=Number(t.dataset.idx),r=t.dataset.avatar||iw()[n]?.avatar;if(J.charSelectMode){e.preventDefault(),e.stopPropagation(),r&&iD(r,{shiftKey:e.shiftKey});return}let i=e.target.closest(`[data-act]`),a=i?.dataset.act;a&&a!==`card`?(e.stopPropagation(),xE(n,a,i)):xE(n,null,null)}),t.grid.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),Tw();return}let t=e.target.closest(`[data-idx]`);if(!t||e.target.closest(`button`))return;e.preventDefault();let n=Number(t.dataset.idx);if(J.charSelectMode){let r=t.dataset.avatar||iw()[n]?.avatar;r&&iD(r,{shiftKey:e.shiftKey})}else xE(n,null,null)}),t.grid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-book-img`)&&t.classList.add(`is-broken`)},!0),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(J.openMenu?TO(null):J.batchLoreOpen?dO():J.batchDelOpen?ED():J.batchTagOpen?bD():J.tagMgrOpen?bO():hd()?md():J.charSelectMode?rD():J.tagSelectMode&&oD())});let T={...N()};sr(e=>{let t=T;T={...e},J.sort=e.shelfSort||`recent`,Number.isFinite(e.sidebarWidth)&&J.els?.shelf&&e.sidebarWidth!==t.sidebarWidth&&J.els.shelf.style.setProperty(`--st-col-w`,`${e.sidebarWidth}px`),(e.cardWidthDesktop!==t.cardWidthDesktop||e.cardWidthMobile!==t.cardWidthMobile)&&J.els?.grid&&(J.els.grid.style.setProperty(`--st-card-w`,`${uw(e)}px`),EO(),nk()&&X.active&&!J.resizeRafId&&(J.resizeRafId=requestAnimationFrame(()=>{J.resizeRafId=0,J.els&&nk()&&X.active&&(X.prefsSnap={...N()},aE({forceFull:!1}))})));let n=e.shelfMobToolbarMode!==t.shelfMobToolbarMode;n&&_T({resetFold:!0,relayoutVirtual:nk()});let r=e.skin!==t.skin||e.skinScope!==t.skinScope||JSON.stringify(e.skinOptions?.[e.skin]||null)!==JSON.stringify(t.skinOptions?.[t.skin]||null),i=(e.hiddenTags||[]).join(``)!==(t.hiddenTags||[]).join(``),a=e.view!==t.view||e.shelfSort!==t.shelfSort,o=a||i||e.showBadge!==t.showBadge||e.showTime!==t.showTime;if(!nk())(o||r||n)&&(J.dirty=!0);else if(r&&(X.strideCache.clear(),tT(),X.active&&(X.prefsSnap={...N()},aE({forceFull:!1}))),i){let e=_w();iT(e),pE(e,{resetScroll:!1})}else o&&pE(_w(),{resetScroll:a})}),function(e){return wi.add(e),()=>wi.delete(e)}(()=>{if(J.cachedSnap)for(let e of J.cachedSnap.items)e.stats=Ca(e.avatar);nk()&&pE()})}function dk({onSkinCycle:e,onOpenWorldInfo:t,onOpenBatchImport:n,onOpenNativeChars:r}={}){J.mounted||(J.mounted=!0,J.onSkinCycle=e??null,J.onOpenWorldInfo=t??null,J.onOpenBatchImport=n??null,J.onOpenNativeChars=r??null,document.getElementById(aC)?.remove(),uk(),ud({onOpenChat:(e,t)=>void _E(e,t),onNewChat:e=>void vE(e),onOpenTimeline:e=>void wd(e),onOpenWorldInfo:e=>J.onOpenWorldInfo?.(e),onOpenNativeChars:()=>J.onOpenNativeChars?.(),onChanged:()=>gE()}),Cd({onOpenChat:(e,t,n)=>void _E(e,t,n),onChanged:()=>gE()}),ek({skipCloseChat:!0}))}function fk(){J.mounted&&(window.clearTimeout(J.searchFilterTimer),J.searchFilterTimer=0,window.clearTimeout(X.fastScrollIdleTimer),X.fastScrollIdleTimer=0,bT(),X.warmedUrls.clear(),J.resizeRafId&&(cancelAnimationFrame(J.resizeRafId),J.resizeRafId=0),X.resizeObs?.disconnect(),X.resizeObs=null,sT(),cT(),Z.trayResizeObs?.disconnect(),Z.trayResizeObs=null,Z.pinnedResizeObs?.disconnect(),Z.pinnedResizeObs=null,Z.trayHeight=0,Z.pinnedExtra=0,Z.scrollCollapsed=!1,Z.scrollFloating=!1,Z.lastScrollTop=0,Z.scrollDir=0,Z.scrollAccum=0,Z.suppressScrollUntil=0,J.onWindowResizeHandler&&(window.removeEventListener(`resize`,J.onWindowResizeHandler),J.onWindowResizeHandler=null),J.onCacheClearedHandler&&(window.removeEventListener(`btu:local-cache-cleared`,J.onCacheClearedHandler),J.onCacheClearedHandler=null),J.unbindSwipe?.(),J.unbindSwipe=null,J.els?.shelf&&(J.els.shelf.style.removeProperty(`--st-mob-tray-h`),J.els.shelf.style.removeProperty(`--st-mob-pinned-extra`),delete J.els.shelf.dataset.mobToolbarMode),J.els?.mobTray?.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`,`has-open-menu`),J.els?.mobChipsBar?.classList.remove(`is-chips-collapsed`),J.els?.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),X.active=!1,X.rows=[],X.strideCache.clear(),X.baseStyleCache.clear(),J.cachedSnap=null,J.lastVisibleRows=[],J.lastVisibleAvatars=[],gd(),Td(),J.tagMgrEl?.remove(),J.tagMgrEl=null,J.tagMgrOpen=!1,J.batchTagEl?.remove(),J.batchTagEl=null,J.batchTagOpen=!1,J.batchDelEl?.remove(),J.batchDelEl=null,J.batchDelOpen=!1,J.batchLoreEl?.remove(),J.batchLoreEl=null,J.batchLoreOpen=!1,J.batchLoreBusy=!1,J.batchLoreScanning=!1,J.batchLoreScanSeq+=1,J.batchLoreItems=[],J.batchLoreBookCache.clear(),J.batchLoreSelected.clear(),J.charSelectMode=!1,J.selectedCharAvatars.clear(),J.tagSelectMode=!1,J.selectedTagIds.clear(),_D(),vD(),J.unsubUpdater?.(),J.unsubUpdater=null,J.unsubNotifBadge?.(),J.unsubNotifBadge=null,J.els?.shelf.remove(),J.els=null,J.mounted=!1,document.body.classList.remove(`st-shelf-open`,`st-shelf-exiting`),oi(),ck(!1),px(`read`))}var pk=[{id:`amber`,label:`荧光黄`},{id:`lime`,label:`荧光绿`},{id:`cyan`,label:`荧光青`},{id:`rose`,label:`荧光粉`},{id:`orange`,label:`明橙橘`},{id:`sky`,label:`亮天蓝`},{id:`mint`,label:`薄荷绿`},{id:`lavender`,label:`亮紫罗兰`}],mk=new Set(pk.map(e=>e.id)),hk=`pre, code, style, script, textarea, button, select, input, .mes_reasoning, .note-btu-badge`,gk=160,_k=60,vk=!1,yk=!1,bk=null,xk=null,Sk=new Map,Ck=[],wk=null;async function Tk(){return bk||(bk=await a(()=>import(`/script.js`),[],import.meta.url).catch(()=>null)),bk}async function Ek(){return xk||(xk=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null)),xk}function eA(){return N().readSelectionToolbar!==!1}function tA(e){let t=0x811c9dc5,n=String(e||``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function nA(e){let t=String(e??``);return`${t.length}:${tA(t.slice(0,80))}:${tA(t.slice(-48))}`}function rA(e){let t=Number(e?.swipe_id);return Number.isInteger(t)&&t>=0?t:0}function iA(e=`m`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function aA({create:e=!1}={}){let t=m(),n=t?.chatMetadata;if(!n||typeof n!=`object`)return{ctx:t,meta:null,marks:[],bookmarks:[]};if(!Array.isArray(n.btu_marks)){if(!e)return{ctx:t,meta:n,marks:[],bookmarks:[]};n.btu_marks=[]}if(!Array.isArray(n.btu_bookmarks)){if(!e)return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:[]};n.btu_bookmarks=[]}return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:n.btu_bookmarks}}function oA(){let e=m();try{if(typeof e?.saveMetadataDebounced==`function`){e.saveMetadataDebounced();return}typeof e?.saveMetadata==`function`&&e.saveMetadata()}catch{}}function sA(){Sk=new Map;let{marks:e}=aA({create:!1});for(let t of e){if(!t||typeof t!=`object`||!t.exact)continue;let e=Number(t.mesId);if(!Number.isInteger(e)||e<0)continue;let n=Sk.get(e);n||(n=[],Sk.set(e,n)),n.push(t)}}function cA(){let{ctx:e,marks:t,bookmarks:n}=aA({create:!1}),r=e?.chat;if(!Array.isArray(r)||r.length===0){Sk=new Map;return}let i=!1,a=(e,t)=>{if(!e)return-1;if(Number.isInteger(t)&&t>=0&&t<r.length&&nA(r[t]?.mes)===e)return t;for(let t=0;t<r.length;t+=1)if(nA(r[t]?.mes)===e)return t;return-1};for(let e of t){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&nA(t.mes)===e.mesSig){e.orphaned&&(delete e.orphaned,i=!0);continue}let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,delete e.orphaned,i=!0)}for(let e of n){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&nA(t.mes)===e.mesSig)continue;let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,i=!0)}sA(),i&&(oA(),wk?.())}function lA(e){return e===`“`||e===`”`?`"`:e===`‘`||e===`’`?`'`:e}function uA(e){let t=[],n=[],r=String(e??``);for(let e=0;e<r.length;e+=1){let i=r[e];/[\s\u200B-\u200D\uFEFF]/.test(i)||(t.push(lA(i)),n.push(e))}return{norm:t.join(``),map:n}}function dA(e,t,n,r,i,a){let o=0;if(r){let n=e.slice(Math.max(0,t-r.length),t),i=0,a=Math.min(n.length,r.length);for(let e=1;e<=a&&n[n.length-e]===r[r.length-e];e+=1)i+=1;o+=i/Math.max(1,r.length)*50}if(i){let r=e.slice(t+n,t+n+i.length),a=0,s=Math.min(r.length,i.length);for(let e=0;e<s&&r[e]===i[e];e+=1)a+=1;o+=a/Math.max(1,i.length)*50}if(Number.isFinite(a)){let n=e.length>0?t/e.length:0;o+=Math.max(0,12-Math.abs(n-a)*18)}return o}function fA(e,t){let n=uA(t?.exact||``).norm;if(!n)return null;let{norm:r,map:i}=uA(e);if(!r)return null;let a=uA(t?.prefix||``).norm,o=uA(t?.suffix||``).norm,s=Number(t?.ratio),c=[],l=r.indexOf(n);for(;l>=0&&c.length<48;)c.push(l),l=r.indexOf(n,l+1);if(c.length===0)return null;let u=c[0];if(c.length>1){let e=-1;for(let t of c){let i=dA(r,t,n.length,a,o,s);i>e&&(e=i,u=t)}}return{start:i[u],end:i[u+n.length-1]+1}}function pA(e){let t=String(e??``),n=[],r=[],i=0,a=!0;for(;i<t.length;){let e=t[i];if(e===`
`||e===`\r`)n.push(e),r.push(i),i+=1,a=!0;else{if(a){let n=t.slice(i).match(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+)/);if(n){i+=n[0].length,a=!1;continue}e!==` `&&e!==`	`&&(a=!1)}if(e===`<`){if(t.startsWith(`<!--`,i)){let e=t.indexOf(`-->`,i+4);i=e>=0?e+3:t.length;continue}let e=t.slice(i).match(/^<\/?[a-zA-Z][^>]*>/);if(e){i+=e[0].length;continue}}e===`\\`&&i+1<t.length&&/[\\`*_{}[\]()#+\-.!~|>"']/.test(t[i+1])?(n.push(t[i+1]),r.push(i+1),i+=2):(e===`*`||e===`_`||e===`~`||e==="`"||(n.push(e),r.push(i)),i+=1)}}return{stripped:n.join(``),indexMap:r}}function mA(e,t){let n=String(e??``);if(!n||!t?.exact)return null;let{stripped:r,indexMap:i}=pA(n),a=fA(r,t);if(a){let e=i[a.start],t=i[a.end-1]+1;if(Number.isInteger(e)&&Number.isInteger(t)&&t>e)return{start:e,end:t}}return fA(n,t)}function hA(e,t){if(!e||!t||e.collapsed)return null;let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(hk)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),r=``,i=-1,a=-1,o=[],s;for(;s=n.nextNode();){let e=s.nodeValue.length,t=r.length;r+=s.nodeValue,o.push({node:s,start:t,end:t+e})}if(!r)return null;let c=(t,n,r)=>{if(t.nodeType===Node.TEXT_NODE){let e=o.find(e=>e.node===t);if(e)return e.start+Math.min(n,t.nodeValue.length)}for(let t=0;t<o.length;t+=1){let n=o[t];try{let t=e.comparePoint(n.node,0),i=e.comparePoint(n.node,n.node.nodeValue.length);if(!r&&i>=0)return n.start;r&&t<=0&&(a=n.end)}catch{}}return r?a:-1};if(i=c(e.startContainer,e.startOffset,!1),a=c(e.endContainer,e.endOffset,!0),i<0||a<=i){let t=String(e.toString()||``).trim();if(!t)return null;let n=r.indexOf(t);if(n<0)return{exact:t,prefix:``,suffix:``,ratio:.5};i=n,a=n+t.length}let l=r.slice(i,a).trim();if(!l)return null;let u=r.slice(i,a).search(/\S/),d=i+Math.max(0,u),f=d+l.length;return{exact:l,prefix:r.slice(Math.max(0,d-18),d),suffix:r.slice(f,Math.min(r.length,f+18)),ratio:r.length>0?d/r.length:0}}function gA(e,t,n,r){let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(hk)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),a=0,o=[],s;for(;s=i.nextNode();){let e=s.nodeValue.length,r=a,i=a+e;if(a=i,i<=t)continue;if(r>=n)break;let c=Math.max(0,t-r),l=Math.min(e,n-r);l>c&&o.push({node:s,localStart:c,localEnd:l})}if(o.length===0)return!1;let c=mk.has(r.color)?r.color:`amber`,l=!!(r.note&&String(r.note).trim()),u=null;for(let{node:e,localStart:t,localEnd:n}of o){let i=e.nodeValue,a=document.createDocumentFragment();t>0&&a.appendChild(document.createTextNode(i.slice(0,t)));let o=document.createElement(`mark`);o.className=`note-btu-hl note-btu-c-${c}${l?` note-btu-has-note`:``}`,o.setAttribute(`data-btu-mark-id`,r.id),o.setAttribute(`data-btu-color`,c),l&&o.setAttribute(`data-btu-has-note`,`1`),o.textContent=i.slice(t,n),a.appendChild(o),u=o,n<i.length&&a.appendChild(document.createTextNode(i.slice(n))),e.replaceWith(a)}if(l&&u?.parentNode){let e=document.createElement(`span`);e.className=`note-btu-badge`,e.setAttribute(`data-btu-note-id`,r.id),e.setAttribute(`title`,String(r.note).trim().slice(0,120));let t=document.createElement(`i`);t.className=`fa-regular fa-comment-dots`,t.setAttribute(`aria-hidden`,`true`),e.appendChild(t),u.after(e)}return!0}function _A(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(hk)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),n=``,r;for(;r=t.nextNode();)n+=r.nodeValue;return n}function vA(e,t){if(!vk||!eA()||!e||t?.isSystem||t?.isReasoning)return e;let n=Number(t?.messageId);if(!Number.isInteger(n)||n<0)return e;let r=Sk.get(n);if(!r||r.length===0)return e;let i=m()?.chat?.[n];if(!i)return e;let a=rA(i),o=r.filter(e=>Number(e.swipeId??0)===a);if(o.length===0)return e;try{let t=document.createElement(`template`);t.innerHTML=e;for(let e of o){let n=fA(_A(t.content),e);n&&gA(t.content,n.start,n.end,e)}return t.innerHTML}catch(t){return console.warn(`[BetterTavern UI] 渲染划词高亮失败:`,t),e}}async function yA(e){let t=Number(e);if(!Number.isInteger(t)||t<0)return;let n=m(),r=n?.chat?.[t];if(r)try{if(h()){let e=await Tk();if(typeof e?.rerenderChatMessage==`function`&&e?.isBoundedChatSurfaceView?.()){e.rerenderChatMessage(t);return}}if(typeof n?.updateMessageBlock==`function`){n.updateMessageBlock(t,r,{rerenderMessage:!0});return}(await Tk())?.updateMessageBlock?.(t,r,{rerenderMessage:!0})}catch(e){console.warn(`[BetterTavern UI] 重绘楼层失败:`,e)}}function bA(){let{marks:e}=aA({create:!1});return[...e]}function xA(e){let{marks:t}=aA({create:!1});return t.find(t=>t.id===e)||null}function SA(e,t){let n=m()?.chat?.[e];if(!n||!t?.exact)return null;let r=rA(n),i=(Sk.get(Number(e))||[]).filter(e=>Number(e.swipeId??0)===r),a=uA(t.exact).norm;return a&&(i.find(e=>uA(e.exact).norm===a&&(!t.prefix||!e.prefix||e.prefix.slice(-8)===t.prefix.slice(-8)))||i.find(e=>{let t=uA(e.exact).norm;return t.includes(a)||a.includes(t)}))||null}async function CA({id:e=``,mesId:t,anchor:n,color:r=`amber`,note:i=``,type:a=``}){let{ctx:o,marks:s}=aA({create:!0}),c=o?.chat?.[t];if(!c||!n?.exact)return null;let l=mk.has(r)?r:`amber`,u=String(i??``).trim(),d=a||(u?`note`:`highlight`),f=rA(c),p=nA(c.mes),m=e?s.find(t=>t.id===e):null;return m?(m.color=l,m.note=u,m.type=u?`note`:d,m.updatedAt=Date.now()):(m={id:iA(`hl`),type:d,color:l,mesId:Number(t),swipeId:f,mesSig:p,exact:n.exact,prefix:n.prefix||``,suffix:n.suffix||``,ratio:Number.isFinite(n.ratio)?Number(n.ratio.toFixed(4)):0,note:u,createdAt:Date.now()},s.push(m)),sA(),oA(),wk?.(),await yA(t),m}async function wA(e){let{marks:t}=aA({create:!1}),n=t.findIndex(t=>t.id===e);if(n<0)return!1;let[r]=t.splice(n,1);return sA(),oA(),wk?.(),r&&await yA(r.mesId),!0}function TA(){let{bookmarks:e}=aA({create:!1});return[...e]}function EA(e,t=``){let{ctx:n,bookmarks:r}=aA({create:!0}),i=Number(e),a=n?.chat?.[i];if(!a)return null;let o=rA(a),s=nA(a.mes),c=String(a.mes||``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>-]+/g,` `).replace(/\s+/g,` `).trim().slice(0,72),l=r.find(e=>e.mesId===i&&e.swipeId===o);if(l)return t.trim()&&(l.label=t.trim()),l.updatedAt=Date.now(),oA(),wk?.(),l;let u={id:iA(`bm`),mesId:i,swipeId:o,mesSig:s,label:t.trim()||`第 ${i+1} 楼`,preview:c,createdAt:Date.now()};return r.push(u),oA(),wk?.(),u}function ej(e){let{bookmarks:t}=aA({create:!1}),n=t.findIndex(t=>t.id===e);return n<0?!1:(t.splice(n,1),oA(),wk?.(),!0)}function tj(e){let t=m()?.chat?.[e?.mesId];if(!t)return{valid:!1,reason:`missing-floor`,swipeMismatch:!1};let n=rA(t);if(Number(e.swipeId??0)!==n)return{valid:!1,reason:`swipe-mismatch`,swipeMismatch:!0,curSwipe:n};let{stripped:r}=pA(t.mes),i=fA(r,e)||fA(t.mes,e);return{valid:!!i,reason:i?`ok`:`edited`,swipeMismatch:!1}}function nj(){return new Promise(e=>requestAnimationFrame(()=>e()))}function rj(e,t){let n=e.value||``,r=n.slice(0,t),i=Math.max(1,n.split(`
`).length),a=getComputedStyle(e),o=parseFloat(a.lineHeight)||(parseFloat(a.fontSize)||14)*1.45,s=parseFloat(a.paddingTop)||0,c=Math.max(160,e.clientWidth-(parseFloat(a.paddingLeft)||0)-(parseFloat(a.paddingRight)||0)),l=Math.max(7,(parseFloat(a.fontSize)||14)*.72),u=Math.max(12,Math.floor(c/l)),d=0;for(let e of r.split(`
`))d+=Math.max(1,Math.ceil((e.length+1)/u));let f=s+Math.max(0,d-1)*o,p=Math.max(0,e.scrollHeight-e.clientHeight);return i>1&&e.scrollHeight>o*2?Math.min(Math.max(0,e.scrollHeight-o),f):Math.min(p,f)}async function ij(e,t,n=null){let r=Number(e);if(!m()?.chat?.[r])return!1;let i=document.getElementById(`chat`),a=i?.querySelector(`.mes[mesid="${r}"]`),o=a?.querySelector(`.mes_edit`);if(!(o instanceof HTMLElement))return!1;let s=i?i.scrollTop:0,c=Number.isFinite(n)?n:(window.innerHeight||780)*.36;o.click();let l=null;for(let e=0;e<8;e+=1){await nj();let e=a.querySelector(`#curEditTextarea`);if(e instanceof HTMLTextAreaElement){l=e;break}}if(!l)return!1;let u=mA(l.value,t);try{l.focus({preventScroll:!0})}catch{l.focus()}u&&l.setSelectionRange(u.start,u.end);let d=()=>{if(!i||!l.isConnected)return;let e=u?rj(l,u.start):0;l.scrollHeight>l.clientHeight+8&&(l.scrollTop=Math.max(0,e-l.clientHeight*.35));let t=l.getBoundingClientRect().top+(e-l.scrollTop)-c;Math.abs(t)>14&&(i.scrollTop=Math.max(0,i.scrollTop+t))};i&&Math.abs(i.scrollTop-s)>40&&(i.scrollTop=s),d();let f=window.visualViewport;if(f){let e=!1,t=()=>{e=!0},n=()=>{e||d()};i?.addEventListener(`touchstart`,t,{once:!0,passive:!0}),f.addEventListener(`resize`,n,{passive:!0}),window.setTimeout(()=>{f.removeEventListener(`resize`,n),i?.removeEventListener(`touchstart`,t)},650)}return!0}function aj(e){return String(e??``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>]+/g,``).replace(/\s+/g,` `).trim()}function oj(e,{maxResults:t=gk}={}){let n=String(e??``).trim();if(!n)return[];let r=n.toLowerCase(),i=m()?.chat;if(!Array.isArray(i)||i.length===0)return[];let a=[];for(let e=i.length-1;e>=0;--e){let o=i[e];if(!o||typeof o.mes!=`string`)continue;let s=aj(o.mes),c=s.toLowerCase().indexOf(r);if(c<0)continue;let l=Math.max(0,c-26),u=Math.min(s.length,c+n.length+52),d=`${l>0?`…`:``}${s.slice(l,u)}${u<s.length?`…`:``}`;if(a.push({mesId:e,isUser:!!o.is_user,name:o.name||(o.is_user?`我`:`角色`),snippet:d,matchStart:c-l+ +(l>0),matchLen:n.length,sendDate:o.send_date||``}),a.length>=t)break}return a}async function sj(){let e=m(),t=new Set,n=e?.characters?.[e?.characterId],r=n?.data?.extensions?.world;r&&t.add(r);let i=await Ek(),a=String(n?.avatar||``).replace(/\.[^.]+$/,``);if(a&&Array.isArray(i?.world_info?.charLore)){let e=i.world_info.charLore.find(e=>e?.name===a);if(Array.isArray(e?.extraBooks))for(let n of e.extraBooks)n&&t.add(n)}let o=e?.chatMetadata?.world_info;if(o&&t.add(o),Array.isArray(i?.selected_world_info))for(let e of i.selected_world_info)e&&t.add(e);return[...t]}async function cj(e,{maxResults:t=_k}={}){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=await Ek();if(typeof r?.loadWorldInfo!=`function`)return[];let i=await sj(),a=[];for(let e of i){let i=null;try{i=await r.loadWorldInfo(e)}catch{continue}let o=i?.entries;if(o&&typeof o==`object`)for(let r of Object.values(o)){if(!r||r.disable)continue;let i=Array.isArray(r.key)?r.key.join(`, `):String(r.key||``),o=String(r.comment||``),s=String(r.content||``);if((i.toLowerCase().includes(n)||o.toLowerCase().includes(n)||s.toLowerCase().includes(n))&&(a.push({bookName:e,uid:r.uid,title:o||i||`条目 #${r.uid}`,keys:i,content:s.slice(0,180)}),a.length>=t))return a}}return a}function lj(e,{markId:t=``,query:n=``}={}){if(!e)return;let r=e;if(t){let n=e.querySelector(`.note-btu-hl[data-btu-mark-id="${CSS.escape(t)}"]`);n&&(r=n)}r.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.remove(`st-btu-jump-flash`),e.offsetWidth,e.classList.add(`st-btu-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-btu-jump-flash`),1700),t&&r!==e&&(r.classList.remove(`st-btu-mark-flash`),r.offsetWidth,r.classList.add(`st-btu-mark-flash`),window.setTimeout(()=>r.classList.remove(`st-btu-mark-flash`),1700)),n&&(e.dataset.btuJumpQuery=n,window.setTimeout(()=>delete e.dataset.btuJumpQuery,1800))}async function uj(e,{swipeId:t=null,markId:n=``,query:r=``}={}){let i=Number(e),a=m(),o=a?.chat;if(!Array.isArray(o)||!o[i])return!1;let s=document.getElementById(`chat`);if(!s)return!1;let c=s.querySelector(`.mes[mesid="${i}"]`);if(!c){let e=await Tk();if(h()&&e?.isBoundedChatSurfaceView?.()&&typeof e?.jumpBoundedChatSurfaceToMessage==`function`)c=e.jumpBoundedChatSurfaceToMessage(i);else if(typeof e?.showMoreMessages==`function`){let t=s.querySelector(`.mes[mesid]`),n=t?Number(t.getAttribute(`mesid`)):o.length,r=Math.max(1,n-i+4);await e.showMoreMessages(r),c=s.querySelector(`.mes[mesid="${i}"]`)}}return c?(Number.isInteger(t)&&t>=0&&rA(o[i])!==t&&Array.isArray(o[i].swipes)&&t<o[i].swipes.length&&(typeof a?.swipe?.to==`function`&&await a.swipe.to(null,void 0,{forceMesId:i,forceSwipeId:t,source:`swipe_picker`}),c=s.querySelector(`.mes[mesid="${i}"]`)||c),lj(c,{markId:n,query:r}),!0):!1}function dj({onChange:e}={}){wk=typeof e==`function`?e:null,vk=!0;let t=m();if(!yk&&t?.messageFormatter?.addHook)try{let e=t.messageFormatter.order?.LATE??90,n=t.messageFormatter.stage?.AFTER_MARKDOWN??`afterMarkdown`;t.messageFormatter.addHook(vA,{stage:n,order:e}),yk=!0}catch(e){console.warn(`[BetterTavern UI] 注册 MessageFormatter 钩子失败:`,e)}sA(),pj();let n=t?.eventSource,r=t?.eventTypes;if(n&&r&&Ck.length===0){let e=()=>{cA()},t=()=>{cA()},i=()=>{wk?.()};for(let[a,o]of[[`CHAT_CHANGED`,e],[`MESSAGE_DELETED`,t],[`MESSAGE_SWIPED`,i],[`MESSAGE_EDITED`,i]]){let e=r[a];e&&(n.on(e,o),Ck.push([n,e,o]))}}}function fj(){vk=!1,wk=null;for(let[e,t,n]of Ck)try{e.removeListener?.(t,n)}catch{}Ck=[],Sk=new Map}function pj(){if(!vk||!eA()||Sk.size===0)return;let e=document.getElementById(`chat`);if(!e)return;let t=m();for(let n of e.querySelectorAll(`:scope > .mes[mesid]`)){let e=Number(n.getAttribute(`mesid`));if(!Sk.has(e))continue;let r=t?.chat?.[e];if(!r)continue;let i=rA(r);Sk.get(e).some(e=>Number(e.swipeId??0)===i)&&(n.querySelector(`.note-btu-hl`)||yA(e))}}var mj=`BetterTavern UI`,hj=`better-tavern-ui:native-theme-migrated:v2`,gj=`better-tavern-ui:native-theme-revs:v1`,_j=`/* BetterTavern Built-in Theme:`,vj=0,yj=null,bj=!1,xj=new Map;function Sj(e){let t=0x811c9dc5,n=String(e??``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function Cj(e,t=null){return e?.nativeThemeRev!==void 0&&e?.nativeThemeRev!==null?String(e.nativeThemeRev):Sj(t?.custom_css??``)}function wj(e,t,n=null){let r=Cj(e,n),i=String(t?.variant??e?.defaultOptions?.variant??``).trim();return`${e?.id||`skin`}:${i||`default`}:${r}`}function Tj(e,t,{overrideName:n=``}={}){if(typeof e?.buildNativeTheme!=`function`)return null;let r=e.buildNativeTheme(t);if(!r||typeof r!=`object`)return null;let i={...r},a=String(r.name||`BetterTavern - ${e.label}`);i.name=n?String(n).trim():mj;let o=wj(e,t,i),s=String(i.custom_css??``);return s=s.includes(`[btu-rev:`)?s.replace(/\[btu-rev:[^\]]*\]/g,`[btu-rev:${o}]`):`${_j} ${i.name} [btu-rev:${o}] */
${s}`,i.custom_css=s,{themeObj:i,expectedRev:o,defaultExportName:a}}function Ej(e,t,{managed:n=!0}={}){if(n&&typeof e?.buildNativeTheme==`function`)return mj;if(typeof e?.getNativeThemeName==`function`){let n=e.getNativeThemeName(t);if(n)return String(n)}return e?.nativeThemeName?String(e.nativeThemeName):typeof e?.buildNativeTheme==`function`?String(e.buildNativeTheme(t)?.name||``):``}function eM(e){let t=String(e??``).trim();return t?t===`BetterTavern UI`||function(e){return SS().has(String(e??``))}(t):!1}function tM(){try{let e=localStorage.getItem(gj);if(!e)return{};let t=JSON.parse(e);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function nM(e,t){if(e&&t)try{let n=tM();if(n[e]===String(t))return;n[e]=String(t),localStorage.setItem(gj,JSON.stringify(n))}catch{}}async function rM(e){let t=globalThis.__TAURITAVERN_PANEL_RUNTIME__,n=document.getElementById(`user-settings-block`),r=n?.dataset?.ttRuntimeSlotId||`panel:user-settings-block`,i=!!(t&&n?.isConnected&&r&&typeof t.setVisible==`function`),a=!1;if(i&&(!document.getElementById(`themes`)||!document.getElementById(`customCSS`)))try{t.setVisible(r,!0),t.reconcile?.(),a=!0;let e=Date.now()+480;for(;!document.getElementById(`themes`)&&Date.now()<e;)await new Promise(e=>window.setTimeout(e,30))}catch{}try{return await e()}finally{if(a&&n?.isConnected&&!n.classList.contains(`openDrawer`)&&!n.classList.contains(`st-ws-hosted`))try{t.setVisible(r,!1),t.reconcile?.()}catch{}}}function iM(){let e=document.getElementById(`themes`);return e instanceof HTMLSelectElement?[...e.options].map(e=>String(e.value??``)).filter(Boolean):[]}function aM(e,t=document.getElementById(`themes`)){return String(e?.power_user?.theme||m()?.powerUserSettings?.theme||(t instanceof HTMLSelectElement?t.value:``)||``).trim()}async function oM(){try{return await a(()=>import(`/scripts/power-user.js`),[],import.meta.url)}catch{return null}}function sM(e,t,n){if(typeof n?.getThemeObject!=`function`)return t;let r=n.getThemeObject(e);for(let e of Object.keys(t))Object.hasOwn(r,e)&&(r[e]=t[e]);return r.name=e,r}async function cM(e,t,n){try{let r=m(),i=sM(e,t,n);return!!(await fetch(`/api/themes/save`,{method:`POST`,headers:r?.getRequestHeaders?r.getRequestHeaders():{"Content-Type":`application/json`},body:JSON.stringify(i)})).ok}catch(e){return console.warn(`[BetterTavern UI] 保存内置主题失败:`,e),!1}}var lM=[[`main_text_color`,`--SmartThemeBodyColor`],[`italics_text_color`,`--SmartThemeEmColor`],[`underline_text_color`,`--SmartThemeUnderlineColor`],[`quote_text_color`,`--SmartThemeQuoteColor`],[`blur_tint_color`,`--SmartThemeBlurTintColor`],[`chat_tint_color`,`--SmartThemeChatTintColor`],[`user_mes_blur_tint_color`,`--SmartThemeUserMesBlurTintColor`],[`bot_mes_blur_tint_color`,`--SmartThemeBotMesBlurTintColor`],[`shadow_color`,`--SmartThemeShadowColor`],[`border_color`,`--SmartThemeBorderColor`]];function uM(e,t){if(!e?.name||typeof e.custom_css!=`string`)return!1;let n=t?.power_user;if(n&&n.theme!==e.name)return!1;let r=String(n?.custom_css??``).trim();if(r&&!r.startsWith(_j))return!1;let i=!1,a=document.documentElement?.style;for(let[t,r]of lM){let o=e[t];if(typeof o==`string`&&o&&(n&&n[t]!==o&&(n[t]=o,i=!0),a)){if(a.setProperty(r,o),t===`main_text_color`){let e=o.match(/\(([^)]+)\)/)?.[1]?.split(`,`).map(e=>e.trim())||[];e.length>=3&&(a.setProperty(`--SmartThemeCheckboxBgColorR`,e[0]),a.setProperty(`--SmartThemeCheckboxBgColorG`,e[1]),a.setProperty(`--SmartThemeCheckboxBgColorB`,e[2]),e[3]!==void 0&&a.setProperty(`--SmartThemeCheckboxBgColorA`,e[3]))}else t===`blur_tint_color`&&document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,o)}}if(r===e.custom_css.trim())return i;let o=document.getElementById(`customCSS`);o instanceof HTMLTextAreaElement&&(o.value=e.custom_css,o.dispatchEvent(new Event(`input`,{bubbles:!0}))),n&&n.custom_css!==e.custom_css&&(n.custom_css=e.custom_css);let s=document.getElementById(`custom-style`);return s&&s.textContent!==e.custom_css&&(s.textContent=e.custom_css),!0}async function dM(e,t,{currentNativeTheme:n=``,puMod:r=null,overrideName:i=``}={}){let a=Tj(e,t,{overrideName:i});if(!a?.themeObj?.name)return{ok:!1,themeObj:null,expectedRev:``};let{themeObj:o,expectedRev:s}=a,c=o.name,l=r||await oM();if(iM().includes(c)){let e=tM()[c],t=n===c?String(l?.power_user?.custom_css??``):``,r=n===c&&t.trimStart().startsWith(_j)&&!t.includes(`[btu-rev:${s}]`);return(e!==s||r)&&await cM(c,o,l)&&(nM(c,s),xj.set(c,{themeObj:o,expectedRev:s}),n===c&&uM(o,l)),{ok:!0,themeObj:o,expectedRev:s}}let u=document.getElementById(`ui_preset_import_file`);if(u instanceof HTMLInputElement&&typeof DataTransfer==`function`)try{let e=new File([JSON.stringify(o,null,2)],`${c}.json`,{type:`application/json`}),t=new DataTransfer;t.items.add(e),u.files=t.files,vj+=1;try{u.dispatchEvent(new Event(`change`,{bubbles:!0}))}finally{vj=Math.max(0,vj-1)}let n=Date.now()+4e3;for(;Date.now()<n;){if(iM().includes(c))return nM(c,s),{ok:!0,themeObj:o,expectedRev:s};await new Promise(e=>window.setTimeout(e,60))}}catch(e){console.warn(`[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:`,e)}if(!await cM(c,o,l))return{ok:!1,themeObj:o,expectedRev:s};let d=document.getElementById(`themes`);if(d instanceof HTMLSelectElement&&![...d.options].some(e=>e.value===c)){let e=document.createElement(`option`);e.value=c,e.textContent=c,d.appendChild(e)}return nM(c,s),xj.set(c,{themeObj:o,expectedRev:s}),{ok:!0,themeObj:o,expectedRev:s}}async function fM(e){if(!e)return!1;let t=document.getElementById(`themes`),n=await oM();vj+=1;try{if(t instanceof HTMLSelectElement&&[...t.options].some(t=>t.value===e))try{let r=globalThis.jQuery||globalThis.$;typeof r==`function`?r(t).val(e).trigger(`change`):(t.value=e,t.dispatchEvent(new Event(`change`,{bubbles:!0})));let i=aM(n,t);if(!i||i===e)return!0}catch(e){console.warn(`[BetterTavern UI] 触发 #themes 切换异常:`,e)}if(typeof n?.applyGlobalTheme==`function`)try{return n.applyGlobalTheme(e),!0}catch(e){console.warn(`[BetterTavern UI] applyGlobalTheme 失败:`,e)}return!1}finally{vj=Math.max(0,vj-1)}}var pM=Promise.resolve();function mM({skin:e,skinScope:t,userAction:n=!1,prevNativeTheme:r=``}={}){let i={switched:!1,targetName:``};return pM=pM.catch(()=>{}).then(async()=>{let a=N(),o=xS(e??a.skin),s=(t??a.skinScope)===`shell`?`shell`:`all`,c=!!(o?.capabilities?.reader&&typeof o.buildNativeTheme==`function`&&s===`all`);return await rM(async()=>{let e=await oM(),t=aM(e,document.getElementById(`themes`));if(c){let n=wS(o,rr(o.id)),r=Ej(o,n);if(!r)return;t&&!eM(t)&&a.prevNativeTheme!==t&&nr(`prevNativeTheme`,t);let{ok:s,themeObj:c,expectedRev:l}=await dM(o,n,{currentNativeTheme:t,puMod:e});if(s&&t!==r&&await fM(r)&&(i={switched:!0,targetName:r}),s&&c){let t=String(e?.power_user?.custom_css??``);(xj.has(r)||t.trimStart().startsWith(_j)&&!t.includes(`[btu-rev:${l}]`))&&uM(c,e)}}else if(n&&eM(t)){let e=iM(),n=String(r||N().prevNativeTheme||``).trim(),a=n&&!eM(n)&&(e.length===0||e.includes(n))&&n||e.find(e=>/^Default\b/i.test(e)&&!eM(e))||e.find(e=>!eM(e))||``;a&&a!==t&&await fM(a)&&(i={switched:!0,targetName:a})}}),i})}async function hM(){let e=N(),t=xS(e.skin);if(!t?.capabilities?.reader||e.skinScope===`shell`||typeof t.buildNativeTheme!=`function`)return!1;let n=wS(t,rr(t.id)),r=mj,i=wj(t,n);if(i&&tM()[r]===i)return!1;let a=!1;return await(pM=pM.catch(()=>{}).then(async()=>{await rM(async()=>{if(iM().length===0)return;let e=await oM(),i=document.getElementById(`themes`),o=String(e?.power_user?.theme||(i instanceof HTMLSelectElement?i.value:``)||``).trim();if(o!==r)return;let{ok:s}=await dM(t,n,{currentNativeTheme:o,puMod:e});a=s})})),a}function gM(e){if(vj>0)return;let t=e.target;if(!(t instanceof HTMLSelectElement)||t.id!==`themes`)return;let n=String(t.value||``).trim();if(!n)return;let r=N(),i=xS(r.skin);if(!i?.capabilities?.reader||r.skinScope===`shell`||Ej(i,wS(i,rr(i.id)))===n)return;let a=CS(n);a?(nr(`skin`,a.skin.id),a.optionsPatch&&ir(a.skin.id,a.optionsPatch)):(nr(`prevNativeTheme`,n),nr(`skinScope`,`shell`)),yj?.({selectedName:n,matchedSkinId:a?.skin?.id||``})}function _M({onExternalThemeChange:e}={}){yj=typeof e==`function`?e:null,bj||(bj=!0,document.addEventListener(`change`,gM,!1))}function vM(){bj&&(document.removeEventListener(`change`,gM,!1),bj=!1),yj=null}async function yM({skinId:e=N().skin,customName:t=``}={}){let n=xS(e);if(!n?.capabilities?.reader||typeof n.buildNativeTheme!=`function`)return{ok:!1,name:``,reason:`当前主题不支持导出为酒馆主题`};let r=wS(n,rr(n.id)),i=Tj(n,r),a=String(t||i?.defaultExportName||`BetterTavern - ${n.label}`).trim(),o={ok:!1,name:a};return await(pM=pM.catch(()=>{}).then(async()=>{await rM(async()=>{let e=await oM(),{ok:t}=await dM(n,r,{currentNativeTheme:aM(e),puMod:e,overrideName:a});t&&(o={ok:!0,name:a})})})),o}async function bM(){try{if(localStorage.getItem(hj)===`1`)return!1}catch{}let e=N(),t=xS(e.skin);if(!(t?.capabilities?.reader&&e.skinScope!==`shell`)){try{localStorage.setItem(hj,`1`)}catch{}return!1}let n=!1;return await rM(async()=>{if(iM().length!==0){await mM({skin:t.id,skinScope:`all`,userAction:!1}),n=!0;try{localStorage.setItem(hj,`1`)}catch{}}}),n}var xM=import.meta.url,SM=xM.lastIndexOf(`/dist/`),CM=new URL(SM>=0?xM.slice(0,SM+1):`../`,xM),wM=SM>=0?new URL(`dist/`,CM):CM,TM=`st-modern-skin-vars`,EM=`.st-shell-root`,eN=`:is(dialog.popup, .popup, #dialogue_popup, #select_chat_popup, #character_popup, #completion_prompt_manager_popup, #movingDivs, #logprobsViewer, .select2-container--open, .select2-dropdown, #options, #extensionsMenu, #character_context_menu, #export_format_popup, .list-group, .actionButtonsModal)`,tN=0,nN=``,rN=``,iN=``,aN=new Set,oN=new Set,Q={seq:0,skinId:``,keepBehindWorkspace:!1,keepInReader:!1,container:null,controller:null,payload:null,paused:!0,bodyObserver:null,visListener:null,motionMql:null,motionListener:null};function sN(){try{return!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches}catch{return!1}}function cN(){let e=document.body;return e?!e.classList.contains(`st-shelf-open`)&&Q.keepInReader&&!!Q.skinId&&e.dataset.rdSkin===Q.skinId:!1}function lN(){let e=document.body;if(!e||document.hidden)return!0;let t=e.classList.contains(`st-shelf-open`),n=cN();return!!(!t&&!n||e.classList.contains(`st-ws-open`)&&(!t||!Q.keepBehindWorkspace)||e.classList.contains(`st-modal-open`)||e.classList.contains(`st-vgrid-scrolling`))}function uN(){if(Q.bodyObserver?.disconnect(),Q.bodyObserver=null,Q.visListener&&(document.removeEventListener(`visibilitychange`,Q.visListener),Q.visListener=null),Q.motionMql&&Q.motionListener)try{Q.motionMql.removeEventListener?.(`change`,Q.motionListener)}catch{}Q.motionMql=null,Q.motionListener=null}function dN(){let e=Q.controller,t=lN(),n=sN(),r=cN(),i=!!Q.payload?.reducedMotion,a=!!Q.payload?.inReader;if(Q.payload&&(n!==i||r!==a)){Q.payload={...Q.payload,reducedMotion:n,inReader:r};try{e?.update?.(Q.payload)}catch{}}if(t!==Q.paused){Q.paused=t;try{e?.setPaused?.(t)}catch{}}}function fN(){uN(),document.body&&typeof MutationObserver==`function`&&(Q.bodyObserver=new MutationObserver(()=>dN()),Q.bodyObserver.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-rd-skin`]})),Q.visListener=()=>dN(),document.addEventListener(`visibilitychange`,Q.visListener);try{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)??null;e&&(Q.motionMql=e,Q.motionListener=()=>dN(),e.addEventListener?.(`change`,Q.motionListener))}catch{}}function pN(){Q.seq+=1;let e=Q.controller;if(Q.controller=null,Q.skinId=``,Q.keepBehindWorkspace=!1,Q.keepInReader=!1,Q.container=null,Q.payload=null,Q.paused=!0,uN(),e&&typeof e.destroy==`function`)try{e.destroy()}catch{}document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged}function mN(e=null,t=null){let n=N(),r=xS(e??n.skin),i=n.fxLevel===`static`||n.fxLevel===`off`?n.fxLevel:`dynamic`,a=document.querySelector(`#st-shelf > .st-shelf-fx`);if(!r||typeof r.mountFx!=`function`||i===`off`||!(a instanceof HTMLElement)){pN();return}let o=eC(r,t??rr(r.id)),s=!!r.keepFxBehindWorkspace,c=!!r.keepFxInReader,l=document.body,u=!!(l&&!l.classList.contains(`st-shelf-open`)&&c&&l.dataset.rdSkin===r.id),d={skinId:r.id,options:o.options,variant:o.variant,fxLevel:i,reducedMotion:sN(),inReader:u};if(l&&l.dataset.skinFxManaged!==`1`&&(l.dataset.skinFxManaged=`1`),Q.skinId===r.id&&Q.container===a){Q.keepBehindWorkspace=s,Q.keepInReader=c;let e=lN();if(Q.payload=d,Q.paused=e,Q.controller)try{Q.controller.update?.(d),Q.controller.setPaused?.(e)}catch{}return}pN();let f=++Q.seq;Q.skinId=r.id,Q.keepBehindWorkspace=s,Q.keepInReader=c,Q.container=a,Q.payload=d,Q.paused=lN(),document.body&&(document.body.dataset.skinFxManaged=`1`),fN();let p={getState:()=>Q.payload||d,isPaused:()=>lN()};Promise.resolve().then(()=>r.mountFx(a,p)).then(e=>{if(f!==Q.seq||!a.isConnected){try{e?.destroy?.()}catch{}return}Q.controller=e||null;let t=lN();if(Q.paused=t,e)try{e.update?.(Q.payload||d),e.setPaused?.(t)}catch{}}).catch(e=>{f===Q.seq&&(console.warn(`[BetterTavern UI] 皮肤特效挂载失败，已降级为静态外观:`,e),document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged)})}function hN(e){for(let t of[...oN])try{t(e)}catch{}}function gN(e){return typeof e==`function`?(oN.add(e),()=>oN.delete(e)):()=>{}}function _N(e,t,n={}){let r=e===`light`,i=t[`--sh-fg`]||(r?`#181c24`:`#ececf2`),a=t[`--sh-fg2`]||(r?`#525a68`:`rgba(236, 236, 242, 0.72)`),o=t[`--sh-accent`]||(r?`#0066cc`:`#4e94ff`),s=t[`--sh-accent-fg`]||o,c=t[`--sh-primary-fg`]||`#ffffff`,l=t[`--sh-line-strong`]||(r?`#cdd3df`:`rgba(255, 255, 255, 0.16)`),u=t[`--sh-bg-solid`]||(r?`#f7f8fa`:`#1f2027`),d=t[`--sh-bg-side`]||u,f=t[`--sh-bg-main`]||u,p=t[`--sh-bg-card`]||u,m=t[`--sh-bg-card-hover`]||p,h=t[`--sh-bg-input`]||d,g=t[`--sh-hover`]||(r?`rgba(15, 23, 42, 0.05)`:`rgba(255, 255, 255, 0.07)`);return{...r?{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#676872`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":a,"--SmartThemeUnderlineColor":o,"--SmartThemeQuoteColor":s,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":d,"--SmartThemeUserMesBlurTintColor":h,"--SmartThemeBotMesBlurTintColor":p,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(15, 23, 42, 0.045)`,"--black50a":`rgba(15, 23, 42, 0.075)`,"--black70a":`rgba(15, 23, 42, 0.12)`,"--black90a":`rgba(15, 23, 42, 0.18)`,"--grey10":`#e5e8ef`,"--grey30":`#d0d5e0`,"--grey30a":`rgba(15, 23, 42, 0.08)`,"--grey50":`#9aa3b2`,"--grey70":`#6b7280`,"--grey7070a":`rgba(15, 23, 42, 0.14)`,"--greyCAIbg":h,"--white20a":`rgba(15, 23, 42, 0.05)`,"--white30a":`rgba(15, 23, 42, 0.09)`,"--white50a":`rgba(15, 23, 42, 0.48)`,"--white70a":`rgba(15, 23, 42, 0.72)`,"--white100":i,"--main-text-color":i,"--italics-text-color":a,"--quote-text-color":s,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":f,"--blur-tint-color":d,"--border-color":l,"--button-hover-bg":g,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`}:{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#93949f`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":o,"--SmartThemeUnderlineColor":s,"--SmartThemeQuoteColor":o,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":u,"--SmartThemeUserMesBlurTintColor":p,"--SmartThemeBotMesBlurTintColor":f,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(0, 0, 0, 0.24)`,"--black50a":`rgba(0, 0, 0, 0.42)`,"--black70a":`rgba(0, 0, 0, 0.62)`,"--black90a":`rgba(0, 0, 0, 0.8)`,"--grey10":`#2b313a`,"--grey30":`#3d4551`,"--grey30a":`rgba(220, 226, 238, 0.1)`,"--grey50":`#6e7580`,"--grey70":`#9da3ac`,"--grey7070a":`rgba(220, 226, 238, 0.16)`,"--greyCAIbg":d,"--white20a":`rgba(220, 226, 238, 0.08)`,"--white30a":`rgba(220, 226, 238, 0.14)`,"--white50a":`rgba(220, 226, 238, 0.5)`,"--white70a":`rgba(220, 226, 238, 0.74)`,"--white100":i,"--main-text-color":i,"--italics-text-color":o,"--quote-text-color":o,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":u,"--blur-tint-color":p,"--border-color":l,"--button-hover-bg":m,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`},...n&&typeof n==`object`?n:null}}function vN(){let e=document.getElementById(TM);if(e instanceof HTMLStyleElement)return e;e=document.createElement(`style`),e.id=TM,e.dataset.stModernSkinVars=`1`;let t=document.head.querySelector(`link[data-st-modern-skin-css]`);return t?document.head.insertBefore(e,t):document.head.appendChild(e),e}function yN(e){if(!e||typeof e!=`object`)return{};let t={};return e.aspectRatio&&(t[`--st-card-aspect`]=String(e.aspectRatio)),e.radiusCard&&(t[`--st-r-card`]=String(e.radiusCard)),e.cardGap&&(t[`--st-card-gap`]=String(e.cardGap)),e.cardBorder&&(t[`--st-card-border`]=String(e.cardBorder)),e.cardShadow&&(t[`--st-card-shadow`]=String(e.cardShadow)),t}function bN(e,t,n=null){if(!e||!t?.vars){document.getElementById(TM)?.remove();return}let r=t.tone===`light`?`light`:`dark`,i={...t.vars||{},...n?.variant?.vars||{},...yN(n?.shelfLayout)},a={"--sh-bg-bar-float":i[`--sh-bg-rail`]||i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-drawer":i[`--sh-bg-side`]||i[`--sh-bg-solid`],"--sh-bg-popover":i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-modal":i[`--sh-bg-main`]||i[`--sh-bg-solid`],"--sh-bar-blur":`none`,...i,..._N(r,i,t.nativeOverrides)},o=[`    color-scheme: ${r};`];for(let[e,t]of Object.entries(a))e.startsWith(`--`)&&t!=null&&t!==``&&o.push(`    ${e}: ${t};`);let s=[[`body.st-modern[data-sh-skin='${e}'] ${EM},`,`body.st-modern[data-popup-skin='${e}'] ${eN} {`,...o,`}`].join(`
`)];if(t.readerVars&&typeof t.readerVars==`object`){let n=[];for(let[e,r]of Object.entries(t.readerVars))e.startsWith(`--`)&&r!=null&&r!==``&&n.push(`    ${e}: ${r};`);n.length>0&&s.push([`body.st-modern[data-rd-skin='${e}'] {`,...n,`}`].join(`
`))}let c=s.join(`

`),l=vN();l.textContent!==c&&(l.textContent=c)}function xN(){let e=document.body;if(e){for(let t of aN)e.removeAttribute(t);aN.clear()}}function SN(e,t,n=null){let r=document.body;if(!r)return;let i=n||eC(e,t),a=N().fxLevel||`dynamic`,o=new Map;i.variant?.id&&o.set(`data-skin-variant`,i.variant.id),i.surfaceStyle&&i.surfaceStyle!=="default"&&o.set(`data-skin-surface`,i.surfaceStyle),i.iconSet&&i.iconSet!=="default"&&o.set(`data-skin-icon-set`,i.iconSet),o.set(`data-fx-level`,a),a!==`off`&&i.fxPreset&&i.fxPreset!==`none`&&o.set(`data-skin-fx`,i.fxPreset);let s=[i.variant?.bodyAttrs,typeof e?.getBodyAttrs==`function`?e.getBodyAttrs(i.options,i.variant):null];for(let e of s)if(e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){if(!t||n==null||n===``)continue;let e=t.startsWith(`data-`)?t:`data-skin-${t}`;o.set(e,String(n))}for(let e of[...aN])o.has(e)||(r.removeAttribute(e),aN.delete(e));for(let[e,t]of o)r.getAttribute(e)!==t&&r.setAttribute(e,t),aN.add(e)}function CN(e=null){for(let t of document.head.querySelectorAll(`link[data-st-modern-skin-css], link[data-st-modern-theme]`))t!==e&&t.remove()}function wN(e,{forceReload:t=!1,cacheBust:n=``}={}){let r=++tN,i=e?.capabilities?.shell&&e.shellCss?String(e.shellCss):``;if(!i)return rN=nN=``,CN(),Promise.resolve();let a=new URL(i,wM).href,o=document.head.querySelector(`link[data-st-modern-skin-css='${e.id}']`);if(!t&&o&&nN===e.id&&rN===a)return CN(o),Promise.resolve();let s=n||Date.now().toString(36),c=document.createElement(`link`);return c.rel=`stylesheet`,c.dataset.stModernSkinCss=e.id,c.href=`${a}?b=${encodeURIComponent(s)}`,new Promise(t=>{let n=n=>{r===tN?(n&&(nN=e.id,rN=a,CN(c)),t()):(c.remove(),t())};c.onload=()=>n(!0),c.onerror=()=>{console.warn(`[BetterTavern UI] 皮肤样式表加载失败:`,i),n(!1)},document.head.appendChild(c)})}function TN(e=N()){try{let t=xS(e?.skin);if(t?.capabilities?.shell&&typeof t.getBootBg==`function`){let n=eC(t,e?.skinOptions?.[t.id]),r=t.getBootBg(n.options,n.variant);if(r)return r}let n=getComputedStyle(document.body).backgroundColor;if(n&&n!==`rgba(0, 0, 0, 0)`&&n!==`transparent`)return n}catch{}return`#1e1f22`}function EN(){pN(),tN+=1,iN=rN=nN=``,document.getElementById(TM)?.remove(),CN(),xN(),document.body&&(delete document.body.dataset.shSkin,delete document.body.dataset.rdSkin,delete document.body.dataset.popupSkin,P(document.body,`st-skin-popup`,!1))}function eP(e=N().skin,t=null,{silent:n=!1}={}){let r=xS(e),i=eC(r,t??(r?rr(r.id):{}));if(!r?.capabilities?.shell){bN(null,null),SN(r,i.options,i);return}let a=typeof r.resolveTokens==`function`?r.resolveTokens(i.options,i.variant):null;if(bN(r.id,a,i),SN(r,i.options,i),mN(r.id,i.options),!n&&t===null){let e=N().skinScope===`shell`?`shell`:`all`;hN({phase:`tokens`,skinId:r.id,variantId:i.variant?.id||``,scope:e})}}function tP({onThemeReady:e,syncNative:t=!1,forceReloadCss:n=!1,cacheBust:r=``,prevNativeTheme:i=``,onlyIfChanged:a=!1}={}){let o=N(),s=xS(o.skin),c=o.skinScope===`shell`?`shell`:`all`,l=!!s?.capabilities?.shell,u=!!s?.capabilities?.reader,d=eC(s,rr(s.id)),f=JSON.stringify([s.id,c,l,u,d.options,o.fxLevel]);if(a&&!n&&!t&&f===iN)return Promise.resolve();iN=f;let p=l?s.id:``,m=u&&c===`all`?s.id:``;if(document.body&&(p?document.body.dataset.shSkin!==p&&(document.body.dataset.shSkin=p):`shSkin`in document.body.dataset&&delete document.body.dataset.shSkin,m?document.body.dataset.rdSkin!==m&&(document.body.dataset.rdSkin=m):`rdSkin`in document.body.dataset&&delete document.body.dataset.rdSkin),l){let e=typeof s.resolveTokens==`function`?s.resolveTokens(d.options,d.variant):null;bN(s.id,e,d),SN(s,d.options,d)}else bN(``,null),SN(s,d.options,d);yr(),oi(),mN(s.id,d.options),hN({phase:`sync`,skinId:s.id,variantId:d.variant?.id||``,scope:c,nativeSwitched:!1});let h=wN(s,{forceReload:n,cacheBust:r}),g=t?mM({skin:s.id,skinScope:c,userAction:!0,prevNativeTheme:i}).catch(()=>({switched:!1,targetName:``})):Promise.resolve({switched:!1,targetName:``});return Promise.all([h.catch(()=>{}),g]).then(([,t])=>{let n=!!t?.switched;yr(),hN({phase:`ready`,skinId:s.id,scope:c,nativeSwitched:n}),e?.()})}var nP=`st-qr-autohide-style`,rP=`custom-style`,iP=`[btu-rev:`,aP=`/* BetterTavern UI · 自动隐藏快速回复栏 */
body.st-modern.st-qr-autohide #send_form {
    position: relative;
    overflow: visible !important;
}

body.st-modern.st-qr-autohide #qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar {
    position: absolute !important;
    top: auto !important;
    bottom: 100% !important;
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    z-index: 0 !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: 0 !important;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    box-sizing: border-box !important;
    transition:
        max-height 240ms ease,
        opacity 180ms ease,
        padding-top 240ms ease,
        padding-bottom 240ms ease !important;
}

body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:empty {
    display: none !important;
}

body.st-modern.st-qr-autohide #form_sheld:has(#send_textarea:focus-within) #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
body.st-modern.st-qr-autohide #send_form:has(#send_textarea:focus-within) #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding-top: 4px !important;
    padding-bottom: 6px !important;
    z-index: 100 !important;
    overflow-x: auto !important;
    overflow-y: auto !important;
    opacity: 1 !important;
}

@media (hover: hover) and (pointer: fine) {
    body.st-modern.st-qr-autohide #qr--bar#qr--bar#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover {
        max-height: 92px !important;
        padding-top: 4px !important;
        padding-bottom: 6px !important;
        z-index: 100 !important;
        overflow-x: auto !important;
        overflow-y: auto !important;
        opacity: 1 !important;
    }
}

body.st-modern.st-qr-autohide #send_form:has(#send_but:active) #qr--bar#qr--bar#qr--bar,
body.st-modern.st-qr-autohide #send_form:has(#mes_stop:active) #qr--bar#qr--bar#qr--bar {
    max-height: 0 !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    opacity: 0 !important;
}`,oP=!1,sP=!1,cP=null,lP=null,uP=null;function dP(e){return(e?.textContent||``).includes(iP)}function fP(){document.getElementById(nP)?.remove()}function pP(){if(!sP){sP=!0;try{if(!oP){fP();return}let e=document.head;if(!e)return;let t=document.getElementById(rP);if(mP(t),dP(t)){fP();return}let n=document.getElementById(nP);n?n.textContent!==aP&&(n.textContent=aP):(n=document.createElement(`style`),n.id=nP,n.dataset.stModernUi=`qr-autohide`,n.textContent=aP),t&&t.parentNode===e?t.nextElementSibling!==n&&t.insertAdjacentElement(`afterend`,n):(n.parentNode!==e||e.lastElementChild!==n)&&e.appendChild(n)}finally{sP=!1}}}function mP(e){e!==uP&&(lP?.disconnect(),uP=lP=null,oP&&e&&typeof MutationObserver==`function`&&(uP=e,(lP=new MutationObserver(()=>{oP&&!sP&&pP()})).observe(e,{childList:!0,characterData:!0,subtree:!0})))}function hP(){!cP&&document.head&&typeof MutationObserver==`function`&&(cP=new MutationObserver(e=>{if(!oP||sP)return;let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(e instanceof Element&&e.id!==nP&&(e.id===rP||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&pP()})).observe(document.head,{childList:!0})}function gP(){cP?.disconnect(),cP=null,lP?.disconnect(),uP=lP=null}function _P(e){let t=!!e;oP=t,document.body?.classList.toggle(`st-qr-autohide`,t),t?(hP(),pP()):(gP(),fP())}function vP(){oP=!1,gP(),fP(),document.body?.classList.remove(`st-qr-autohide`)}var yP=`__btuNav`,bP=`__btuBackGuard`,xP=2e3,SP=350,CP=50,wP=[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`],TP=[[`dialogue_popup`,`dialogue_popup_cancel`],[`dialogue_popup`,`dialogue_popup_ok`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`dialogue_del_mes_cancel`,`dialogue_del_mes_cancel`],[`logprobsViewer`,`logprobsViewerClose`]],EP=[`dialogue_popup`,`select_chat_popup`,`character_popup`,`dialogue_del_mes_cancel`,`logprobsViewer`];function eF(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function tF(e,t=0){if(t>6||!e||typeof e!=`object`)return e;if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(e=>tF(e,t+1));let n={};for(let r of Object.keys(e))n[r]=tF(e[r],t+1);return n}function nF(e,t,n=0){if(Object.is(e,t))return!0;if(n>6||!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r+=1)if(!nF(e[r],t[r],n+1))return!1;return!0}let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!Object.prototype.hasOwnProperty.call(t,i)||!nF(e[i],t[i],n+1))return!1;return!0}function rF(e){if(!eF(e))return{};let t={};for(let n of Object.keys(e))n!==yP&&n!==bP&&(t[n]=tF(e[n]));return t}function iF(e,t){let n=Object.keys(t);if(e==null)return n.length===0;if(!eF(e))return!1;let r=0;for(let n of Object.keys(e))if(n!==yP&&n!==bP&&(r+=1,!Object.prototype.hasOwnProperty.call(t,n)||!nF(e[n],t[n])))return!1;return r===n.length}function aF(e,t){return{...tF(e),[yP]:t}}function oF(e,t){if(!eF(e))return null;let n=e[yP];return!eF(n)||n.sid!==t?null:n}function sF(e,t=globalThis){if(!e||typeof e.getClientRects!=`function`||e.getClientRects().length===0)return!1;try{return t.getComputedStyle(e).visibility!==`hidden`}catch{return!0}}function cF(e=globalThis){let t=Number(e?.innerWidth??0),n=Number(e?.navigator?.maxTouchPoints??0);if(t>0&&t<=900||n>0)return!0;try{if(e?.matchMedia?.(`(pointer: coarse)`)?.matches||e?.matchMedia?.(`(any-pointer: coarse)`)?.matches)return!0}catch{}return!1}function lF(e=globalThis){let t=e?.navigator?.userActivation;return!t||t.isActive!==!1}function uF(e={}){let t=e.win??globalThis,n=e.doc??globalThis.document,r=e.isBooted??(()=>!0),i=e.isTauriTavern??(()=>!1),a=e.isShelfOpen??(()=>!1),o=e.openShelf??(()=>{}),s=e.handleChromeBack??(()=>!1),c=e.handleReaderToolsBack??(()=>!1),l=e.handleOnboardingBack??(()=>!1),u=e.handleUpdaterModalBack??(()=>!1),d=e.handleNotificationCenterBack??(()=>!1),f=e.isImporterOpen??(()=>!1),p=e.closeImporter??(()=>{}),m=e.handleExtensionsManagerBack??(()=>!1),h=e.handleShelfModalBack??(()=>!1),g=e.handleWorkspaceBack??(()=>!1),_=e.closeThirdPartyNativeDrawers??(()=>!1),v=e.handleShelfBack??(()=>!1),y=e.notifyExitHint??(e=>{try{t.toastr?.info?.(e,``,{timeOut:1800})}catch{}}),b={installed:!1,sid:``,initialForeignSnapshot:{},baseStamped:!1,baseForeignSnapshot:{},baseHistoryLength:0,guardArmed:!1,guardGen:0,guardHistoryLength:0,origTauriBack:null,hasTauriBackHook:!1,popstateHandler:null,interactionHandler:null,pendingTauriHistoryBack:!1,pendingTauriBackTimer:0,lastExitBackAt:0};function x(){try{return t.history?.state??null}catch{return null}}function S(){try{return Number(t.history?.length??0)}catch{return 0}}function C(e,t){let n=oF(e,b.sid);return!n||n.role!==t?!1:iF(e,b.baseForeignSnapshot)}function w(){if(b.baseStamped)return!0;if(typeof t.history?.replaceState!=`function`)return!1;let e=rF(x());try{return t.history.replaceState(aF(e,{sid:b.sid,role:`base`,gen:0}),``),b.baseStamped=!0,b.baseForeignSnapshot=e,b.baseHistoryLength=S(),!0}catch{return!1}}function T(){if(typeof t.history?.pushState!=`function`||!b.baseStamped&&!w()||!C(x(),`base`))return!1;try{let e=b.guardGen+1;return t.history.pushState(aF(b.baseForeignSnapshot,{sid:b.sid,role:`guard`,gen:e}),``),b.guardGen=e,b.guardArmed=!0,b.guardHistoryLength=S(),!0}catch{return!1}}function E(){b.pendingTauriBackTimer&&(t.clearTimeout?.(b.pendingTauriBackTimer),b.pendingTauriBackTimer=0),b.pendingTauriHistoryBack=!1}function D(){if(typeof t.history?.back!=`function`)return!1;let e=S();if(e<=1)return!1;let n=x();if(b.guardArmed)return!(C(n,`guard`)||C(n,`base`));if(b.baseStamped){if(C(n,`base`)||C(n,`guard`))return!1;if(e>b.baseHistoryLength||oF(n,b.sid)?.role===`base`&&e>=CP)return!0}return!1}function O(){if(!n?.querySelectorAll)return[];let e=[];try{e=Array.from(n.querySelectorAll(`dialog[open]:modal:not([closing])`))}catch{e=Array.from(n.querySelectorAll(`dialog.popup[open]:not([closing])`))}return e.filter(e=>sF(e,t))}function k(){return n?.querySelectorAll?Array.from(n.querySelectorAll(`dialog[open]:not([closing])`)).filter(e=>sF(e,t)):[]}function A(e){if(!e)return!1;let t=e.querySelector?.(`.popup-button-close`);return t&&typeof t.click==`function`?(t.click(),!0):typeof e.close==`function`&&(e.close(),!0)}function ee(){if(!n?.getElementById)return!1;for(let[e,r]of TP){let i=n.getElementById(e),a=n.getElementById(r);if(sF(i,t)&&a&&typeof a.click==`function`)return a.click(),!0}return!1}function j(){if(!n?.querySelectorAll)return!1;let e=n.querySelectorAll(`#movingDivs .floating_panel_close`);for(let n of e)if(sF(n,t))return!0;let r=n.querySelectorAll(`.openDrawer:not(.pinnedOpen)`);for(let e of r)if(!e.closest?.(`#st-workspace`)&&sF(e,t))return!0;return sF(n.getElementById?.(`options`),t)||sF(n.getElementById?.(`extensionsMenu`),t)||n.querySelector?.(`.extraMesButtons.visible`)?!0:Array.from(n.querySelectorAll(`.actionButtonsModal`)).some(e=>sF(e,t))}function te(){if(!n)return!1;let e=Array.from(n.querySelectorAll?.(`#movingDivs .floating_panel_close`)??[]);for(let n=e.length-1;n>=0;--n)if(sF(e[n],t))return e[n].click(),!0;return n.documentElement&&typeof t.MouseEvent==`function`&&(n.documentElement.dispatchEvent(new t.MouseEvent(`mousedown`,{bubbles:!0})),n.documentElement.dispatchEvent(new t.MouseEvent(`click`,{bubbles:!0}))),!0}function ne({fromTauriBridge:e=!1,skipForeignHistory:i=!1}={}){if(!r())return!1;let x=O();if(x.length>0){let t=x[x.length-1],n=k();return e&&typeof b.origTauriBack==`function`&&n.length>0&&n[n.length-1]===t?!!b.origTauriBack():A(t)}if(n?.getElementById&&EP.some(e=>sF(n.getElementById(e),t)))return ee();if(e&&!i&&D()){E(),b.pendingTauriHistoryBack=!0,typeof t.setTimeout==`function`&&(b.pendingTauriBackTimer=t.setTimeout(()=>{b.pendingTauriBackTimer=0,b.pendingTauriHistoryBack=!1},SP));try{return t.history.back(),!0}catch{E()}}if(c()||s()||l()||u()||d())return!0;if(f())return p(),!0;if(m()||h()||g()||_())return!0;let S=k();if(S.length>0)return A(S[S.length-1]);if(!a())return j()?typeof b.origTauriBack==`function`?!!b.origTauriBack():te():(o(),!0);if(v())return!0;if(e){let e=Date.now();return e-b.lastExitBackAt<xP?(b.lastExitBackAt=0,!1):(b.lastExitBackAt=e,y(`再按一次返回退出应用`),!0)}return!1}function re(e){b.installed&&r()&&e?.isTrusted&&(b.guardArmed||cF(t)&&lF(t)&&(b.baseStamped||iF(x(),b.initialForeignSnapshot)&&w())&&C(x(),`base`)&&(b.lastExitBackAt=0,T()))}function ie(){if(!b.installed||!r())return;let e=x(),n=b.pendingTauriHistoryBack?(E(),!0):!1;if(C(e,`guard`))b.guardArmed=!0;else if(C(e,`base`)&&(b.guardArmed||n)){if(b.guardArmed=!1,n)ne({fromTauriBridge:!0,skipForeignHistory:!0});else if(ne({fromTauriBridge:!1}))lF(t)&&T();else if(i())lF(t)&&T();else if(cF(t)){let e=Date.now();e-b.lastExitBackAt>=xP?(b.lastExitBackAt=e,y(`再滑动一次返回离开页面`)):b.lastExitBackAt=0}}}return{install:function(){if(!b.installed){b.installed=!0,b.sid=`btu-${typeof globalThis.crypto?.randomUUID==`function`?globalThis.crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}`,b.initialForeignSnapshot=rF(x()),b.baseStamped=!1,b.baseForeignSnapshot={},b.baseHistoryLength=0,b.guardArmed=!1,b.guardGen=0,b.guardHistoryLength=0,b.lastExitBackAt=0,E(),(i()||typeof t.__TAURITAVERN_HANDLE_BACK__==`function`)&&(b.origTauriBack=typeof t.__TAURITAVERN_HANDLE_BACK__==`function`?t.__TAURITAVERN_HANDLE_BACK__:null,b.hasTauriBackHook=!0,t.__TAURITAVERN_HANDLE_BACK__=()=>ne({fromTauriBridge:!0})),cF(t)&&(w(),lF(t)&&T()),b.interactionHandler=re;for(let e of wP)t.addEventListener?.(e,b.interactionHandler,{capture:!0,passive:!0});b.popstateHandler=ie,t.addEventListener?.(`popstate`,b.popstateHandler)}},uninstall:function(){if(b.installed){if(b.installed=!1,E(),b.hasTauriBackHook){if(typeof b.origTauriBack==`function`)t.__TAURITAVERN_HANDLE_BACK__=b.origTauriBack;else try{delete t.__TAURITAVERN_HANDLE_BACK__}catch{t.__TAURITAVERN_HANDLE_BACK__=void 0}b.origTauriBack=null,b.hasTauriBackHook=!1}if(b.interactionHandler){for(let e of wP)t.removeEventListener?.(e,b.interactionHandler,{capture:!0});b.interactionHandler=null}b.popstateHandler&&(t.removeEventListener?.(`popstate`,b.popstateHandler),b.popstateHandler=null),b.sid=``,b.initialForeignSnapshot={},b.baseStamped=!1,b.baseForeignSnapshot={},b.baseHistoryLength=0,b.guardArmed=!1,b.guardGen=0,b.guardHistoryLength=0,b.lastExitBackAt=0}},handleBackNavigation:ne,hasForeignHistoryEntryOnTop:D,getStatus:()=>({installed:b.installed,sid:b.sid,baseStamped:b.baseStamped,guardArmed:b.guardArmed,guardGen:b.guardGen,guardHistoryLength:b.guardHistoryLength,baseHistoryLength:b.baseHistoryLength,pendingTauriHistoryBack:b.pendingTauriHistoryBack})}}var dF=`0.11.2`,fF=`0.11.2+mydn2ksm`,pF=import.meta.url,mF=pF.lastIndexOf(`/dist/`),hF=mF>=0,gF=new URL(hF?pF.slice(0,mF+1):`./`,pF);(function({distRootUrl:e,buildId:t,isDist:n}={}){e&&(_l=e instanceof URL?e:new URL(String(e))),t!==void 0&&(vl=String(t||`0`)),typeof n==`boolean`&&(yl=n),bl=vl})({distRootUrl:hF?new URL(`dist/`,gF):gF,buildId:fF,isDist:hF});var $={booted:!1,bootVeilStyle:null,boundEvents:[],welcomeObserver:null,backNav:null,updateCheckTimer:0,onboardingTimer:0,skinSettleTimer:0,unsubSkinApplied:null,unsubFastBlurPrefs:null};function _F(...e){console.log(`%c[BetterTavern UI]`,`color:#4f8cff;font-weight:600`,...e)}function vF(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function yF(){if($.bootVeilStyle)return;let e=TN(N()),t=document.createElement(`style`);t.dataset.stModernUi=`boot-veil`,t.textContent=`
        html, body { background-color: ${e} !important; }
        #sheld, #top-settings-holder, #top-bar { visibility: hidden !important; opacity: 0 !important; }
    `,document.head.appendChild(t),$.bootVeilStyle=t}function bF(){$.bootVeilStyle?.remove(),$.bootVeilStyle=null}async function xF({forceBust:e=!1}={}){await eu({forceBust:e})}function SF({resetLazyCss:e=!0}={}){bF(),nu({resetLazyCss:e})}function CF(){$.backNav?.uninstall(),$.backNav=uF({isBooted:()=>$.booted,isTauriTavern:h,isShelfOpen:nk,openShelf:ek,handleChromeBack:Eb,handleReaderToolsBack:up,handleOnboardingBack:op,handleUpdaterModalBack:s7,handleNotificationCenterBack:t_,isImporterOpen:rd,closeImporter:nd,handleExtensionsManagerBack:Tf,handleShelfModalBack:ok,handleWorkspaceBack:lf,closeThirdPartyNativeDrawers:mb,handleShelfBack:sk}),$.backNav.install()}function wF(){$.backNav?.uninstall(),$.backNav=null}function TF(){if(!$.booted||nk()||J.enteringRead||_o>0||document.body?.classList?.contains(`st-luker-cardapp`)||gr())return;let e=vF();if(!e||e.characterId!==void 0&&e.characterId!==null&&e.characterId!==``&&Number(e.characterId)>=0||e.groupId)return;let t=document.getElementById(`chat`);t&&t.querySelector(`:scope > .welcomePanel`)&&ek({skipCloseChat:!0})}function EF(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null;let e=document.getElementById(`chat`);if(!e||typeof MutationObserver!=`function`)return;let t=new MutationObserver(()=>{TF()});t.observe(e,{childList:!0}),$.welcomeObserver=t}function eI(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null}var tI=[`CHARACTER_PAGE_LOADED`,`CHARACTER_EDITED`,`CHARACTER_RENAMED`,`CHARACTER_DELETED`,`GROUP_UPDATED`],nI=[`MESSAGE_SENT`,`MESSAGE_RECEIVED`,`MESSAGE_EDITED`,`MESSAGE_DELETED`,`MESSAGE_SWIPED`];function rI(e){let t=e?.eventSource,n=e?.eventTypes;if(!t||!n)return;let r=0,i=0;$.cancelScheduledRefresh=()=>{r&&(clearTimeout(r),r=0),i&&(cancelAnimationFrame(i),i=0)};let a=()=>{r||i||(r=window.setTimeout(()=>{r=0,i=requestAnimationFrame(()=>{i=0,ik()})},80))};for(let e of tI){let r=n[e];r&&(t.on(r,a),$.boundEvents.push([t,r,a]))}let o=()=>{yr(),s8(),nk()||(_a(),cp(),window.setTimeout(TF,160)),lu(),a()};n.CHAT_CHANGED&&(t.on(n.CHAT_CHANGED,o),$.boundEvents.push([t,n.CHAT_CHANGED,o]));let s=()=>{yr(),En(),go(vF()),tP(),bM().then(e=>e?!0:hM()).then(e=>{e&&(ui(),ax())}),C3({refreshPalette:!0}),a(),ye(),_f(),window.setTimeout(()=>{C3({refreshPalette:!0}),lu()},220),window.setTimeout(()=>void rk(),400)};n.APP_READY&&(t.on(n.APP_READY,s),$.boundEvents.push([t,n.APP_READY,s])),n.EXTENSION_SETTINGS_LOADED&&(t.on(n.EXTENSION_SETTINGS_LOADED,s),$.boundEvents.push([t,n.EXTENSION_SETTINGS_LOADED,s]));let c=()=>{nk()||_a()};for(let e of nI){let r=n[e];r&&(t.on(r,c),$.boundEvents.push([t,r,c]))}let l=()=>{yr(),En(),go(vF()),tP({onlyIfChanged:!0}),lu(),a(),ye(),_f()};n.SETTINGS_UPDATED&&(t.on(n.SETTINGS_UPDATED,l),$.boundEvents.push([t,n.SETTINGS_UPDATED,l]));let u=()=>{_f()};n.WORLDINFO_SETTINGS_UPDATED&&(t.on(n.WORLDINFO_SETTINGS_UPDATED,u),$.boundEvents.push([t,n.WORLDINFO_SETTINGS_UPDATED,u]));let d=(e,t)=>{{let n=e,r=t;ff?.handleExternalWorldInfoUpdated?.(n,r)}};n.WORLDINFO_UPDATED&&(t.on(n.WORLDINFO_UPDATED,d),$.boundEvents.push([t,n.WORLDINFO_UPDATED,d]))}function iI(){$.cancelScheduledRefresh?.(),$.cancelScheduledRefresh=null;for(let[e,t,n]of $.boundEvents)try{e.removeListener?.(t,n)}catch{}$.boundEvents=[]}function aI(e=28){let t=vF();t?.characters?.length?(go(t),ui(),ik()):e<=0?ik():window.setTimeout(()=>aI(e-1),250)}function oI(){let e=(t=20)=>{let n=document.getElementById(`extensions_settings`);if(!n){t>0&&window.setTimeout(()=>e(t-1),250);return}if(n.querySelector(`.st-modern-card`))return;let r=document.createElement(`div`);r.className=`st-modern-card`,r.innerHTML=`
            <div class="st-modern-card-head">
                <span class="st-modern-card-title">BetterTavern UI</span>
                <span class="st-modern-card-ver">v${dF}</span>
            </div>
            <p class="st-modern-card-desc">现代角色卡书架与沉浸式阅读界面，内置世界书管理与批量导入。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`,r.querySelector(`.st-modern-open`)?.addEventListener(`click`,()=>{cf(),ek()}),r.querySelector(`.st-modern-import`)?.addEventListener(`click`,()=>void td()),r.querySelector(`.st-modern-reload`)?.addEventListener(`click`,async()=>{bF(),EN(),await ru(),await tP({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),_F(`样式已重载`)}),n.prepend(r),g5().then(e=>{let t=r.querySelector(`.st-modern-card-ver`);t&&e?.version&&(t.textContent=`v${e.version}`)})};e()}async function sI(){if(!$.booted&&($.booted=!0,Sl+=1,window.self===window.top))try{yF(),await xF(),P(document.documentElement,`st-modern-root`,!0),P(document.body,`st-modern`,!0),P(document.body,`st-shelf-open`,!0),yr(),En(),c_();let e=e=>{cu({enabled:!!e?.experimentalFastBlur,radius:e?.fastBlurStrength}),_P(!!e?.readQrAutoHide);let t=e?.fxLevel||`dynamic`;document.body&&document.body.dataset.fxLevel!==t&&eP(e?.skin)};$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=sr(e),e(N()),$.unsubSkinApplied?.(),$.unsubSkinApplied=gN(e=>{e?.phase===`ready`?(ax(),C3({refreshPalette:!0}),lu(),(e.nativeSwitched||e.skinId===`theme`)&&(clearTimeout($.skinSettleTimer),$.skinSettleTimer=window.setTimeout(()=>{$.skinSettleTimer=0,ax(),C3({refreshPalette:!0}),lu()},160))):(ax(),C3({refreshPalette:!0}),lu())}),_M({onExternalThemeChange:()=>{tP({syncNative:!1})}}),await tP({cacheBust:fF}),bM().then(e=>e?!0:hM()).then(e=>{e&&(ui(),ax())}),li();let t=vF();of({onStateChange:e=>pb(e),onMountWorldInfo:(e,t)=>{hf(e,{...t,onOpenBatchImport:()=>void td(),onBindEmbeddedWorlds:()=>void uO({scope:`all`,onDone:()=>void _f()}),onOpenCharDetail:e=>void dd(e,{tab:`chats`})})},onUnmountWorldInfo:()=>gf(),getQuickTools:()=>m6(),triggerQuickTool:(e,t,n)=>h6(e,t,n)}),fx({onShelfHome:({closedWorkspace:e})=>{e||ak()},onOpenShelf:()=>void ek(),onCharDetail:()=>void fd({tab:`chats`}),onOpenReaderNotes:e=>void lp(e),onOpenExtensionsManager:e=>void wf(e)}),dj({onChange:()=>dp()}),ed({onImported:()=>{ik(),_f()}}),dk({onSkinCycle:()=>{tP({syncNative:!0})},onOpenWorldInfo:e=>void sf(`worldinfo`,{forceOpen:!0,bookName:e}),onOpenBatchImport:e=>void td(e),onOpenNativeChars:()=>void sf(`rightNavHolder`,{forceOpen:!0})}),mN(),bF(),C3({refreshPalette:!0}),CF(),EF(),ro(),rI(t),oI(),aI(),hp(),cp().then(()=>pj()),window.setTimeout(()=>void rk(),450),clearTimeout($.updateCheckTimer),$.updateCheckTimer=window.setTimeout(()=>void C5(),2400),clearTimeout($.onboardingTimer),N().onboardingDone||($.onboardingTimer=window.setTimeout(()=>{$.onboardingTimer=0,$.booted&&!N().onboardingDone&&ap()},900)),_F(`已挂载 ·`,fF,`· 角色数`,t?.characters?.length??0)}catch(e){console.error(`[BetterTavern UI] 挂载失败:`,e);try{gp()}catch{}try{fk()}catch{}try{fj()}catch{}try{mx()}catch{}try{l_()}catch{}SF(),bF(),clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,vM(),vP(),EN(),wF(),eI(),br(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-modal-open`,`st-skin-popup`,`st-vgrid-scrolling`,`st-qr-autohide`),$.booted=!1}}function cI(){clearTimeout($.updateCheckTimer),$.updateCheckTimer=0,clearTimeout($.onboardingTimer),$.onboardingTimer=0,clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,io(),wF(),eI(),iI(),clearTimeout(s5),s5=0,i5=r5=!1,n5?.remove(),n5=null,l_(),fk(),fj(),gp(),mx(),br(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-read-compact`,`st-modal-open`,`st-skin-popup`,`st-fast-blur`,`st-vgrid-scrolling`,`st-qr-autohide`),$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,vM(),vP(),EN(),ci(),delete document.body.dataset.stThemeTone,document.querySelector(`.st-modern-card`)?.remove(),SF(),$.booted=!1,_F(`已卸载`)}async function lI(){await sI()}async function uI(){await sI()}async function dI(){cI()}async function fI(){cI()}var pI={version:fF,isDevBuild:!1,ctx:vF,openShelf:ek,openBatchLoreModal:uO,closeShelf:tk,openWorkspace:sf,closeWorkspace:cf,openImporter:td,openExtensionsManager:wf,openNotificationCenter:Eg,openReaderNotes:lp,syncReadingAnchors:ax,checkForUpdate:C5,openUpdateModal:a7,registerSkin:vS,unregisterSkin:yS,themes:{registerSkin:vS,unregisterSkin:yS,getAllSkins:bS,getSkinById:xS,applySkin:tP},blur:{isEnabled:function(){return!!iu?.isFastBlurEnabled?.()},getRadius:()=>uu(N().fastBlurStrength),setEnabled(e){nr(`experimentalFastBlur`,!!e)},setRadius(e){nr(`fastBlurStrength`,ou(e))},refresh:lu,getBlurredWallpaperUrl:function(){return iu?.getBlurredWallpaperUrl?.()??``},blurImage:async function(e,t={}){let n=await su();if(!n)throw Error(`快速模糊模块加载失败`);return n.blurImage(e,t)}},async reloadStyles(){bF(),EN(),await ru(),await tP({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),_F(`样式已重载`)}};window.betterTavernUI=pI,window.stModernUI=pI,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>sI(),{once:!0}):sI();export{Tc as $,nt as $t,xp as A,a as An,P as At,ac as B,yt as Bt,g9 as C,d as Cn,Ca as Ct,p5 as D,p as Dn,pr as Dt,f5 as E,ee as En,xa as Et,vf as F,ir as Ft,hc as G,St as Gt,rl as H,Ct as Ht,ou as I,or as It,pc as J,nn as Jt,wc as K,xt as Kt,ap as L,ar as Lt,Eg as M,N as Mt,sh as N,rr as Nt,a7 as O,A as On,si as Ot,bf as P,sr as Pt,Ec as Q,Te as Qt,cu as R,nr as Rt,wS as S,C as Sn,wa as St,C5 as T,h as Tn,Sa as Tt,sl as U,vt as Ut,ic as V,wt as Vt,mc as W,Tt as Wt,xc as X,rt as Xt,yc as Y,oe as Yt,el as Z,ot as Zt,oj as _,x as _n,rc as _t,EA as a,lI as activate,ct as an,cs as at,bS as b,E as bn,Ea as bt,SA as c,et as cn,ls as ct,xA as d,tt as dn,bo as dt,Ce as en,bc as et,tj as f,y as fn,Es as ft,cj as g,c as gn,tc as gt,wA as h,k as hn,fs as ht,pk as i,be as in,vo as it,oh as j,dn as jt,Sp as k,S as kn,oi as kt,TA as l,lt as ln,rs as lt,ej as m,b as mn,Ss as mt,eP as n,xe as nn,vc as nt,ij as o,it as on,fI as onClean,dI as onDisable,uI as onEnable,as as ot,uj as p,_ as pn,xs as pt,_c as q,rn as qt,yM as r,ae as rn,ds as rt,hA as s,st as sn,vs as st,tP as t,Se as tn,cl as tt,bA as u,at as un,us as ut,CA as v,T as vn,ia as vt,v9 as w,f as wn,ba as wt,xS as x,l as xn,Ta as xt,iC as y,m as yn,eo as yt,yf as z,bt as zt};