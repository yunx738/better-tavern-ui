const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./chunks/gl-stage.yh-54FBy.js","./chunks/fast-blur.DBUqdEx2.js"])))=>i.map(i=>d[i]);
var e=function(e,t){return new URL(e,t).href},t={},n={},r=function(e){return e.pathname.endsWith(`.css`)},i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a=function(a,o,s){let c=Promise.resolve();if(o&&o.length>0){let a,l=document.querySelector(`meta[property=csp-nonce]`),u=l?.nonce||l?.getAttribute(`nonce`);c=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(o.map(o=>{var c;o=e(o,s);let l=(c=o,import.meta.resolve?new URL(import.meta.resolve(c)):new URL(c,import.meta.url)),d=r(l);return i(t,l.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=d?a.styles:a.all,t=d?n[l.href]:void 0;if(!t&&e.has(l.href))return;let r=document.createElement(`link`);if(r.rel=d?`stylesheet`:`modulepreload`,d||(r.as=`script`),r.crossOrigin=``,r.href=l.href,u&&r.setAttribute(`nonce`,u),t&&delete n[l.href],t?.isConnected?t.replaceWith(r):document.head.appendChild(r),d)return new Promise((e,t)=>{let i=a=>{r.removeEventListener(`load`,i),r.removeEventListener(`error`,i),a.type===`error`?(n[l.href]=r,t(Error(`Unable to preload CSS for ${l}`))):e(a)};r.addEventListener(`load`,i),r.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function l(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return c.then(e=>{for(let t of e||[])t.status===`rejected`&&l(t.reason);return a().catch(l)})},o={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},s=`http://www.w3.org/1999/xhtml`;function c(e){return String(e??``).replace(/[&<>"']/g,e=>o[e])}function l(e){return typeof e==`object`&&!!e&&typeof e.nodeType==`number`}function u(e){return typeof e==`object`&&!!e&&e.nodeType===1}function d(e){return u(e)&&(e.namespaceURI===s||!e.namespaceURI)}function f(e,t){return d(e)&&e.tagName?.toUpperCase()===t}function p(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return``;let n=Date.now()-t;if(n<0)return``;let r=Math.floor(n/6e4);if(r<1)return`刚刚`;if(r<60)return`${r} 分钟前`;let i=Math.floor(r/60);if(i<24)return`${i} 小时前`;let a=Math.floor(i/24);if(a<30)return`${a} 天前`;let o=Math.floor(a/30);return o<12?`${o} 个月前`:`${Math.floor(o/12)} 年前`}function m(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function h(){return!!(globalThis.__TAURITAVERN__||globalThis.__TAURITAVERN_MAIN_READY__||globalThis.__TAURITAVERN_PANEL_RUNTIME__||document.getElementById(`tauritavern_settings_button`))}var g=new Map;function _(e){let t=String(e??``).trim();if(!t)return 0;let n=Date.now();return g.set(t,n),n}function v(e){let t=String(e??``).trim();return t&&g.get(t)||0}function y(e=m()){if(typeof e?.getRequestHeaders==`function`){let t=e.getRequestHeaders({omitContentType:!0});if(t&&typeof t==`object`){let e={...t};return delete e[`Content-Type`],delete e[`content-type`],e}}return{}}function b(e){if(!e?.avatar)return``;let t=``;try{let n=m();typeof n?.getThumbnailUrl==`function`&&(t=n.getThumbnailUrl(`avatar`,e.avatar))}catch{}t||(t=`/thumbnail?type=avatar&file=${encodeURIComponent(e.avatar)}`);let n=v(e.avatar);return n&&(t+=`${t.includes(`?`)?`&`:`?`}v=${n}`),t}function x(e){if(!e?.avatar)return``;let t=`/characters/${encodeURIComponent(e.avatar)}`,n=v(e.avatar);return n&&(t+=`?t=${n}`),t}var S=new Intl.Collator(`zh`);function C(e){return e?.fav===!0||e?.fav===`true`}function w(e=m()){let t=new Map,n=Array.isArray(e?.tags)?e.tags:[];for(let e=0;e<n.length;e++){let r=n[e];r?.id&&r?.name&&t.set(r.id,r)}return t}function T(e,t=m(),n=null){if(!e?.avatar)return[];let r=n instanceof Map?n:w(t),i=t?.tagMap?.[e.avatar];if(!Array.isArray(i)||i.length===0)return[];let a=[],o=i.length>1?new Set:null;for(let e=0;e<i.length;e++){let t=i[e];if(o){if(o.has(t))continue;o.add(t)}let n=r.get(t);n?.name&&a.push({id:n.id,name:n.name,color:n.color||``})}return a}function E(e){if(!e)return[];let t=Array.isArray(e.data?.tags)?e.data.tags:Array.isArray(e.tags)?e.tags:typeof e.data?.tags==`string`?e.data.tags.split(`,`):typeof e.tags==`string`?e.tags.split(`,`):[],n=[],r=new Set;for(let e of t){let t=String(e??``).trim(),i=t.toLowerCase();t&&!r.has(i)&&i!==`root`&&i!==`tavern`&&(r.add(i),n.push(t))}return n}function D(e){if(e==null||e===``)return 999999;let t=Number(e);return Number.isFinite(t)?t:999999}function O(e,t=m(),n=null){let r=new Map,i=new Map,a=Array.isArray(t?.tags)?t.tags:[];for(let e=0;e<a.length;e++){let t=a[e];t?.name&&(t.id&&r.set(t.id,t),i.has(t.name)||i.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:D(t.sort_order)}))}if(n instanceof Map)for(let[e,t]of n)r.has(e)||r.set(e,t);let o=Array.isArray(e)?e:[],s=t?.tagMap;if(s&&typeof s==`object`)for(let e=0;e<o.length;e++){let t=o[e];if(!t?.avatar)continue;let n=s[t.avatar];if(!Array.isArray(n)||n.length===0)continue;let a=n.length>1?new Set:null;for(let e=0;e<n.length;e++){let t=n[e];if(a){if(a.has(t))continue;a.add(t)}let o=r.get(t);if(!o?.name)continue;let s=i.get(o.name);s?(s.count+=1,!s.color&&o.color&&(s.color=o.color)):i.set(o.name,{id:o.id,name:o.name,color:o.color||``,count:1,sortOrder:999999})}}return[...i.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name))}async function k(e,{deleteChats:t=!1,onProgress:n}={}){let r=[...new Set((Array.isArray(e)?e:[]).filter(Boolean))];if(r.length===0)return{deleted:[],failed:[]};let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);let o=Array.isArray(i.characters)?i.characters:[],s=new Map;for(let e=0;e<o.length;e++){let t=o[e];t?.avatar&&s.set(t.avatar,{ch:t,idx:e})}let c=i.characterId!==void 0&&i.characterId!==null?Number(i.characterId):-1,l=Number.isInteger(c)&&c>=0?o[c]?.avatar:null;if(l&&r.includes(l))try{let e=await a(()=>import(`/script.js`),[],import.meta.url);typeof e.closeCurrentChat==`function`&&await e.closeCurrentChat()}catch(e){console.warn(`[BetterTavern UI] 删卡前静默关闭当前对话失败:`,e)}let u=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},d=[],f=[];for(let e=0;e<r.length;e++){let a=r[e],o=s.get(a)??{ch:{avatar:a,name:a},idx:-1};n?.(e,r.length,o.ch);try{let e=await fetch(`/api/characters/delete`,{method:`POST`,headers:u,body:JSON.stringify({avatar_url:a,delete_chats:!!t}),cache:`no-cache`});if(!e.ok){f.push({avatar:a,error:`请求失败（${e.status}）`});continue}d.push(a),i.tagMap&&Object.hasOwn(i.tagMap,a)&&delete i.tagMap[a];try{localStorage.removeItem(`AlertWI_${a}`),localStorage.removeItem(`AlertRegex_${a}`),localStorage.removeItem(`mediaWarningShown:${a}`)}catch{}if(i.eventSource?.emit&&i.eventTypes?.CHARACTER_DELETED)try{await i.eventSource.emit(i.eventTypes.CHARACTER_DELETED,{id:o.idx,character:o.ch})}catch{}}catch(e){f.push({avatar:a,error:e?.message||String(e)})}}if(d.length>0){try{typeof i.getCharacters==`function`?await i.getCharacters():await(await a(()=>import(`/script.js`),[],import.meta.url)).getCharacters?.()}catch(e){console.warn(`[BetterTavern UI] 删卡后刷新角色列表失败:`,e)}try{i.saveSettingsDebounced?.()}catch{}}return{deleted:d,failed:f}}function A(e){e instanceof HTMLElement&&(e.style.removeProperty(`left`),e.style.removeProperty(`right`),e.style.removeProperty(`top`),e.style.removeProperty(`bottom`),e.style.removeProperty(`transform`),e.style.removeProperty(`max-width`),e.style.removeProperty(`max-height`))}function ee(e,t,{align:n=`start`,preferSide:r=`bottom`,gap:i=6,margin:a=8,safeTop:o=8,safeBottom:s=8,maxHeight:c=420,boundsEl:l=null}={}){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let u=window.innerWidth||document.documentElement.clientWidth||390,d=window.innerHeight||document.documentElement.clientHeight||780,f=a,p=u-a,m=Math.max(a,o),h=d-Math.max(a,s);if(l instanceof HTMLElement){let e=l.getBoundingClientRect();e.width>0&&e.height>0&&(f=Math.max(f,e.left+a),p=Math.min(p,e.right-a),m=Math.max(m,e.top+a),h=Math.min(h,e.bottom-a))}let g=Math.max(120,Math.floor(p-f)),_=Math.max(120,Math.floor(h-m)),v=Math.min(c,_),y=t.getBoundingClientRect();if(y.width===0&&y.height===0)return;e.style.right=`auto`,e.style.bottom=`auto`,e.style.transform=`none`,e.style.maxWidth=`${g}px`,e.style.maxHeight=`${v}px`,e.style.left=`0px`,e.style.top=`0px`;let b=e.getBoundingClientRect(),x=b.left,S=b.top,C=Math.min(Math.ceil(b.width||0),g),w=Math.min(Math.ceil(b.height||0),v),T;T=n===`end`?y.right-C:n===`center`?y.left+(y.width-C)/2:y.left,T=Math.max(f,Math.min(p-C,T));let E=Math.max(0,h-(y.bottom+i)),D=Math.max(0,y.top-i-m),O=r===`top`?w<=D||D>=E:w>E&&D>E,k,A;if(O){k=Math.max(100,Math.min(v,Math.floor(D)));let e=Math.min(w,k);A=Math.max(m,y.top-i-e)}else k=Math.max(100,Math.min(v,Math.floor(E))),A=Math.max(m,Math.min(h-Math.min(w,k),y.bottom+i));e.style.left=`${Math.round(T-x)}px`,e.style.top=`${Math.round(A-S)}px`,e.style.maxHeight=`${k}px`}var j=`better_tavern_ui`,te=2,ne=`备份​`,re=`wig_btu_backup`;function ie(e){return e===ne}function ae(e){return!e||typeof e!=`object`?!1:e.id===`wig_btu_backup`||e.name===`备份​`}var oe=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],se=new Set;function ce(){let e=m();return typeof e?.uuidv4==`function`?`wig_${e.uuidv4().slice(0,12)}`:`wig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function le(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){let e=String(r??``).trim();e&&!t.has(e)&&(t.add(e),n.push(e))}return n}function ue(e,t=0){if(!e||typeof e!=`object`)return null;let n=String(e.name??``).trim();if(!n)return null;let r=String(e.id??``).trim()||ce(),i=String(e.color??``).trim(),a=Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t;return{id:r,name:n,color:i,books:le(e.books),sortOrder:a}}function de({createIfMissing:e=!1}={}){let t=m();if(!t)return null;if(!t.extensionSettings||typeof t.extensionSettings!=`object`){if(!e)return null;t.extensionSettings={}}let n=t.extensionSettings[j];if(!n||typeof n!=`object`){if(!e)return null;n={version:te,prefs:{},wiGroups:[],lastSession:null,updatedAt:Date.now()},t.extensionSettings[j]=n}return Array.isArray(n.wiGroups)||(n.wiGroups=[]),n}function fe(e,{notify:t=!0}={}){if(e){e.version=te,e.updatedAt=Date.now();try{m()?.saveSettingsDebounced?.()}catch{}t&&ye()}}function pe(){let e=m();return!!(e&&e.extensionSettings&&typeof e.extensionSettings==`object`)}function me(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e))if(n===`skinOptions`&&r&&typeof r==`object`&&!Array.isArray(r)){let e={};for(let[t,n]of Object.entries(r))n&&typeof n==`object`&&!Array.isArray(n)&&(e[t]={...n});t[n]=e}else t[n]=Array.isArray(r)?[...r]:r;return t}function he(){let e=de({createIfMissing:!1});return!e||!e.prefs||typeof e.prefs!=`object`||Array.isArray(e.prefs)?null:me(e.prefs)}function ge(e){let t=de({createIfMissing:!0});return t?(t.prefs=me(e),fe(t,{notify:!1}),!0):!1}function _e(){let e=de({createIfMissing:!1})?.lastSession;return!e||typeof e!=`object`||!e.avatar?null:{avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||0}}function ve(e){if(!e?.avatar)return!1;let t=de({createIfMissing:!0});if(!t)return!1;let n=t.lastSession,r={avatar:String(e.avatar),name:String(e.name??``),chat:String(e.chat??``),at:Number(e.at)||Date.now()};return n&&n.avatar===r.avatar&&n.chat===r.chat&&n.name===r.name||(t.lastSession=r,fe(t,{notify:!1})),!0}function ye(){for(let e of[...se])try{e()}catch{}}function be(e){return se.add(e),()=>se.delete(e)}function xe(){let e=de({createIfMissing:!1});if(!e||!Array.isArray(e.wiGroups))return[];let t=[],n=new Set;return e.wiGroups.forEach((e,r)=>{let i=ue(e,r+1);i&&!n.has(i.id)&&(n.add(i.id),t.push(i))}),t.sort((e,t)=>e.sortOrder-t.sortOrder||e.name.localeCompare(t.name,`zh`)),t}function Se(e){return e?xe().find(t=>t.id===e)??null:null}function Ce(e,t=xe()){return e?t.filter(t=>t.books.includes(e)):[]}function we(e){let t=de({createIfMissing:!0});return t?(t.wiGroups=e.map((e,t)=>({id:e.id,name:e.name,color:e.color||``,books:le(e.books),sortOrder:Number.isFinite(Number(e.sortOrder))?Number(e.sortOrder):t+1})),fe(t),!0):!1}function Te(e,{color:t=``,books:n=[]}={}){let r=String(e??``).trim();if(!r)return null;let i=xe(),a=i.find(e=>e.name.toLowerCase()===r.toLowerCase());if(a){if(n.length>0){let e=le([...a.books,...n]);e.length!==a.books.length&&(a.books=e,we(i))}return{group:a,created:!1}}let o=i.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),s=t||oe[i.length%oe.length],c={id:ce(),name:r,color:s,books:le(n),sortOrder:o+1};return i.push(c),we(i),{group:c,created:!0}}function Ee({books:e=[]}={}){let t=xe(),n=t.find(e=>ae(e));if(n){let r=!1;if(n.name!==`备份​`&&(n.name=ne,r=!0),e.length>0){let t=le([...n.books,...e]);t.length!==n.books.length&&(n.books=t,r=!0)}return r&&we(t),n}let r=t.reduce((e,t)=>Math.max(e,Number(t.sortOrder)||0),0),i={id:re,name:ne,color:`#64748b`,books:le(e),sortOrder:r+1};return t.push(i),we(t),i}function et(e,t){let n=String(t??``).trim();if(!e||!n)return{ok:!1,reason:`empty`};let r=xe(),i=r.find(t=>t.id===e);return i?ae(i)?{ok:!1,reason:`protected`}:r.find(t=>t.id!==e&&t.name.toLowerCase()===n.toLowerCase())?{ok:!1,reason:`duplicate`}:(i.name===n||(i.name=n,we(r)),{ok:!0,group:i}):{ok:!1,reason:`missing`}}function tt(e,t){let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=xe(),i=0;for(let e of r)n.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&we(r),i}function nt(e){let t=new Set((e??[]).filter(Boolean));if(t.size===0)return 0;let n=xe(),r=n.filter(e=>ae(e)||!t.has(e.id)),i=n.length-r.length;return i>0&&we(r),i}function rt(e,t){if(!e)return 0;let n=le(t);if(n.length===0)return 0;let r=xe(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=le([...i.books,...n]);let o=i.books.length-a;return o>0&&we(r),o}function it(e,t){if(!e)return 0;let n=new Set(le(t));if(n.size===0)return 0;let r=xe(),i=r.find(t=>t.id===e);if(!i)return 0;let a=i.books.length;i.books=i.books.filter(e=>!n.has(e));let o=a-i.books.length;return o>0&&we(r),o}function at(e,t){if(!e)return!1;let n=xe(),r=n.find(t=>t.id===e);if(!r)return!1;let i=le(t);return i.length===r.books.length&&i.every((e,t)=>e===r.books[t])?!1:(r.books=i,we(n),!0)}function ot(e,{addGroupIds:t=[],removeGroupIds:n=[]}={}){let r=le(e);if(r.length===0)return!1;let i=new Set((t??[]).filter(Boolean)),a=new Set((n??[]).filter(Boolean));if(i.size===0&&a.size===0)return!1;let o=new Set(r),s=xe(),c=!1;for(let e of s)if(i.has(e.id)){let t=le([...e.books,...r]);t.length!==e.books.length&&(e.books=t,c=!0)}else if(a.has(e.id)){let t=e.books.filter(e=>!o.has(e));t.length!==e.books.length&&(e.books=t,c=!0)}return c&&we(s),c}function st(e,t){let n=String(e??``).trim(),r=String(t??``).trim();if(!n||!r||n===r)return!1;let i=xe(),a=!1;for(let e of i)e.books.includes(n)&&(e.books=le(e.books.map(e=>e===n?r:e)),a=!0);return a&&we(i),a}function ct(e){let t=new Set(le(e));if(t.size===0)return!1;let n=xe(),r=!1;for(let e of n){let n=e.books.filter(e=>!t.has(e));n.length!==e.books.length&&(e.books=n,r=!0)}return r&&we(n),r}function lt(e,t,n=`before`){let r=new Set((e??[]).filter(Boolean));if(r.size===0||!t||r.has(t))return!1;let i=xe(),a=i.filter(e=>r.has(e.id));if(a.length===0)return!1;let o=i.filter(e=>!r.has(e.id)),s=o.findIndex(e=>e.id===t);if(s<0)return!1;let c=n===`after`?s+1:s;return o.splice(c,0,...a),o.forEach((e,t)=>{e.sortOrder=t+1}),we(o),!0}var ut=new Set([`left`,`right`,`top`,`bottom`]),dt=new Set([`vertical`,`horizontal`]),ft=new Set([`top`,`middle`,`bottom`]),pt=new Set([`left`,`center`,`right`]),mt=new Set([`single`,`dual`]),ht=new Set([`top`,`bottom`,`left`,`right`]),gt=new Set([`double`,`single`,`off`]),_t=[{id:`favorites`,label:`收藏的设置`,shortLabel:`收藏`,icon:`fa-solid fa-star`},{id:`ai-config-button`,label:`AI 响应配置`,shortLabel:`预设`,icon:`fa-solid fa-sliders`},{id:`sys-settings-button`,label:`API 连接`,shortLabel:`API`,icon:`fa-solid fa-plug`},{id:`extensions-settings-button`,label:`扩展程序`,shortLabel:`扩展`,icon:`fa-solid fa-cubes`},{id:`user-settings-button`,label:`用户设置`,shortLabel:`用户设置`,icon:`fa-solid fa-user-cog`},{id:`WI-SP-button`,label:`世界书`,shortLabel:`世界书`,icon:`fa-solid fa-book-atlas`},{id:`st-ui-settings`,label:`界面设置`,shortLabel:`界面设置`,icon:`fa-solid fa-gear`},{id:`advanced-formatting-button`,label:`AI 回复格式化`,shortLabel:`格式化`,icon:`fa-solid fa-font`},{id:`backgrounds-button`,label:`背景图片`,shortLabel:`背景`,icon:`fa-solid fa-panorama`},{id:`persona-management-button`,label:`用户设定`,shortLabel:`人设`,icon:`fa-solid fa-face-smile`},{id:`rightNavHolder`,label:`角色管理`,shortLabel:`角色管理`,icon:`fa-solid fa-address-card`}],vt=new Map(_t.map(e=>[e.id,e])),yt=_t.map(e=>e.id),bt=[`advanced-formatting-button`,`backgrounds-button`,`persona-management-button`,`rightNavHolder`];function xt(e){let t=[],n=new Set;if(Array.isArray(e))for(let r of e)typeof r==`string`&&vt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));for(let e of yt)n.has(e)||(n.add(e),t.push(e));return t}function St(e){if(!Array.isArray(e))return[...bt];let t=[],n=new Set;for(let r of e)typeof r==`string`&&vt.has(r)&&!n.has(r)&&(n.add(r),t.push(r));return t}var Ct={width:390,height:780,topInset:24,bottomInset:0,formTop:710},wt={width:960,height:600,topInset:0,bottomInset:0,sheldLeft:180,sheldRight:780,formTop:536};function M(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function Tt(e,t,n,r=`left`){let i=e===`horizontal`?`horizontal`:`vertical`,a=ft.has(t)?t:i===`horizontal`?`bottom`:`top`,o=pt.has(n)?n:r;return i===`vertical`?o===`center`&&(o=r===`right`?`right`:`left`):a===`middle`&&(a=`bottom`),{dir:i,v:a,hAlign:o}}function Et(e,t,n=8){return!e||!t?!1:e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function en({w:e,h:t,dir:n,v:r,hAlign:i,box:a}){let o=Math.max(0,a.maxX-a.minX-e),s=Math.max(0,a.maxY-a.minY-t),c=a.minX;c=n===`vertical`?i===`right`?a.maxX-e:a.minX:i===`right`?a.maxX-e:i===`center`?Math.round(a.minX+o/2):a.minX,c=M(Math.round(c),a.minX,Math.max(a.minX,a.maxX-e));let l=a.minY;return l=n===`horizontal`?r===`top`?a.minY:a.maxY-t:r===`bottom`?a.maxY-t:r===`middle`?Math.round(a.minY+s/2):a.minY,l=M(Math.round(l),a.minY,Math.max(a.minY,a.maxY-t)),{x:c,y:l,w:e,h:t,maxW:Math.max(40,a.maxX-a.minX),maxH:Math.max(60,a.maxY-a.minY)}}function tn(e){return e===`top`?0:e===`middle`?1:2}function nn(e={},t={},n={}){let r=Math.max(260,Math.round(Number(t.width)||Ct.width)),i=Math.max(320,Math.round(Number(t.height)||Ct.height)),a=M(Math.round(Number(t.topInset)||0),0,80),o=M(Math.round(Number(t.bottomInset)||0),0,64),s=Number(t.formTop),c=i-o-12,l=Number.isFinite(s)&&s>120&&s<i?Math.round(s):i-o,u=r-8,d=Math.max(12,a+10),f=Math.max(d+120,Math.min(c,l-10)),p=Math.max(160,u-8),m=Math.max(120,f-d),h={minX:8,maxX:u,minY:d,maxY:f},g=ut.has(e.mobReadTabSide)?e.mobReadTabSide:`right`,_=M(Number(e.mobReadTabOffset??50),0,100),v=_/100,y;if(g===`left`||g===`right`){let e=Math.round(d+Math.max(0,m-74)*v);y={side:g,x:g===`left`?0:r-28,y:e,w:28,h:74,offset:_}}else y={side:g,x:Math.round(8+Math.max(0,p-74)*v),y:g===`top`?a:M(Math.round(l-26),d,Math.max(d,i-26)),w:74,h:26,offset:_};let b=!!n.usePcBars,x=Tt(b?e.pcReadNavDir:e.mobReadNavDir,b?e.pcReadNavV??`bottom`:e.mobReadNavV??`bottom`,b?e.pcReadNavH:e.mobReadNavH,`right`),S=Tt(b?e.pcReadSetDir:e.mobReadSetDir,b?e.pcReadSetV??`middle`:e.mobReadSetV??`middle`,b?e.pcReadSetH:e.mobReadSetH,`right`),C=Math.max(3,Number(n.navCount)||5),w=Math.max(4,Number(n.setCount)||10),T=x.dir===`horizontal`?M(Math.round(Number(n.navW)||C*46+2),140,p):46,E=x.dir===`vertical`?M(Math.round(Number(n.navH)||C*44),110,m):46,D=S.dir===`horizontal`?M(Math.round(Number(n.setW)||w*38+2),140,p):46,O=S.dir===`vertical`?M(Math.round(Number(n.setH)||w*38+2),84,m):46,k={...x,...en({w:T,h:E,dir:x.dir,v:x.v,hAlign:x.hAlign,box:h}),natW:T,natH:E},A={...S,...en({w:D,h:O,dir:S.dir,v:S.v,hAlign:S.hAlign,box:h}),natW:D,natH:O},ee=!1,j=``;if(Et(k,A,8)){if(ee=!0,k.dir===`horizontal`&&A.dir===`horizontal`)k.v===`top`?A.y=Math.min(f-A.h,k.y+k.h+8):(A.y=Math.max(d,f-A.h),k.y=Math.max(d,A.y-k.h-8)),j=`两栏位置重叠，已自动上下错开`;else if(k.dir!==A.dir){let e=k.dir===`horizontal`?k:A,t=k.dir===`vertical`,n=t?k:A,r=t?x:S,i=e.v===`top`?{minX:8,maxX:u,minY:Math.min(f-60,e.y+e.h+8),maxY:f}:{minX:8,maxX:u,minY:d,maxY:Math.max(d+60,e.y-8)},a=Math.max(64,i.maxY-i.minY),o=Math.min(n.natH,a),s=en({w:n.w,h:o,dir:`vertical`,v:r.v,hAlign:r.hAlign,box:i});if(Object.assign(n,s,{h:o,maxH:a}),Et(k,A,8)&&!(n.x+n.w+8<=e.x)){let t=r.hAlign===`right`?8:u-n.w;Et({...n,x:t},e,8)||(n.x=t)}j=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(A.natH,136);if(m>=k.natH+8+e){if(tn(k.v)<=tn(A.v)){let t=Math.min(k.natH,Math.max(100,m-e-8)),n=Math.max(90,m-t-8),r=Math.min(A.natH,n);if(k.h=t,k.maxH=t,A.h=r,A.maxH=n,k.v===`bottom`&&A.v===`bottom`)A.y=f-r,k.y=Math.max(d,A.y-t-8);else if(k.v===`middle`&&A.v===`middle`){let e=t+8+r,n=M(Math.round(d+(m-e)/2),d,f-e);k.y=n,A.y=n+t+8}else k.v===`middle`&&A.v===`bottom`?(A.y=f-r,k.y=M(Math.round(d+(m-t)/2),d,Math.max(d,A.y-t-8))):(k.y=d,A.y=A.v===`bottom`?f-r:M(Math.round(d+(m-r)/2),Math.min(f-r,d+t+8),f-r))}else{let e=Math.min(A.natH,Math.max(110,m-k.natH-8)),t=Math.max(96,m-e-8),n=Math.min(k.natH,t);A.h=e,A.maxH=e,A.y=d,k.h=n,k.maxH=t,k.y=k.v===`bottom`?f-n:M(Math.round(d+(m-n)/2),Math.min(f-n,d+e+8),f-n)}j=`两栏位于同侧，已自动上下分段排布`}else A.x=k.hAlign===`left`?Math.min(u-A.w,k.x+k.w+8):Math.max(8,k.x-A.w-8),j=`屏幕高度有限，已自动并列错开`}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,formTop:l},safeArea:h,ear:y,nav:k,set:A,adjusted:ee,conflictNote:j}}function rn(e={},t={},n={}){let r=Math.max(640,Math.round(Number(t.width)||wt.width)),i=Math.max(400,Math.round(Number(t.height)||wt.height)),a=M(Math.round(Number(t.topInset)||0),0,80),o=M(Math.round(Number(t.bottomInset)||0),0,64),s=Math.round(r*.6),c=Number(t.sheldLeft),l=Number(t.sheldRight),u=Number.isFinite(c)?M(Math.round(c),0,r):Math.round((r-s)/2),d=Number.isFinite(l)?M(Math.round(l),u+120,r):Math.min(r,u+s),f=Number(t.formTop),p=Number.isFinite(f)&&f>140&&f<i?Math.round(f):i-o-72,m=r-12,h=Math.max(12,a+12),g=Math.max(h+140,i-o-14),_=Math.max(h+140,Math.min(g,p-10)),v=Math.max(240,m-12),y=Math.max(140,g-h),b=Tt(e.pcReadNavDir,e.pcReadNavV??`bottom`,e.pcReadNavH,`right`),x=Tt(e.pcReadSetDir,e.pcReadSetV??`middle`,e.pcReadSetH,`right`),S=Math.max(3,Number(n.navCount)||4),C=Math.max(4,Number(n.setCount)||10),w=b.dir===`horizontal`?M(Math.round(Number(n.navW)||S*46+2),140,v):46,T=b.dir===`vertical`?M(Math.round(Number(n.navH)||S*46+2),110,y):46,E=x.dir===`horizontal`?M(Math.round(Number(n.setW)||C*38+2),140,v):46,D=x.dir===`vertical`?M(Math.round(Number(n.setH)||C*38+2),96,y):46,O=(e,t,n)=>{if(e.dir===`vertical`){let r=e.hAlign===`right`?M(Math.round(d+12),12,Math.max(12,m-t)):M(Math.round(u-t-12),12,Math.max(12,m-t)),i=Math.min(n,y),a=h;return e.v===`bottom`?a=g-i:e.v===`middle`&&(a=Math.round(h+(y-i)/2)),a=M(a,h,Math.max(h,g-i)),{...e,x:r,y:a,w:t,h:i,maxW:v,maxH:y,natW:t,natH:n}}let r=Math.min(t,v),i=12;e.hAlign===`right`?i=m-r:e.hAlign===`center`&&(i=Math.round(12+(v-r)/2)),i=M(i,12,Math.max(12,m-r));let a=i<d+6&&i+r>u-6,o=e.v===`bottom`&&a?_:g,s=e.v===`top`?h:M(o-n,h,Math.max(h,o-n));return{...e,x:i,y:s,w:r,h:n,maxW:v,maxH:Math.max(60,o-h),natW:t,natH:n}},k=O(b,w,T),A=O(x,E,D),ee=!1,j=``;if(Et(k,A,12)){if(ee=!0,k.dir===`horizontal`&&A.dir===`horizontal`){if(k.v===`top`)A.y=Math.min(g-A.h,k.y+k.h+12);else{let e=Math.min(k.y+k.h,A.y+A.h);A.y=Math.max(h,e-A.h),k.y=Math.max(h,A.y-k.h-12)}j=`两栏位置重叠，已自动上下错开`}else if(k.dir!==A.dir){let e=k.dir===`horizontal`?k:A,t=k.dir===`vertical`,n=t?k:A,r=t?b:x,i=e.v===`top`?{minX:12,maxX:m,minY:Math.min(g-80,e.y+e.h+12),maxY:g}:{minX:12,maxX:m,minY:h,maxY:Math.max(h+80,e.y-12)},a=Math.max(80,i.maxY-i.minY),o=Math.min(n.natH,a),s=i.minY;r.v===`bottom`?s=i.maxY-o:r.v===`middle`&&(s=Math.round(i.minY+(a-o)/2)),n.y=M(s,i.minY,Math.max(i.minY,i.maxY-o)),n.h=o,n.maxH=a,j=`两栏区域交叉，已自动调整高度避免重叠`}else{let e=Math.min(A.natH,160);if(y>=k.natH+12+e){if(tn(k.v)<=tn(A.v)){let t=Math.min(k.natH,Math.max(110,y-e-12)),n=Math.max(100,y-t-12),r=Math.min(A.natH,n);if(k.h=t,k.maxH=t,A.h=r,A.maxH=n,k.v===`bottom`&&A.v===`bottom`)A.y=g-r,k.y=Math.max(h,A.y-t-12);else if(k.v===`middle`&&A.v===`middle`){let e=t+12+r,n=M(Math.round(h+(y-e)/2),h,g-e);k.y=n,A.y=n+t+12}else k.v===`middle`&&A.v===`bottom`?(A.y=g-r,k.y=M(Math.round(h+(y-t)/2),h,Math.max(h,A.y-t-12))):(k.y=h,A.y=A.v===`bottom`?g-r:M(Math.round(h+(y-r)/2),Math.min(g-r,h+t+12),g-r))}else{let e=Math.min(A.natH,Math.max(120,y-k.natH-12)),t=Math.max(100,y-e-12),n=Math.min(k.natH,t);A.h=e,A.maxH=e,A.y=h,k.h=n,k.maxH=t,k.y=k.v===`bottom`?g-n:M(Math.round(h+(y-n)/2),Math.min(g-n,h+e+12),g-n)}j=`两栏位于同侧，已自动上下分段排布`}else{let e=k.hAlign===`left`,t=e?k.x-A.w-12:k.x+k.w+12;A.x=t>=12&&t+A.w<=m?t:e?Math.min(m-A.w,k.x+k.w+12):Math.max(12,k.x-A.w-12),j=`窗口高度有限，已自动并列错开`}}}return{viewport:{width:r,height:i,topInset:a,bottomInset:o,sheldLeft:u,sheldRight:d,formTop:p},safeArea:{minX:12,maxX:m,minY:h,maxY:g},nav:k,set:A,adjusted:ee,conflictNote:j}}var an=`better-tavern-ui:prefs:v6`,on=`st-modern-ui:prefs:v6`,sn=new Set([`scroll`,`button`,`fixed`]),cn=new Set([`dynamic`,`static`,`off`]),ln=new Set([0,3,5,10,15]),un={view:`cover`,shelfSort:`recent`,shelfMobToolbarMode:`scroll`,cardWidthDesktop:156,cardWidthMobile:108,sidebarWidth:236,wiBooksWidth:236,wiEntriesWidth:316,wsSubWidth:236,wiBookView:`grid`,wiHideBound:!1,wiBookSort:`name_asc`,wiSort:`priority`,wiGroupByPos:!1,wiExpandContentByDefault:!1,wsLayoutMode:`scroll`,showWorkspaceFavorites:!0,mobWsFavAutoOpenSub:!0,mobWsSettingsAutoOpenSub:!1,mobHubLayout:`grid`,clickAction:`open`,skin:`theme`,skinScope:`all`,skinOptions:{},fxLevel:`dynamic`,onboardingDone:!1,prevNativeTheme:``,syncThemeChrome:!0,showBadge:!0,showTime:!0,sideRailFloatingWidgets:!1,manageFloatingWidgets:!1,experimentalBatchImporter:!1,experimentalFastBlur:!1,fastBlurStrength:10,mobReadTabSide:`right`,mobReadTabOffset:50,mobReadNavDir:`vertical`,mobReadNavV:`bottom`,mobReadNavH:`right`,mobReadSetDir:`vertical`,mobReadSetV:`middle`,mobReadSetH:`right`,mobReadDoubleTap:!1,pcReadNavDir:`vertical`,pcReadNavV:`bottom`,pcReadNavH:`right`,pcReadSetDir:`vertical`,pcReadSetV:`middle`,pcReadSetH:`right`,pcReadLayoutMode:`dual`,mobReadLayoutMode:`single`,pcReadSinglePos:`top`,mobReadSinglePos:`top`,pcReadAutoHide:!0,mobReadAutoHide:!0,pcReadScrollUpReveal:!0,mobReadScrollUpReveal:!0,pcReadIdleHideSec:5,mobReadIdleHideSec:5,readBlankTapMode:`single`,readSelectionToolbar:!0,readExitTwoStep:!0,readSetFoldEnabled:!0,readSetOrder:[...yt],readSetFolded:[...bt],hiddenTags:[ne]},dn=null,fn=new Set;function pn(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e)){if(!/^[a-z0-9_-]+$/i.test(n)||!r||typeof r!=`object`||Array.isArray(r))continue;let e={},i=0;for(let[t,n]of Object.entries(r))/^[a-z0-9_-]+$/i.test(t)&&(typeof n==`boolean`||typeof n==`number`&&Number.isFinite(n)||typeof n==`string`&&n.length>0&&n.length<=128)&&(e[t]=n,i+=1);i>0&&(t[n]=e)}return t}function mn(e){let t={};if(!e||typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))r&&typeof r==`object`&&!Array.isArray(r)&&(t[n]={...r});return t}function hn(e,t){let n=Object.keys(e||{}),r=Object.keys(t||{});if(n.length!==r.length)return!1;for(let r of n){if(!Object.hasOwn(t,r))return!1;let n=e[r]||{},i=t[r]||{},a=Object.keys(n),o=Object.keys(i);if(a.length!==o.length)return!1;for(let e of a)if(!Object.hasOwn(i,e)||n[e]!==i[e])return!1}return!0}function gn(e,t){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function _n(e){if(!Array.isArray(e))return[ne];let t=[],n=new Set;for(let r of e){if(typeof r!=`string`)continue;let e=r===`备份​`?ne:r.trim();e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function vn(e){if(!e||typeof e!=`object`)return{};let t={};typeof e.cardWidth==`number`&&e.cardWidthDesktop===void 0&&(t.cardWidthDesktop=e.cardWidth);for(let n of Object.keys(un)){if(!Object.hasOwn(e,n))continue;let r=e[n],i=un[n];if(n===`skinOptions`){let e=pn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`)t.readSetOrder=xt(r);else if(n===`readSetFolded`)t.readSetFolded=St(r);else if(n===`hiddenTags`)Array.isArray(r)&&(t.hiddenTags=_n(r));else if(typeof i==`boolean`)t[n]=!!r;else if(typeof i==`number`){let e=Number(r);Number.isFinite(e)&&(t[n]=e)}else typeof i==`string`&&typeof r==`string`&&(r.length>0||n===`prevNativeTheme`)&&(t[n]=r)}if(t.skin===`dusk`)t.skin=`paper`,t.skinOptions={...t.skinOptions||{},paper:{...t.skinOptions?.paper||{},variant:`dusk`}};else if(t.skin===`palico`||t.skin===`bluecat`){let e=t.skin;t.skin=`cat`,t.skinOptions={...t.skinOptions||{},cat:{...t.skinOptions?.cat||{},variant:e}}}if(t.fxLevel&&!cn.has(t.fxLevel)&&delete t.fxLevel,t.skinScope&&t.skinScope!==`shell`&&(t.skinScope=`all`),t.shelfMobToolbarMode&&!sn.has(t.shelfMobToolbarMode)&&delete t.shelfMobToolbarMode,t.mobReadTabSide&&!ut.has(t.mobReadTabSide)&&delete t.mobReadTabSide,t.mobReadTabOffset!==void 0&&(t.mobReadTabOffset=Math.min(100,Math.max(0,Math.round(t.mobReadTabOffset)))),t.fastBlurStrength!==void 0&&(t.fastBlurStrength=Math.min(28,Math.max(2,Math.round(t.fastBlurStrength)))),t.mobReadNavDir&&!dt.has(t.mobReadNavDir)&&delete t.mobReadNavDir,t.mobReadNavV&&!ft.has(t.mobReadNavV)&&delete t.mobReadNavV,t.mobReadNavH&&!pt.has(t.mobReadNavH)&&delete t.mobReadNavH,t.mobReadSetDir&&!dt.has(t.mobReadSetDir)&&delete t.mobReadSetDir,t.mobReadSetV&&!ft.has(t.mobReadSetV)&&delete t.mobReadSetV,t.mobReadSetH&&!pt.has(t.mobReadSetH)&&delete t.mobReadSetH,t.pcReadNavDir&&!dt.has(t.pcReadNavDir)&&delete t.pcReadNavDir,t.pcReadNavV&&!ft.has(t.pcReadNavV)&&delete t.pcReadNavV,t.pcReadNavH&&!pt.has(t.pcReadNavH)&&delete t.pcReadNavH,t.pcReadSetDir&&!dt.has(t.pcReadSetDir)&&delete t.pcReadSetDir,t.pcReadSetV&&!ft.has(t.pcReadSetV)&&delete t.pcReadSetV,t.pcReadSetH&&!pt.has(t.pcReadSetH)&&delete t.pcReadSetH,t.pcReadLayoutMode&&!mt.has(t.pcReadLayoutMode)&&delete t.pcReadLayoutMode,t.mobReadLayoutMode&&!mt.has(t.mobReadLayoutMode)&&delete t.mobReadLayoutMode,t.pcReadSinglePos&&!ht.has(t.pcReadSinglePos)&&delete t.pcReadSinglePos,t.mobReadSinglePos&&!ht.has(t.mobReadSinglePos)&&delete t.mobReadSinglePos,t.readBlankTapMode&&!gt.has(t.readBlankTapMode)&&delete t.readBlankTapMode,t.pcReadIdleHideSec!==void 0){let e=Math.round(Number(t.pcReadIdleHideSec));ln.has(e)?t.pcReadIdleHideSec=e:delete t.pcReadIdleHideSec}if(t.mobReadIdleHideSec!==void 0){let e=Math.round(Number(t.mobReadIdleHideSec));ln.has(e)?t.mobReadIdleHideSec=e:delete t.mobReadIdleHideSec}return t}function yn(){try{let e=localStorage.getItem(an)??localStorage.getItem(on);if(!e)return{};let t=JSON.parse(e);return localStorage.getItem(an)||localStorage.setItem(an,e),vn(t)}catch{return{}}}function bn(e){try{localStorage.setItem(an,JSON.stringify(e))}catch{}}function xn(e){let t={};for(let[n,r]of Object.entries(e))if(Object.hasOwn(un,n)){if(n===`skinOptions`){let e=pn(r);Object.keys(e).length>0&&(t.skinOptions=e)}else if(n===`readSetOrder`){let e=xt(r);gn(e,un.readSetOrder)||(t.readSetOrder=e)}else if(n===`readSetFolded`){let e=St(r);gn(e,un.readSetFolded)||(t.readSetFolded=e)}else if(n===`hiddenTags`){let e=_n(r);gn(e,un.hiddenTags)||(t.hiddenTags=e)}else r!==un[n]&&(t[n]=r)}return t}function Sn(e){return{...e,skinOptions:mn(e.skinOptions),readSetOrder:xt(e.readSetOrder),readSetFolded:St(e.readSetFolded),hiddenTags:_n(e.hiddenTags)}}function Cn(e){for(let t of[...fn])try{t(e)}catch{}}function wn(){if(dn)return dn;let e=he(),t=e===null?yn():vn(e);return dn={...un,...t,skinOptions:mn(t.skinOptions),readSetOrder:xt(t.readSetOrder),readSetFolded:St(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?_n(t.hiddenTags):[...un.hiddenTags]}}function Tn(){if(!pe())return!1;let e=he();if(e===null){let e=xn(wn());return ge(e),bn(e),!1}let t=vn(e),n={...un,...t,skinOptions:mn(t.skinOptions),readSetOrder:xt(t.readSetOrder),readSetFolded:St(t.readSetFolded),hiddenTags:Object.hasOwn(t,`hiddenTags`)?_n(t.hiddenTags):[...un.hiddenTags]},r=wn(),i=!1;for(let e of Object.keys(un))if(e===`skinOptions`){if(!hn(r.skinOptions,n.skinOptions)){i=!0;break}}else if(e===`readSetOrder`||e===`readSetFolded`||e===`hiddenTags`){if(!gn(r[e],n[e])){i=!0;break}}else if(r[e]!==n[e]){i=!0;break}return dn=n,bn(xn(n)),i&&Cn(Sn(n)),i}function N(){return Sn(wn())}function En(e){let t=wn()[e];return e===`skinOptions`?mn(t):e===`readSetOrder`?xt(t):e===`readSetFolded`?St(t):e===`hiddenTags`?_n(t):t}function er(e){let t=xn(e);bn(t),pe()&&ge(t),Cn(Sn(e))}function tr(e,t){if(!Object.hasOwn(un,e))return;let n=wn();if(e===`skinOptions`){let e=pn(t);if(hn(n.skinOptions,e))return;n.skinOptions=e,er(n)}else if(e===`readSetOrder`){let e=xt(t);if(gn(n.readSetOrder,e))return;n.readSetOrder=e,er(n)}else if(e===`readSetFolded`){let e=St(t);if(gn(n.readSetFolded,e))return;n.readSetFolded=e,er(n)}else if(e===`hiddenTags`){let e=_n(t);if(gn(n.hiddenTags,e))return;n.hiddenTags=e,er(n)}else if((e!==`pcReadLayoutMode`&&e!==`mobReadLayoutMode`||mt.has(t))&&(e!==`pcReadSinglePos`&&e!==`mobReadSinglePos`||ht.has(t))&&(e!==`readBlankTapMode`||gt.has(t))&&(e!==`fxLevel`||cn.has(t))){if(e===`pcReadIdleHideSec`||e===`mobReadIdleHideSec`){let e=Math.round(Number(t));if(!ln.has(e))return;t=e}if(e===`fastBlurStrength`){let e=Math.round(Number(t));if(!Number.isFinite(e))return;t=Math.min(28,Math.max(2,e))}e===`shelfMobToolbarMode`&&(t=sn.has(t)?t:un.shelfMobToolbarMode),n[e]!==t&&(n[e]=t,er(n))}}function nr(e){if(!e)return{};let t=wn().skinOptions?.[e];return t&&typeof t==`object`?{...t}:{}}function rr(e,t){if(!e||!t||typeof t!=`object`)return;let n=wn(),r=n.skinOptions?.[e]?{...n.skinOptions[e]}:{},i=!1;for(let[e,n]of Object.entries(t))/^[a-z0-9_-]+$/i.test(e)&&(n==null||n===``?Object.hasOwn(r,e)&&(delete r[e],i=!0):r[e]!==n&&(r[e]=n,i=!0));if(!i)return;let a=mn(n.skinOptions);Object.keys(r).length>0?a[e]=r:delete a[e],n.skinOptions=pn(a),er(n)}function ir(e){if(!e)return;let t=wn();if(!t.skinOptions||!Object.hasOwn(t.skinOptions,e))return;let n=mn(t.skinOptions);delete n[e],t.skinOptions=n,er(t)}function ar(){dn={...un,skinOptions:{},readSetOrder:[...yt],readSetFolded:[...bt],hiddenTags:[...un.hiddenTags]},bn({}),pe()&&ge({}),Cn(Sn(dn))}function or(e){return fn.add(e),()=>fn.delete(e)}var sr=null,cr=0,lr=!1,ur=Object.create(null),dr=new Set([`dynamic-extension-styles`,`dynamic-styles`,`card-app-scoped-style`,`luker-workbench-style-css`,`luker-lens-shared-tokens-css`,`luker-run-panel-dock-css`,`luker-run-panel-css`]);function P(e,t,n){return!e?.classList||e.classList.contains(t)===!!n?!1:(n?e.classList.add(t):e.classList.remove(t),!0)}function fr(){return!!(globalThis.Luker||globalThis.lukerContext||document.getElementById(`builtin-theme-style`)||document.getElementById(`luker-workbench-style-css`))}function pr(){if(!fr())return!1;let e=document.getElementById(`builtin-theme-style`);return e?String(e.getAttribute?.(`href`)||e.href||``).includes(`css/themes/lens.css`):!1}function mr({rootCs:e=null}={}){if(!pr()||document.body?.classList?.contains(`no-blur`))return!1;try{let t=e||getComputedStyle(document.documentElement),n=String(t.getPropertyValue(`--lt-backdrop`)||``).trim().toLowerCase();return!!(n&&n!==`none`)}catch{return!1}}function hr(){return fr()?!!(document.getElementById(`card-app-container`)||document.getElementById(`chat`)?.dataset?.cardAppHidden===`true`):!1}function gr(e){if(!(e instanceof Element))return!1;try{return!!(e.matches(`.wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`)||e.closest(`.wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`))}catch{return!1}}function _r(e){if(!(e instanceof Element))return!1;let t=e.id||``;if(t&&(dr.has(t)||t===`st-modern-skin-vars`))return!0;let n=e.dataset;return n?n.stModernUi!==void 0||n.stModernSkinVars!==void 0||n.stModernSkinCss!==void 0||n.stModernTheme!==void 0:!1}function vr({rootCs:e=null}={}){let t=document.documentElement,n=document.body,r=fr(),i=r&&pr(),a=i&&mr({rootCs:e}),o=r&&hr(),s=!1;return t&&(s=P(t,`st-luker`,r)||s),n&&(s=P(n,`st-luker`,r)||s,s=P(n,`st-luker-lens`,i)||s,s=P(n,`st-luker-lens-blur`,a)||s,s=P(n,`st-luker-cardapp`,o)||s),{isLuker:r,isLens:i,isLensBlur:a,isCardApp:o,changed:s}}function yr(){let e=document.documentElement,t=document.body;e&&P(e,`st-luker`,!1),t&&(P(t,`st-luker`,!1),P(t,`st-luker-lens`,!1),P(t,`st-luker-lens-blur`,!1),P(t,`st-luker-cardapp`,!1))}function br(e){let t=String(e??``).match(/rgba?\(([^)]+)\)/i);if(!t)return null;let n=t[1].split(/[,\s/]+/).filter(Boolean).map(e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e));if(n.length<3||n.some(e=>Number.isNaN(e)))return null;let r=t[1].split(/[,\s/]+/).filter(Boolean)[3],i=1;return r!==void 0&&(i=r.endsWith(`%`)?Number.parseFloat(r)/100:Number.parseFloat(r),Number.isFinite(i)||(i=1)),{r:Math.round(n[0]),g:Math.round(n[1]),b:Math.round(n[2]),a:i}}function xr(e){let t=e.slice(1);if(t.length===3||t.length===4){let e=Number.parseInt(t[0]+t[0],16),n=Number.parseInt(t[1]+t[1],16),r=Number.parseInt(t[2]+t[2],16),i=t.length===4?Number.parseInt(t[3]+t[3],16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}if(t.length===6||t.length===8){let e=Number.parseInt(t.slice(0,2),16),n=Number.parseInt(t.slice(2,4),16),r=Number.parseInt(t.slice(4,6),16),i=t.length===8?Number.parseInt(t.slice(6,8),16)/255:1;return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:{r:e,g:n,b:r,a:i}}return null}function Sr(e){try{if(!sr){let e=document.createElement(`canvas`);e.width=1,e.height=1,sr=e.getContext(`2d`,{willReadFrequently:!0})}if(!sr)return null;sr.clearRect(0,0,1,1),sr.fillStyle=`rgba(0, 0, 0, 0)`,sr.fillStyle=e;let t=String(sr.fillStyle||``);if(t.startsWith(`#`))return xr(t);if(t.startsWith(`rgb`))return br(t);sr.fillRect(0,0,1,1);let n=sr.getImageData(0,0,1,1).data;return{r:n[0],g:n[1],b:n[2],a:n[3]/255}}catch{return null}}function Cr(e){let t=String(e??``).trim();if(!t)return null;let n=t.toLowerCase();return n===`transparent`||n===`none`||n===`initial`||n===`unset`||n===`inherit`?null:n===`white`?{r:255,g:255,b:255,a:1}:n===`black`?{r:0,g:0,b:0,a:1}:t.startsWith(`#`)?xr(t):n.startsWith(`rgb`)?br(t):Sr(t)}function wr(e,t,n,r=0){if(r>3)return null;let i=(t.getPropertyValue(e)||``).trim();if(!i)return null;let a=i.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);return a?wr(a[1],t,n,r+1)||(a[2]?Cr(a[2]):null):Cr(i)}function Tr(e){let t=document.getElementById(e);return t?getComputedStyle(t):null}function Er(e,t){if(!e)return null;let n=br(e[t]);return n&&n.a>.04?n:null}function ei(e,t){if(!t)return e;if(t.a>=1)return{r:t.r,g:t.g,b:t.b,a:1};let n=t.a;return{r:Math.round(t.r*n+e.r*(1-n)),g:Math.round(t.g*n+e.g*(1-n)),b:Math.round(t.b*n+e.b*(1-n)),a:1}}function ti(e,t,n){let r=Math.max(0,Math.min(1,n));return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r),a:1}}function F(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function ni(e){let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function ri(e,t,n){for(let r of e){let e=wr(r,t,n);if(e&&e.a>.04)return e}return null}function ii(e,t,n){let r=ni(t);for(let t of e)if(!(!t||t.a<=.1)&&Math.abs(ni(t)-r)>.14)return{r:t.r,g:t.g,b:t.b,a:1};return n}function ai(){let e=document.body;if(!e)return;let t=e.classList.contains(`st-shelf-open`)||e.classList.contains(`st-ws-open`)||e.classList.contains(`st-modal-open`),n=e.dataset.shSkin||``,r=e.dataset.rdSkin||``,i=t?n:r;i?(e.dataset.popupSkin!==i&&(e.dataset.popupSkin=i),P(e,`st-skin-popup`,!0)):(`popupSkin`in e.dataset&&delete e.dataset.popupSkin,P(e,`st-skin-popup`,!1))}function oi(){let e=document.body;e&&(P(e,`st-modal-open`,!!(document.getElementById(`st-detail`)?.classList.contains(`is-open`)||document.getElementById(`st-import-modal`)?.classList.contains(`is-open`))),ai())}function si(){cr&&(cancelAnimationFrame(cr),cr=0),lr=!1;for(let e of Object.keys(ur))document.body?.style?.removeProperty(e);ur=Object.create(null)}function ci({force:e=!1}={}){if(e||!lr){cr&&(cancelAnimationFrame(cr),cr=0),lr=!0,queueMicrotask(()=>{lr=!1});try{let e=document.body,t=!!e.dataset.rdSkin,n=getComputedStyle(document.documentElement),r=getComputedStyle(e);vr({rootCs:n});let i=br(r.backgroundColor),a=br(n.backgroundColor),o=(i&&i.a>.04?{r:i.r,g:i.g,b:i.b,a:1}:null)||(a&&a.a>.04?{r:a.r,g:a.g,b:a.b,a:1}:null)||{r:24,g:24,b:28,a:1},s={r:o.r,g:o.g,b:o.b,a:1};s=ei(s,wr(`--SmartThemeChatTintColor`,r,n)),s=ei(s,wr(`--SmartThemeBlurTintColor`,r,n));let c=ri([`--ui-bg-primary`,`--izumi-surface`,`--izumi-bg`,`--ds-bg-primary`],r,n),l=ri([`--ui-text-primary`,`--izumi-ink`,`--ds-text-primary`],r,n),u=Tr(`chat`),d=Er(u,`backgroundColor`)||Er(Tr(`sheld`),`backgroundColor`),f=Tr(`send_form`),p=Er(f,`backgroundColor`)||Er(Tr(`form_sheld`),`backgroundColor`),m=Er(f,`borderColor`)||ri([`--ui-border-color`,`--izumi-border`,`--SmartThemeBorderColor`],r,n),h=wr(`--SmartThemeBodyColor`,r,n),g=Er(u,`color`)||h||l||{r:238,g:238,b:242,a:1},_={...s};d&&(_=ei(_,d));let v=p?ei(_,p):_;t?c&&c.a>.65&&(s=ei(o,c)):d&&d.a>.65?s=ei(o,d):c&&c.a>.65&&(s=ei(o,c));let y=(t?null:g)||l||h||{r:238,g:238,b:242,a:1},b=wr(`--SmartThemeQuoteColor`,r,n),x=[wr(`--ui-accent-primary`,r,n),wr(`--izumi-toolbar-active-ink`,r,n),wr(`--izumi-accent`,r,n),wr(`--ds-primary-color`,r,n),b,wr(`--SmartThemeUnderlineColor`,r,n)],S=ni(s)<.44,C=ni(v)<.45,w=S?`dark`:`light`;e.dataset.stThemeTone!==w&&(e.dataset.stThemeTone=w);let T=S&&ni(y)<.35?{r:236,g:236,b:242,a:1}:!S&&ni(y)>.68?{r:24,g:28,b:36,a:1}:y,E=C&&ni(g)<.35?{r:238,g:238,b:242,a:1}:!C&&ni(g)>.68?{r:24,g:28,b:36,a:1}:g,D={r:0,g:0,b:0,a:1},O={r:255,g:255,b:255,a:1},k=S?ti(s,D,.24):ti(s,D,.055),A=S?ti(s,D,.11):ti(s,D,.025),ee=S?ti(s,O,.02):ti(s,O,.55),j=S?ti(s,O,.065):O,te=S?ti(s,O,.095):ti(O,D,.015),ne=S?ti(s,D,.2):ti(s,D,.04),re=ii(x,ee,S?{r:78,g:148,b:255,a:1}:{r:22,g:119,b:255,a:1}),ie=ni(re)>.36?`#15161a`:`#ffffff`,ae=C?ti(v,O,.05):ti(v,O,.65),oe=C?ti(ae,O,.08):ti(ae,D,.05),se=m?F(m,C?.36:.28):C?`rgba(255, 255, 255, 0.12)`:`rgba(15, 23, 42, 0.12)`,ce=ii([wr(`--ril-navy`,r,n),...x,b],ae,re),le={"--sh-bg-solid":F(ee),"--sh-bg-rail":F(k),"--sh-bg-side":F(A),"--sh-bg-main":F(ee),"--sh-bg-card":F(j),"--sh-bg-card-hover":F(te),"--sh-bg-input":F(ne),"--sh-bg-bar-float":F(k),"--sh-bg-drawer":F(A),"--sh-bg-popover":F(j),"--sh-bg-modal":F(ee),"--sh-bar-blur":`none`,"--sh-fg":F(T),"--sh-fg2":F(T,S?.72:.66),"--sh-fg3":F(T,S?.48:.46),"--sh-line":S?`rgba(255, 255, 255, 0.085)`:`rgba(15, 23, 42, 0.085)`,"--sh-line-strong":S?`rgba(255, 255, 255, 0.16)`:`rgba(15, 23, 42, 0.15)`,"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":S?`#93949f`:`#676872`,"--sh-hover":S?`rgba(255, 255, 255, 0.07)`:`rgba(15, 23, 42, 0.048)`,"--sh-inset-hi":S?`rgba(255, 255, 255, 0.06)`:`rgba(255, 255, 255, 0.9)`,"--sh-accent":F(re),"--sh-accent-fg":F(re),"--sh-ring":F(re,.28),"--sh-sel-bg":F(re,S?.15:.1),"--sh-sel-line":F(re,S?.44:.36),"--sh-sel-fg":F(S?T:re),"--sh-primary":F(re),"--sh-primary-fg":ie,"--sh-primary-hover":F(ti(re,S?O:D,.12)),"--sh-shadow-xs":S?`0 1px 2px rgba(0, 0, 0, 0.34)`:`0 1px 2px rgba(15, 23, 42, 0.06)`,"--sh-shadow-sm":S?`0 2px 8px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.05)`:`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.85)`,"--sh-shadow-md":S?`0 8px 24px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 8px 24px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`,"--rd-surface":F(ae,.94),"--rd-hover":F(oe,.98),"--rd-fg":F(E),"--rd-fg-muted":F(E,C?.72:.65),"--rd-border":se,"--rd-accent":F(ce),"--rd-accent-bg":F(ce,C?.2:.14),"--rd-accent-border":F(ce,C?.55:.45),"--rd-shadow":C?`0 4px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06)`:`0 4px 14px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)`};for(let[t,n]of Object.entries(le))ur[t]!==n&&(ur[t]=n,e.style.setProperty(t,n))}catch{}}}function li(){cr||(cr=requestAnimationFrame(()=>{cr=0,ci()}))}var ui=`better-tavern-ui:stats:v1`,di=`st-modern-ui:stats:v1`,fi=`better-tavern-ui:last-session:v1`,pi=`st-modern-ui:last-session:v1`,mi=null,hi=0,gi=Date.now(),_i=0,vi=!1,yi=0,bi=0,xi=null,Si=null,Ci=new Set;function wi(){if(mi)return mi;try{let e=localStorage.getItem(ui)??localStorage.getItem(di);mi=JSON.parse(e??`{}`)??{},e&&!localStorage.getItem(ui)&&localStorage.setItem(ui,e)}catch{mi={}}return mi}function Ti(){yi&&(clearTimeout(yi),yi=0),bi&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(bi),bi=0)}function Ei(){if(Ti(),vi&&mi){vi=!1;try{localStorage.setItem(ui,JSON.stringify(mi))}catch{}}}function ea(){mi&&(vi=!0,yi||bi||(yi=window.setTimeout(()=>{yi=0,typeof requestIdleCallback==`function`?bi=requestIdleCallback(()=>{bi=0,Ei()},{timeout:2500}):Ei()},1500)))}function ta(e){let t=wi();return t[e]||(t[e]={playSeconds:0,totalChars:0,charChars:0,userChars:0,msgCount:0,chatCount:0,lastChatFile:``,chats:{},updatedAt:0}),t[e].chats||(t[e].chats={}),t[e]}function na(){for(let e of[...Ci])try{e()}catch{}}function ra(){Ti(),vi=!1,mi={};try{localStorage.removeItem(ui),localStorage.removeItem(di),localStorage.removeItem(fi),localStorage.removeItem(pi)}catch{}na()}function ia({avatar:e,name:t,chat:n}){if(!e)return;let r={avatar:e,name:t??``,chat:n??``,at:Date.now()};try{localStorage.setItem(fi,JSON.stringify(r))}catch{}ve(r)}function aa(){let e=null;try{let t=localStorage.getItem(fi)??localStorage.getItem(pi),n=JSON.parse(t??`null`);t&&!localStorage.getItem(fi)&&localStorage.setItem(fi,t),n?.avatar&&(e=n)}catch{e=null}let t=_e();return t&&(!e||(Number(t.at)||0)>=(Number(e.at)||0))?t:e}var oa=/<think>[\s\S]*?<\/think>/gi,sa=/<thinking>[\s\S]*?<\/thinking>/gi,ca=/<style[\s\S]*?<\/style>/gi,la=/<script[\s\S]*?<\/script>/gi,ua=/<[^>]+>/g,da=/\s+/g,fa=0,pa=0;function ma(e){if(!e)return 0;let t=String(e);return t.indexOf(`<`)===-1?t.replace(da,``).length:t.replace(oa,``).replace(sa,``).replace(ca,``).replace(la,``).replace(ua,``).replace(da,``).length}function ha(e){if(!Array.isArray(e))return{totalChars:0,charChars:0,userChars:0,msgCount:0};let t=0,n=0,r=0;for(let i of e){if(!i||typeof i!=`object`||i.is_system||typeof i.mes!=`string`||`chat_metadata`in i&&!(`mes`in i))continue;let e=ma(i.mes);r+=1,i.is_user?n+=e:t+=e}return{totalChars:t+n,charChars:t,userChars:n,msgCount:r}}function ga(e=1200){fa&&clearTimeout(fa),pa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(pa),pa=0),fa=window.setTimeout(()=>{fa=0;let e=()=>{pa=0,_a()};typeof requestIdleCallback==`function`?pa=requestIdleCallback(e,{timeout:2e3}):e()},e)}function _a(){fa&&(clearTimeout(fa),fa=0),pa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(pa),pa=0);let e=m(),t=Number(e?.characterId),n=Number.isFinite(t)?e?.characters?.[t]:null;if(!n?.avatar)return null;let r=String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``),i=ha(e.chat),a=ta(n.avatar);return r&&(a.chats[r]={...i,updatedAt:Date.now()},a.lastChatFile=r),va(a,i),a.updatedAt=Date.now(),ea(),ia({avatar:n.avatar,name:n.name,chat:r}),na(),a}function va(e,t=null,{zeroWhenEmpty:n=!1}={}){let r=Object.values(e.chats??{});if(r.length===0){t?(e.totalChars=t.totalChars,e.charChars=t.charChars,e.userChars=t.userChars,e.msgCount=t.msgCount):n&&(e.totalChars=0,e.charChars=0,e.userChars=0,e.msgCount=0,e.chatCount=0);return}let i=0,a=0,o=0,s=0;for(let e of r)i+=Number(e.totalChars)||0,a+=Number(e.charChars)||0,o+=Number(e.userChars)||0,s+=Number(e.msgCount)||0;e.totalChars=i,e.charChars=a,e.userChars=o,e.msgCount=s,e.chatCount=Math.max(e.chatCount||0,r.length)}function ya(e,t){if(!e||!t)return;let n=String(t).replace(/\.jsonl$/i,``).trim();if(!n)return;let r=wi()[e];r&&(r.chats&&Object.prototype.hasOwnProperty.call(r.chats,n)&&delete r.chats[n],r.lastChatFile===n&&(r.lastChatFile=``),r.chatCount=Math.max(0,(Number(r.chatCount)||0)-1),va(r,null,{zeroWhenEmpty:!0}),r.updatedAt=Date.now(),ea());let i=aa();i?.avatar===e&&String(i.chat??``).replace(/\.jsonl$/i,``).trim()===n&&ia({avatar:i.avatar,name:i.name,chat:``}),na()}function ba(e,t,n){if(!e||!t||!n)return;let r=String(t).replace(/\.jsonl$/i,``).trim(),i=String(n).replace(/\.jsonl$/i,``).trim();if(!r||!i||r===i)return;let a=wi()[e];a&&(a.chats&&Object.prototype.hasOwnProperty.call(a.chats,r)&&(a.chats[i]=a.chats[r],delete a.chats[r]),a.lastChatFile===r&&(a.lastChatFile=i),a.updatedAt=Date.now(),ea());let o=aa();o?.avatar===e&&String(o.chat??``).replace(/\.jsonl$/i,``).trim()===r&&ia({avatar:o.avatar,name:o.name,chat:i}),na()}function xa(e,t,n=``){if(!e||!t)return;let r=wi();e!==t&&Object.prototype.hasOwnProperty.call(r,e)&&(r[t]={...r[e],updatedAt:Date.now()},delete r[e],ea());let i=aa();i?.avatar===e&&ia({avatar:t,name:n||i.name,chat:i.chat||``}),na()}function Sa(e){if(!e)return null;let t=wi()[e];if(!t)return null;let n=Number(t.totalChars)||0,r=Number(t.charChars)||0,i=Number(t.userChars)||0,a=n>0?Math.round(r/n*100):0,o=n>0?100-a:0;return{playSeconds:Number(t.playSeconds)||0,totalChars:n,charChars:r,userChars:i,charPct:a,userPct:o,msgCount:Number(t.msgCount)||0,chatCount:Number(t.chatCount)||0,lastChatFile:t.lastChatFile||``,chats:t.chats||{}}}function Ca(e){let t=Number(e)||0;return t<=0?``:t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1)}万字`:`${t.toLocaleString(`zh-CN`)}字`}function wa(e){let t=Math.floor(Number(e)||0);if(t<=0)return``;if(t<60)return`<1分钟`;let n=Math.floor(t/60);if(n<60)return`${n}分钟`;let r=Math.floor(n/60),i=n%60;return r>=10||i===0?`${r}小时`:`${r}时${i}分`}async function Ta(e){let t=m();if(!t||!e?.avatar)return[];let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/chats/search`,{method:`POST`,headers:n,body:JSON.stringify({query:``,avatar_url:e.avatar,group_id:null})});if(!r.ok)return[];let i=await r.json();if(!Array.isArray(i))return[];let a=ta(e.avatar);return a.chatCount=i.length,ea(),i.map(e=>{let t=String(e.file_name??``).replace(/\.jsonl$/i,``),n=/branch|checkpoint|fork/i.test(t);return{fileName:t,rawFileName:e.file_name,fileSize:e.file_size??``,messageCount:Number(e.message_count??e.chat_items)||0,preview:String(e.preview_message??e.mes??``).trim(),lastMes:e.last_mes??``,isBranch:n}})}async function Ea(e,t=null){let n=m();if(!n||!e?.avatar)return null;let r=Array.isArray(t)?t:await Ta(e),i=ta(e.avatar),a=new Set(r.map(e=>e.fileName));if(i.chats&&typeof i.chats==`object`)for(let e of Object.keys(i.chats))a.has(e)||delete i.chats[e];i.chatCount=r.length;let o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=r.slice(0,12);for(let t of s){let n=i.chats[t.fileName];if(!(n&&n.fileSize===t.fileSize&&n.msgCount===t.messageCount&&n.totalChars>0))try{let n=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:e.name,file_name:t.fileName,avatar_url:e.avatar})});if(!n.ok)continue;let r=await n.json();if(!Array.isArray(r))continue;let a=ha(r);i.chats[t.fileName]={...a,fileSize:t.fileSize,updatedAt:Date.now()}}catch{}}return va(i,null,{zeroWhenEmpty:!0}),i.chatCount=r.length,i.updatedAt=Date.now(),ea(),na(),Sa(e.avatar)}function eo(){gi=Date.now()}function to(){let e=Date.now();if(!_i){_i=e;return}let t=Math.round((e-_i)/1e3);if(_i=e,t<=0||t>120||document.visibilityState!==`visible`||document.body.classList.contains(`st-shelf-open`)||e-gi>18e4)return;let n=m(),r=Number(n?.characterId),i=Number.isFinite(r)?n?.characters?.[r]:null;if(!i?.avatar)return;let a=ta(i.avatar);a.playSeconds=(Number(a.playSeconds)||0)+t,a.updatedAt=e,ea()}function no(){if(!hi){_i=Date.now(),gi=Date.now();for(let e of[`pointerdown`,`keydown`,`wheel`])window.addEventListener(e,eo,{passive:!0});xi=()=>{document.visibilityState===`hidden`?(to(),Ei()):_i=Date.now()},Si=()=>{to(),Ei()},document.addEventListener(`visibilitychange`,xi),window.addEventListener(`pagehide`,Si),hi=window.setInterval(to,15e3)}}function ro(){to(),Ei(),fa&&(clearTimeout(fa),fa=0),pa&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(pa),pa=0),hi&&(window.clearInterval(hi),hi=0);for(let e of[`pointerdown`,`keydown`,`wheel`])window.removeEventListener(e,eo);xi&&(document.removeEventListener(`visibilitychange`,xi),xi=null),Si&&(window.removeEventListener(`pagehide`,Si),Si=null)}var io=`better-tavern-ui:bench-diversify`,ao=`苍穹.暮色.绯红.银月.深渊.星海.雾港.极夜.琉璃.青冥.余烬.静默.逆光.浮空.霜林.永昼.幻梦.绯樱.残响.破晓.Astral.Velvet.Crimson.Silver.Hollow.Shattered.Verdant.Silent`.split(`.`),oo=`观测日志.编年史.回廊.约定.契约.酒馆.纪元.手记.档案.诗篇.幻境.守望者.旅人.继承者.学院.庄园.迷城.往事.灯塔.列车.Covenant.Nocturne.Chronicle.Archive.Sanctuary.Requiem.Vanguard.Eden`.split(`.`),so=[`夜桜の記憶`,`白銀の契約`,`星屑の箱庭`,`紅蓮の輪舞`,`蒼穹の旅路`,`黄昏の図書館`,`黎明の聖域`,`幽玄の詩`],co=`...灰心鼬.奶龙王.时之写卡器.遥远的他.云璃.泉此方.路西法酱.black and white.大辰辰皇工作区.KuroNeko.StarForge.EchoLab.Moriarty.Lumiere.NoctisWorkshop.Vespera.AetherInk.SoraStudio.YukiSora.ChronoCraft.PaperMoon.VelvetPen.NightOwl`.split(`.`),lo=new WeakSet;function uo(e){try{if(e?.extensionSettings?.better_tavern_ui?.benchDiversify===!0)return!0}catch{}try{return globalThis.localStorage?.getItem(io)===`1`}catch{return!1}}function fo(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function po(e){let t=e+0x6d2b79f5|0;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296}function mo(e,t,n){let r=n%5,i=String(e).padStart(4,`0`),a=ao[n%ao.length],o=oo[(n>>>5)%oo.length],s=String(t||`角色卡`).replace(/[\r\n]+/g,` `).trim().slice(0,10);return r===0?`${a}${o} · ${s} [${i}]`:r===1?`${a} ${o} #${i}`:r===2?`${s}｜${a}${o}·${i}`:r===3?`${so[(n>>>8)%so.length]} · ${s} (${i})`:`【${a}】${o}_${i}`}function ho(e){if(!e||!Array.isArray(e.characters)||e.characters.length===0||!uo(e))return!1;let t=Date.now(),n=e.characters,r=e?.extensionSettings?.better_tavern_ui?.benchWorldPool,i=Array.isArray(r)&&r.length>0?r:[];if(i.length===0){let e=new Set;for(let t of n){let n=t?.data?.extensions?.world;n&&!e.has(n)&&(e.add(n),i.push(n))}}let a=0;for(let e=0;e<n.length;e++){let r=n[e];if(!r||typeof r!=`object`||lo.has(r))continue;let o=String(r.avatar??``),s=o.match(/^BT_(\d+)__/i);if(!s){lo.add(r);continue}let c=Number.parseInt(s[1],10)||e+1,l=fo(o)^Math.imul(c,0x9e3779b1),u=po(l),d=po(l^0x9e3779b9),f=po(l^0x85ebca6b),p=po(l^0xc2b2ae35),m=mo(c,r.name||r.data?.name||``,l>>>0),h=co[(l>>>3)%co.length],g=u<.14,_=t-Math.floor(d*730*86400*1e3),v=f<.45,y=v?t-Math.floor(p**2*360*86400*1e3):0;r.name=m,r.creator=h,r.fav=g,r.date_added=_,r.create_date=new Date(_).toISOString(),r.date_last_chat=y,r.chat_size=v?Math.floor((u+.05)*45e5):0,r.data_size=Math.floor(180+d**2*18e4),r.data&&typeof r.data==`object`||(r.data={}),r.data.name=m,r.data.creator=h,r.data.extensions&&typeof r.data.extensions==`object`||(r.data.extensions={}),r.data.extensions.fav=g,i.length>0&&(f<.84?r.data.extensions.world=i[(l>>>4)%i.length]:r.data.extensions.world=``),lo.add(r),a++}return a>0}var go=0;function _o(){return go+=1,()=>{go=Math.max(0,go-1)}}function vo(e){return String(e??``).replace(/\.[^.]+$/,``).trim()}function yo(e){return String(e??``).trim().replace(/\s+/g,` `).toLowerCase()}function bo(e){let t=String(e??``).trim();if(!t)return null;let n=t.match(/(\d+(?:\.\d+)*)/);if(!n)return null;let r=n[1].split(`.`).map(e=>Number.parseInt(e,10));return r.length===0||r.some(e=>!Number.isFinite(e))?null:r}function xo(e){return!Array.isArray(e)||e.length===0?``:`v${e.join(`.`)}`}function So(e,t){let n=Array.isArray(e)&&e.length>0,r=Array.isArray(t)&&t.length>0;if(!n&&!r)return 0;if(n&&!r)return 1;if(!n&&r)return-1;let i=Math.max(e.length,t.length);for(let n=0;n<i;n++){let r=n<e.length?e[n]:0,i=n<t.length?t[n]:0;if(r!==i)return r-i}return 0}var Co=/\s*[(\[（【]\s*(?:(?:(?:version|ver\.?|v|版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?)|(\d+\.\d+(?:\.\d+)*)\s*版?|(\d+(?:\.\d+)*)\s*版)\s*[)\]）】]\s*$/i,wo=/(?:(?:[\s\-_—–·~|/]*)(?<![a-zA-Z])(?:version|ver\.?|v)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(?:版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(\d+(?:\.\d+)*)\s*版)\s*$/i,To=/(?:[\s\-_—–·~|/]+)(\d+\.\d+(?:\.\d+)*)\s*$/i,Eo=/[\s\-_—–·~|/]+$/;function es(e){let t=String(e??``).trim();if(!t)return{baseName:``,baseKey:``,nameVersion:null,rawVersionText:``};let n=t,r=null,i=``;for(let e=0;e<2;e++){let e=n.match(Co),t=e?e[1]||e[2]||e[3]:``;if(e||(e=n.match(wo),t=e?e[1]||e[2]||e[3]:``),e||(e=n.match(To),t=e?e[1]:``),!e||!t)break;let a=n.slice(0,e.index).replace(Eo,``).trim();if(!a)break;let o=bo(t);if(!o)break;n=a,r||(r=o,i=t)}return{baseName:n,baseKey:yo(n),nameVersion:r,rawVersionText:i}}function ts(e){if(typeof e==`number`&&Number.isFinite(e))return e;let t=String(e??``).trim();if(!t)return 0;let n=Number(t);if(Number.isFinite(n)&&n>0)return n;let r=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s(?:\s*(\d{1,3})ms)?/i);if(r){let e=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]),Number(r[4]),Number(r[5]),Number(r[6]),Number(r[7]||0)).getTime();if(Number.isFinite(e))return e}let i=Date.parse(t);return Number.isFinite(i)?i:0}function ns(e){let t=es(e?.name),n=String(e?.data?.character_version??e?.character_version??``).trim(),r=bo(n),i=ts(e?.date_added)||ts(e?.create_date),a=xo(t.nameVersion)||xo(r)||``;return{baseName:t.baseName,baseKey:t.baseKey,nameVersion:t.nameVersion,fieldVersion:r,fieldRaw:n,importTs:i,displayVersion:a}}function rs(e,t,{compareImportTime:n=!0}={}){let r=e?.nameVersion,i=t?.nameVersion,a=e?.fieldVersion,o=t?.fieldVersion;if(r&&i){let e=So(r,i);if(e!==0)return e}else if(r||i){let e=So(r||a,i||o);if(e!==0)return e}let s=So(a,o);return s===0?n?(e?.importTs||0)-(t?.importTs||0):0:s}function is(e,t,n){let r=es(e),i=bo(t),a={nameVersion:r.nameVersion,fieldVersion:i,importTs:0},o=ns(n),s=rs(a,o,{compareImportTime:!1}),c=xo(r.nameVersion)||xo(i)||``,l=o.displayVersion||``;return{relation:s>0?`newer`:s<0?`older`:`same`,incomingLabel:c,existingLabel:l,incomingBaseKey:r.baseKey,existingBaseKey:o.baseKey}}function as(e,t,n){if(!t)return;let r=e.get(t);r||(r=[],e.set(t,r)),r.push(n)}function os(e,t,n=``,r=``){return e.length<=1||e.sort((e,i)=>{let a=t.get(e.avatar)||ns(e),o=rs(t.get(i.avatar)||ns(i),a,{compareImportTime:!0});if(o!==0)return o;if(n){if(e.avatar===n)return-1;if(i.avatar===n)return 1}let s=ts(i.date_last_chat)-ts(e.date_last_chat);if(s!==0)return s;if(r){let t=+(yo(e.name)===r),n=+(yo(i.name)===r);if(t!==n)return n-t}return 0}),e}function ss(e,t=``,n=m()){let r=new Map,i=new Map,a=new Map,o=new Map,s=new Map,c=new Map,l=Array.isArray(e)?e:[],u=new Set;for(let e of n?.tags??[])e?.id&&ie(e.name)&&u.add(e.id);let d=u.size>0&&n?.tagMap&&typeof n.tagMap==`object`?n.tagMap:null;for(let e=0;e<l.length;e++){let t=l[e];if(!t||!t.avatar)continue;if(s.set(t.avatar,t),d){let e=d[t.avatar];if(Array.isArray(e)&&e.some(e=>u.has(e)))continue}let n=ns(t);c.set(t.avatar,n),as(r,yo(t.name),t),as(i,n.baseKey,t);let f=vo(t.avatar),p=yo(f);as(a,p,t);let m=es(f).baseKey;m&&m!==p&&as(o,m,t)}for(let[e,n]of r)os(n,c,t,e);for(let e of i.values())os(e,c,t,``);for(let e of a.values())os(e,c,t,``);for(let e of o.values())os(e,c,t,``);return{byName:r,byBaseName:i,byAvatarStem:a,byBaseAvatarStem:o,byAvatar:s,versionByAvatar:c,activeAvatar:t}}function cs(e,t,n=``){if(!e)return[];let r=yo(t),i=es(t).baseKey,a=r?e.byName?.get(r):null,o=i?e.byBaseName?.get(i):null;if(a?.length||o?.length){if(!a?.length)return o;if(!o?.length||a===o)return a;let t=[],n=new Set;for(let e of a)n.has(e.avatar)||(n.add(e.avatar),t.push(e));for(let e of o)n.has(e.avatar)||(n.add(e.avatar),t.push(e));return os(t,e.versionByAvatar,e.activeAvatar,r)}let s=n||t,c=yo(s),l=es(s).baseKey,u=(c?e.byAvatarStem?.get(c):null)||(l?e.byBaseAvatarStem?.get(l):null)||(l?e.byBaseName?.get(l):null);return u?.length?u:[]}async function ls(e=null){let t=e||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),n=Array.isArray(t?.world_names)?t.world_names:m()?.getWorldInfoNames?.()??[],r=new Set;for(let e=0;e<n.length;e++){let t=String(n[e]??``).trim();t&&r.add(t.toLowerCase())}return r}function us(e,t){let n=String(e??``).trim()||`新世界书`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n;let i=n.replace(/\s*\(\d+\)$/,``)||`新世界书`;for(let e=2;e<1e5;e++){let n=`${i} (${e})`,r=n.toLowerCase();if(!t.has(r))return t.add(r),n}let a=`${i}_${Date.now().toString(36)}`;return t.add(a.toLowerCase()),a}async function ds(e,t,{wiMod:n=null,reservedWorlds:r=null,updateList:i=!0}={}){let o=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),s=await ls(o);if(r instanceof Set)for(let e of r)s.add(String(e).toLowerCase());let c=us(e,s);return r instanceof Set&&r.add(c.toLowerCase()),await o.saveWorldInfo(c,t,!0),i&&await o.updateWorldInfoList?.(),c}function fs(e=new Date){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`}function ps(e=m()){if(!e||!Array.isArray(e.tags))return null;let t=e.tags.find(e=>e&&ie(e.name));if(!t){let n=0;for(let t of e.tags){let e=Number(t?.sort_order)||0;e>n&&(n=e)}t={id:typeof e.uuidv4==`function`?e.uuidv4():`tag-btu-backup-${Date.now().toString(36)}`,name:ne,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:n+1,is_hidden_on_character_card:!1,color:`#64748b`,color2:``,create_date:Date.now()},e.tags.push(t)}return t}async function ms(e,t,n,r,i){try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${t}`,`true`),e.setItem(`AlertRegex_${t}`,`true`)}catch{try{localStorage.setItem(`AlertWI_${t}`,`true`),localStorage.setItem(`AlertRegex_${t}`,`true`)}catch{}}let o=!1,s=i?.extensionSettings;if(s&&typeof s==`object`){Array.isArray(s.character_allowed_regex)&&s.character_allowed_regex.includes(e)&&(s.character_allowed_regex.includes(t)||(s.character_allowed_regex.push(t),o=!0));let i=s.tavern_helper?.script;i&&typeof i==`object`&&(Array.isArray(i.popuped?.characters)&&!i.popuped.characters.includes(t)&&(i.popuped.characters.push(t),o=!0),Array.isArray(i.enabled?.characters)&&i.enabled.characters.includes(e)&&!i.enabled.characters.includes(t)&&(i.enabled.characters.push(t),o=!0),r&&(Array.isArray(i.popuped?.worldbooks)&&!i.popuped.worldbooks.includes(r)&&(i.popuped.worldbooks.push(r),o=!0),n&&Array.isArray(i.enabled?.worldbooks)&&i.enabled.worldbooks.includes(n)&&!i.enabled.worldbooks.includes(r)&&(i.enabled.worldbooks.push(r),o=!0)))}o&&i?.saveSettingsDebounced?.()}function hs(e,t,n,r){let i=String(e??``).trim();if(!i)return!1;let a=new Set((t??[]).filter(Boolean)),o=new Set([...a].map(e=>vo(e))),s=String(r?.chatMetadata?.world_info??``).trim();if(s&&s===i)return!0;let c=Array.isArray(n?.world_info?.charLore)?n.world_info.charLore:[];for(let e of c)if(e?.name&&!o.has(e.name)&&Array.isArray(e.extraBooks)&&e.extraBooks.includes(i))return!0;for(let e of r?.characters??[])if(e?.avatar&&!a.has(e.avatar)&&String(e?.data?.extensions?.world??``).trim()===i)return!0;return!1}async function gs(e,{oldPrimaryWorld:t=``,wiMod:n=null,reservedWorlds:r=null,updateWorldList:i=!1,stamp:o=``}={}){let s=m();if(!s||!e?.avatar)throw Error(`缺少待备份的旧角色卡信息`);let c=o||fs(),l=typeof s.getRequestHeaders==`function`?s.getRequestHeaders():{"Content-Type":`application/json`},u=await fetch(`/api/characters/duplicate`,{method:`POST`,headers:l,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(!u.ok)throw Error(`备份旧卡失败（HTTP ${u.status}）`);let d=await u.json().catch(()=>null),f=String(d?.path??``).trim();if(!f||d?.error||f===e.avatar)throw Error(`备份旧卡失败，未生成有效副本`);s.tagMap=s.tagMap||{};let p=Array.isArray(s.tagMap[e.avatar])?[...s.tagMap[e.avatar]]:[],h=ps(s),g=[...new Set([...p,...h?.id?[h.id]:[]])];s.tagMap[f]=g,s.saveSettingsDebounced?.();let _=``,v=String(t??``).trim();if(v)try{let e=n||await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null),t=await ls(e);if(e&&t.has(v.toLowerCase())){let t=await e.loadWorldInfo?.(v);t&&typeof t==`object`&&(_=await ds(`${v}-${c}备份`,structuredClone(t),{wiMod:e,reservedWorlds:r,updateList:i}),Ee({books:[_]}))}}catch(e){throw Error(`备份旧世界书「${v}」失败：${e?.message||e}`)}let y=`${String(e.name||vo(e.avatar)).trim()}-${c}备份`,b={fav:!1};_&&(b.world=_);try{await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:l,body:JSON.stringify({avatar:f,name:y,fav:!1,data:{name:y,extensions:b}}),cache:`no-cache`})}catch{}return await ms(e.avatar,f,v,_,s),{backupAvatar:f,backupDisplayName:y,backupWorldName:_}}async function _s(e){let t=m();if(!t||!e?.avatar)throw Error(`未找到可导出的旧角色卡`);let n=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},r=await fetch(`/api/characters/export`,{method:`POST`,headers:n,body:JSON.stringify({format:`png`,avatar_url:e.avatar})});if(!r.ok)throw Error(`导出失败（HTTP ${r.status}）`);let i=await r.blob(),a=`${vo(e.avatar)||`character`}_backup.png`,o=document.createElement(`a`);return o.href=URL.createObjectURL(i),o.download=a,document.body.appendChild(o),o.click(),URL.revokeObjectURL(o.href),o.remove(),a}async function vs(e){if(!e?.avatar)return null;let t=m(),n=e;if((e.shallow||!e.data||typeof e.data!=`object`||!e.data.extensions)&&t)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar}),cache:`no-cache`});if(i.ok){let e=await i.json();e&&typeof e==`object`&&(n=e)}}catch{}let r=!!(C(n)||n?.data?.extensions?.fav===!0||n?.data?.extensions?.fav===`true`),i=String(n?.chat??e?.chat??``).replace(/\.jsonl$/i,``).trim(),a=String(n?.data?.extensions?.world??e?.data?.extensions?.world??``).trim();return{avatar:e.avatar,name:String(n?.name??e.name??vo(e.avatar)).trim(),oldFav:r,oldChat:i,oldPrimaryWorld:a,raw:n}}async function ys(e){if(typeof e?.isGenerating==`function`?e.isGenerating():e?.is_send_press)throw Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}async function bs(e){let t=m(),n=await a(()=>import(`/script.js`),[],import.meta.url);await ys(n);let r=new Set((Array.isArray(e)?e:[e]).filter(Boolean)),i=t?.characterId!==void 0&&t?.characterId!==null?Number(t.characterId):-1,o=Number.isInteger(i)&&i>=0?t?.characters?.[i]:null;if(!o?.avatar||!r.has(o.avatar))return{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null};let s=String(t?.chatId||o.chat||``).replace(/\.jsonl$/i,``).trim(),c=_o();try{if(typeof n.closeCurrentChat==`function`&&await n.closeCurrentChat()===!1)throw c(),Error(`当前正在生成回复，请先停止生成后再更新角色卡`)}catch(e){throw c(),e}return{wasActive:!0,avatar:o.avatar,chatFile:s,releaseGuard:c}}async function xs(e,{refreshCharacters:t=!0}={}){if(!e?.wasActive)return;let n=m(),r=await a(()=>import(`/script.js`),[],import.meta.url);try{t&&await n?.getCharacters?.();let i=m()?.characters??[],a=i.findIndex(t=>t?.avatar===e.avatar);if(a>=0){e.chatFile&&(i[a].chat=e.chatFile),typeof r.selectCharacterById==`function`&&await r.selectCharacterById(a,{switchMenu:!1,...e.chatFile?{chatFile:e.chatFile}:{}});let t=String(m()?.chatId??``).replace(/\.jsonl$/i,``).trim();e.chatFile&&t!==e.chatFile&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(e.chatFile)}}catch(e){console.warn(`[BetterTavern UI] 更新后恢复原聊天会话失败:`,e)}finally{e.releaseGuard?.()}}async function Ss(e){if(!e)return;let t=_(e),n=m();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.refreshCharacterAvatarImages==`function`&&await t.refreshCharacterAvatarImages(e)}catch{}let r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let o=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(o)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}async function Cs(e,t=`请求失败`){let n=``;try{let t=await e.clone().json();n=String(t?.error||t?.message||``).trim()}catch{try{n=String(await e.text()).trim().slice(0,160)}catch{}}return n||`${t}（HTTP ${e.status}）`}async function ws(e,t){if(!h())return;let n=t?.post_import;if(n?.has_agent_profiles||n?.has_agent_skills)try{(await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url)).enqueueImportedCharacterAgentAssetScan?.({avatarFileName:e,label:vo(e),character:t.character,postImport:n})}catch{}}async function Ts(){if(!h())return()=>{};try{let e=await a(()=>import(`/scripts/tauri/agent-import-postprocess.js`),[],import.meta.url);return e.pauseImportedCharacterAgentAssetQueue?.(),()=>{try{e.resumeImportedCharacterAgentAssetQueue?.()}catch{}}}catch{return()=>{}}}function Es(e){return!e||typeof e!=`object`||!e.entries?0:Array.isArray(e.entries)?e.entries.length:typeof e.entries==`object`?Object.keys(e.entries).length:0}async function ec({targetChar:e,file:t=null,fileExt:n=``,stagedPath:r=``,targetName:i=``,originalName:o=``,backupOld:s=!0,worldPolicy:c=`keep`,desiredWorldName:l=``,embeddedBook:u=null,skipCharListRefresh:d=!1,skipActiveSessionManage:f=!1,reservedWorlds:p=null}={}){let g=m();if(!g)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);if(!t&&!r)throw Error(`缺少用于更新的角色卡文件`);await ys(await a(()=>import(`/script.js`),[],import.meta.url));let _=await vs(e);if(!_)throw Error(`无法读取目标旧卡信息`);let v=_.avatar,b=[],x=``,S=``,C=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null);if(s){typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`backup_character_lorebook`);let t=await gs(_.raw||e,{oldPrimaryWorld:_.oldPrimaryWorld,wiMod:C,reservedWorlds:p,updateWorldList:!1});x=t.backupAvatar,S=t.backupWorldName,b.push(S?`旧卡与旧世界书已备份`:`旧卡已备份`)}let w=f?{wasActive:!1,avatar:``,chatFile:``,releaseGuard:null}:await bs([v]),T=w.chatFile||_.oldChat;try{typeof C?.flushWorldInfoSaves==`function`&&await C.flushWorldInfoSaves(`import_character_lorebook`);let e=String(n||(t?.name?.match(/\.(\w+)$/)?.[1]??`png`)).toLowerCase(),f=new FormData;r?f.append(`staged_path`,r):f.append(`avatar`,t),f.append(`file_type`,e),f.append(`user_name`,g.name1??`User`),f.append(`preserved_name`,v);let m=await fetch(`/api/characters/import`,{method:`POST`,headers:y(g),body:f,cache:`no-cache`});if(!m.ok)throw Error(await Cs(m,`更新角色卡失败`));let E=await m.json().catch(()=>null);if(!E||E.error||!E.file_name)throw Error(String(E?.error||`更新角色卡失败，文件可能无效或已损坏`));let D=`${E.file_name}.png`,O=h(),k=_.oldPrimaryWorld,A=_.oldPrimaryWorld?`kept`:`none`,ee=!!S,j=String(l??``).trim(),te=_.oldPrimaryWorld?hs(_.oldPrimaryWorld,[v,x],C,g):!1,ne=!!_.oldPrimaryWorld&&(!j||j.toLowerCase()===_.oldPrimaryWorld.toLowerCase()),re=!!(s&&S&&ne&&!te);if(c===`bind-existing`)k=j,A=j?`bound`:`none`,j&&b.push(`绑定「${j}」`);else if(c===`import-new`){let e=!1,t=E.lorebook;if(O&&t&&typeof t==`object`){if(t.status===`decision`&&t.token){let n=globalThis.__TAURITAVERN__?.api?.characterCards?.resolveLorebookAdoption;if(typeof n==`function`){let r=await n(D,re&&t.can_update?`update`:`adopt`,t.token);typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,r,{skipPopup:!0,notify:!1}),r?.world&&(k=r.world,A=r.created||r.updated?`created`:`bound`,ee=!0,b.push(`世界书「${k}」`),e=!0)}}else t.status===`linked`&&t.world&&(typeof C?.completeCharacterLorebookAdoption==`function`&&await C.completeCharacterLorebookAdoption(D,t,{skipPopup:!0,notify:!1}),k=t.world,A=t.created?`created`:`kept`,t.created&&(ee=!0),(t.created||t.world!==_.oldPrimaryWorld)&&b.push(`世界书「${k}」`),e=!0)}if(!e){let e=u;if(!e)try{let t=await fetch(`/api/characters/get`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar_url:D}),cache:`no-cache`});if(t.ok){let n=await t.json();e=n?.data?.character_book??n?.character_book??null}}catch{}if(Es(e)>0&&C){let t=typeof C.convertCharacterBook==`function`?C.convertCharacterBook(e):{entries:{}};re?(await C.saveWorldInfo(_.oldPrimaryWorld,t,!0),k=_.oldPrimaryWorld):k=await ds(j||String(e.name??``).trim()||`${i||_.name} 的世界书`,t,{wiMod:C,reservedWorlds:p,updateList:!1}),A=`created`,ee=!0,b.push(`世界书「${k}」`)}}}else k=_.oldPrimaryWorld,A=_.oldPrimaryWorld?`kept`:`none`,O&&E.lorebook?.status===`linked`&&E.lorebook.created&&(ee=!0);let ie={},ae={};_.oldFav&&(ie.fav=!0,ae.fav=!0),T&&(ie.chat=T),A===`kept`||A===`created`||A===`bound`?ae.world=k:c===`keep`&&!_.oldPrimaryWorld&&(ae.world=``);let oe=String(i??``).trim(),se=String(o??``).trim();if(oe&&se&&oe!==se&&e!==`json`&&(ie.name=oe,ie.data={...ie.data||{},name:oe}),Object.keys(ae).length>0&&(ie.data={...ie.data||{},extensions:{...ie.data?.extensions||{},...ae}}),Object.keys(ie).length>0){let e=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:g.getRequestHeaders(),body:JSON.stringify({avatar:D,...ie}),cache:`no-cache`});e.ok||console.warn(`[BetterTavern UI] 更新后回写保留元数据失败:`,e.status)}try{let{accountStorage:e}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);e.setItem(`AlertWI_${D}`,`true`)}catch{}return await ws(D,E),await Ss(D),d||(ee&&C&&await C.updateWorldInfoList?.(),await g.getCharacters?.()),w.wasActive&&await xs(w,{refreshCharacters:d}),{avatar:D,backupAvatar:x,backupWorldName:S,worldName:k,worldAction:A,favRestored:_.oldFav,chatRestored:!!T,worldListTouched:ee,notes:b,data:E}}catch(e){throw w.wasActive&&await xs(w,{refreshCharacters:!0}),e}}function tc(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}async function nc({targetChar:e,url:t,backupOld:n=!0,worldPolicy:r=`keep`}={}){let i=m();if(!i)throw Error(`酒馆尚未就绪，请刷新后重试`);if(!e?.avatar)throw Error(`未指定要更新的旧角色卡`);let o=String(t??``).trim();if(!o)throw Error(`请输入有效的角色卡链接`);await ys(await a(()=>import(`/script.js`),[],import.meta.url));let s=globalThis.__TAURITAVERN__?.api?.characterCards;if(h()&&typeof s?.stageFromUrl==`function`){let t=await s.stageFromUrl(o);if(!t?.path)throw Error(`未能从该链接下载到角色卡文件`);let i=(String(t.path).match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await ec({targetChar:e,stagedPath:t.path,fileExt:i,backupOld:n,worldPolicy:r})}let c=tc(o)?`/api/content/importURL`:`/api/content/importUUID`,l=await fetch(c,{method:`POST`,headers:i.getRequestHeaders(),body:JSON.stringify({url:o}),cache:`no-cache`});if(!l.ok)throw Error(await Cs(l,`从链接获取角色卡失败`));let u=l.headers.get(`X-Custom-Content-Type`);if(u&&u!==`character`)throw Error(`该链接返回的内容不是角色卡文件`);let d=await l.blob();if(!d||d.size===0)throw Error(`链接返回的文件为空`);let f=(l.headers.get(`Content-Disposition`)||``).match(/filename="?([^";\r\n]+)"?/i)?.[1]?.trim()||`character.png`,p=(f.match(/\.(\w+)$/)?.[1]??`png`).toLowerCase();return await ec({targetChar:e,file:new File([d],f,{type:d.type||`application/octet-stream`}),fileExt:p,backupOld:n,worldPolicy:r})}var rc=`st-ws-favorites`,ic=new Set([`ai-config-button`,`sys-settings-button`,`advanced-formatting-button`,`WI-SP-button`,`user-settings-button`,`backgrounds-button`,`extensions-settings-button`,`persona-management-button`,`rightNavHolder`]),ac=`better-tavern-ui:ws-outline-prefs:v1`,oc=new Set([`extensions_settings`,`extensions_settings2`,`user-settings-block-content`,`rm_extensions_block`,`left-nav-panel`,`user-settings-block`,`AdvancedFormatting`]),sc=null,cc=new Set;function lc(){if(sc)return sc;try{let e=localStorage.getItem(ac),t=e?JSON.parse(e):null;if(t&&typeof t==`object`&&!Array.isArray(t))return sc={modules:t.modules&&typeof t.modules==`object`&&!Array.isArray(t.modules)?t.modules:{},favorites:Array.isArray(t.favorites)?t.favorites.filter(e=>e&&typeof e.key==`string`&&typeof e.moduleId==`string`&&typeof e.itemKey==`string`):[]}}catch{}return sc={modules:{},favorites:[]}}function uc(){if(sc)try{localStorage.setItem(ac,JSON.stringify(sc))}catch{}}function dc(){let e=pc().length;for(let t of[...cc])try{t(e)}catch{}}function fc(e){return typeof e==`function`?(cc.add(e),()=>cc.delete(e)):()=>{}}function pc(){return lc().favorites}function mc(){return lc().favorites.length}function hc(e,t){return`${e}::${t}`}function gc(e,t){let n=hc(e,t);return lc().favorites.some(e=>e.key===n)}function _c({moduleId:e,itemKey:t,label:n,kind:r=`anchor`,parentKey:i=``,icon:a=``,toolSource:o=``}){if(!e||!t)return!1;let s=lc(),c=hc(e,t),l=s.favorites.findIndex(e=>e.key===c),u=!1;return l>=0?s.favorites.splice(l,1):(s.favorites.push({key:c,moduleId:e,itemKey:t,label:String(n||``).trim()||t,kind:r,parentKey:i||``,icon:a||``,toolSource:o||``}),u=!0),uc(),dc(),u}function vc(e){let t=lc(),n=t.favorites.findIndex(t=>t.key===e);return n<0?!1:(t.favorites.splice(n,1),uc(),dc(),!0)}function yc(e,t,n){if(!e||!t||!n)return;let r=lc(),i=hc(e,t),a=r.favorites.find(e=>e.key===i);a&&a.label!==n&&(a.label=n,uc())}function bc(e){if(!Array.isArray(e)||e.length===0)return;let t=lc(),n=new Map(t.favorites.map(e=>[e.key,e])),r=[],i=new Set;for(let t of e){let e=n.get(t);e&&!i.has(t)&&(i.add(t),r.push(e))}for(let e of t.favorites)i.has(e.key)||r.push(e);t.favorites=r,uc(),dc()}function xc(e){let t=lc();t.modules[e]&&typeof t.modules[e]==`object`||(t.modules[e]={order:[],hidden:[]});let n=t.modules[e];return Array.isArray(n.order)||(n.order=[]),Array.isArray(n.hidden)||(n.hidden=[]),n}function Sc(e){let t=lc().modules[e];return!t||typeof t!=`object`?{order:[],hidden:[]}:{order:Array.isArray(t.order)?t.order:[],hidden:Array.isArray(t.hidden)?t.hidden:[]}}function Cc(e){let t=Sc(e);return t.order.length>0||t.hidden.length>0}function wc(e,t){if(!e||!Array.isArray(t))return;let n=xc(e),r=[],i=new Set;for(let e of t)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));for(let e of n.order)typeof e==`string`&&e&&!i.has(e)&&(i.add(e),r.push(e));n.order=r,uc()}function Tc(e,t,n){if(!e||!t)return;let r=xc(e),i=r.hidden.indexOf(t);n?i<0&&r.hidden.push(t):i>=0&&r.hidden.splice(i,1),uc()}function Ec(e){if(!e)return;let t=lc();Object.hasOwn(t.modules,e)&&(delete t.modules[e],uc())}function el(e,t=``){if(e.id===`__top__`||e.id===`us-top`||e.kind===`tt-assistant`)return`id:${e.id}`;let n=e.el,r=String(e.label||``).trim().toLowerCase();if(d(n)){let t=n.id||``;if(t&&!oc.has(t))return`el:${t}`;let i=(n.hasAttribute(`script_id`)?n:n.closest?.(`[script_id]`))?.getAttribute?.(`script_id`)||``;if(i)return`script:${i}:${r||e.kind}`}return`${e.kind===`anchor-sub`&&t?`sub:${t}:`:`lbl:${e.kind}:`}${r||e.id}`}function tl(e){return!(!e||e.id!==`__top__`&&e.id!==`us-top`&&e.kind!==`tt-assistant`)}function nl(e,t){if(!Array.isArray(t)||t.length===0)return[];let n=[],r=[],i=null,a=new Map,o=e=>{let t=(a.get(e)||0)+1;return a.set(e,t),t===1?e:`${e}#${t}`};for(let e of t)if(tl(e)){let t=o(el(e));n.push({...e,key:t,parentKey:``,hidden:!1,pinnedTop:!0}),i=null}else if(e.kind===`anchor-sub`&&i){let t=o(el(e,i.primary.key));i.subs.push({...e,key:t,parentKey:i.primary.key,hidden:!1,pinnedTop:!1})}else{let t=o(el(e));i={primary:{...e,key:t,parentKey:``,hidden:!1,pinnedTop:!1},subs:[]},r.push(i)}let s=Sc(e),c=new Map;s.order.forEach((e,t)=>c.set(e,t));let l=new Set(s.hidden),u=e=>{let t=e.map((e,t)=>({entry:e,idx:t,pos:c.has(e.key)?c.get(e.key):2**53-1}));return t.sort((e,t)=>e.pos-t.pos||e.idx-t.idx),t.map(e=>e.entry)},d=r.map((e,t)=>{e.primary.hidden=l.has(e.primary.key);for(let t of e.subs)t.hidden=l.has(t.key);let n=u(e.subs.filter(e=>!e.hidden)),r=u(e.subs.filter(e=>e.hidden));return e.subs=[...n,...r],{block:e,idx:t,hidden:e.primary.hidden,pos:c.has(e.primary.key)?c.get(e.primary.key):2**53-1}});d.sort((e,t)=>e.hidden===t.hidden?e.pos-t.pos||e.idx-t.idx:e.hidden?1:-1);let f=[...n];for(let{block:e}of d){f.push(e.primary);for(let t of e.subs)f.push({...t,groupHidden:e.primary.hidden})}return f}function rl(e){return d(e)?e.classList.contains(`inline-drawer`)||e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`)||e.id===`completion_prompt_manager`?!1:e.matches(`h1, h2, h3, h4, h5, .standoutHeader, .title_restorable, .st-set-subhead`):!0}function il(e){if(!d(e))return!1;if(e.classList.contains(`st-ws-ext-flat-cols`)||e.classList.contains(`st-ws-stack-cols`)||e.classList.contains(`st-set-page`))return!0;let t=getComputedStyle(e);return t.display===`block`||t.display===`flex`&&t.flexDirection===`column`}function al(e,t,n,r){if(!d(e)||rl(e))return null;if(n===`extensions`&&d(r)&&r.contains(e)){let t=e.parentElement;for(;t&&t!==r&&(t.id===`extensions_settings`||t.id===`extensions_settings2`||getComputedStyle(t).display===`contents`);)t=t.parentElement;if(t===r)return{host:r,itemEl:e}}let i=e.parentElement;return!d(i)||t&&!t.contains(i)&&i!==t||!il(i)?null:{host:i,itemEl:e}}function ol(e){if(d(e)){e.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),e.style.removeProperty(`--btu-ws-order`);for(let t of e.querySelectorAll(`.st-ws-ext-flat-cols, .st-ws-order-parent, .st-ws-order-item, .st-ws-block-hidden, .st-ws-sec-collapsed`))t.classList.remove(`st-ws-ext-flat-cols`,`st-ws-order-parent`,`st-ws-order-item`,`st-ws-block-hidden`,`st-ws-sec-collapsed`),t.style.removeProperty(`--btu-ws-order`)}}function sl({scope:e,mode:t,items:n,setDrawerOpen:r}){if(!d(e)||!Array.isArray(n))return;ol(e);let i=n.some(e=>e.hidden);if(!(n.length>1)&&!i)return;let a=null;if(t===`extensions`){let t=e.querySelector(`#extensions_settings`),n=e.querySelector(`#extensions_settings2`),r=t?.parentElement||n?.parentElement;d(r)&&r!==e&&(a=r)}let o=new Map,s=0;for(let r of n){if(r.pinnedTop||!d(r.el))continue;let n=al(r.el,e,t,a);if(!n)continue;let{host:i,itemEl:c}=n;o.has(i)||o.set(i,[]);let l=o.get(i);l.some(e=>e.itemEl===c)||l.push({itemEl:c,item:r,seq:++s})}for(let[e,t]of o){if(!(t.some(e=>e.item.hidden)||cl(t.map(e=>e.itemEl))))continue;e===a?e.classList.add(`st-ws-ext-flat-cols`):e.classList.add(`st-ws-order-parent`);let n=100,i=9e4;for(let{itemEl:e,item:a}of t){let t=a.hidden?++i:++n;e.classList.add(`st-ws-order-item`),e.style.setProperty(`--btu-ws-order`,String(t)),a.hidden&&(e.classList.add(`st-ws-block-hidden`),ll(e,r))}}}function cl(e){if(e.length<2)return!1;for(let t=1;t<e.length;t++)if(e[t-1].compareDocumentPosition(e[t])&Node.DOCUMENT_POSITION_PRECEDING)return!0;return!1}function ll(e,t){if(!d(e))return;if(e.classList.contains(`inline-drawer`)){t?.(e,!1);return}if(e.tagName?.toUpperCase()===`DETAILS`){e.open=!1;return}let n=e.querySelector(`:scope > .inline-drawer`)||e.querySelector(`.inline-drawer`);d(n)&&!e.classList.contains(`st-ws-sec-block`)?t?.(n,!1):(e.classList.contains(`st-ws-sec-block`)||e.classList.contains(`st-set-card`))&&e.classList.add(`st-ws-sec-collapsed`)}var ul=[`style/core.css`],dl=[`style/tokens.css`,`style/chrome.css`,`style/shelf.css`],fl=[`st-dragging-card`,`st-dragging-tag`,`st-dragging-wi-book`,`st-dragging-wi-group`],pl=[`application/x-st-char-idx`,`application/x-st-char-avatars`,`application/x-st-tag-ids`,`application/x-st-wi-books`,`application/x-st-wi-groups`],ml=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag], [data-drop-tag-order], [data-drop-delete-chars], [data-drop-delete-tags], [data-idx], [data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global], [data-drop-wi-group-order], [data-drop-delete-wi]`,hl=null,gl=`0`,_l=!0,vl=``,yl=0,bl=0,xl=new Map,Sl=new Map,Cl=new Set;function wl(e,t,{beforeSkin:n=!1}={}){if(xl.get(e)?.isConnected)return Promise.resolve();let r=yl,i=document.createElement(`link`);i.rel=`stylesheet`,i.dataset.stModernUi=e;let a=hl||new URL(`./`,String(import.meta.url));i.href=`${new URL(e,a).href}?b=${encodeURIComponent(t||vl||gl)}`;let o=new Promise(t=>{i.onload=()=>{r!==yl&&i.remove(),t()},i.onerror=()=>{console.warn(`[BetterTavern UI] 样式加载失败:`,e),r!==yl&&i.remove(),t()}});if(n){let e=document.head.querySelector(`#st-modern-skin-vars, link[data-st-modern-skin-css]`);e?document.head.insertBefore(i,e):document.head.appendChild(i)}else document.head.appendChild(i);return xl.set(e,i),o}async function Tl({forceBust:e=!1,bust:t=``}={}){let n=t||(e?`${gl}+${Date.now().toString(36)}`:gl);vl=n,await Promise.all((_l?ul:dl).map(e=>wl(e,n)))}function El(e){Cl.add(e);let t=Sl.get(e);if(t)return t;let n=wl(e,vl||gl,{beforeSkin:!0});return Sl.set(e,n),n}function eu({resetLazyCss:e=!0}={}){yl+=1;for(let e of xl.values())e.remove();xl.clear(),Sl.clear(),e&&Cl.clear()}async function tu(){let e=[...Cl];eu({resetLazyCss:!1});let t=`${gl}+${Date.now().toString(36)}`;vl=t,await Promise.all([Tl({bust:t}),...e.map(e=>wl(e,t,{beforeSkin:!0}))])}var nu=null,ru=null;function iu(e){let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(28,Math.max(2,t)):10}function au(){return nu?Promise.resolve(nu):(ru||(ru=a(()=>import(`./chunks/fast-blur.DBUqdEx2.js`).then(e=>(nu=e,e)),[],import.meta.url).catch(e=>(ru=null,console.error(`[BetterTavern UI] 加载快速模糊模块失败:`,e),null))),ru)}function ou({enabled:e,radius:t}={}){if(!e)return nu?.syncFastBlur?.({enabled:!1,radius:t}),Promise.resolve();let n=bl;return au().then(e=>{e&&n===bl&&e.syncFastBlur({enabled:!0,radius:t})})}function su(e){nu?.refreshFastBlur?.(e)}function cu(e=10){return nu?nu.getFastBlurRadius():iu(e)}var lu=null,uu=null,du=!1,fu=null,pu=!1,mu=0;function hu(e){if(fl.some(e=>document.body.classList.contains(e)))return!0;let t=e.dataTransfer?.types;if(!t)return!1;let n=[...t];return pl.some(e=>n.includes(e))}function gu(e){if(hu(e))return!1;let t=e.dataTransfer?.types;if(!t||![...t].includes(`Files`))return!1;let n=e.dataTransfer?.items;return!(n&&n.length>0&&![...n].some(e=>e.kind===`file`))}function _u(e){!hu(e)&&gu(e)&&(e.preventDefault(),mu+=1,wu().then(e=>{e&&mu>0&&e.syncEarlyDragDepth?.(mu)}))}function vu(e){!hu(e)&&gu(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))}function yu(e){!hu(e)&&gu(e)&&(mu=Math.max(0,mu-1))}function bu(e){if(hu(e)){if(!e.target?.closest?.(ml)){e.preventDefault(),e.stopPropagation();for(let e of fl)document.body.classList.remove(e)}return}if(!gu(e))return;e.preventDefault(),e.stopPropagation();let t=e.dataTransfer?.files?[...e.dataTransfer.files]:[];mu=0,t.length>0&&wu().then(e=>e?.importDroppedFiles?.(t))}function xu(){pu||(pu=!0,mu=0,window.addEventListener(`dragenter`,_u,!0),window.addEventListener(`dragover`,vu,!0),window.addEventListener(`dragleave`,yu,!0),window.addEventListener(`drop`,bu,!0))}function Su(){pu&&(pu=!1,mu=0,window.removeEventListener(`dragenter`,_u,!0),window.removeEventListener(`dragover`,vu,!0),window.removeEventListener(`dragleave`,yu,!0),window.removeEventListener(`drop`,bu,!0))}function Cu(){return lu?Promise.resolve(lu):(uu||(uu=a(()=>import(`./chunks/importer.Cr9FuF3P.js`).then(e=>(lu=e,e)),[],import.meta.url).catch(e=>(uu=null,console.error(`[BetterTavern UI] 加载导入模块失败:`,e),null))),uu)}async function wu(){let e=bl,[,t]=await Promise.all([El(`style/importer.css`),Cu()]);return!t||e!==bl?null:(du||(Su(),t.mountImporter(fu??{}),du=!0),t)}function Tu(e={}){fu=e,du||xu()}async function Eu(e){(await wu())?.openImporter(e)}function ed(){du&&lu?.closeImporter?.()}function td(){return!!(du&&lu?.isImporterOpen?.())}var nd=null,rd=null,id=!1,ad=null;function od(){return nd?Promise.resolve(nd):(rd||(rd=a(()=>import(`./chunks/detail.DTXmBxwt.js`).then(e=>(nd=e,e)),[],import.meta.url).catch(e=>(rd=null,console.error(`[BetterTavern UI] 加载角色详情模块失败:`,e),null))),rd)}async function sd(){let e=bl,[,t]=await Promise.all([El(`style/detail.css`),od()]);return!t||e!==bl?null:(id||(t.mount(ad??{}),id=!0),t)}function cd(e={}){ad=e}async function ld(e,t){(await sd())?.open(e,t)}async function ud(e){(await sd())?.openCurrent(e)}function dd(){id&&nd?.close?.()}function fd(){return!id||!nd?!1:typeof nd.handleBack==`function`?!!nd.handleBack():nd.isOpen?.()?(nd.close?.(),!0):!1}function pd(){return!!(id&&nd?.isOpen?.())}function md(){id&&(nd?.unmount?.(),id=!1),ad=null}var hd=null,gd=null,_d=!1,vd=null;function yd(){return hd?Promise.resolve(hd):(gd||(gd=a(()=>import(`./chunks/timeline.D2pnFFCt.js`).then(e=>(hd=e,e)),[],import.meta.url).catch(e=>(gd=null,console.error(`[BetterTavern UI] 加载时间线模块失败:`,e),null))),gd)}async function bd(){let e=bl,[,t]=await Promise.all([El(`style/timeline.css`),yd()]);return!t||e!==bl?null:(_d||(t.mount(vd??{}),_d=!0),t)}function xd(e={}){vd=e}async function Sd(e){(await bd())?.open(e)}function Cd(){_d&&(hd?.unmount?.(),_d=!1),vd=null}var wd=null,Td=null,Ed=!1,ef=null;function tf(){return wd?Promise.resolve(wd):(Td||(Td=a(()=>import(`./chunks/workspace.Cx_7Z-zF.js`).then(e=>(wd=e,e)),[],import.meta.url).catch(e=>(Td=null,console.error(`[BetterTavern UI] 加载设置工作台模块失败:`,e),null))),Td)}async function nf(){let e=bl,[,t]=await Promise.all([El(`style/workspace.css`),tf()]);return!t||e!==bl?null:(Ed||(t.mountWorkspace(ef??{}),Ed=!0),t)}function rf(e={}){ef=e}async function af(e,t){(await nf())?.openWorkspace(e,t)}function of(){Ed&&wd?.closeWorkspace?.()}function sf(){return!!(Ed&&wd?.handleWorkspaceBack?.())}function cf(){return!!(Ed&&wd?.isWorkspaceOpen?.())}function lf(){return Ed?wd?.getActiveWorkspaceModule?.()??null:null}var uf=null,df=null;function ff(){return uf?Promise.resolve(uf):(df||(df=a(()=>import(`./chunks/worldinfo.C5HWeO5D.js`).then(e=>(uf=e,e)),[],import.meta.url).catch(e=>(df=null,console.error(`[BetterTavern UI] 加载世界书模块失败:`,e),null))),df)}async function pf(e,t={}){let n=bl,[,r]=await Promise.all([El(`style/worldinfo.css`),ff()]);r&&n===bl&&e?.isConnected&&lf()===`worldinfo`&&await r.mountWorldInfoView(e,t)}function mf(){uf?.unmountWorldInfoView?.()}function hf(){return uf?uf.refreshWorldInfoView?.():void 0}function gf(){return!!uf?.handleWorldInfoBack?.()}async function _f(){return(await ff())?.syncNativeWorldInfoSelectUI?.()}async function vf(e,t){let n=await ff();if(!n)throw Error(`世界书模块加载失败`);return n.deleteWorldBooksSilently(e,t)}var yf=null,bf=null,xf=!1,Sf=null,Cf=null;function wf(){return Sf?Promise.resolve(Sf):(Cf||(Cf=a(()=>import(`./chunks/onboarding.BT9WdzUM.js`).then(e=>(Sf=e,e)),[],import.meta.url).catch(e=>(Cf=null,console.error(`[BetterTavern UI] 加载首次引导模块失败:`,e),null))),Cf)}async function Tf(e={}){let t=bl,[,n]=await Promise.all([El(`style/workspace.css`),wf()]);n&&t===bl&&n.openOnboardingModal(e)}function Ef(){return!!Sf?.handleOnboardingBack?.()}function ep(){return yf?Promise.resolve(yf):(bf||(bf=a(()=>import(`./chunks/reader-tools.BFtslxFk.js`).then(e=>(yf=e,e)),[],import.meta.url).catch(e=>(bf=null,console.error(`[BetterTavern UI] 加载阅读划词模块失败:`,e),null))),bf)}async function tp(){let e=bl,[,t]=await Promise.all([El(`style/reader-tools.css`),ep()]);return!t||e!==bl?null:(xf||(t.mountReaderTools(),xf=!0),t)}async function np(e=`notes`,t={}){(await tp())?.openReaderDrawer?.(e,t)}function rp(){return!!(xf&&yf?.handleReaderToolsBack?.())}function ip(){xf&&yf?.notifyReaderMarksChanged?.()}var ap=0,op=0;function sp(){ap&&(clearTimeout(ap),ap=0),op&&typeof cancelIdleCallback==`function`&&(cancelIdleCallback(op),op=0)}function cp(){if(navigator.connection?.saveData)return;sp();let e=bl,t=()=>{ap=op=0,e===bl&&(od(),tf())};ap=window.setTimeout(()=>{ap=0,e===bl&&(typeof requestIdleCallback==`function`?op=requestIdleCallback(t,{timeout:3e3}):t())},1800)}function lp(){bl+=1,sp(),Su(),du&&(lu?.unmountImporter?.(),du=!1),fu=null,md(),Cd(),Ed&&(wd?.unmountWorkspace?.(),Ed=!1),ef=null,mf(),xf&&(yf?.unmountReaderTools?.(),xf=!1),Sf?.closeOnboardingModal?.(),nu?.unmountFastBlur?.()}var up=`better-tavern-ui:float-rail:v1`,dp=`#st-float-rail, .st-shell-root, #chat, #form_sheld, #top-settings-holder, [role="dialog"], [aria-modal="true"], .popup, .drawer-content, #extensionsMenu`,fp=`button, [role="button"], a, [onclick]`,pp=e=>{try{let t=document.querySelectorAll(e);return t.length===1&&t[0]instanceof HTMLElement?t[0]:null}catch{return null}},mp=e=>e.width>=20&&e.width<=150&&e.height>=20&&e.height<=110,hp=e=>e instanceof HTMLElement&&!e.closest(dp)&&!gr(e)&&e.id!==`red_director_dice_dock`&&e.querySelectorAll(fp).length<=1;function gp(e){if(e.id&&pp(`#`+CSS.escape(e.id))===e)return`#`+CSS.escape(e.id);let t=e.parentElement?.closest(`[id]`),n=t?`#`+CSS.escape(t.id)+` `:``;for(let t of e.classList){let r=n+e.tagName.toLowerCase()+`.`+CSS.escape(t);if(pp(r)===e)return r}return``}function _p(e){for(let t=e;t&&t!==document.body;t=t.parentElement){if(!hp(t)||!mp(t.getBoundingClientRect()))continue;let e=getComputedStyle(t),n=e.position===`fixed`||e.position===`absolute`&&Number(e.zIndex)>=50;if(!n&&t.matches(fp))for(let e=t.parentElement;e&&e!==document.body;e=e.parentElement){let t=getComputedStyle(e);if(t.transform!==`none`||t.filter!==`none`||t.perspective!==`none`)break;if(t.position===`fixed`){n=!0;break}}if(!n||!(t.matches(fp)||[`pointer`,`grab`,`move`].includes(e.cursor)))continue;let r=gp(t);if(r)return{el:t,sel:r}}return null}function vp(e,t,n=``){let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.dataset.action=t,n&&(r.title=n,r.setAttribute(`aria-label`,n)),r}function yp(e){delete e.dataset.btuRailSource;for(let t of[`x`,`y`,`w`,`h`])e.style.removeProperty(`--btu-rail-`+t)}function bp(e,t){e.dataset.btuRailSource!==t&&(e.dataset.btuRailSource=t)}var xp=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),Sp=new Set(`bg1.bg2.bg_custom.top-bar.top-settings-holder.sheld.chat.form_sheld.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.character_popup.world_popup.options.extensionsMenu.character_context_menu.export_format_popup.completion_prompt_manager_popup.logprobsViewer.preloader.curtain.loading_overlay.drag_drop_overlay`.split(`.`)),Cp=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`DIALOG`,`AUDIO`,`VIDEO`,`CANVAS`,`SVG`,`IFRAME`]),wp=[`popup`,`select2-container`,`select2-dropdown`,`toast`,`tooltip`,`tippy-box`,`ui-tooltip`,`modal`,`backdrop`,`overlay`,`drawer-content`,`actionButtonsModal`,`list-group`,`context-menu`,`st-chatu8-modal-backdrop`],Tp=/(^|[-_])(fab|float|floating|ball|orb|bubble|dock|quick[-_]?btn|widget[-_]?btn|toggle[-_]?btn)([-_]|$)|ui-draggable/i,Ep=new Set,em=!1,tm=!0,nm=!1,rm=function(){let e={};try{e=JSON.parse(localStorage.getItem(up))||{}}catch{}let t=Array.isArray(e.items)?e.items.filter(e=>typeof e?.sel==`string`&&typeof e.label==`string`&&CSS.supports(`selector(`+e.sel+`)`)):[],n=e.positions||{},r,i,a,o,s,c,l,u=0,d=!1,f=!1,p=null,m,h,g=new Map,_=new Map,v=()=>{try{localStorage.setItem(up,JSON.stringify({items:t,positions:n}))}catch{}},y=()=>[`st-shelf-open`,`st-ws-open`,`st-luker-cardapp`].some(e=>document.body.classList.contains(e));function b(){let e=innerWidth<=768?`mobile`:`desktop`;m!==e&&(m=e,h=n[m]||{side:`right`,ratio:.42});let t=window.visualViewport?.height||innerHeight,i=document.querySelector(`#form_sheld`)?.getBoundingClientRect(),o=i?.height&&i.top>100?Math.min(t,i.top):t,s=Math.max(8,Math.min(o-60,Math.round(t*h.ratio)));r.dataset.side=h.side,r.style.top=s+`px`,a.style.maxHeight=Math.max(100,o-16)+`px`,a.style.top=Math.max(8-s,Math.min(0,o-s-a.offsetHeight-8))+`px`}function x(){r&&!u&&(u=requestAnimationFrame(()=>{u=0,w()}))}function S(){_.clear(),o.replaceChildren(),t.forEach((e,n)=>{let r=document.createElement(`div`);r.className=`btu-rail-row`,r.dataset.index=n;let i=document.createElement(`span`);i.className=`btu-rail-slot`,i.textContent=`未加载`;let a=document.createElement(`div`);a.className=`btu-rail-controls`;let s=document.createElement(`input`);s.type=`text`,s.maxLength=40,s.value=e.label,s.setAttribute(`aria-label`,`名称`),s.addEventListener(`change`,()=>{e.label=s.value.trim()||e.label,s.value=e.label,v()});let c=document.createElement(`div`),l=vp(`↑`,`up`,`向上移动`),u=vp(`↓`,`down`,`向下移动`);l.disabled=n===0,u.disabled=n===t.length-1,c.append(l,u,vp(`移出`,`remove`,`恢复原位`)),a.append(s,c),r.append(i,a),o.append(r),_.set(e.sel,i)}),x()}function C(){for(let[e,n]of g)t.some(t=>t.sel===e)&&n.isConnected&&pp(e)===n||(yp(n),g.delete(e));for(let{sel:e}of t){if(g.has(e))continue;let t=pp(e);t&&hp(t)&&(g.set(e,t),bp(t,`closed`))}}function w(){if(!r)return;let e=y();e&&(d=f=!1,r.removeAttribute(`data-picking`)),r.hidden=e,a.hidden=!d,i.setAttribute(`aria-expanded`,String(d)),C(),e||b();let t=o.getBoundingClientRect();for(let[n,r]of g){let i=_.get(n);if(e||!d||f||!i){bp(r,`closed`);continue}let a=i.getBoundingClientRect();if(a.top<t.top-1||a.bottom>t.bottom+1){bp(r,`closed`);continue}if(r.dataset.btuRailSource!==`open`){let e=r.getBoundingClientRect();if(!mp(e)){bp(r,`closed`),i.textContent=`暂不可用`;continue}r.style.setProperty(`--btu-rail-w`,e.width+`px`),r.style.setProperty(`--btu-rail-h`,e.height+`px`)}let o=parseFloat(r.style.getPropertyValue(`--btu-rail-w`)),s=parseFloat(r.style.getPropertyValue(`--btu-rail-h`));r.style.setProperty(`--btu-rail-x`,a.x+(a.width-o)/2+`px`),r.style.setProperty(`--btu-rail-y`,a.y+(a.height-s)/2+`px`),bp(r,`open`),i.textContent=``}for(let[e,t]of _)g.has(e)||(t.textContent=`未加载`)}function T(e){(d=e)||(f=!1),r.toggleAttribute(`data-picking`,f),w()}function E(e){var n;if(!r||r.hidden||!f||r.contains(e.target)||(e.preventDefault(),e.stopImmediatePropagation(),e.type!==`click`))return;let i=_p(e.target);i?(t.some(e=>e.sel===i.sel)||(t.push({sel:i.sel,label:((n=i.el).getAttribute(`aria-label`)||n.title||n.textContent.trim()||n.id||`扩展按钮`).trim().slice(0,40)}),v(),S()),f=!1,r.removeAttribute(`data-picking`),T(!0)):s.textContent=`请选择有独立标识的小浮窗按钮`}function D(e){r&&!r.hidden&&d&&!f&&!r.contains(e.target)&&!e.target.closest?.(`[data-btu-rail-source="open"]`)&&T(!1)}function O(e){r&&d&&e.target.closest?.(`[data-btu-rail-source="open"]`)&&requestAnimationFrame(()=>{r&&T(!1)})}function k(e){r&&e.key===`Escape`&&(d||f)&&T(!1)}return{mount:function(){if(r)return;r=document.createElement(`aside`),r.id=`st-float-rail`,r.className=`st-shell-root`,i=vp(`⋮`,`toggle`,`扩展侧边收纳`),i.className=`btu-rail-handle`,a=document.createElement(`section`),a.className=`btu-rail-panel`,a.hidden=!0;let e=document.createElement(`header`);e.className=`btu-rail-head`;let u=document.createElement(`strong`);u.textContent=`悬浮按钮`,e.append(u,vp(`＋`,`pick`,`拾取悬浮按钮`),vp(`×`,`close`,`收起`)),o=document.createElement(`div`),o.className=`btu-rail-list`,s=document.createElement(`div`),s.className=`btu-rail-hint`,s.textContent=`点选要收纳的小浮窗按钮`,a.append(e,o),r.append(i,a,s),document.body.append(r),r.addEventListener(`click`,e=>{let n=e.target.closest(`button`)?.dataset.action;n===`toggle`&&!p?.moved&&T(!d&&!f),n===`pick`&&(f=!0,d=!1,r.setAttribute(`data-picking`,``),w()),n===`close`&&T(!1);let i=Number(e.target.closest(`[data-index]`)?.dataset.index);if(Number.isInteger(i)){if(n===`remove`){let[e]=t.splice(i,1),n=g.get(e.sel);n&&yp(n),g.delete(e.sel)}else if(n===`up`||n===`down`){let e=i+(n===`up`?-1:1);if(e<0||e>=t.length)return;[t[i],t[e]]=[t[e],t[i]]}else return;v(),S()}}),i.addEventListener(`pointerdown`,e=>{e.button===0&&(p={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1},i.setPointerCapture(e.pointerId))}),i.addEventListener(`pointermove`,e=>{p&&p.id===e.pointerId&&(!p.moved&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<8||(p.moved=!0,h={side:e.clientX<innerWidth/2?`left`:`right`,ratio:Math.max(.05,Math.min(.9,e.clientY/(window.visualViewport?.height||innerHeight)))},n[m]=h,b(),x()))});let _=e=>{p&&p.id===e.pointerId&&(p.moved&&v(),setTimeout(()=>{p=null},0))};i.addEventListener(`pointerup`,_),i.addEventListener(`pointercancel`,_),o.addEventListener(`scroll`,x,{passive:!0});for(let e of[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`])document.addEventListener(e,E,!0);document.addEventListener(`pointerdown`,D,!0),document.addEventListener(`click`,O,!0),document.addEventListener(`keydown`,k),window.addEventListener(`resize`,x),window.visualViewport?.addEventListener(`resize`,x),c=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||!r.contains(e.target)&&!e.target.closest?.(`#chat`)&&[...e.addedNodes,...e.removedNodes].some(e=>e instanceof HTMLElement&&(e.id===`card-app-container`||t.some(({sel:t})=>e.matches(t)||e.querySelector(t)))))&&x()}),c.observe(document.body,{childList:!0,subtree:!0}),l=new MutationObserver(x),l.observe(document.body,{attributes:!0,attributeFilter:[`class`]}),S(),w()},unmount:function(){if(r){c?.disconnect(),c=null,l?.disconnect(),l=null,u&&cancelAnimationFrame(u),u=0;for(let e of[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`])document.removeEventListener(e,E,!0);document.removeEventListener(`pointerdown`,D,!0),document.removeEventListener(`click`,O,!0),document.removeEventListener(`keydown`,k),window.removeEventListener(`resize`,x),window.visualViewport?.removeEventListener(`resize`,x);for(let e of g.values())yp(e);g.clear(),r.remove(),r=null,d=f=!1}},refresh:x}}(),im=null,am=null,om=0,sm=[],cm=()=>document.getElementById(`st-read-left`),lm=()=>document.getElementById(`st-read-right`),um=()=>document.body.classList.contains(`st-read-edge-mode`);function dm(e){if(!d(e)||Cp.has(e.tagName.toUpperCase())||gr(e))return!0;let t=e.id||``;if(xp.has(t)||Sp.has(t))return!0;let n=(e.getAttribute(`role`)||``).toLowerCase();if(n===`dialog`||n===`alertdialog`||e.getAttribute(`aria-modal`)===`true`)return!0;for(let t of wp)if(e.classList.contains(t))return!0;return!1}function fm(e){return{w:e.offsetWidth||Math.round(e.getBoundingClientRect().width)||0,h:e.offsetHeight||Math.round(e.getBoundingClientRect().height)||0}}function pm(e,t){return e>=20&&e<=150&&t>=20&&t<=110&&e*t<=11e3}function mm(e){if(dm(e))return!1;let t=Ep.has(e);if(e.hidden)return!1;let n=getComputedStyle(e);if(n.display===`none`)return!1;let r=Number.parseInt(n.zIndex,10),i=Number.isFinite(r)?r:0;if(!t&&n.position!==`fixed`&&!(n.position===`absolute`&&i>=50))return!1;let{w:a,h:o}=fm(e);if(!pm(a,o))return!1;if(t)return!0;let s=`${e.id||``} ${typeof e.className==`string`?e.className:``}`;if(Tp.test(s))return!0;let c=e.tagName.toUpperCase(),l=(e.getAttribute(`role`)||``).toLowerCase();return!(n.cursor!==`pointer`&&n.cursor!==`grab`&&n.cursor!==`move`&&c!==`BUTTON`&&l!==`button`||i<10||(e.textContent||``).trim().length>10)}function hm(e){Ep.has(e)||(Ep.add(e),e.dataset.btuFloatManaged=`1`,am?.observe(e))}function gm(e){Ep.has(e)&&(Ep.delete(e),am?.unobserve(e),delete e.dataset.btuFloatManaged,e.style.removeProperty(`--btu-float-x`),e.style.removeProperty(`--btu-float-y`))}function _m(){for(let e of[...Ep])gm(e)}function vm(){let e=[];for(let t of[cm?.(),lm?.()]){if(!t)continue;let n=t.querySelector(`.st-rl-panel, .st-rr-panel`);if(!d(n))continue;let r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`)continue;let i=n.getBoundingClientRect();i.width>0&&i.height>0&&e.push({x:i.left,y:i.top,w:i.width,h:i.height})}return e}function ym(){let e=um(),t=cm?.(),n=t?.querySelector(`.st-rl-panel`),r=window.innerWidth||390,i=document.getElementById(`form_sheld`)?.getBoundingClientRect(),a=i&&i.height>0&&i.top>120?i.top:window.innerHeight,o=8,s=46,c=e?256:214,l=14,u=vm();if(e){let e=t&&Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0;l=Math.max(14,e+10);for(let e of u)e.y<=l+24&&e.w>100&&(l=Math.max(l,Math.round(e.y+e.h+10)));if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.4&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+10)):c=l}else c=l}else{let e=document.getElementById(`sheld`)?.getBoundingClientRect(),i=e&&e.width>=120?Math.max(8,Math.round(e.left-s-12)):12;if(n&&t?.dataset.dir!==`horizontal`){let e=n.getBoundingClientRect();e.height>40&&e.left<r*.45&&e.bottom+64<a?(o=Math.round(e.left),s=Math.max(36,Math.round(e.width)),c=Math.round(e.bottom+12)):(o=i,c=l)}else o=i,c=l;for(let e of u)e.y<=l+24&&e.w>100&&o<e.x+e.w+8&&o+s>e.x-8&&(l=Math.max(l,Math.round(e.y+e.h+10)),c=Math.max(c,l))}let d=Math.max(c+60,Math.round(a-14));return{colLeft:o,colWidth:s,startY:c,minSafeY:l,maxBottom:d,obstacles:u}}function bm(){if(!tm||Ep.size===0)return;let{colLeft:e,colWidth:t,startY:n,minSafeY:r,maxBottom:i,obstacles:a}=ym(),o=window.innerWidth,s=[],c=[];for(let e of[...Ep]){if(!e.isConnected||e.parentElement!==document.body){s.push(e);continue}if(e.hidden||e.style.display===`none`)continue;let{w:t,h:n}=fm(e);pm(t,n)?c.push({el:e,w:t,h:n}):s.push(e)}let l=e,u=n,d=t,f=[];for(let{el:e,w:s,h:p}of c){u>n&&u+p>i?(l+=Math.max(t,d)+10,u=r,d=s):d=Math.max(d,s);let c=Math.max(6,Math.round(l+Math.max(0,(t-s)/2))),m=Math.max(6,o-s-8);if(c=Math.min(c,m),a.length>0)for(let e=0;e<6;e++){let e=a.find(e=>Et({x:c,y:u,w:s,h:p},e,8));if(!e)break;let t=Math.round(e.y+e.h+8);t+p<=i?u=t:((l=Math.round(e.x+e.w+10))+s>o-8&&(l=Math.max(6,Math.round(e.x-s-10))),c=Math.max(6,Math.min(m,l)),u=r,d=s)}f.push({el:e,x:c,y:Math.round(u)}),u+=p+10}for(let e of s)gm(e);for(let{el:e,x:t,y:n}of f)e.style.setProperty(`--btu-float-x`,`${t}px`),e.style.setProperty(`--btu-float-y`,`${n}px`)}function xm(){if(!em)return;if(!tm||nm){_m();return}if(document.body.classList.contains(`st-luker-cardapp`))return;let e=[];for(let t of[...Ep]){if(!t.isConnected||t.parentElement!==document.body){e.push(t);continue}if(t.hidden||t.style.display===`none`)continue;let{w:n,h:r}=fm(t);pm(n,r)||e.push(t)}let t=[];for(let e of document.body.children)d(e)&&(Ep.has(e)||mm(e)&&t.push(e));for(let t of e)gm(t);for(let e of t)hm(e);(function(){let e=document.body.classList;return!!(e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-read-edge-mode`)&&e.contains(`st-read-edge-collapsed`))})()||bm()}function Sm(){em&&(nm?rm.refresh():(om&&cancelAnimationFrame(om),om=requestAnimationFrame(()=>{om=0,xm()})))}function Cm(e,t=!1){nm=!!t,tm=!!e&&!nm,em&&(nm?rm.mount():rm.unmount()),P(document.body,`st-manage-floats`,tm),em&&(tm?Sm():(om&&(cancelAnimationFrame(om),om=0),_m()))}function wm({enabled:e=!1,sideRail:t=!1,getReadLeft:n,getReadRight:r,isEdgeMode:i}={}){em||(em=!0,typeof n==`function`&&(cm=n),typeof r==`function`&&(lm=r),typeof i==`function`&&(um=i),nm=!!t,tm=!!e&&!nm,nm&&rm.mount(),P(document.body,`st-manage-floats`,tm),typeof ResizeObserver==`function`&&(am=new ResizeObserver(()=>{tm&&Sm()})),typeof MutationObserver==`function`&&(im=new MutationObserver(()=>{tm&&Sm()})).observe(document.body,{childList:!0}),tm&&(Sm(),sm=[window.setTimeout(()=>Sm(),800),window.setTimeout(()=>Sm(),2400)]))}function Tm(){em=!1,om&&(cancelAnimationFrame(om),om=0);for(let e of sm)clearTimeout(e);sm=[],im?.disconnect(),im=null,am?.disconnect(),am=null,_m(),rm.unmount(),P(document.body,`st-manage-floats`,!1)}var Em=`better-tavern-ui:mob-read-hint:v2`,eh=`st-modern-ui:mob-read-hint:v2`,th=`better-tavern-ui:pc-read-hint:v1`,nh=`st-rail-menu`,rh={"ai-config-button":`预设`,"sys-settings-button":`API`,"advanced-formatting-button":`格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景`,"extensions-settings-button":`扩展`,"persona-management-button":`人设`,rightNavHolder:`角色管理`},ih={"ai-config-button":`AI 响应配置`,"sys-settings-button":`API 连接`,"advanced-formatting-button":`AI 回复格式化`,"WI-SP-button":`世界书`,"user-settings-button":`用户设置`,"backgrounds-button":`背景图片`,"extensions-settings-button":`扩展程序`,"persona-management-button":`用户设定`,rightNavHolder:`角色管理`},ah=new Set(`st-rail.st-rail-menu.st-shelf.st-workspace.st-detail.st-timeline-modal.st-read-left.st-read-right.st-read-jumps.st-read-more.st-read-hint.st-read-sel-bar.st-read-note-pop.st-read-drawer.st-import-modal.st-drop-veil.st-update-modal.st-tag-manager.st-batch-tag-modal.st-batch-del-modal.st-batch-lore-modal.st-wi-group-modal.st-wi-transfer-modal.st-wi-apply-order-modal.st-wi-del-modal.st-settings-confirm-modal.st-settings-sheet-modal.st-settings-pop.st-fast-blur-layer.st-glass-bg.st-glass-rain-top`.split(`.`)),oh=new Set(`bg1.bg2.bg_custom.bgtest.top-bar.top-settings-holder.sheld.chat.form_sheld.send_form.leftSendForm.rightSendForm.movingDivs.expression-wrapper.visual-novel-wrapper.toast-container.preloader.curtain.loading_overlay.drag_drop_overlay.options.extensionsMenu.character_context_menu.shadow_popup.dialogue_popup.shadow_select_chat_popup.select_chat_popup.shadow_character_popup.character_popup.export_format_popup.rawPromptPopup.logprobsViewer.completion_prompt_manager_popup`.split(`.`)),sh=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TEMPLATE`,`AUDIO`,`VIDEO`,`NOSCRIPT`,`SVG`]),ch=new WeakMap,lh=new Set([`option_close_chat`,`option_settings`,`option_toggle_fullscreen`,`option_toggle_AN`,`option_toggle_CFG`,`option_toggle_logprobs`,`option_back_to_main`,`option_new_bookmark`,`option_convert_to_group`,`option_start_new_chat`,`option_select_chat`,`option_delete_mes`,`option_regenerate`,`option_impersonate`,`option_continue`]),uh=new Set([`data_bank_wand_container`,`attach_file_wand_container`,`sd_wand_container`,`caption_wand_container`,`gallery_wand_container`,`tts_wand_container`,`token_counter_wand_container`,`translate_wand_container`]),dh=new Set([...uh,`screen_share_wand_container`,`prompt_inspector_wand_container`,`emulatorjs_wand_container`,`notebook_wand_container`,`chess_wand_container`,`dice_wand_container`,`objective_wand_container`]),fh=new Set([...dh,`attachFile`,`manageAttachments`,`send_picture`,`show_gallery_wand_button`,`show_gallery`,`sd_gen`,`token_counter`,`translate_chat`,`translate_input_message`,`ttsExtensionMenuItem`,`tts_media_control`,`ttsExtensionNarrateAll`]),ph=[...uh].map(e=>`#${e}`).join(`, `),mh=`.list-group-item, a, button, [role="button"]`,hh=new Set([...sh,`HR`,`BR`,`INPUT`,`FORM`]),gh=[{id:`tauritavern_shortcut_settings`,label:`TauriTavern 设置`,icon:`fa-solid fa-gear`,fallback:()=>mv()},{id:`tauritavern_shortcut_sync`,label:`同步面板`,icon:`fa-solid fa-rotate`,available:()=>!fr()&&globalThis.__TAURITAVERN__?.iosPolicy?.sync?.lan!==!1,fallback:async()=>{if(fr())return;let[{runOrPopup:e},{openSyncPopup:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/sync-popup.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_frontend-logs`,label:`前端日志`,icon:`fa-solid fa-terminal`,available:()=>!fr(),fallback:async()=>{if(fr())return;let[{runOrPopup:e},{openFrontendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_backend-logs`,label:`后端日志`,icon:`fa-solid fa-server`,available:()=>!fr(),fallback:async()=>{if(fr())return;let[{runOrPopup:e},{openBackendLogsPanel:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/dev-logs.js`),[],import.meta.url)]);e(()=>t())}},{id:`tauritavern_shortcut_llm-api-logs`,label:`请求查看器`,icon:`fa-solid fa-file-lines`,available:()=>!fr(),fallback:async()=>{if(fr())return;let[{runOrPopup:e},{openRequestInspector:t}]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/request-inspector.js`),[],import.meta.url)]);e(()=>t({select:`latest`}))}},{id:`tauritavern_shortcut_reload-frontend`,label:`刷新页面`,icon:`fa-solid fa-arrows-rotate`,fallback:async()=>{window.location.reload()}}],I=null,_h=null,vh=null,yh=null,bh=null,xh=null,Sh=null,Ch=null,L=null,wh=null,Th=null,Eh=[],eg=!1,tg=0,ng=``,R=null,z=null,rg=null,ig=null,ag=null,og=null,sg=null,cg=null,lg=null,B=null,ug=!1,dg=[],fg=null,pg=null,mg=null,hg=null,gg=null,_g=null,vg=null,yg=null,bg=null,xg=new Set,Sg=[],Cg=0,wg=null,Tg=null,Eg=null,e_=null,t_=null,n_=null,r_=null,i_=0,a_=0,o_=``,s_=!0,c_=!1,l_=null,u_=``,d_=0,f_=new WeakMap,p_=80,m_=null,h_=0,V=!1,g_=!0,__=!0,v_=5,H=!1,y_=0,b_=0,x_=!1,S_=0,C_=null,w_=0,T_=0,E_=0,e1=0,t1=null,n1=null,r1={active:!1,startX:0,startY:0,startAtBottom:!1,startAtTop:!1},U=!1,i1=!1,a1=!1,o1={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,sheldW:null,sheldH:null,barL:null,barR:null,sig:``},s1=0,c1=0,l1=null,u1=0,d1={count:0,lastUpTs:0,lastX:0,lastY:0,downX:0,downY:0,downTime:0,validDown:!1};function f1(...e){console.log(`%c[BetterTavern UI / Chrome]`,`color:#4f8cff`,...e)}var p1=new Set([`fa`,`fas`,`far`,`fab`,`fal`,`fat`,`fad`,`fa-solid`,`fa-regular`,`fa-brands`,`fa-light`,`fa-thin`,`fa-duotone`]),m1=new Set(`fa-fw.fa-ul.fa-li.fa-border.fa-pull-left.fa-pull-right.fa-spin.fa-spin-reverse.fa-spin-pulse.fa-pulse.fa-beat.fa-beat-fade.fa-bounce.fa-fade.fa-flip.fa-shake.fa-inverse.fa-stack.fa-stack-1x.fa-stack-2x.fa-sr-only.fa-swap-opacity.fa-2xs.fa-xs.fa-sm.fa-lg.fa-xl.fa-2xl.fa-1x.fa-2x.fa-3x.fa-4x.fa-5x.fa-6x.fa-7x.fa-8x.fa-9x.fa-10x.fa-rotate-90.fa-rotate-180.fa-rotate-270.fa-rotate-by.fa-flip-horizontal.fa-flip-vertical.fa-flip-both`.split(`.`)),h1=new Map,g1=new Map,_1=[`--st-theme-rail-bg`,`--st-theme-rail-bg-image`,`--st-theme-rail-bg-size`,`--st-theme-rail-bg-pos`,`--st-theme-rail-bg-repeat`,`--st-theme-rail-mob-bg-image`,`--st-theme-rail-mob-bg-size`,`--st-theme-rail-mob-bg-pos`,`--st-theme-rail-mob-bg-repeat`,`--st-theme-rail-blur`,`--st-theme-rail-border`,`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`],v1=[`--st-theme-rr-bg`,`--st-theme-rr-bg-image`,`--st-theme-rr-bg-size`,`--st-theme-rr-bg-pos`,`--st-theme-rr-bg-repeat`,`--st-theme-rr-horiz-bg-image`,`--st-theme-rr-horiz-bg-size`,`--st-theme-rr-horiz-bg-pos`,`--st-theme-rr-horiz-bg-repeat`,`--st-theme-rr-blur`,`--st-theme-rr-border`,`--st-theme-rr-shadow`,`--st-theme-rr-line`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`];function y1(e){let t=String(e||``).trim();if(!t||t===`transparent`||t===`none`)return null;if(t.startsWith(`#`)){let e=t.slice(1);if(e.length===3||e.length===4){let t=Number.parseInt(e[0]+e[0],16),n=Number.parseInt(e[1]+e[1],16),r=Number.parseInt(e[2]+e[2],16),i=e.length===4?Number.parseInt(e[3]+e[3],16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}if(e.length===6||e.length===8){let t=Number.parseInt(e.slice(0,2),16),n=Number.parseInt(e.slice(2,4),16),r=Number.parseInt(e.slice(4,6),16),i=e.length===8?Number.parseInt(e.slice(6,8),16)/255:1;return Number.isNaN(t)?null:{r:t,g:n,b:r,a:i}}return null}let n=t.match(/rgba?\(\s*([^)]+)\)/i);if(!n)return null;let r=n[1].split(/[,\s/]+/).filter(Boolean);if(r.length<3)return null;let i=e=>e.endsWith(`%`)?Number.parseFloat(e)/100*255:Number.parseFloat(e),a=Math.round(i(r[0])),o=Math.round(i(r[1])),s=Math.round(i(r[2]));if([a,o,s].some(e=>Number.isNaN(e)))return null;let c=1;return r[3]!==void 0&&(c=r[3].endsWith(`%`)?Number.parseFloat(r[3])/100:Number.parseFloat(r[3]),Number.isFinite(c)||(c=1)),{r:a,g:o,b:s,a:c}}function b1(e){if(!e)return 0;let t=[e.r,e.g,e.b].map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t[0]+.7152*t[1]+.0722*t[2]}function x1(e){let t=String(e||``);if(!/gradient\(/i.test(t))return null;let n=t.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/gi);if(!n||n.length===0)return null;let r=0,i=0,a=0,o=0,s=0;for(let e of n){let t=y1(e);!t||t.a<=.04||(r+=t.r,i+=t.g,a+=t.b,o=Math.max(o,t.a),s++)}return s===0?null:{r:Math.round(r/s),g:Math.round(i/s),b:Math.round(a/s),a:o}}function S1(e){let t=String(e||``);if(!t||t===`none`)return[];let n=[],r=/url\(\s*(['"]?)(https?:\/\/[^'")\s]+)\1\s*\)/gi,i;for(;i=r.exec(t);)i[2]&&!n.includes(i[2])&&n.push(i[2]);return n}function C1(e){let t=g1.get(e);if(t)return t;g1.set(e,`pending`);try{let t=new Image,n=!1,r=t=>{n||(n=!0,g1.set(e,t),d_+=1,v0())},i=window.setTimeout(()=>{n||(g1.set(e,`error`),d_+=1,v0())},9e3);t.onload=()=>{clearTimeout(i),n=!1,r(`ok`)},t.onerror=()=>{clearTimeout(i),r(`error`)},t.src=e}catch{g1.set(e,`error`)}return`pending`}function w1(e){let t=String(e??``).trim();return!t||t===`none`||t===`normal`||t===`""`||t===`''`}function T1(e){if(!e)return!1;let t=e.backgroundImage;if(t&&t!==`none`)return!0;let n=e.maskImage||e.webkitMaskImage;return!!(n&&n!==`none`)}function E1(e){let t=[...e.classList],n=t.filter(e=>p1.has(e)),r=t.filter(e=>e.startsWith(`fa-`)&&!p1.has(e)&&!m1.has(e));if(r.length===0)return`"\\f12e"`;let i=[...n.length>0?n:[`fa-solid`],...r].join(` `);if(h1.has(i))return h1.get(i);let a=`"\\f12e"`;try{let e=document.createElement(`i`);e.className=i,e.setAttribute(`aria-hidden`,`true`),e.style.cssText=`position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;font-size:16px;line-height:1;`,document.body.appendChild(e);let t=getComputedStyle(e,`::before`).content;e.remove(),w1(t)||(a=t)}catch{}return h1.set(i,a),a}function W(e,t,n){e?.style&&(n==null||n===``?e.style.getPropertyValue(t)&&e.style.removeProperty(t):e.style.getPropertyValue(t)!==n&&e.style.setProperty(t,n))}function e0(e,t,n){e?.dataset&&(n==null||n===``?t in e.dataset&&delete e.dataset[t]:e.dataset[t]!==n&&(e.dataset[t]=n))}function t0({reauditIcons:e=!0}={}){s_=!0,e&&(d_+=1)}function n0(){if(I){P(I,`has-theme-surface`,!1);for(let e of _1)I.style.getPropertyValue(e)&&I.style.removeProperty(e)}}function r0(){for(let e of[R,z])if(e)for(let t of v1)e.style.getPropertyValue(t)&&e.style.removeProperty(t)}function i0(e){if(!e)return null;for(let[t,n,r]of[[`borderBottomWidth`,`borderBottomStyle`,`borderBottomColor`],[`borderTopWidth`,`borderTopStyle`,`borderTopColor`],[`borderRightWidth`,`borderRightStyle`,`borderRightColor`],[`borderLeftWidth`,`borderLeftStyle`,`borderLeftColor`]]){if((Number.parseFloat(e[t])||0)<=0||e[n]===`none`)continue;let i=y1(e[r]);if(i&&i.a>.08)return e[r]}return null}function a0(){let e=document.getElementById(`top-settings-holder`),t=document.getElementById(`top-bar`),n=`${N().syncThemeChrome===!1?0:1}|${+!!e?.isConnected}|${+!!t?.isConnected}`;if(!s_&&c_&&u_===n)return l_;let r=[],i=(e,t)=>{if(!e||e.display===`none`||e.visibility===`hidden`)return null;let n=Number.parseFloat(e.opacity);if(Number.isFinite(n)&&n<.05)return null;if(t===`topBar`){let t=Number.parseFloat(e.height);if(Number.isFinite(t)&&t<=1)return null}let r=y1(e.backgroundColor),i=!!(r&&r.a>.05),a=e.backgroundImage&&e.backgroundImage!==`none`?e.backgroundImage:``,o=(e.backdropFilter&&e.backdropFilter!==`none`?e.backdropFilter:``)||(e.webkitBackdropFilter&&e.webkitBackdropFilter!==`none`?e.webkitBackdropFilter:``);return!i&&!a&&!o?null:{sourceName:t,bgColorStr:i?e.backgroundColor:``,bgColor:r,bgImage:a,bgSize:e.backgroundSize||``,bgPos:e.backgroundPosition||``,bgRepeat:e.backgroundRepeat||``,blur:o,borderColor:i0(e)}},a=e instanceof HTMLElement&&e.isConnected,o=t instanceof HTMLElement&&t.isConnected;a&&(e.dataset.btuSampling=`1`),o&&(t.dataset.btuSampling=`1`);try{if(a){let t=getComputedStyle(e),n=i(t,`holder`);n&&r.push(n);let a=getComputedStyle(e,`::before`);if((!w1(a.content)||a.content===`""`||a.content===`''`)&&a.content!==`none`&&a.content!==`normal`){let e=i(a,`holderBefore`);e&&(e.borderColor||(e.borderColor=i0(t)),r.push(e))}}if(o){let e=i(getComputedStyle(t),`topBar`);e&&(e.bgImage||e.borderColor||e.bgColor&&e.bgColor.a>=.88)&&r.push(e)}}catch{}finally{a&&delete e.dataset.btuSampling,o&&delete t.dataset.btuSampling}let s=r[0]||null;return l_=s,c_=!0,s_=!1,u_=n,s}function o0(){let e=N();return(e.skin||`theme`)===`theme`&&e.syncThemeChrome===!1}function s0(){return o0()?!0:!!document.body.dataset.shSkin}function c0(){return o0()||document.body.dataset.shSkin?!0:!!document.body.dataset.rdSkin}function l0(){document.body.classList.add(`st-read-theme-plugin`);for(let e of[R,z,rg,B])e&&e.classList.add(`st-shell-root`)}function u0(){let e=o0();P(document.body,`st-chrome-lock-visual`,e);let t=s0(),n=c0();if(t&&n0(),n&&r0(),t&&n)return null;let r=a0();if(!r)return n0(),r0(),null;let i=r.bgImage?x1(r.bgImage):null,a=r.bgColor&&r.bgColor.a>=.35?r.bgColor:i||r.bgColor,o=a?b1(a)>.44:null,s=/url\(/i.test(r.bgImage)&&/repeat-x/i.test(r.bgRepeat);if(!t&&I){if(P(I,`has-theme-surface`,!0),r.bgColorStr?W(I,`--st-theme-rail-bg`,r.bgColorStr):W(I,`--st-theme-rail-bg`,null),r.bgImage&&!s?(W(I,`--st-theme-rail-bg-image`,r.bgImage),W(I,`--st-theme-rail-bg-size`,r.bgSize||`cover`),W(I,`--st-theme-rail-bg-pos`,r.bgPos||`center`),W(I,`--st-theme-rail-bg-repeat`,r.bgRepeat||`no-repeat`)):(W(I,`--st-theme-rail-bg-image`,`none`),W(I,`--st-theme-rail-bg-size`,null),W(I,`--st-theme-rail-bg-pos`,null),W(I,`--st-theme-rail-bg-repeat`,null)),s&&r.bgImage?(W(I,`--st-theme-rail-mob-bg-image`,r.bgImage),W(I,`--st-theme-rail-mob-bg-size`,r.bgSize||`auto 100%`),W(I,`--st-theme-rail-mob-bg-pos`,r.bgPos||`left center`),W(I,`--st-theme-rail-mob-bg-repeat`,r.bgRepeat||`repeat-x`)):(W(I,`--st-theme-rail-mob-bg-image`,null),W(I,`--st-theme-rail-mob-bg-size`,null),W(I,`--st-theme-rail-mob-bg-pos`,null),W(I,`--st-theme-rail-mob-bg-repeat`,null)),W(I,`--st-theme-rail-blur`,r.blur||null),W(I,`--st-theme-rail-border`,r.borderColor||null),o===!0)W(I,`--st-theme-rail-fg`,`rgba(28, 36, 48, 0.94)`),W(I,`--st-theme-rail-fg2`,`rgba(46, 56, 72, 0.78)`),W(I,`--st-theme-rail-hover`,`rgba(20, 32, 48, 0.08)`),W(I,`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.68)`),W(I,`--st-theme-rail-active-fg`,`var(--sh-accent-fg)`),W(I,`--st-theme-rail-line`,`rgba(28, 36, 48, 0.14)`);else if(o===!1)W(I,`--st-theme-rail-fg`,`rgba(248, 246, 242, 0.95)`),W(I,`--st-theme-rail-fg2`,`rgba(242, 238, 230, 0.80)`),W(I,`--st-theme-rail-hover`,`rgba(255, 255, 255, 0.12)`),W(I,`--st-theme-rail-active-bg`,`rgba(255, 255, 255, 0.18)`),W(I,`--st-theme-rail-active-fg`,`#ffffff`),W(I,`--st-theme-rail-line`,`rgba(255, 255, 255, 0.16)`);else for(let e of[`--st-theme-rail-fg`,`--st-theme-rail-fg2`,`--st-theme-rail-hover`,`--st-theme-rail-active-bg`,`--st-theme-rail-active-fg`,`--st-theme-rail-line`])W(I,e,null)}if(!n&&(R||z)){let e=[R,z].filter(Boolean),t=(t,n)=>{for(let r of e)W(r,t,n)},n=null;if(r.bgColor){let e=r.bgImage?r.bgColor.a:Math.max(.84,r.bgColor.a);n=e>=.995?`rgb(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b})`:`rgba(${r.bgColor.r}, ${r.bgColor.g}, ${r.bgColor.b}, ${e.toFixed(2)})`}t(`--st-theme-rr-bg`,n),r.bgImage&&!s?(t(`--st-theme-rr-bg-image`,r.bgImage),t(`--st-theme-rr-bg-size`,r.bgSize||`cover`),t(`--st-theme-rr-bg-pos`,r.bgPos||`center`),t(`--st-theme-rr-bg-repeat`,r.bgRepeat||`no-repeat`)):(t(`--st-theme-rr-bg-image`,`none`),t(`--st-theme-rr-bg-size`,null),t(`--st-theme-rr-bg-pos`,null),t(`--st-theme-rr-bg-repeat`,null)),s&&r.bgImage?(t(`--st-theme-rr-horiz-bg-image`,r.bgImage),t(`--st-theme-rr-horiz-bg-size`,r.bgSize||`auto 100%`),t(`--st-theme-rr-horiz-bg-pos`,r.bgPos||`left center`),t(`--st-theme-rr-horiz-bg-repeat`,r.bgRepeat||`repeat-x`)):(t(`--st-theme-rr-horiz-bg-image`,null),t(`--st-theme-rr-horiz-bg-size`,null),t(`--st-theme-rr-horiz-bg-pos`,null),t(`--st-theme-rr-horiz-bg-repeat`,null)),t(`--st-theme-rr-blur`,r.blur||null);let i=r.borderColor||null;if(i&&a){let e=y1(i);(!e||e.a<.18||Math.abs(b1(e)-b1(a))<.12)&&(i=null)}if(i||(o===!0?i=`rgba(28, 36, 48, 0.22)`:o===!1&&(i=`rgba(255, 255, 255, 0.24)`)),t(`--st-theme-rr-border`,i),o===!0)t(`--st-theme-rr-shadow`,`0 4px 16px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)`),t(`--st-theme-rr-fg`,`rgba(34, 44, 60, 0.84)`),t(`--st-theme-rr-fg-strong`,`rgba(20, 28, 40, 0.96)`),t(`--st-theme-rr-hover`,`rgba(20, 32, 48, 0.09)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.68)`),t(`--st-theme-rr-active-fg`,`var(--rd-accent)`),t(`--st-theme-rr-line`,`rgba(28, 36, 48, 0.16)`);else if(o===!1)t(`--st-theme-rr-shadow`,`0 4px 18px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 255, 255, 0.10)`),t(`--st-theme-rr-fg`,`rgba(244, 240, 234, 0.88)`),t(`--st-theme-rr-fg-strong`,`rgba(255, 253, 250, 0.98)`),t(`--st-theme-rr-hover`,`rgba(255, 255, 255, 0.14)`),t(`--st-theme-rr-active-bg`,`rgba(255, 255, 255, 0.20)`),t(`--st-theme-rr-active-fg`,`#ffffff`),t(`--st-theme-rr-line`,`rgba(255, 255, 255, 0.18)`);else for(let e of[`--st-theme-rr-shadow`,`--st-theme-rr-fg`,`--st-theme-rr-fg-strong`,`--st-theme-rr-hover`,`--st-theme-rr-active-bg`,`--st-theme-rr-active-fg`,`--st-theme-rr-line`])t(e,null)}return{repColor:a,isLightSurface:o}}function d0(e){delete e.dataset.btuIconKind,delete e.dataset.btuIconFix,delete e.dataset.btuIconSize,delete e.dataset.btuIconMaskBg,e.style.removeProperty(`--btu-fallback-glyph`)}function f0(e=null){let t=document.getElementById(`top-settings-holder`);if(!t||!t.isConnected)return;let n=!!(I&&I.contains(t)),r=!!(z&&z.contains(t));if(!n&&!r)return;let i=n?s0():c0(),a=[...t.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`)].filter(d);if(a.length===0)return;let o=e?.repColor?`${e.repColor.r},${e.repColor.g},${e.repColor.b},${e.repColor.a}`:``,s=[];for(let e of a){let t=e.children.length>0||String(e.textContent||``).trim().length>0,r=`${e.className}|${+!!i}|${n?`r`:`rr`}|${o}|${+!!t}|${e.children.length}|${d_}`;f_.get(e)!==r&&s.push({icon:e,hasChildVisual:t,cacheKey:r})}if(s.length===0)return;for(let e of s)e0(e.icon,`btuIconFix`,null),e0(e.icon,`btuIconSize`,null),e0(e.icon,`btuIconMaskBg`,null);let c=[];for(let e of s){let{icon:t,hasChildVisual:n,cacheKey:r}=e,a,o,s;if(i||n){let e=i&&!n?E1(t):null;c.push({icon:t,hasChildVisual:n,cacheKey:r,lockedGlyph:e,skipRead:!0});continue}try{a=getComputedStyle(t),o=getComputedStyle(t,`::before`),s=getComputedStyle(t,`::after`)}catch{continue}let l=T1(o),u=T1(s),d=T1(a),f=l?t.getClientRects().length>0:!1;c.push({icon:t,hasChildVisual:n,cacheKey:r,skipRead:!1,beforeHasGraphic:l,afterHasGraphic:u,elHasGraphic:d,hasRects:f,elBgImage:a.backgroundImage,elMaskImage:a.maskImage||a.webkitMaskImage,beforeBgImage:o.backgroundImage,beforeMaskImage:o.maskImage||o.webkitMaskImage,beforeWidth:o.width,beforeHeight:o.height,beforeDisplay:o.display,beforeBgColor:o.backgroundColor,beforeContent:o.content,beforeColor:o.color,beforeFontSize:o.fontSize,afterBgImage:s.backgroundImage,afterMaskImage:s.maskImage||s.webkitMaskImage,afterContent:s.content,afterColor:s.color,afterFontSize:s.fontSize})}for(let t of c){let{icon:n,hasChildVisual:r,cacheKey:a}=t,o=``,s=null,c=null,l=null,u=null;if(i)r?o=`child`:(o=`glyph`,u=t.lockedGlyph,s=`restore-glyph`);else if(r)o=`child`;else if(t.beforeHasGraphic||t.afterHasGraphic||t.elHasGraphic){let e=[...S1(t.beforeBgImage),...S1(t.beforeMaskImage),...S1(t.afterBgImage),...S1(t.afterMaskImage),...S1(t.elBgImage),...S1(t.elMaskImage)],r=/data:|gradient\(/i.test(t.beforeBgImage||``)||/data:|gradient\(/i.test(t.beforeMaskImage||``)||/data:|gradient\(/i.test(t.afterBgImage||``)||/data:|gradient\(/i.test(t.elBgImage||``);if(e.length>0&&!r&&e.map(e=>C1(e)).every(e=>e===`error`))o=`glyph`,u=E1(n),s=`restore-glyph`;else if(o=`graphic`,t.beforeHasGraphic&&t.hasRects){let e=Number.parseFloat(t.beforeWidth),n=Number.parseFloat(t.beforeHeight);if((t.beforeDisplay===`inline`||Number.isFinite(e)&&e<4||Number.isFinite(n)&&n<4)&&(c=`fix`),t.beforeMaskImage&&t.beforeMaskImage!==`none`){let e=y1(t.beforeBgColor);(!e||e.a<.08)&&(l=`fix`)}}}else{o=`glyph`;let r=w1(t.beforeContent),i=w1(t.afterContent);if(r&&i)u=E1(n),s=`restore-glyph`;else{let n=y1(r?t.afterColor:t.beforeColor),i=Number.parseFloat(r?t.afterFontSize:t.beforeFontSize),a=!n||n.a<.08,o=Number.isFinite(i)&&i<6,c=!1;!a&&e?.repColor&&n&&Math.abs(b1(n)-b1(e.repColor))<.14&&(c=!0),(a||o||c)&&(s=`restore-color`)}}e0(n,`btuIconKind`,o),e0(n,`btuIconFix`,s),e0(n,`btuIconSize`,c),e0(n,`btuIconMaskBg`,l),W(n,`--btu-fallback-glyph`,u),f_.set(n,a)}}function p0({refreshPalette:e=!1}={}){(I||z)&&(e?ci():vr(),Sm(),f0(u0()))}var m0=!1,h0=null,g0=``,_0=!1;function v0({refreshPalette:e=!1}={}){e&&(m0=!0),a_||i_||(a_=window.setTimeout(()=>{a_=0,i_||(i_=requestAnimationFrame(()=>{i_=0;let e=m0;m0=!1,p0({refreshPalette:e})}))},p_))}function y0(){let e=document.getElementById(`custom-style`);e!==r_&&(Eg?.disconnect(),Eg=null,(r_=e instanceof HTMLElement?e:null)&&typeof MutationObserver==`function`&&(Eg=new MutationObserver(()=>{t0(),v0({refreshPalette:!0})})).observe(r_,{childList:!0,characterData:!0,subtree:!0}))}function b0(e){let t=e.target;t instanceof Element&&(t.id===`themes`||t.id===`customCSS`)&&(t0(),v0({refreshPalette:!0}),window.setTimeout(()=>{t0(),v0({refreshPalette:!0})},140))}function x0(e){return/^--(?:btu-|st-read-|st-rl-|st-rr-|vh$|dvh$|svh$|lvh$|app-height$|visual-viewport-|vv-|kb-|keyboard-|composer-|send-|input-|textarea-|safe-area-|luker-(?:kb|vv|vh|composer|keyboard))/i.test(e)}function S0(){let e=document.documentElement;return e?.classList?[...e.classList].filter(e=>!(e===`st-luker`||e===`st-modern-root`||/(?:^|[-_])(keyboard|kb|composing|typing|composer|focused)(?:$|[-_])/i.test(e))).sort().join(` `):``}function C0(){let e=document.documentElement?.style;if(!e||e.length===0)return``;let t=``;for(let n=0;n<e.length;n++){let r=e[n];x0(r)||(t+=`${r}:${e.getPropertyValue(r)};`)}return t}function w0(){if(T0(),document.addEventListener(`change`,b0,!0),typeof MutationObserver!=`function`)return;y0(),document.head&&(Tg=new MutationObserver(e=>{let t=!1;for(let n of e){for(let e of[...n.addedNodes,...n.removedNodes])if(u(e)&&!_r(e)&&(e.id===`custom-style`||e.id===`builtin-theme-style`||e.tagName===`STYLE`||e.tagName===`LINK`)){t=!0;break}if(t)break}t&&(t0(),y0(),v0({refreshPalette:!0}))})).observe(document.head,{childList:!0});let e=()=>{let e=document.body;return[e.dataset.shSkin||``,e.dataset.rdSkin||``,e.classList.contains(`no-blur`)?`1`:`0`,e.classList.contains(`st-shelf-open`)?`1`:`0`,e.classList.contains(`st-chrome-lock-visual`)?`1`:`0`].join(`|`)};o_=e();let t=S0(),n=C0();if((e_=new MutationObserver(r=>{let i=!1,a=!1;for(let o of r)if(o.target===document.documentElement){let e=S0(),r=C0();if(e!==t||r!==n){t=e,n=r,a=i=!0;break}}else if(o.target===document.body){let t=e();if(t!==o_){o_=t,a=i=!0;break}}i&&(t0(),v0({refreshPalette:a}))})).observe(document.documentElement,{attributes:!0,attributeFilter:[`style`,`class`]}),e_.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-sh-skin`,`data-rd-skin`]}),fr()){let e=document.getElementById(`chat`);e&&(t_=new MutationObserver(()=>{vr()})).observe(e,{attributes:!0,attributeFilter:[`data-card-app-hidden`]});let t=document.getElementById(`builtin-theme-style`);t&&(n_=new MutationObserver(()=>{t0(),v0({refreshPalette:!0})})).observe(t,{attributes:!0,attributeFilter:[`href`]})}}function T0(){document.removeEventListener(`change`,b0,!0),Tg?.disconnect(),Tg=null,Eg?.disconnect(),r_=Eg=null,e_?.disconnect(),e_=null,t_?.disconnect(),t_=null,n_?.disconnect(),n_=null,m0=!1,h0=null,g0=``,_0=!1,a_&&(clearTimeout(a_),a_=0),i_&&(cancelAnimationFrame(i_),i_=0)}function E0(e,t=null){if(!d(e)||e.hidden||e.classList.contains(`displayNone`)||e.style.display===`none`||e.style.visibility===`hidden`)return!0;try{let n=t?t.get(e):null;if(n||(n=getComputedStyle(e),t?.set(e,n)),n.display===`none`||n.visibility===`hidden`)return!0}catch{}return!1}function ev(e,t=null,n=null){if(!d(e))return!0;if(!d(t))return E0(e,n);let r=e;for(;d(r)&&r!==t;){if(E0(r,n))return!0;r=r.parentElement}return!1}function tv(e){if(!d(e))return!1;let t=String(e.id||``).toLowerCase();return t!==`tauritavern_extensions_menu_shortcuts`&&!!(t.startsWith(`tauritavern_`)||t.startsWith(`tt_shortcut_`)||t.startsWith(`tt-shortcut-`)||e.closest(`#tauritavern_extensions_menu_shortcuts`))}function nv(e,t){if(!d(e))return!0;let n=e.id||``;return t===`options`?!!lh.has(n):!!(fh.has(n)||e.closest(ph))}function rv(e,t=null){let n=`i, .fa-solid, .fa-regular, .fa-brands, .extensionsMenuExtensionButton`,r=[];e.matches(n)&&r.push(e);for(let i of e.querySelectorAll(n))d(i)&&!ev(i,e,t)&&r.push(i);for(let e of r){let t=[...e.classList].filter(e=>e.startsWith(`fa-`)||e===`fa`);if(t.length>0)return t.some(e=>e===`fa-solid`||e===`fa-regular`||e===`fa-brands`||e===`fa`)||t.unshift(`fa-solid`),t.join(` `)}return`fa-solid fa-puzzle-piece`}function iv(e,t=null){if(!d(e))return``;let n=``;for(let r of e.childNodes)if(r.nodeType===Node.TEXT_NODE)n+=r.nodeValue||``;else if(d(r)){if(sh.has(r.tagName)||E0(r,t))continue;n+=iv(r,t)}return n.replace(/\s+/g,` `).trim()}function av(e,t=null){return iv(e,t)||String(e.getAttribute(`title`)||e.getAttribute(`aria-label`)||``).trim()}function ov(e,t,n=null){let r=[...e.querySelectorAll(mh)];if(r.length===0)return{hasAny:!1,visible:[]};let i=new Set(r),a=[];for(let o of r){if(!d(o))continue;let r=o.parentElement,s=!1;for(;r&&r!==e;){if(i.has(r)){s=!0;break}r=r.parentElement}s||ev(o,t,n)||a.push(o)}return{hasAny:!0,visible:a}}function sv(){let e=new Map,t=[],n=new Set,r=new Map,i=(i,a,o)=>{if(!d(i)||n.has(i)||i.classList.contains(`extension_container`)||ev(i,o,r))return;let s=av(i,r);if(s){if(tv(i)){n.add(i);let t=i.id||s;e.has(t)||e.set(t,{key:t,label:s,icon:rv(i,r),targetEl:i})}else nv(i,a)||(n.add(i),t.push({key:i.id||`${a}:${s}:${t.length}`,label:s,icon:rv(i,r),targetEl:i}))}},a=document.getElementById(`extensionsMenu`);if(d(a))for(let e of[...a.children]){if(!d(e)||hh.has(e.tagName)||uh.has(e.id)||E0(e,r))continue;if(e.classList.contains(`extension_container`)||dh.has(e.id)){let{visible:t}=ov(e,a,r);for(let e of t)i(e,`wand`,a);for(let t of[...e.children])d(t)&&!hh.has(t.tagName)&&(t.classList.contains(`extension_container`)||dh.has(t.id)||t.matches(mh)||t.querySelector(mh)||E0(t,r)||i(t,`wand`,a));continue}if(e.matches(mh)){i(e,`wand`,a);continue}let{hasAny:t,visible:n}=ov(e,a,r);if(t)for(let e of n)i(e,`wand`,a);else i(e,`wand`,a)}let o=document.querySelector(`#options > .options-content`)||document.getElementById(`options`);if(d(o)){for(let e of[...o.children])if(d(e)&&!hh.has(e.tagName)&&!E0(e,r)){if(e.matches(`${mh}, .interactable`))i(e,`options`,o);else{let{visible:t}=ov(e,o,r);for(let e of t)i(e,`options`,o)}}}let s=[];if(h()){let t=new Set;for(let n of gh){if(n.available&&!n.available())continue;let r=e.get(n.id);t.add(n.id),s.push({key:n.id,label:r?.label||n.label,icon:r?.icon||n.icon,targetEl:r?.targetEl||null,fallback:n.fallback})}for(let[n,r]of e.entries())t.has(n)||s.push(r)}return{tt:s,community:t}}function cv(){let e=document.getElementById(`top-settings-holder`);if(!e)return[];let t=[];for(let n of e.querySelectorAll(`:scope > .drawer`)){let e=n.id||``;if(e&&ic.has(e))continue;let r=n.querySelector(`:scope > .drawer-toggle`);if(!d(r))continue;let i=r.querySelector(`.drawer-icon`),a=String(i?.getAttribute(`title`)||r.getAttribute(`title`)||i?.getAttribute(`aria-label`)||e||``).replace(/[\r\n].*$/,``).trim();if(!a)continue;let o=[...i?.classList??[]].filter(e=>e.startsWith(`fa-`)||e===`fa`).join(` `)||`fa-solid fa-puzzle-piece`;t.push({key:e||a,label:a,icon:o.includes(`fa-solid`)||o.includes(`fa-regular`)||o.includes(`fa-brands`)?o:`fa-solid ${o}`,toggleEl:r,iconEl:i||r})}return t}function lv(){let{tt:e,community:t}=sv(),n=cv();return{tt:e.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`tt`})),community:t.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`community`})),topbar:n.map(e=>({key:e.key,label:e.label,icon:e.icon,source:`topbar`}))}}function uv(e,t,n=``){if(e===`topbar`){let e=cv(),r=e.find(e=>e.key===t)||(n?e.find(e=>e.label===n):null);return r?(of(),yv(!1),hv(),window.setTimeout(()=>{d(r.iconEl)&&r.iconEl.isConnected?r.iconEl.click():d(r.toggleEl)&&r.toggleEl.isConnected&&r.toggleEl.click()},20),!0):!1}let{tt:r,community:i}=sv(),a=e===`tt`?r:i,o=a.find(e=>e.key===t)||(n?a.find(e=>e.label===n):null);return o?(of(),yv(!1),hv(),window.setTimeout(()=>{d(o.targetEl)&&o.targetEl.isConnected?o.targetEl.click():typeof o.fallback==`function`&&o.fallback().catch(e=>{f1(`执行快捷工具失败:`,o.label,e),globalThis.toastr?.error?.(`打开「${o.label}」失败：${e?.message??e}`)})},20),!0):!1}function dv(){if(!Sh)return;_0=!1;let{community:e}=sv();Sh.hidden=e.length===0,Sh.hidden&&Th===`community`&&hv()}function fv(){for(let e of Sg)clearTimeout(e);Sg=[]}function pv(){if(bg?.disconnect(),bg=null,xg.clear(),fv(),typeof MutationObserver!=`function`)return;let e=()=>{let e=document.getElementById(`extensionsMenu`),t=document.getElementById(`options`),n=[e,t].filter(e=>e instanceof HTMLElement);if(n.length>0){bg||(bg=new MutationObserver(()=>(!document.body.classList.contains(`st-shelf-open`)&&!Th?_0=!0:Cg||(Cg=requestAnimationFrame(()=>{Cg=0,!document.body.classList.contains(`st-shelf-open`)&&!Th?_0=!0:(dv(),Th&&bv(Th))})),void 0)));for(let e of n)xg.has(e)||(bg.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`style`,`class`,`hidden`]}),xg.add(e));dv()}return!!(e&&t)};if(!e())for(let t of[800,2e3,4e3]){let n=window.setTimeout(()=>{I&&(e(),dv())},t);Sg.push(n)}}async function mv(){if(fr()||eg)return;tg&&(clearTimeout(tg),tg=0),eg=!0;let e=!1;try{if(!(document.getElementById(`themes`)instanceof HTMLSelectElement)){let e=globalThis.__TAURITAVERN_PANEL_RUNTIME__,t=document.getElementById(`user-settings-block`),n=t?.dataset?.ttRuntimeSlotId;if(e&&t instanceof HTMLElement&&t.isConnected&&typeof n==`string`&&n)try{e.setVisible?.(n,!0),e.reconcile?.(),ng=n}catch(e){f1(`唤醒用户设置槽位失败:`,e)}}let t=null,n=null;try{let[e,r]=await Promise.all([a(()=>import(`/scripts/tauri/setting/setting-panel/settings-popup.js`),[],import.meta.url),a(()=>import(`/scripts/tauri/setting/setting-panel/popup-utils.js`),[],import.meta.url).catch(()=>null)]);if(typeof e?.openTauriTavernSettingsPopup!=`function`)throw Error(`未找到 TauriTavern 设置入口`);t=e.openTauriTavernSettingsPopup,typeof r?.runTaskOrPopup==`function`&&(n=r.runTaskOrPopup)}catch(t){let n=document.getElementById(`tauritavern_settings_button`);if(n instanceof HTMLElement&&n.isConnected){e=!0,ng=``,n.click();return}throw t}n?await n(()=>t()):await t()}finally{eg=!1,ng&&!e&&(tg=window.setTimeout(()=>{tg=0;let e=ng;if(ng=``,!e||eg)return;let t=document.getElementById(`user-settings-block`);if(t instanceof HTMLElement&&t.isConnected&&!(t.classList.contains(`openDrawer`)||t.classList.contains(`st-ws-hosted`))&&!document.querySelector(`dialog.tt-tauritavern-panel-popup[open]`))try{globalThis.__TAURITAVERN_PANEL_RUNTIME__?.setVisible?.(e,!1)}catch{}},600))}}function hv(){let e=!!Th;Th=null,Eh=[],L&&(L.classList.remove(`is-open`),L.setAttribute(`aria-hidden`,`true`),L.innerHTML=``),xh?.classList.remove(`is-active`),Sh?.classList.remove(`is-active`),e&&oy()}var G={hidden:!1,lastEl:null,lastScrollTop:0,dir:0,accum:0,suppressUntil:0};function gv(e,{suppressMs:t=0}={}){t>0&&(G.suppressUntil=Math.max(G.suppressUntil,performance.now()+t));let n=window.innerWidth<=768&&document.body.classList.contains(`st-shelf-open`)&&!I?.classList.contains(`is-mob-hub-open`)&&!Th,r=!!e&&n;G.hidden=r,I?.classList.toggle(`is-mob-rail-hidden`,r)}function _v(e=null,{suppressMs:t=180}={}){G.lastEl=e,G.lastScrollTop=Math.max(0,e?.scrollTop||0),G.dir=0,G.accum=0,gv(!1,{suppressMs:t})}function vv(e){if(!e||window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`))return;if(I?.classList.contains(`is-mob-hub-open`)||Th){G.hidden&&gv(!1);return}let t=Math.max(0,e.scrollTop||0),n=Math.max(0,(e.scrollHeight||0)-(e.clientHeight||0));if(e!==G.lastEl){G.lastEl=e,G.lastScrollTop=t,G.dir=0,G.accum=0;return}if(performance.now()<G.suppressUntil){G.lastScrollTop=t,G.dir=0,G.accum=0;return}let r=t-G.lastScrollTop;if(G.lastScrollTop=t,Math.abs(r)<.5)return;if(t<=12||n>60&&n-t<=18){G.dir=0,G.accum=0,G.hidden&&gv(!1);return}let i=r>0?1:-1;i!==G.dir&&(G.dir=i,G.accum=0),G.accum+=Math.abs(r),i>0?!G.hidden&&t>=28&&G.accum>=22&&(G.accum=0,gv(!0)):!(n-t<=6)&&G.hidden&&G.accum>=14&&(G.accum=0,gv(!1))}function yv(e){if(!I)return;let t=!!e,n=I.classList.contains(`is-mob-hub-open`)!==t;t&&(hv(),gv(!1),Cv()),I.classList.toggle(`is-mob-hub-open`,t),n&&oy(),t&&v0()}function bv(e){if(!L)return;let{tt:t,community:n}=sv(),r=e===`tt`?t:n;Eh=r,L.innerHTML=`
        <div class="st-rm-head">
            <span>${c(e===`tt`?`TauriTavern 工具`:`扩展快捷菜单`)}</span>
        </div>
        <div class="st-rm-list">
            ${r.length===0?`<div class="st-rm-empty">暂无可用项</div>`:r.map((e,t)=>`
                          <button type="button" class="st-rm-item" data-rm-idx="${t}" title="${c(e.label)}">
                              <i class="${c(e.icon)} fa-fw" aria-hidden="true"></i>
                              <span>${c(e.label)}</span>
                          </button>`).join(``)}
        </div>`,xv(e)}function xv(e){if(!L)return;let t=e===`tt`?xh:Sh,n=window.innerWidth||390,r=window.innerHeight||780,i=n<=768,a=t?t.getBoundingClientRect():null;L.style.removeProperty(`top`),L.style.removeProperty(`bottom`),L.style.removeProperty(`left`),L.style.removeProperty(`right`),L.style.removeProperty(`max-height`);let o=Math.min(260,n-16),s=i?Math.max(74,Math.round(r-(I?I.getBoundingClientRect().top:r-66)+8)):14,c=i?Math.min(Math.round(r*.64),420,Math.max(140,r-s-12)):Math.min(Math.round(r*.64),420,Math.max(140,r-24));L.style.maxHeight=`${c}px`;let l=L.getBoundingClientRect(),u=Math.max(184,Math.min(o,Math.ceil(l.width||216))),d=Math.min(c,Math.ceil(l.height||220));if(i){if(L.style.bottom=`${s}px`,a&&(a.width>0||a.height>0)){let e=a.left+a.width/2-u/2,t=Math.max(8,Math.min(n-u-8,Math.round(e)));L.style.left=`${t}px`}else L.style.right=`8px`}else{let e=parseFloat(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`))||64,t=Math.max(8,Math.min(n-u-8,Math.round(e+8)));if(L.style.left=`${t}px`,a&&(a.width>0||a.height>0)){let e=Math.max(12,r-d-12),t=Math.round(r-a.bottom),n=Math.max(12,Math.min(e,t));L.style.bottom=`${n}px`}else L.style.bottom=`14px`}}function Sv(e){Th===e?hv():(yv(!1),gv(!1),Th=e,oy(),L?.classList.add(`is-open`),L?.setAttribute(`aria-hidden`,`false`),bv(e))}function Cv(){let e=document.getElementById(`top-settings-holder`);if(e)for(let t of e.querySelectorAll(`:scope > .drawer`)){let e=t.querySelector(`:scope > .drawer-toggle`);if(!d(e))continue;if(rh[t.id]){e.dataset.btuLabel=rh[t.id],e.dataset.btuLabelFull=ih[t.id]||rh[t.id];continue}let n=e.querySelector(`.drawer-icon`),r=String(n?.getAttribute(`title`)||e.getAttribute(`title`)||n?.getAttribute(`aria-label`)||t.id||`插件`).replace(/[\r\n].*$/,``).trim();e.dataset.btuLabel=r?r.slice(0,5):`插件`,e.dataset.btuLabelFull=r?r.slice(0,22):`扩展插件`}}function wv(e=N()){I&&(I.dataset.mobHubLayout=e.mobHubLayout===`list`?`list`:`grid`)}function Tv(e){let t=e.target;l(t)&&(ug&&!B?.contains(t)&&!lg?.contains(t)&&(ty(),u1=performance.now()+360),Th&&(L?.contains(t)||xh?.contains(t)||Sh?.contains(t)||hv()),I?.classList.contains(`is-mob-hub-open`)&&(I.contains(t)||yv(!1)))}function Ev(e){let t=e.querySelector(`:scope > .drawer-toggle`),n=t?.querySelector(`.drawer-icon`),r=ic.has(e.id),i=vt.get(e.id),a=i?.shortLabel||t?.dataset?.btuLabelFull||t?.dataset?.btuLabel||String(n?.getAttribute(`title`)||t?.getAttribute(`title`)||`扩展插件`).trim().slice(0,14)||`扩展插件`,o=i?.icon||`fa-solid fa-puzzle-piece`;if(!r&&n){let e=[...n.classList].filter(e=>e.startsWith(`fa`)&&e!==`drawer-icon`&&e!==`openIcon`&&e!==`closedIcon`&&e!==`redOverlayGlow`);e.length>0&&(o=e.join(` `))}return{isCore:r,label:a,iconClass:o}}function ey(e=N()){let t=xt(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?St(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=new Map;t.forEach((e,t)=>a.set(e,(t+1)*10));let o=0,s=[];if(sg){let e=a.get(`favorites`)??10,t=i&&r.has(`favorites`);sg.style.setProperty(`--btu-read-order`,String(e)),sg.classList.toggle(`st-btu-folded`,t),sg.classList.remove(`is-visual-last`),i&&!t&&s.push({el:sg,order:e}),t&&(o+=1)}if(cg){let e=a.get(`st-ui-settings`)??70,t=r.has(`st-ui-settings`);cg.style.setProperty(`--btu-read-order`,String(e)),cg.classList.toggle(`st-btu-folded`,t),cg.classList.remove(`is-visual-last`),t||s.push({el:cg,order:e}),t&&(o+=1)}let c=document.getElementById(`top-settings-holder`),l=0;if(c){for(let e of c.querySelectorAll(`:scope > .drawer`))if(d(e)){if(e.classList.remove(`is-visual-last`),ic.has(e.id)){let t=a.get(e.id)??200,n=r.has(e.id);e.style.setProperty(`--btu-read-order`,String(t)),e.classList.toggle(`st-btu-folded`,n),e.classList.remove(`st-btu-3p`),n||s.push({el:e,order:t}),n&&(o+=1)}else{l+=1;let t=500+l*10,r=n;e.style.setProperty(`--btu-read-order`,String(t)),e.classList.add(`st-btu-3p`),e.classList.toggle(`st-btu-folded`,r),r||s.push({el:e,order:t}),r&&(o+=1)}}}s.length>0&&(s.sort((e,t)=>e.order-t.order),s[s.length-1].el.classList.add(`is-visual-last`)),lg&&(lg.hidden=!(V||o>0)),ug&&ry()}function ty(){ug=!1,dg=[],B&&(B.classList.remove(`is-open`),B.setAttribute(`aria-hidden`,`true`),B.innerHTML=``),lg?.classList.remove(`is-active`),z?.classList.remove(`is-more-open`),c2()}function ny(){if(!B||!lg)return;let e=window.innerWidth||390,t=window.innerHeight||780,n=e<=768,r=lg.getBoundingClientRect(),i=V?z?.querySelector(`.st-rr-panel`)?.getBoundingClientRect():null;B.style.removeProperty(`top`),B.style.removeProperty(`bottom`),B.style.removeProperty(`left`),B.style.removeProperty(`right`),B.style.removeProperty(`max-height`);let a=n?Math.min(e-16,380):Math.min(348,e-16),o=Math.min(Math.round(t*.72),520,Math.max(160,t-20));B.style.width=`${a}px`,B.style.maxHeight=`${o}px`;let s=Math.min(o,Math.ceil(B.getBoundingClientRect().height||260));if(V){let c=Math.max(8,Math.round((i?.bottom||r.bottom)+6)),l=Math.max(140,t-c-10),u=Math.min(o,l),d=Math.max(8,Math.min(t-Math.min(s,u)-10,c)),f;B.style.top=`${d}px`,B.style.maxHeight=`${u}px`,f=n?Math.max(8,Math.round((e-a)/2)):r.left+a<=e-12?Math.max(10,Math.round(r.left)):Math.max(10,Math.min(e-a-10,Math.round(r.right-a))),B.style.left=`${f}px`;return}let c=r.left>e/2?Math.round(r.left-a-8):Math.round(r.right+8);(c<8||c+a>e-8)&&(c=Math.max(8,Math.min(e-a-8,Math.round(r.right-a)))),B.style.left=`${c}px`;let l=r.top>t*.52?Math.round(r.bottom-s):Math.round(r.top),u=Math.max(10,Math.min(t-s-12,l));B.style.top=`${u}px`}function ry(){if(!B)return;let e=N(),t=xt(e.readSetOrder),n=e.readSetFoldEnabled!==!1,r=new Set(n?St(e.readSetFolded):[]),i=e.showWorkspaceFavorites!==!1,a=lf(),o=[],s=[];for(let e of t){if(e===`favorites`&&!i)continue;let t=vt.get(e);if(!t)continue;let n=r.has(e),c=e===`favorites`&&a===`st-ws-favorites`||e===`WI-SP-button`&&(a===`worldinfo`||a===`WI-SP-button`)||e===a,l={kind:`core`,id:e,label:t.shortLabel,fullLabel:t.label,icon:t.icon,isActive:c,isFolded:n};n?s.push(l):o.push(l)}let l=[],u=document.getElementById(`top-settings-holder`);if(u)for(let e of u.querySelectorAll(`:scope > .drawer`)){if(!d(e)||ic.has(e.id))continue;let t=Ev(e);l.push({kind:`3p`,drawer:e,label:t.label,fullLabel:t.label,icon:t.iconClass,isActive:!!e.querySelector(`:scope > .drawer-content.openDrawer`),isFolded:n})}dg=[...o,...s,...l];let f=(e,t)=>`
        <button type="button" class="st-rmore-tile${e.isActive?` is-active`:``}${e.isFolded?` is-folded`:``}" data-rmore-idx="${t}" title="${c(e.fullLabel)}">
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
               </div>`:``;B.innerHTML=`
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
        </div>`,ny()}function iy(){ug?ty():(sy(),ug=!0,s2(),lg?.classList.add(`is-active`),z?.classList.add(`is-more-open`),B?.classList.add(`is-open`),B?.setAttribute(`aria-hidden`,`false`),ry())}function ay(e=mc()){let t=N().showWorkspaceFavorites!==!1;if(vh){vh.hidden=!t;let n=vh.querySelector(`.st-rail-fav-cnt`);n&&(n.textContent=e>0?String(e):``,n.hidden=e<=0)}sg&&(sg.hidden=!t)}function oy(e=lf()){let t=document.body.classList.contains(`st-shelf-open`),n=!!I?.classList.contains(`is-mob-hub-open`),r=!!(Th||n);if(yh&&yh.classList.toggle(`is-active`,t&&!e&&!r),vh&&vh.classList.toggle(`is-active`,e===`st-ws-favorites`&&!r),sg&&sg.classList.toggle(`is-active`,e===rc),Ch&&Ch.classList.toggle(`is-active`,e===`st-ui-settings`&&!r),cg&&cg.classList.toggle(`is-active`,e===`st-ui-settings`),bh){let t=!!(e&&e!==`st-ui-settings`);bh.classList.toggle(`has-active-mod`,t),bh.classList.toggle(`is-active`,n||t&&!Th)}xh?.classList.toggle(`is-active`,Th===`tt`),Sh?.classList.toggle(`is-active`,Th===`community`),gv(!1);let i=document.getElementById(`top-settings-holder`);if(i){for(let t of i.querySelectorAll(`:scope > .drawer`)){if(!ic.has(t.id))continue;let n=t.querySelector(`:scope > .drawer-toggle .drawer-icon`);if(!n)continue;let r=t.id===`WI-SP-button`&&(e===`worldinfo`||e===`WI-SP-button`)||t.id===e;n.classList.toggle(`openIcon`,r),n.classList.toggle(`closedIcon`,!r)}v0()}}function sy(){let e=document.getElementById(`top-settings-holder`);if(!e)return!1;let t=!1;for(let n of e.querySelectorAll(`:scope > .drawer`)){if(ic.has(n.id))continue;let e=n.querySelector(`:scope > .drawer-content.openDrawer`);d(e)&&(e.classList.remove(`openDrawer`),e.classList.add(`closedDrawer`),e.style.removeProperty(`display`),t=!0);let r=n.querySelector(`:scope > .drawer-toggle .drawer-icon.openIcon`);r&&(r.classList.remove(`openIcon`),r.classList.add(`closedIcon`))}return t}function cy(){of()}function ly(e){if(!d(e)||!e.isConnected)return!1;try{let t=getComputedStyle(e);if(t.display===`none`||t.visibility===`hidden`)return!1;let n=e.getBoundingClientRect();return n.width>0&&n.height>0}catch{return!1}}function uy(e){for(let t of e.querySelectorAll(`button[aria-label*="close" i], button[aria-label*="关闭"], [title*="关闭"], [title*="close" i], [data-action="close"], [data-dismiss="modal"], .modal-close, .popup-close, .dialog-close, .close-btn, .close-button, button[class*="close" i]`))if(d(t)&&ly(t))return t;for(let t of e.querySelectorAll(`.fa-xmark, .fa-times, .fa-close`)){let n=t.closest(`button, [role="button"], .menu_button, span, div`);if(d(n)&&n!==e&&ly(n)){let e=n.getBoundingClientRect();if(e.width<=64&&e.height<=64)return n}}return null}function dy(e){if(!d(e)||typeof MutationObserver!=`function`)return;ch.get(e)?.disconnect();let t=new MutationObserver(()=>{e.isConnected?(e.style.display===`none`&&e.style.removeProperty(`display`),t.disconnect(),ch.delete(e)):(t.disconnect(),ch.delete(e))});t.observe(e,{attributes:!0,attributeFilter:[`class`]}),ch.set(e,t)}var fy=[[`dialogue_popup`,`dialogue_popup_cancel`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`logprobsViewer`,`logprobsViewerClose`]],py=[`shadow_popup`,`shadow_select_chat_popup`,`shadow_character_popup`,`options`,`extensionsMenu`,`character_context_menu`],my=new Set([...fy.map(([e])=>e),...py]);function hy(e){return d(e)?`${e.id?`${e.id}:`:``}${String(e.textContent||``).trim().slice(0,64)}`:``}function gy(){let e=window.innerWidth||1,t=window.innerHeight||1,n=[document.body,document.getElementById(`sheld`)].filter(Boolean),r=[];for(let i of n)for(let n of[...i.children]){if(!d(n)||sh.has(n.tagName)||ah.has(n.id)||oh.has(n.id)||gr(n)||n.dataset.btuFloatManaged===`1`)continue;let i;try{i=getComputedStyle(n)}catch{continue}if(i.display===`none`||i.visibility===`hidden`||i.pointerEvents===`none`)continue;let a=n.getBoundingClientRect();if(a.width<20||a.height<20)continue;let o=a.width>=e*.72&&a.height>=t*.72;if(!(i.position===`fixed`||i.position===`absolute`&&o))continue;let s=`${n.id||``} ${typeof n.className==`string`?n.className:``}`,c=n.getAttribute(`role`)===`dialog`||n.getAttribute(`aria-modal`)===`true`||/(modal|backdrop|overlay|popup|dialog|mask|lightbox|settings[-_]?panel|drawer)/i.test(s)&&a.width>=200&&a.height>=150;(o||c)&&r.push({el:n,coversViewport:o})}return r}function _y(){let e=new Map;for(let t of document.querySelectorAll(`dialog[open]`))d(t)&&!ah.has(t.id)&&e.set(t,hy(t));for(let t of my){let n=document.getElementById(t);d(n)&&ly(n)&&e.set(n,hy(n))}for(let t of document.querySelectorAll(`#movingDivs .floating_panel_close`)){if(!d(t)||!ly(t))continue;let n=t.closest(`#movingDivs > *`)||t;d(n)&&!e.has(n)&&e.set(n,hy(n))}for(let{el:t}of gy())e.has(t)||e.set(t,hy(t));return e}function vy({onlySnapshots:e=null}={}){let t=e instanceof Map,n=t?null:_y(),r=n=>t?!d(n)||!e.has(n)?!1:!my.has(n.id)||e.get(n)===hy(n):!0;yv(!1),hv(),sy();for(let e of[...document.querySelectorAll(`dialog[open]`)])if(!(ah.has(e.id)||gr(e)||!r(e)))try{let t=e.querySelector(`.popup-button-close, .popup-button-cancel`);d(t)&&ly(t)?t.click():typeof e.close==`function`&&e.close()}catch{}for(let[e,t]of fy){let n=document.getElementById(e);if(n&&ly(n)&&r(n)){let e=document.getElementById(t);if(d(e)&&ly(e))try{e.click()}catch{}}}for(let e of py){let t=document.getElementById(e);t&&ly(t)&&r(t)&&(t.style.display=`none`)}for(let e of[...document.querySelectorAll(`#movingDivs .floating_panel_close`)]){if(!d(e)||!ly(e))continue;let t=e.closest(`#movingDivs > *`)||e;if(!gr(t)&&r(t))try{e.click()}catch{}}let i=gy().filter(({el:e})=>r(e));if(i.length>0)try{document.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}for(let{el:e,coversViewport:t}of i){if(!ly(e))continue;let n=uy(e);if(n)try{n.click()}catch{}if(ly(e))try{e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,code:`Escape`,keyCode:27,bubbles:!0,cancelable:!0}))}catch{}if(ly(e)&&t)try{e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}))}catch{}ly(e)&&(e.classList.remove(`open`,`is-open`,`show`,`active`,`visible`,`modal-open`),ly(e)&&(e.style.display=`none`,dy(e)))}let a=t&&([...document.querySelectorAll(`dialog[open]`)].some(t=>!ah.has(t.id)&&!e.has(t))||fy.some(([e])=>{let t=document.getElementById(e);return t&&ly(t)&&!r(t)})),o=document.body.classList.contains(`st-luker-cardapp`)||!!document.querySelector(`.wb-scrim, .wb-win`);if(!a&&!o){document.body.classList.remove(`modal-open`,`no-scroll`,`overflow-hidden`),document.body.style.overflow===`hidden`&&document.body.style.removeProperty(`overflow`),document.documentElement.style.overflow===`hidden`&&document.documentElement.style.removeProperty(`overflow`);let e=document.getElementById(`sheld`);e instanceof HTMLElement&&(e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.style.pointerEvents===`none`&&e.style.removeProperty(`pointer-events`))}if(n){for(let e of[...n.keys()])my.has(e.id)&&!ly(e)&&n.delete(e);return n}return null}function yy(){return ug?(ty(),!0):Th?(hv(),!0):I?.classList.contains(`is-mob-hub-open`)?(yv(!1),!0):!1}function by(e=N(),t=window.innerWidth||390){let n=t>768,r=n?e.pcReadLayoutMode===`single`?`single`:`dual`:e.mobReadLayoutMode===`dual`?`dual`:`single`,i=n?e.pcReadAutoHide!==!1:e.mobReadAutoHide!==!1,a=n?e.pcReadScrollUpReveal!==!1:e.mobReadScrollUpReveal!==!1,o=n?e.pcReadIdleHideSec:e.mobReadIdleHideSec,s=Number.isFinite(Number(o))?Math.max(0,Math.round(Number(o))):5;return{isPcViewport:n,isSingle:r===`single`,pos:`reader`,autoHide:i,scrollUpReveal:a,idleHideSec:s}}function xy(e=N(),{compact:t=!1,isPcViewport:n=!1}={}){let r=by(e,n?1024:390),i=[e.readSetFoldEnabled===!1?`0`:`1`,e.showWorkspaceFavorites===!1?`0`:`1`,(e.readSetOrder||[]).join(`,`),(e.readSetFolded||[]).join(`,`)].join(`/`);return r.isSingle?[n?`pc-single`:`mob-single`,r.pos,r.autoHide?`1`:`0`,r.scrollUpReveal?`1`:`0`,String(r.idleHideSec),e.readBlankTapMode||`single`,e.readExitTwoStep===!1?`0`:`1`,i].join(`|`):t?n?[`pc-edge`,e.mobReadTabSide,e.mobReadTabOffset,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`):[`mob`,e.mobReadTabSide,e.mobReadTabOffset,e.mobReadNavDir,e.mobReadNavV,e.mobReadNavH,e.mobReadSetDir,e.mobReadSetV,e.mobReadSetH,i].join(`|`):[`pc`,e.pcReadNavDir,e.pcReadNavV,e.pcReadNavH,e.pcReadSetDir,e.pcReadSetV,e.pcReadSetH,i].join(`|`)}function Sy(e,t,n){let r=`${e}x${t}|${n?`single`:U?`edge`:`dual`}`;if(h0&&g0===r)return h0;let i=0,a=0;if(R)try{let e=getComputedStyle(R);i=Math.max(0,Number.parseFloat(e.scrollMarginTop)||0),a=Math.max(0,Number.parseFloat(e.scrollMarginBottom)||0),h0={topInset:i,bottomInset:a},g0=r}catch{}return{topInset:i,bottomInset:a}}function Cy(e,t){let n=e&&e.width>=120?e.left:Math.round(t*.2),r=e&&e.width>=120?e.right:Math.round(t*.8),i=Math.max(120,r-n),a=document.getElementById(`send_form`)?.getBoundingClientRect?.(),o=a&&a.width>=Math.max(200,i*.6)&&a.left>=n-2&&a.right<=r+2;return{sheldLeft:n,sheldRight:r,barLeft:o?a.left:n,barRight:o?a.right:r}}function wy(e=null){let t;if(e)t=e;else{let e=Math.max(260,window.innerWidth||document.documentElement.clientWidth||390),n=Math.max(320,window.innerHeight||document.documentElement.clientHeight||780),{topInset:r,bottomInset:i}=Sy(e,n,V),a=document.getElementById(`form_sheld`)?.getBoundingClientRect(),o=a&&a.height>0&&a.top>120?a.top:n-i,{sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}=Cy(document.getElementById(`sheld`)?.getBoundingClientRect(),e);t={width:e,height:n,topInset:r,bottomInset:i,formTop:o,sheldLeft:s,sheldRight:c,barLeft:l,barRight:u}}let n=document.getElementById(`top-settings-holder`),r=n?[...n.querySelectorAll(`:scope > .drawer`)].filter(e=>!e.classList.contains(`st-btu-folded`)).length:6,i=(sg&&!sg.hidden&&!sg.classList.contains(`st-btu-folded`)?1:0)+(cg&&!cg.classList.contains(`st-btu-folded`)?1:0)+(lg&&!lg.hidden?1:0),a=Math.max(3,r+i),o=R?.querySelectorAll(`.st-rl-btn`).length||5,s=U?o:Math.max(3,o-1);return{viewport:t,measures:{navCount:s,setCount:a,usePcBars:t.width>768}}}function Ty(){if(R){delete R.dataset.dir,delete R.dataset.edgeSide;for(let e of[`--st-rl-left`,`--st-rl-right`,`--st-rl-top`,`--st-rl-bottom`,`--st-rl-max-w`,`--st-rl-max-h`])R.style.removeProperty(e)}if(z){delete z.dataset.dir,delete z.dataset.singlePos;for(let e of[`--st-rr-left`,`--st-rr-right`,`--st-rr-top`,`--st-rr-bottom`,`--st-rr-max-w`,`--st-rr-max-h`])z.style.removeProperty(e)}}function Ey(e,t,n,{isEar:r=!1,vw:i=window.innerWidth,vh:a=window.innerHeight,anchorRightVertical:o=!0}={}){if(!e||!n)return;if(r){let r=n.side===`right`,i=n.side===`bottom`,o=Math.max(0,Math.round(a-(n.y+n.h)));W(e,`--${t}-left`,r?`auto`:`${n.x}px`),W(e,`--${t}-right`,r?`0px`:`auto`),W(e,`--${t}-top`,i?`auto`:`${n.y}px`),W(e,`--${t}-bottom`,i?`${o}px`:`auto`);return}let s=n.dir===`horizontal`&&n.hAlign===`right`||o&&n.dir===`vertical`&&n.hAlign===`right`,c=n.v===`bottom`,l=Math.max(8,Math.round(i-(n.x+n.w))),u=Math.max(10,Math.round(a-(n.y+n.h)));W(e,`--${t}-left`,s?`auto`:`${n.x}px`),W(e,`--${t}-right`,s?`${l}px`:`auto`),W(e,`--${t}-top`,c?`auto`:`${n.y}px`),W(e,`--${t}-bottom`,c?`${u}px`:`auto`),W(e,`--${t}-max-w`,`${n.maxW}px`),W(e,`--${t}-max-h`,`${n.maxH}px`)}function e2(){if(!ag&&!og)return;let e=m(),t=`角色详情`,n=``,r=`fa-regular fa-id-card`;if(e?.groupId&&Array.isArray(e.groups)){let i=e.groups.find(t=>String(t?.id)===String(e.groupId));t=i?.name||`群聊`,i?.avatar_url&&(n=i.avatar_url),r=`fa-solid fa-users`}else if(e?.characterId!==void 0&&e?.characters?.[e.characterId]){let i=e.characters[e.characterId];t=i?.name||`角色详情`,n=b(i),r=`fa-regular fa-id-card`}else t=`临时聊天`,r=`fa-regular fa-comment-dots`;let i=ag?.closest(`.st-rr-char-chip`)||og?.closest(`.st-rr-char-chip`);if(i&&(i.title=`${t} · 角色详情与存档`,i.setAttribute(`aria-label`,`${t} 详情`)),ag){if(n)ag.dataset.src!==n&&(ag.dataset.src=n,ag.src=n),ag.hidden=!1,og&&(og.hidden=!0);else if(ag.hidden=!0,delete ag.dataset.src,ag.removeAttribute(`src`),og){og.hidden=!1;let e=og.querySelector(`i`);e&&(e.className=r)}}}function t2(e){if(!R||!z)return;let{width:t,height:n,topInset:r,formTop:i,sheldLeft:a,sheldRight:o}=e,s=Number.isFinite(e.barLeft)?e.barLeft:a,c=Number.isFinite(e.barRight)?e.barRight:o,l=t<=768,u=l?Math.max(0,r):0,d=Math.max(0,Math.round(n-i));delete R.dataset.dir,delete R.dataset.edgeSide,delete z.dataset.dir,z.dataset.singlePos=`reader`;let f=8;if(l)z.dataset.aligned=`full`,z.style.setProperty(`--st-rr-left`,`0px`),z.style.setProperty(`--st-rr-right`,`0px`),z.style.setProperty(`--st-rr-top`,`0px`),z.style.setProperty(`--st-rr-width`,`100%`),z.style.setProperty(`--st-rr-max-w`,`100vw`),z.style.setProperty(`--st-rr-max-h`,`${56+u}px`);else{f=Math.max(8,Math.round(s)+8);let e=Math.max(280,Math.min(t-f-8,Math.round(c-s)-16));z.dataset.aligned=`sheld`,z.style.setProperty(`--st-rr-left`,`${f}px`),z.style.setProperty(`--st-rr-right`,`auto`),z.style.setProperty(`--st-rr-top`,`8px`),z.style.setProperty(`--st-rr-width`,`auto`),z.style.setProperty(`--st-rr-max-w`,`${e}px`),z.style.setProperty(`--st-rr-max-h`,`62px`)}z.style.setProperty(`--st-rr-bottom`,`auto`);let p=l?7:f+8,m=l?u+7:14;if(R.style.setProperty(`--st-rl-left`,`${p}px`),R.style.setProperty(`--st-rl-right`,`auto`),R.style.setProperty(`--st-rl-top`,`${m}px`),R.style.setProperty(`--st-rl-bottom`,`auto`),rg){let e=t-o;!l&&e>=54?(rg.style.setProperty(`--st-rj-left`,`${Math.round(o+10)}px`),rg.style.setProperty(`--st-rj-right`,`auto`),rg.dataset.side=`outer`):(rg.style.setProperty(`--st-rj-left`,`auto`),rg.style.setProperty(`--st-rj-right`,`10px`),rg.dataset.side=`inner`),rg.style.setProperty(`--st-rj-bottom`,`${d+10}px`)}}function n2(e=N(),t=null){if(!R||!z){Ty();return}let{viewport:n,measures:r}=wy(t);if(V){t2(n),ug&&ny();return}if(delete z.dataset.singlePos,!U){let t=rn(e,n,r);delete R.dataset.edgeSide,R.dataset.dir=t.nav.dir,z.dataset.dir=t.set.dir,Ey(R,`st-rl`,t.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),Ey(z,`st-rr`,t.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!1}),W(R,`--st-read-left-x`,`${t.nav.x}px`),W(z,`--st-read-right-x`,`${t.set.x}px`),ug&&ny();return}let i=nn(e,n,r);R.dataset.edgeSide=i.ear.side,i1?(delete R.dataset.dir,Ey(R,`st-rl`,i.ear,{isEar:!0,vw:n.width,vh:n.height})):(R.dataset.dir=i.nav.dir,Ey(R,`st-rl`,i.nav,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0})),z.dataset.dir=i.set.dir,Ey(z,`st-rr`,i.set,{isEar:!1,vw:n.width,vh:n.height,anchorRightVertical:!0}),ug&&ny()}function r2(){clearTimeout(s1),R?.classList.remove(`is-idle`),(V&&H||U&&i1)&&(s1=window.setTimeout(()=>{(V&&H||U&&i1)&&R?.classList.add(`is-idle`)},2400))}function i2(){if(!rg)return;let e=V&&!H;rg.classList.toggle(`is-show`,e)}function a2(){e1&&(clearTimeout(e1),e1=0),t1&&n1&&t1.removeEventListener(`animationend`,n1),n1=t1=null,z&&(z.classList.remove(`is-expanding`),z.style.removeProperty(`--st-rr-anim-w`),z.style.removeProperty(`--st-rr-dock-w`))}function o2(){if(!V||H||!z||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches)return;let e=z.querySelector(`.st-rr-panel`),t=z.querySelector(`.st-rr-dock-row`);if(!e||!t||z.querySelector(`.drawer-content.openDrawer`))return;a2();let n=Math.ceil(e.getBoundingClientRect().width),r=Math.ceil(t.getBoundingClientRect().width);n<=48||r<=44||(z.style.setProperty(`--st-rr-anim-w`,`${n}px`),z.style.setProperty(`--st-rr-dock-w`,`${r}px`),e.offsetWidth,z.classList.add(`is-expanding`),t1=e,n1=t=>{t&&t.target!==e||a2()},e.addEventListener(`animationend`,n1),e1=window.setTimeout(a2,340))}function s2(){b_&&(clearTimeout(b_),b_=0)}function c2(){if(s2(),!V||H||v_<=0||x_||ug)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||z?.querySelector(`.drawer-content.openDrawer`)||(b_=window.setTimeout(()=>{if(b_=0,!V||H||v_<=0||x_||ug)return;let e=document.body.classList;e.contains(`st-shelf-open`)||e.contains(`st-ws-open`)||e.contains(`st-modal-open`)||z?.querySelector(`.drawer-content.openDrawer`)||d2(!0)},v_*1e3))}function l2(){if(!V||H||v_<=0)return;let e=performance.now();e-S_<250||(S_=e,c2())}function u2(e=null,t=!1){if(R&&z){if(t)n2(void 0,e);else if(document.body.classList.toggle(`st-read-single-mode`,V),document.body.classList.toggle(`st-read-edge-mode`,!V&&U),V){let t=!g_&&v_<=0&&!H,n=g_||v_>0;document.body.classList.remove(`st-read-edge-collapsed`),document.body.classList.toggle(`st-read-single-collapsed`,H),document.body.classList.toggle(`st-read-top-pinned`,t),document.body.classList.toggle(`st-read-top-overlay`,n),R.classList.toggle(`is-collapsed`,H),R.classList.remove(`is-guided`),z.classList.toggle(`is-collapsed`,H),H?(a2(),ty(),s2()):c2(),e2(),n2(N(),e),i2(),r2(),H||(Sm(),v0())}else s2(),a2(),i2(),document.body.classList.remove(`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`),U?(P(document.body,`st-read-edge-collapsed`,i1),P(R,`is-collapsed`,i1),P(z,`is-collapsed`,i1),i1&&ty(),n2(void 0,e),r2(),i1||(Sm(),v0())):(clearTimeout(s1),P(document.body,`st-read-edge-collapsed`,!1),R.classList.remove(`is-collapsed`,`is-idle`,`is-guided`),z.classList.remove(`is-collapsed`),n2(void 0,e),l1===`mob`&&_2(!1),Sm())}}function d2(e){if(!V)return;let t=!!e;H!==t&&(y_=performance.now(),E_=T_=0,H=t,u2(),t||o2())}function f2(e){V?d2(e):U&&(i1=!!e,u2())}function p2(){if(!C_)return;let e=C_.scrollTop,t=e-w_;if(w_=e,!V||ug||!g_&&!__)return;let n=document.body.classList;n.contains(`st-shelf-open`)||n.contains(`st-ws-open`)||n.contains(`st-modal-open`)||(performance.now()-y_<360?E_=T_=0:t>0?(E_=0,g_&&!H&&(T_+=t)>=44&&e>20&&(T_=0,d2(!0))):t<0&&(T_=0,__&&H&&(E_+=-t)>=48&&(E_=0,d2(!1))))}function m2(e){if(!C_||!V||!__||!H||e.touches?.length!==1){r1.active=!1;return}let t=e.touches[0];r1.active=!0,r1.startX=t.clientX,r1.startY=t.clientY;let n=Math.max(0,C_.scrollHeight-C_.clientHeight);r1.startAtBottom=n<=8||C_.scrollTop>=n-10,r1.startAtTop=C_.scrollTop<=6}function h2(e){if(!r1.active||(r1.active=!1,!V||!__||!H||ug)||performance.now()-y_<360)return;let t=document.body.classList;if(t.contains(`st-shelf-open`)||t.contains(`st-ws-open`)||t.contains(`st-modal-open`))return;let n=e.changedTouches?.[0];if(!n)return;let r=n.clientX-r1.startX,i=n.clientY-r1.startY;Math.abs(i)<52||Math.abs(i)<Math.abs(r)*1.4||(i<-52&&r1.startAtBottom||i>52&&r1.startAtTop)&&d2(!1)}function g2(){let e=document.getElementById(`chat`);e!==C_&&(C_?.removeEventListener(`scroll`,p2),C_?.removeEventListener(`touchstart`,m2),C_?.removeEventListener(`touchend`,h2),C_=e instanceof HTMLElement?e:null)&&(w_=C_.scrollTop,E_=T_=0,C_.addEventListener(`scroll`,p2,{passive:!0}),C_.addEventListener(`touchstart`,m2,{passive:!0}),C_.addEventListener(`touchend`,h2,{passive:!0}))}function _2(e=!0){clearTimeout(c1);let t=l1||(U?`mob`:`pc`);if(l1=null,fg&&fg.classList.remove(`is-show`),R?.classList.remove(`is-guided`),e)try{localStorage.setItem(t===`mob`?Em:th,`1`)}catch{}}function v2(){if(!fg||document.body.classList.contains(`st-shelf-open`))return;let e=V?`single`:U?`mob`:`pc`,t=!1;try{t=e===`mob`||e===`single`?localStorage.getItem(Em)===`1`||localStorage.getItem(eh)===`1`:localStorage.getItem(th)===`1`}catch{t=!1}if(t)return;let n=fg.querySelector(`.st-read-hint-text`);n&&(n.textContent=e===`single`?`点击空白处或上下滑动，可隐藏和展开阅读栏`:e===`mob`?`点击贴边按钮展开工具栏，点击空白处或「收起」隐藏`:`可在设置中调整阅读工具栏的位置与布局`),l1=e===`single`?`mob`:e,fg.classList.add(`is-show`),R?.classList.toggle(`is-guided`,e===`mob`),clearTimeout(c1),c1=window.setTimeout(()=>_2(!0),8500)}function y2(){d1.count=0,d1.lastUpTs=0,d1.validDown=!1}function b2(e){var t;if(document.body.classList.contains(`st-shelf-open`)){d1.validDown=!1;return}let n=N(),r=V?n.readBlankTapMode||`single`:`off`,i=V&&r!==`off`,a=!V&&U&&i1&&!!n.mobReadDoubleTap;if(!i&&!a||ug||performance.now()<u1||!e.isPrimary||e.pointerType===`mouse`&&e.button!==0){d1.validDown=!1;return}if(t=e.target,!u(t)||!t.closest(`#sheld`)||t.closest(`#form_sheld, #st-read-left, #st-read-right, #st-read-jumps, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, #st-import-modal, #st-update-modal, #st-tag-manager, #st-batch-tag-modal, #st-batch-del-modal, #st-batch-lore-modal, #st-wi-group-modal, #st-wi-transfer-modal, #st-wi-apply-order-modal, #st-wi-del-modal, #st-settings-confirm-modal, #st-settings-sheet-modal, #st-settings-pop, dialog[open], .popup, .actionButtonsModal, .drawer-content.openDrawer, [data-btu-float-managed="1"], .wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`)||t.closest(`a, button, input, textarea, select, label, summary, [onclick], [role="button"], [contenteditable], audio, video, iframe, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .extraMesButtons, .mes_edit, .mes_edit_buttons, .qr--button, .custom-swipe-arrow, .mes_reasoning_header, .mes_reasoning_arrow, .mes_reasoning_actions, .avatar, .mesAvatarWrapper, .note-btu-hl, .note-btu-badge`)){y2();return}let o=document.body.classList;o.contains(`st-ws-open`)||o.contains(`st-modal-open`)||(window.getSelection?.()?.toString?.().trim()||``).length>0?y2():(d1.downX=e.clientX,d1.downY=e.clientY,d1.downTime=performance.now(),d1.validDown=!0)}function x2(e){if(!d1.validDown)return;if(d1.validDown=!1,document.body.classList.contains(`st-shelf-open`)||ug||performance.now()<u1){y2();return}let t=N(),n=V?t.readBlankTapMode||`single`:`off`,r=V&&n!==`off`,i=!V&&U&&i1&&!!t.mobReadDoubleTap;if(!r&&!i){y2();return}let a=performance.now();if(Math.hypot(e.clientX-d1.downX,e.clientY-d1.downY)>12||a-d1.downTime>340||(window.getSelection?.()?.toString?.().trim()||``).length>0){y2();return}if(V&&n===`single`){y2(),_2(!0),d2(!H);return}let o=Math.hypot(e.clientX-d1.lastX,e.clientY-d1.lastY);if(d1.count===1&&a-d1.lastUpTs<=290&&o<=28){y2();try{window.getSelection?.()?.removeAllRanges?.()}catch{}_2(!0),V?d2(!H):f2(!1)}else d1.count=1,d1.lastUpTs=a,d1.lastX=e.clientX,d1.lastY=e.clientY}function S2(e){V||!U||i1||document.body.classList.contains(`st-shelf-open`)||e.target.closest(`#st-read-left, #st-read-right, #st-read-more, #st-workspace, #st-detail, #st-timeline-modal, #st-read-hint, #st-read-sel-bar, #st-read-note-pop, #st-read-drawer, .drawer-content.openDrawer, [data-btu-float-managed="1"], .wbench, .wb-win, .wb-pill, .wb-scrim, .luker-run-panel, .luker-run-panel-pill, #luker-run-panel, .rpdock, .rp-dock, .rp-dock-scrim, .dw, .activity-pill-host, .activity-pill, #toast-container, #card-app-container, #card-app-menu-btn`)||(u1=performance.now()+420,y2(),f2(!0))}function C2(e){document.body.classList.contains(`st-shelf-open`)||e.target?.closest?.(`[data-btu-float-managed="1"]`)&&(V&&!H?d2(!0):U&&!i1&&f2(!0))}function w2(e){let t=e.target.closest(`#top-settings-holder > .drawer > .drawer-toggle`);if(!t){let t=e.target.closest(`#top-settings-holder > *`);t&&!ic.has(t.id)&&(cf()&&of(),yv(!1));return}let n=t.closest(`.drawer`);if(!n?.id||!ic.has(n.id)){cf()&&of(),yv(!1),!n?.querySelector(`:scope > .drawer-content`)&&U&&!document.body.classList.contains(`st-shelf-open`)&&f2(!0);return}sy(),ty(),yv(!1),hv(),e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation();let r=n.id===`WI-SP-button`?`worldinfo`:n.id;!document.body.classList.contains(`st-shelf-open`)&&!V&&U&&f2(!0),af(r)}function T2(e){let t=e===!0||!!e?.force;h_&&cancelAnimationFrame(h_),h_=requestAnimationFrame(()=>{if(h_=0,!R||!z||document.body.classList.contains(`st-shelf-open`))return;let e=document.getElementById(`sheld`);if(!e)return;let n=e.getBoundingClientRect();if(n.width<120)return;let r=N(),i=window.innerWidth,a=window.innerHeight,o=by(r,i),{topInset:s,bottomInset:c}=Sy(i,a,o.isSingle),l=o.isSingle,u=!l&&(i<=768||n.left<64||i-n.right<64),d=Math.max(8,Math.round(n.left-46-12)),f=Math.min(i-46-8,Math.round(n.right+12)),p=document.getElementById(`form_sheld`)?.getBoundingClientRect(),m=p&&p.height>0&&p.top>120?Math.round(p.top):a-c,{sheldLeft:h,sheldRight:g,barLeft:_,barRight:v}=Cy(n,i),y={width:Math.max(260,i),height:Math.max(320,a),topInset:s,bottomInset:c,formTop:m,sheldLeft:h,sheldRight:g,barLeft:_,barRight:v},b=Math.round(h),x=Math.round(g),S=Math.round(_),C=Math.round(v),w=Math.round(n.width),T=Math.round(n.height),E=xy(r,{compact:u,isPcViewport:i>768}),D=V,O=U;V=l,o.pos,g_=o.autoHide,__=o.scrollUpReveal,v_=o.idleHideSec,U=u,V?((!D||a1)&&(H=!1,y_=performance.now(),E_=T_=0),g2()):U&&(!O||D||a1)&&(i1=!0);let k=a1;a1=!1,ey(r);let A=o1.leftX!==d||o1.rightX!==f||o1.compact!==u||o1.single!==V||o1.vw!==i||o1.vh!==a||o1.formTop===null||Math.abs(o1.formTop-m)>=1||o1.sheldL===null||Math.abs(o1.sheldL-b)>=1||o1.sheldR===null||Math.abs(o1.sheldR-x)>=1||o1.sheldW===null||Math.abs(o1.sheldW-w)>=1||o1.sheldH===null||Math.abs(o1.sheldH-T)>=1||o1.barL!==S||o1.barR!==C||o1.sig!==E;if(!t&&!A&&!k&&D===V&&O===U)return;let ee=o1.sig;o1={leftX:d,rightX:f,compact:u,single:V,vw:i,vh:a,formTop:m,sheldL:b,sheldR:x,sheldW:w,sheldH:T,barL:S,barR:C,sig:E},P(document.body,`st-read-compact`,u),W(R,`--st-read-left-x`,`${d}px`),W(z,`--st-read-right-x`,`${f}px`);let j=D!==V||O!==U||k||ee!==E;u2(y,!j&&!t),!j&&!t&&(V?!H:!U||!i1)&&Sm(),(j||t)&&v2()})}var E2=-1,e4=-1;function t4(e){if(window.innerWidth>768||!document.body.classList.contains(`st-shelf-open`)||!document.body.classList.contains(`st-ws-open`))return;let t=e.target;t instanceof HTMLElement&&(t.classList.contains(`st-ws-stage`)||t.classList.contains(`st-wi-hub-scroll`)||t.classList.contains(`st-wi-entry-list`)||t.classList.contains(`st-wi-ed-scroll`))&&vv(t)}function n4(){let e=window.innerWidth,t=window.innerHeight;E2>=0&&Math.abs(e-E2)<1&&Math.abs(t-e4)<1||(E2=e,e4=t,h0=null,g0=``,T2(),ug&&ny(),Th&&bv(Th),e>768&&(gv(!1),I?.classList.contains(`is-mob-hub-open`)&&yv(!1)))}function r4(){let e=document.getElementById(`chat`);if(!e)return;let t=e.getBoundingClientRect(),n=[...e.querySelectorAll(`:scope > .mes`)].filter(e=>e.offsetHeight>0);if(n.length===0){e.scrollTo({top:0,behavior:`smooth`});return}let r=-1;for(let e=0;e<n.length;e++)if(n[e].getBoundingClientRect().bottom>t.top+20){r=e;break}r<0&&(r=n.length-1);let i=n[r].getBoundingClientRect().top-t.top,a=n[r];i>=-18&&i<=24&&r>0&&(a=n[r-1]);let o=a.getBoundingClientRect(),s=Math.max(0,e.scrollTop+(o.top-t.top)-8);e.scrollTo({top:s,behavior:`smooth`})}function i4(){let e=document.getElementById(`chat`);e&&e.scrollTo({top:e.scrollHeight,behavior:`smooth`})}function a4({onShelfHome:e,onOpenShelf:t,onCharDetail:n,onOpenReaderNotes:r}={}){if(I||document.getElementById(`st-rail`))return;pg=t||null,mg=n||null,hg=r||null;let i=h();I=document.createElement(`nav`),I.id=`st-rail`,I.classList.add(`st-shell-root`),i&&I.classList.add(`is-tt`),I.dataset.mobHubLayout=N().mobHubLayout===`list`?`list`:`grid`,I.setAttribute(`aria-label`,`主导航`),I.innerHTML=`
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
        <div class="st-rail-tail${i?` is-tt`:``}">
            ${i?`<button type="button" class="st-rail-item is-tt-menu" data-act="tt-menu" title="TauriTavern 工具" aria-label="TT 工具">
                           <i class="fa-solid fa-bolt"></i>
                           <span class="st-rail-text">TT</span>
                       </button>`:``}
            <button type="button" class="st-rail-item is-ext-menu" data-act="community-menu" title="扩展快捷菜单" aria-label="扩展快捷菜单" hidden>
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span class="st-rail-text">插件</span>
            </button>
            <button type="button" class="st-rail-item" data-act="settings" title="界面设置" aria-label="界面设置">
                <i class="fa-solid fa-gear"></i>
                <span class="st-rail-text">设置</span>
            </button>
        </div>`,document.body.appendChild(I),L=document.createElement(`div`),L.id=nh,L.className=`st-shell-root`,L.setAttribute(`role`,`menu`),L.setAttribute(`aria-hidden`,`true`),document.body.appendChild(L),R=document.createElement(`nav`),R.id=`st-read-left`,R.setAttribute(`aria-label`,`阅读导航`),R.innerHTML=`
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
        </div>`,document.body.appendChild(R),rg=document.createElement(`div`),rg.id=`st-read-jumps`,rg.setAttribute(`aria-label`,`快速跳转`),rg.innerHTML=`
        <button type="button" class="st-rbj-btn" data-act="scroll-top" title="回到本条顶部 / 上一条" aria-label="回到本条顶部 / 上一条">
            <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-rbj-btn" data-act="scroll-bottom" title="滚动到底部" aria-label="滚动到底部">
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>`,document.body.appendChild(rg),z=document.createElement(`nav`),z.id=`st-read-right`,z.setAttribute(`aria-label`,`阅读设置与酒馆工具`),z.innerHTML=`
        <div class="st-rr-panel">
            <div class="st-rr-dock-row">
                <div class="st-rr-top-nav" aria-label="退出与角色详情">
                    <button type="button" class="st-rr-top-back" data-act="go-shelf" title="退出到角色卡书架" aria-label="退出">
                        <i class="fa-solid fa-chevron-left"></i>
                        <span class="st-rr-dock-lbl">退出</span>
                    </button>
                    <button type="button" class="st-rr-char-chip" data-act="char-detail" title="角色详情与存档" aria-label="角色详情">
                        <img class="st-rr-char-avatar" alt="" hidden>
                        <span class="st-rr-char-fallback" aria-hidden="true"><i class="fa-regular fa-id-card"></i></span>
                        <span class="st-rr-dock-lbl">详情</span>
                    </button>
                    <button type="button" class="st-rr-bookmark-btn" data-act="reader-notes" title="书签、笔记与全书搜索" aria-label="书签">
                        <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                        <span class="st-rr-dock-lbl">书签</span>
                    </button>
                </div>
                <div class="st-rr-drawers">
                    <button type="button" class="st-rr-btn st-rr-fav-btn" data-act="favorites" title="收藏的设置" aria-label="收藏的设置">
                        <i class="fa-solid fa-star"></i>
                        <span class="st-rr-dock-lbl">收藏</span>
                    </button>
                    <button type="button" class="st-rr-btn st-rr-settings-btn" data-act="settings" title="界面设置" aria-label="界面设置">
                        <i class="fa-solid fa-gear"></i>
                        <span class="st-rr-dock-lbl">设置</span>
                    </button>
                </div>
                <div class="st-rr-tail">
                    <button type="button" class="st-rr-btn st-rr-more-btn" data-act="toggle-more" title="更多设置与扩展" aria-label="更多设置" hidden>
                        <i class="fa-solid fa-ellipsis"></i>
                        <span class="st-rr-dock-lbl">更多</span>
                    </button>
                </div>
            </div>
        </div>`,document.body.appendChild(z),B=document.createElement(`div`),B.id=`st-read-more`,B.setAttribute(`role`,`menu`),B.setAttribute(`aria-hidden`,`true`),document.body.appendChild(B),fg=document.createElement(`div`),fg.id=`st-read-hint`,fg.setAttribute(`role`,`status`),fg.innerHTML=`
        <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        <span class="st-read-hint-text">点击贴边按钮展开工具栏，点击空白处或「收起」隐藏</span>
        <div class="st-read-hint-acts">
            <button type="button" class="st-read-hint-btn" data-act="open-layout-settings">去调整</button>
            <button type="button" class="st-read-hint-btn st-read-hint-ok" data-act="dismiss-hint">知道了</button>
        </div>`,document.body.appendChild(fg),_h=I.querySelector(`.st-rail-drawers`),vh=I.querySelector(`[data-act="favorites"]`),yh=I.querySelector(`[data-act="home-shelf"]`),bh=I.querySelector(`[data-act="toggle-mob-hub"]`),xh=I.querySelector(`[data-act="tt-menu"]`),Sh=I.querySelector(`[data-act="community-menu"]`),Ch=I.querySelector(`[data-act="settings"]`),ig=z.querySelector(`.st-rr-drawers`),ag=z.querySelector(`.st-rr-char-avatar`),og=z.querySelector(`.st-rr-char-fallback`),sg=z.querySelector(`[data-act="favorites"]`),cg=z.querySelector(`[data-act="settings"]`),lg=z.querySelector(`[data-act="toggle-more"]`),ag?.addEventListener(`error`,()=>{ag&&(ag.hidden=!0),og&&(og.hidden=!1)}),_h.addEventListener(`click`,w2,!0),ig.addEventListener(`click`,w2,!0),yh.addEventListener(`click`,()=>{let t=!!lf();yv(!1),hv(),sy(),of(),e?.({closedWorkspace:t})}),bh?.addEventListener(`click`,()=>{yv(!I.classList.contains(`is-mob-hub-open`))}),xh?.addEventListener(`click`,()=>Sv(`tt`)),Sh?.addEventListener(`click`,()=>Sv(`community`)),L.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-idx]`);if(!t)return;let n=Number(t.dataset.rmIdx),r=Eh[n];hv(),r&&(d(r.targetEl)&&r.targetEl.isConnected?r.targetEl.click():typeof r.fallback==`function`&&r.fallback().catch(e=>{f1(`执行快捷工具失败:`,r.label,e),globalThis.toastr?.error?.(`打开「${r.label}」失败：${e?.message??e}`)}))}),vh?.addEventListener(`click`,()=>{yv(!1),hv(),sy(),af(rc)}),ay(),wh?.(),wh=fc(ay),Ch.addEventListener(`click`,()=>{yv(!1),hv(),sy(),af(`st-ui-settings`)}),sg?.addEventListener(`click`,()=>{sy(),ty(),!V&&U&&f2(!0),af(rc)}),cg.addEventListener(`click`,()=>{sy(),ty(),!V&&U&&f2(!0),af(`st-ui-settings`)}),lg?.addEventListener(`click`,()=>{iy()}),z.addEventListener(`click`,e=>{let t=e.target.closest(`.st-rr-top-nav [data-act]`);if(!t)return;let n=t.dataset.act;n===`go-shelf`?(ty(),sy(),of(),pg?.()):n===`char-detail`?(ty(),mg?.()):n===`reader-notes`&&(ty(),sy(),hg?.(`notes`))}),B.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rmore-act]`);if(t){let e=t.dataset.rmoreAct;if(ty(),e===`close-more`)return;e===`scroll-top`?r4():e===`scroll-bottom`?i4():e===`open-layout-settings`&&(sy(),!V&&U&&f2(!0),af(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}));return}let n=e.target.closest(`[data-rmore-idx]`);if(!n)return;let r=dg[Number(n.dataset.rmoreIdx)];if(ty(),r){if(r.kind===`core`)sy(),!V&&U&&f2(!0),af(r.id===`favorites`?rc:r.id===`WI-SP-button`?`worldinfo`:r.id);else if(r.kind===`3p`&&d(r.drawer)){cf()&&of();let e=r.drawer.querySelector(`:scope > .drawer-toggle > .drawer-icon`),t=r.drawer.querySelector(`:scope > .drawer-toggle`);!r.drawer.querySelector(`:scope > .drawer-content`)&&!V&&U&&f2(!0),(e||t)?.click?.()}}}),rg.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`scroll-top`?r4():t===`scroll-bottom`&&i4()}),R.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t===`expand-all`?(_2(!0),f2(!1)):t===`collapse-all`?f2(!0):t===`collapse-single`?d2(!0):t===`micro-expand`?(_2(!0),d2(!1)):t===`micro-back`?(_2(!0),N().readExitTwoStep===!1?(ty(),sy(),of(),pg?.()):d2(!1)):t===`go-shelf`?(ty(),sy(),of(),pg?.()):t===`char-detail`?(ty(),U&&f2(!0),mg?.()):t===`reader-notes`?(ty(),sy(),U&&f2(!0),hg?.(`notes`)):t===`scroll-top`?r4():t===`scroll-bottom`&&i4()}),fg.addEventListener(`click`,e=>{e.target.closest(`[data-act="dismiss-hint"]`)?_2(!0):e.target.closest(`[data-act="open-layout-settings"]`)&&(_2(!0),sy(),U&&f2(!0),af(`st-ui-settings`).then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(`#st-workspace .st-set-reader-layout-card`)?.scrollIntoView?.({behavior:`smooth`,block:`center`})})})}))}),document.addEventListener(`pointerdown`,S2,{passive:!0}),document.addEventListener(`pointerdown`,b2,{passive:!0}),document.addEventListener(`pointerup`,x2,{passive:!0}),document.addEventListener(`pointerdown`,l2,{passive:!0}),document.addEventListener(`keydown`,l2,{passive:!0}),document.addEventListener(`wheel`,l2,{passive:!0}),document.addEventListener(`touchstart`,l2,{passive:!0}),document.addEventListener(`click`,C2,!0),document.addEventListener(`pointerdown`,Tv,{passive:!0});let a=()=>{x_=!0,s2()},o=()=>{x_=!1,c2()};z.addEventListener(`pointerenter`,a),z.addEventListener(`pointerleave`,o),rg.addEventListener(`pointerenter`,a),rg.addEventListener(`pointerleave`,o),wm({enabled:!!N().manageFloatingWidgets,sideRail:!!N().sideRailFloatingWidgets,getReadLeft:()=>R,getReadRight:()=>z,isEdgeMode:()=>U}),l0(N()),m_=or(e=>{Cm(!!e.manageFloatingWidgets,!!e.sideRailFloatingWidgets),wv(e),t0({reauditIcons:!0}),ay(),l0(e),ey(e),v0(),document.body.classList.contains(`st-shelf-open`)||T2(!0)});let s=document.getElementById(`top-settings-holder`);s?(gg=s.parentElement,_g=s.nextSibling,_h.append(s),Cv(),typeof MutationObserver==`function`&&(wg=new MutationObserver(()=>{Cv(),d_+=1,ey(),v0(),document.body.classList.contains(`st-shelf-open`)||T2(!0)})).observe(s,{childList:!0}),ey()):f1(`未找到 #top-settings-holder`),pv(),w0(),p0(),v0();let c=document.getElementById(`sheld`);c&&typeof ResizeObserver==`function`&&(vg=new ResizeObserver(()=>T2())).observe(c);let l=document.getElementById(`form_sheld`),u=document.getElementById(`send_form`);(l||u)&&typeof ResizeObserver==`function`&&(yg=new ResizeObserver(()=>{document.body.classList.contains(`st-shelf-open`)||T2()}),l&&yg.observe(l),u&&yg.observe(u)),window.addEventListener(`resize`,n4,{passive:!0}),document.addEventListener(`scroll`,t4,{passive:!0,capture:!0})}function o4(e){yv(!1),_v(null,{suppressMs:200}),hv(),ty(),sy();let t=document.getElementById(`top-settings-holder`),n=e===`shelf`?_h:ig;t&&n&&t.parentElement!==n&&n.append(t),oy(),ey(),v0(),e===`read`?(li(),g2(),e2(),a1=!0,o1={leftX:null,rightX:null,compact:null,single:null,vw:null,vh:null,formTop:null,sheldL:null,sheldR:null,sheldW:null,sheldH:null,barL:null,barR:null,sig:``},T2(!0),Sm()):(a1=!1,s2(),a2(),document.body.classList.remove(`st-read-top-pinned`,`st-read-top-overlay`),_2(!1),(_0||!Sh)&&dv())}function s4(){C_?.removeEventListener(`scroll`,p2),C_?.removeEventListener(`touchstart`,m2),C_?.removeEventListener(`touchend`,h2),C_=null,ty(),document.body.classList.remove(`st-read-single-mode`,`st-read-single-collapsed`,`st-read-edge-mode`,`st-read-edge-collapsed`),vg?.disconnect(),vg=null,yg?.disconnect(),yg=null,bg?.disconnect(),bg=null,xg.clear(),fv(),wg?.disconnect(),wg=null,T0(),s_=!0,c_=!1,l_=null,u_=``,d_=0,f_=new WeakMap,Cg&&(cancelAnimationFrame(Cg),Cg=0),window.removeEventListener(`resize`,n4),document.removeEventListener(`scroll`,t4,!0),document.removeEventListener(`pointerdown`,S2),document.removeEventListener(`pointerdown`,b2),document.removeEventListener(`pointerup`,x2),document.removeEventListener(`pointerdown`,l2),document.removeEventListener(`keydown`,l2),document.removeEventListener(`wheel`,l2),document.removeEventListener(`touchstart`,l2),document.removeEventListener(`click`,C2,!0),document.removeEventListener(`pointerdown`,Tv),s2(),x_=!1,y2(),m_?.(),m_=null,wh?.(),wh=null,Tm(),h_&&cancelAnimationFrame(h_),clearTimeout(s1),clearTimeout(c1),a2(),tg&&(clearTimeout(tg),tg=0),eg=!1,ng=``;let e=document.getElementById(`top-settings-holder`);if(e){delete e.dataset.btuSampling;for(let t of e.querySelectorAll(`:scope > .drawer`))d(t)&&(t.style.removeProperty(`--btu-read-order`),t.classList.remove(`st-btu-folded`,`st-btu-3p`,`is-visual-last`));for(let t of e.querySelectorAll(`:scope > .drawer > .drawer-toggle > .drawer-icon`))d(t)&&d0(t)}let t=document.getElementById(`top-bar`);t instanceof HTMLElement&&delete t.dataset.btuSampling,e&&gg&&(_g&&_g.parentElement===gg?gg.insertBefore(e,_g):gg.appendChild(e)),I?.remove(),L?.remove(),R?.remove(),z?.remove(),rg?.remove(),B?.remove(),fg?.remove(),Th=L=Ch=Sh=xh=bh=yh=vh=_h=I=null,Eh=[],B=lg=cg=sg=og=ag=ig=rg=z=R=null,ug=!1,dg=[],hg=mg=pg=fg=null,i1=U=H=V=!1,document.body.classList.remove(`st-read-compact`,`st-read-single-mode`,`st-read-single-collapsed`,`st-read-top-pinned`,`st-read-top-overlay`,`st-read-theme-plugin`,`st-read-edge-mode`,`st-read-edge-collapsed`,`st-chrome-lock-visual`)}var c4=`0.10.0`,l4=`yunx738`,u4=`better-tavern-ui`,d4=`master`,f4=`https://github.com/${l4}/${u4}`,p4=`st-update-modal`,m4=`better-tavern-ui:update-check:v1`,h4=216e5,g4=9e5,_4=15e3,v4=new Set,y4=null,b4=null,x4=0,S4=null,C4=!1,w4=!1,T4=!1,E4=null,e3=0,K={status:`idle`,localVersion:c4,remoteVersion:``,hasUpdate:!1,source:``,commitHash:``,branch:d4,remoteUrl:f4,notes:``,notesLoaded:!1,error:``,checkedAt:0};function t3(...e){console.log(`%c[BetterTavern UI / Updater]`,`color:#4f8cff`,...e)}function n3(){let e=a3();for(let t of[...v4])try{t(e)}catch{}}function r3(){try{let e=localStorage.getItem(m4);if(!e)return null;let t=JSON.parse(e);if(!t||typeof t!=`object`)return null;let n=Number(t.checkedAt)||0;return n<=0?null:{status:String(t.status||`idle`),localVersion:String(t.localVersion||``),remoteVersion:String(t.remoteVersion||``),hasUpdate:!!t.hasUpdate,source:String(t.source||``),commitHash:String(t.commitHash||``),branch:String(t.branch||d4),remoteUrl:String(t.remoteUrl||f4),error:String(t.error||``),checkedAt:n}}catch{return null}}function i3(e){try{localStorage.setItem(m4,JSON.stringify({status:e.status,localVersion:e.localVersion,remoteVersion:e.remoteVersion,hasUpdate:e.hasUpdate,source:e.source,commitHash:e.commitHash,branch:e.branch,remoteUrl:e.remoteUrl,error:e.error,checkedAt:e.checkedAt}))}catch{}}function a3(){return{...K,dismissed:T4}}function o3(e){return v4.add(e),()=>v4.delete(e)}function s3(e){let t=String(e??``).trim().replace(/^v/i,``);if(!t)return null;let[n,r=``]=t.split(`-`,2),i=n.split(`.`).map(e=>{let t=Number.parseInt(e,10);return Number.isFinite(t)?t:0});return i.length===0||i.every(e=>Number.isNaN(e))?null:{nums:i,pre:r.trim()}}function c3(e,t){let n=s3(e),r=s3(t);if(!n||!r)return 0;let i=Math.max(n.nums.length,r.nums.length);for(let e=0;e<i;e++){let t=n.nums[e]??0,i=r.nums[e]??0;if(t>i)return 1;if(t<i)return-1}return n.pre&&!r.pre?-1:!n.pre&&r.pre?1:n.pre===r.pre?0:n.pre.localeCompare(r.pre,void 0,{numeric:!0})}async function l3(){return y4||(y4=(async()=>{try{let e=import.meta.url,t=e.lastIndexOf(`/dist/`),n=new URL(t>=0?e.slice(0,t+1):`../`,e),r=new URL(`manifest.json`,n);r.searchParams.set(`t`,Date.now().toString(36));let i=await fetch(r.href,{cache:`no-store`});if(i.ok){let e=await i.json(),t=String(e?.version??``).trim()||c4;return K.localVersion=t,{version:t,displayName:String(e?.display_name??`BetterTavern UI`),homePage:String(e?.homePage??f4)||f4}}}catch{}return{version:c4,displayName:`BetterTavern UI`,homePage:f4}})())}function u3(){try{let e=decodeURIComponent(import.meta.url).match(/\/third-party\/([^/?#]+)\//);if(e?.[1])return e[1]}catch{}return`better-tavern-ui`}async function d3(){let e=u3(),t=``,n=`local`;try{let r=(await a(()=>import(`/scripts/extensions.js`),[],import.meta.url))?.extensionTypes;r&&typeof r==`object`&&(t=Object.keys(r).find(t=>t===`third-party/${e}`||t===e||t.startsWith(`third-party`)&&(t.endsWith(`/${e}`)||t.endsWith(`\\${e}`)))??``)&&(n=String(r[t]||`local`))}catch{}let r=t?t.replace(/^third-party/,``):e;return{folder:e,matchedId:t,externalId:r,extType:n,isGlobal:n===`global`}}function f3(){let e=m();return e?.currentUser&&typeof e.currentUser.admin==`boolean`?e.currentUser.admin:!0}async function p3(e,t=6e3){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.json()}finally{clearTimeout(r)}}async function m3(e,t=4500){let n=typeof AbortController==`function`?new AbortController:null,r=n?window.setTimeout(()=>n.abort(),t):0;try{let t=await fetch(e,{cache:`no-store`,signal:n?.signal});if(!t.ok)throw Error(`HTTP ${t.status}`);return await t.text()}finally{clearTimeout(r)}}async function h3(e=6e3){let t=m();if(!t||typeof t.getRequestHeaders!=`function`)return null;let{externalId:n,isGlobal:r}=await d3(),i=typeof AbortController==`function`?new AbortController:null,a=i?window.setTimeout(()=>i.abort(),e):0;try{let e=await fetch(`/api/extensions/version`,{method:`POST`,headers:t.getRequestHeaders(),body:JSON.stringify({extensionName:n,global:r}),signal:i?.signal});if(!e.ok)return null;let a=await e.json();return{currentBranchName:String(a?.currentBranchName??``).trim(),currentCommitHash:String(a?.currentCommitHash??``).trim(),isUpToDate:!!a?.isUpToDate,remoteUrl:String(a?.remoteUrl??``).trim()}}finally{clearTimeout(a)}}async function g3({force:e=!1}={}){if(b4)return b4;let t=Date.now();if(e&&x4>0&&t-x4<_4)return{...a3(),throttled:!0};if(e)x4=t;else{let e=(await l3()).version||c4,n=K.checkedAt>0?K:r3();if(n&&n.checkedAt>0){let r=t-n.checkedAt,i=n.status===`error`?g4:h4;if(r>=0&&r<i){let t=n.remoteVersion===`新提交`,r=n.status===`error`?!1:t?n.localVersion===e&&!!n.hasUpdate:!!n.remoteVersion&&c3(n.remoteVersion,e)>0,i=n.status===`error`?`error`:r?`available`:`latest`;return K={...K,status:i,localVersion:e,remoteVersion:r?n.remoteVersion:n.remoteVersion||e,hasUpdate:r,source:n.source||K.source,commitHash:n.commitHash||K.commitHash,branch:n.branch||d4,remoteUrl:n.remoteUrl||f4,error:i===`error`&&n.error||``,checkedAt:n.checkedAt},n3(),a3()}}}return b4=(async()=>{let t=(await l3()).version||c4;K={...K,status:`checking`,localVersion:t,error:``},n3();let n=[{source:`github-raw`,url:`https://raw.githubusercontent.com/${l4}/${u4}/${d4}/manifest.json?t=${Date.now().toString(36)}`},{source:`jsdelivr`,url:`https://cdn.jsdelivr.net/gh/${l4}/${u4}@${d4}/manifest.json`}];for(let r of n)try{let n=await p3(r.url,6e3),i=String(n?.version??``).trim();if(!i)continue;let a=c3(i,t)>0;return e&&a&&(T4=!1),K={...K,status:a?`available`:`latest`,localVersion:t,remoteVersion:i,hasUpdate:a,source:r.source,error:``,checkedAt:Date.now()},i3(K),a&&t3(`发现新版本：v${t} → v${i} (${r.source})`),n3(),a3()}catch{}try{let n=await h3(6e3);if(n){let r=!n.isUpToDate;return e&&r&&(T4=!1),K={...K,status:r?`available`:`latest`,localVersion:t,remoteVersion:r?`新提交`:t,hasUpdate:r,source:`native-git`,commitHash:n.currentCommitHash,branch:n.currentBranchName||d4,remoteUrl:n.remoteUrl||f4,error:``,checkedAt:Date.now()},i3(K),n3(),a3()}}catch{}return K={...K,status:`error`,localVersion:t,hasUpdate:!1,error:`无法连接更新源，请检查网络或稍后再试`,checkedAt:Date.now()},i3(K),n3(),a3()})().finally(()=>{b4=null})}function _3(e,t){if(!e)return``;let n=String(e).split(/\r?\n/),r=String(t??``).replace(/^v/i,``),i=/^#{1,3}\s+.*$/,a=-1,o=n.length;for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)(!r||n[e].includes(r))&&(a=e);else{o=e;break}}if(a===-1){for(let e=0;e<n.length;e++)if(i.test(n[e])){if(a===-1)a=e;else{o=e;break}}}return a===-1?n.slice(0,12).join(`
`).trim():n.slice(a,o).join(`
`).trim()}async function v3(){return K.notesLoaded?K.notes:E4||(E4=(async()=>{let e=Date.now().toString(36);for(let t of[`https://raw.githubusercontent.com/${l4}/${u4}/${d4}/CHANGELOG.md?t=${e}`,`https://cdn.jsdelivr.net/gh/${l4}/${u4}@${d4}/CHANGELOG.md`])try{let e=_3(await m3(t,3800),K.remoteVersion);if(e)return K.notes=e,K.notesLoaded=!0,e}catch{}try{let e=await p3(`https://api.github.com/repos/${l4}/${u4}/commits?sha=${d4}&per_page=5`,4e3);if(Array.isArray(e)&&e.length>0){let t=e.map(e=>{let t=String(e?.sha??``).slice(0,7),n=String(e?.commit?.message??``).split(/\r?\n/)[0].trim();return n?`• [${t}] ${n}`:``}).filter(Boolean);if(t.length>0)return K.notes=t.join(`
`),K.notesLoaded=!0,K.notes}}catch{}return K.notes=``,K.notesLoaded=!0,``})().finally(()=>{E4=null}))}async function y3(e){try{return(await e.text()).trim()||e.statusText||`HTTP ${e.status}`}catch{return e.statusText||`HTTP ${e.status}`}}async function b3(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await d3();if(n&&!f3())throw Error(`当前账号无管理员权限，无法更新全局扩展`);let r=await fetch(`/api/extensions/update`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!r.ok){let e=await y3(r);throw Error(e)}let i=await r.json();return i?.isUpToDate?(K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},i3(K),n3(),{isUpToDate:!0,shortCommitHash:String(i?.shortCommitHash??``)}):(K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},i3(K),{isUpToDate:!1,shortCommitHash:String(i?.shortCommitHash??``)})}async function x3(){let e=m();if(!e||typeof e.getRequestHeaders!=`function`)throw Error(`未能连接酒馆服务，请刷新页面后重试`);let{externalId:t,isGlobal:n}=await d3();if(n&&!f3())throw Error(`当前账号无管理员权限，无法重装全局扩展`);let r=K.remoteUrl||f4,i=K.branch||d4;try{let e=await h3();e?.remoteUrl&&(r=e.remoteUrl),e?.currentBranchName&&(i=e.currentBranchName)}catch{}let a=await fetch(`/api/extensions/delete`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({extensionName:t,global:n})});if(!a.ok)throw Error(`卸载旧版本失败：${await y3(a)}`);let o=await fetch(`/api/extensions/install`,{method:`POST`,headers:e.getRequestHeaders(),body:JSON.stringify({url:r,global:n,branch:i})});if(!o.ok)throw Error(`重新安装失败：${await y3(o)}`);return K={...K,status:`latest`,hasUpdate:!1,checkedAt:Date.now()},i3(K),{remoteUrl:r,branch:i}}function S3(){return S4&&document.body.contains(S4)||(S4=document.createElement(`div`),S4.id=p4,S4.className=`st-shell-root`,S4.setAttribute(`aria-hidden`,`true`),S4.addEventListener(`click`,e=>{if(e.target===S4&&!w4){E3();return}let t=e.target.closest(`[data-upd-act]`);if(!t)return;let n=t.dataset.updAct;n===`close`?w4||E3():n===`dismiss`?w4||(T4=!0,n3(),E3()):n===`confirm-update`?w3(!1):n===`reinstall`?w3(!0):n===`reload-now`&&(clearTimeout(e3),window.location.reload())}),document.body.appendChild(S4)),S4}function C3({phase:e=`confirm`,message:t=``,errorDetail:n=``,showNotesLoading:r=!1}={}){let i=S3(),a=K,o=a.localVersion?`v${a.localVersion.replace(/^v/i,``)}`:`v${c4}`,s=a.remoteVersion?a.remoteVersion===`新提交`?`最新版本`:`v${a.remoteVersion.replace(/^v/i,``)}`:`最新版本`,l=``;if(e===`confirm`){let e=r?`<div class="st-upd-notes is-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在获取更新说明…</div>`:a.notes?`<div class="st-upd-notes"><div class="st-upd-notes-h">最近更新内容</div><pre class="st-upd-notes-pre">${c(a.notes)}</pre></div>`:``;l=`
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
                <button type="button" class="st-icon-btn" data-upd-act="close" title="关闭"${w4?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>
            <div class="st-upd-body">${l}</div>
            <footer class="st-upd-foot">${u}</footer>
        </div>
    `}async function w3(e){if(!w4){w4=!0,C3({phase:`running`,message:e?`正在重新安装最新版本，请勿关闭页面…`:`正在下载并应用更新，请稍候…`});try{if(e){await x3(),w4=!1,C3({phase:`done`,message:`已重新安装最新版本，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 已重装完成，即将刷新页面`),clearTimeout(e3),e3=window.setTimeout(()=>window.location.reload(),3e3);return}let t=await b3();if(w4=!1,t.isUpToDate){C3({phase:`uptodate`,message:`当前已是最新版本；若版本号未刷新，重新加载页面即可。`}),globalThis.toastr?.info?.(`BetterTavern UI 已是最新版本`);return}let n=t.shortCommitHash?`（${t.shortCommitHash}）`:``;C3({phase:`done`,message:`已成功更新至最新版本${n}，3 秒后自动刷新页面…`}),globalThis.toastr?.success?.(`BetterTavern UI 更新成功${n}，即将刷新页面`),clearTimeout(e3),e3=window.setTimeout(()=>window.location.reload(),3e3)}catch(e){w4=!1,t3(`更新失败:`,e),C3({phase:`error`,errorDetail:e?.message||String(e)})}}}function T3(){let e=S3();C4=!0,e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`);let t=!K.notesLoaded;C3({phase:`confirm`,showNotesLoading:t}),t&&v3().then(()=>{C4&&!w4&&C3({phase:`confirm`,showNotesLoading:!1})})}function E3(){S4&&!w4&&(C4=!1,S4.classList.remove(`is-open`),S4.setAttribute(`aria-hidden`,`true`))}function e6(){return C4?(w4||E3(),!0):!1}var t6={id:`theme`,label:`跟随主题`,icon:`fa-solid fa-circle-half-stroke`,category:`native`,description:`跟随酒馆当前主题与自定义样式`,preview:{bg:`#232630`,card:`#f4f6fa`,accent:`#4e94ff`,style:`split`},capabilities:{shell:!1,reader:!1}};function n6(e,t,n){return Math.min(n,Math.max(t,e))}function r6(e,t=`#6ca8ff`){let n=String(e??``).trim().replace(/^#/,``);return/^[0-9a-f]{3}$/i.test(n)?`#${n[0]}${n[0]}${n[1]}${n[1]}${n[2]}${n[2]}`.toLowerCase():/^[0-9a-f]{6}$/i.test(n)?`#${n}`.toLowerCase():t}function i6(e){let t=r6(e,`#6ca8ff`).slice(1);return{r:Number.parseInt(t.slice(0,2),16),g:Number.parseInt(t.slice(2,4),16),b:Number.parseInt(t.slice(4,6),16)}}function a6({r:e,g:t,b:n}){let r=e=>n6(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function o6({r:e,g:t,b:n}){let r=n6(e,0,255)/255,i=n6(t,0,255)/255,a=n6(n,0,255)/255,o=Math.max(r,i,a),s=Math.min(r,i,a),c=(o+s)/2;if(o===s)return{h:0,s:0,l:c};let l=o-s,u=c>.5?l/(2-o-s):l/(o+s),d=0;return d=o===r?((i-a)/l+(i<a?6:0))*60:o===i?((a-r)/l+2)*60:((r-i)/l+4)*60,{h:(d+360)%360,s:u,l:c}}function s6({h:e,s:t,l:n}){let r=(e%360+360)%360,i=n6(t,0,1),a=n6(n,0,1);if(i===0){let e=Math.round(a*255);return{r:e,g:e,b:e}}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o,c=e=>{let t=e;return t<0&&(t+=1),t>1&&--t,t<1/6?s+(o-s)*6*t:t<.5?o:t<2/3?s+(o-s)*(2/3-t)*6:s},l=r/360;return{r:Math.round(c(l+1/3)*255),g:Math.round(c(l)*255),b:Math.round(c(l-1/3)*255)}}function c6(e,t,n){let r=n6(n,0,1);return{r:Math.round(e.r*(1-r)+t.r*r),g:Math.round(e.g*(1-r)+t.g*r),b:Math.round(e.b*(1-r)+t.b*r)}}function l6(e,t,n){return a6(c6(i6(e),i6(t),n))}function u6(e,t=1){let n=typeof e==`string`?i6(e):e,r=n6(Number(t),0,1),i=r>=1?`1`:Number(r.toFixed(3)).toString();return`rgba(${Math.round(n.r)}, ${Math.round(n.g)}, ${Math.round(n.b)}, ${i})`}function d6(e){let t=typeof e==`string`?i6(e):e,n=e=>{let t=n6(e,0,255)/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*n(t.r)+.7152*n(t.g)+.0722*n(t.b)}function f6(e,t){let n=d6(e),r=d6(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function p6(e,t,n=4.5,r=null){let i=i6(t),a=i6(e);if(f6(a,i)>=n)return a6(a);let o=o6(a),s=r===null?d6(i)>.42:r,c=s?-.025:.025,l=o.l;for(let e=0;e<40;e++){l=n6(l+c,.06,.96);let e=s6({h:o.h,s:o.s,l});if(f6(e,i)>=n)return a6(e);if(l<=.06||l>=.96)break}return s?`#141923`:`#f4f7fb`}function m6(e,t=`#121722`,n=`#ffffff`){let r=i6(e);return f6(i6(t),r)>=f6(i6(n),r)?t:n}var h6=[{id:`snow`,label:`纯净雪白`,title:`清爽高对比浅灰白，经典极简默认配色`,tone:`light`,swatch:`linear-gradient(135deg, #ffffff 0%, #e9edf4 100%)`,accent:`#0066cc`,bgSolid:`#f7f8fa`,bgRail:`#eff1f5`,bgSide:`#f5f7fa`,bgMain:`#ffffff`,bgCard:`#ffffff`,bgCardHover:`#f7f9fc`,bgInput:`#f1f4f9`,fg:`#181c24`,fg2:`#525a68`,fg3:`#838c9c`,line:`#e3e7ef`,lineStrong:`#cdd3df`,hover:`#eceff5`,bootBg:`#f3f4f7`},{id:`ivory`,label:`暖米象牙`,title:`柔和低蓝光暖象牙白，长时间浏览更护眼`,tone:`light`,swatch:`linear-gradient(135deg, #fdfcf8 0%, #ede8dc 100%)`,accent:`#3b6998`,bgSolid:`#f6f3ec`,bgRail:`#ede9df`,bgSide:`#f3f0e8`,bgMain:`#fbf9f4`,bgCard:`#ffffff`,bgCardHover:`#f6f3ec`,bgInput:`#efece3`,fg:`#25231f`,fg2:`#5c584f`,fg3:`#8c867a`,line:`#e6e1d5`,lineStrong:`#d2cbbd`,hover:`#ebe6db`,bootBg:`#f5f2ea`},{id:`sage`,label:`清岚薄荷`,title:`淡雅薄荷雾青，静谧柔和不刺眼`,tone:`light`,swatch:`linear-gradient(135deg, #f6fbf8 0%, #d8eae2 100%)`,accent:`#237860`,bgSolid:`#eef4f1`,bgRail:`#e4ede8`,bgSide:`#ebf2ee`,bgMain:`#f6faf8`,bgCard:`#ffffff`,bgCardHover:`#eff6f2`,bgInput:`#e7f0eb`,fg:`#182420`,fg2:`#4a6058`,fg3:`#7a9087`,line:`#d8e5de`,lineStrong:`#bfd2c8`,hover:`#e3ede8`,bootBg:`#eef4f1`},{id:`mist`,label:`微薰雾蓝`,title:`淡冷灰蓝极简风，通透理性`,tone:`light`,swatch:`linear-gradient(135deg, #f6f8fd 0%, #dce4f4 100%)`,accent:`#3560c4`,bgSolid:`#eef2f8`,bgRail:`#e5ebf5`,bgSide:`#ecf0f7`,bgMain:`#f7f9fd`,bgCard:`#ffffff`,bgCardHover:`#f0f4fb`,bgInput:`#e8eef7`,fg:`#192030`,fg2:`#4d5870`,fg3:`#7e8aa3`,line:`#dce3f0`,lineStrong:`#c4cfe3`,hover:`#e4ebf6`,bootBg:`#eef2f8`},{id:`slate`,label:`深空石板`,title:`现代极简中性深灰，耐看百搭`,tone:`dark`,swatch:`linear-gradient(135deg, #2b303b 0%, #171920 100%)`,accent:`#5496ff`,bgSolid:`#181a20`,bgRail:`#13151a`,bgSide:`#171920`,bgMain:`#1c1f26`,bgCard:`#232730`,bgCardHover:`#2a2f3a`,bgInput:`#14161c`,fg:`#eceef3`,fg2:`rgba(236, 238, 243, 0.72)`,fg3:`rgba(236, 238, 243, 0.48)`,line:`rgba(255, 255, 255, 0.085)`,lineStrong:`rgba(255, 255, 255, 0.16)`,hover:`rgba(255, 255, 255, 0.065)`,bootBg:`#181a20`},{id:`carbon`,label:`纯黑曜碳`,title:`深邃高对比炭黑，适合 OLED 与夜间阅读`,tone:`dark`,swatch:`linear-gradient(135deg, #22252b 0%, #0d0e11 100%)`,accent:`#68a4ff`,bgSolid:`#0f1013`,bgRail:`#0a0b0d`,bgSide:`#101216`,bgMain:`#131519`,bgCard:`#1a1d23`,bgCardHover:`#22262e`,bgInput:`#0c0d10`,fg:`#f0f2f6`,fg2:`rgba(240, 242, 246, 0.72)`,fg3:`rgba(240, 242, 246, 0.46)`,line:`rgba(255, 255, 255, 0.09)`,lineStrong:`rgba(255, 255, 255, 0.17)`,hover:`rgba(255, 255, 255, 0.07)`,bootBg:`#0f1013`},{id:`nord`,label:`北欧极夜`,title:`冷调黛蓝灰极简配色，温润沉静`,tone:`dark`,swatch:`linear-gradient(135deg, #3b4456 0%, #232834 100%)`,accent:`#82bdd9`,bgSolid:`#232834`,bgRail:`#1d212b`,bgSide:`#212632`,bgMain:`#272d3a`,bgCard:`#2f3646`,bgCardHover:`#374052`,bgInput:`#1d222c`,fg:`#e6ecf5`,fg2:`rgba(230, 236, 245, 0.74)`,fg3:`rgba(230, 236, 245, 0.5)`,line:`rgba(216, 226, 244, 0.1)`,lineStrong:`rgba(216, 226, 244, 0.19)`,hover:`rgba(130, 189, 217, 0.1)`,bootBg:`#232834`},{id:`espresso`,label:`暖棕咖墨`,title:`低蓝光深褐暖墨，夜间舒适不冷冽`,tone:`dark`,swatch:`linear-gradient(135deg, #3c342d 0%, #1d1916 100%)`,accent:`#d2935e`,bgSolid:`#1d1a17`,bgRail:`#161411`,bgSide:`#1b1815`,bgMain:`#211e1a`,bgCard:`#2a2621`,bgCardHover:`#332e28`,bgInput:`#171412`,fg:`#ebe5dc`,fg2:`rgba(235, 229, 220, 0.74)`,fg3:`rgba(235, 229, 220, 0.48)`,line:`rgba(235, 225, 210, 0.1)`,lineStrong:`rgba(235, 225, 210, 0.19)`,hover:`rgba(210, 147, 94, 0.1)`,bootBg:`#1d1a17`}],g6=new Map(h6.map(e=>[e.id,e])),_6={preset:`snow`,accent:`#0066cc`};function v6(e){let t=g6.get(e?.preset)||h6[0],n=t.tone===`light`,r=r6(e?.accent,t.accent),i=p6(r,t.bgMain,n?4.2:4.6,n),a=n?p6(l6(i,`#000000`,.1),t.bgSide,4.8,!0):p6(l6(i,`#ffffff`,.14),t.bgMain,5.2,!1),o=n?p6(r,`#ffffff`,3.8,!0):i,s=l6(o,n?`#000000`:`#ffffff`,.12),c=m6(o,`#12151c`,`#ffffff`),l={"--sh-bg-solid":t.bgSolid,"--sh-bg-rail":t.bgRail,"--sh-bg-side":t.bgSide,"--sh-bg-main":t.bgMain,"--sh-bg-card":t.bgCard,"--sh-bg-card-hover":t.bgCardHover,"--sh-bg-input":t.bgInput,"--sh-fg":t.fg,"--sh-fg2":t.fg2,"--sh-fg3":t.fg3,"--sh-line":t.line,"--sh-line-strong":t.lineStrong,"--sh-hover":t.hover,"--sh-inset-hi":n?`rgba(255, 255, 255, 0.94)`:`rgba(255, 255, 255, 0.05)`,"--sh-accent":i,"--sh-accent-fg":a,"--sh-ring":u6(i,n?.22:.3),"--sh-sel-bg":u6(i,n?.1:.16),"--sh-sel-line":u6(i,n?.42:.48),"--sh-sel-fg":t.fg,"--sh-primary":o,"--sh-primary-fg":c,"--sh-primary-hover":s,"--sh-danger":n?`#d9383a`:`#ef6668`,"--sh-danger-bg":n?`rgba(217, 56, 58, 0.09)`:`rgba(239, 102, 104, 0.15)`,"--sh-danger-line":n?`rgba(217, 56, 58, 0.3)`:`rgba(239, 102, 104, 0.38)`,"--sh-warn":n?`#b8640b`:`#e5a44c`,"--sh-shadow-xs":n?`0 1px 2px rgba(15, 23, 42, 0.06)`:`0 1px 2px rgba(0, 0, 0, 0.34)`,"--sh-shadow-sm":n?`0 2px 8px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)`:`0 2px 8px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":n?`0 10px 28px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)`:`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":n?`rgba(15, 23, 42, 0.28)`:`rgba(4, 6, 12, 0.6)`},u={"--SmartThemeBlurTintColor":t.bgCard,"--SmartThemeChatTintColor":t.bgSide,"--SmartThemeUserMesBlurTintColor":t.bgInput,"--SmartThemeBotMesBlurTintColor":t.bgCard,"--chat-tint-color":t.bgMain,"--blur-tint-color":t.bgSide};return{tone:t.tone,bootBg:t.bootBg,preview:{bg:t.bgRail,card:t.bgCard,accent:i,style:`flat`},vars:l,nativeOverrides:u,preset:t}}var y6={id:`light`,label:`极简`,icon:`fa-regular fa-sun`,category:`minimal`,surfaceStyle:`flat`,iconSet:`default`,description:`简洁纯色风格，内置多套明暗配色，仅美化书架与设置页`,optionsTitle:`极简配色`,preview:{bg:`#eff1f5`,card:`#ffffff`,accent:`#0066cc`,style:`flat`},capabilities:{shell:!0,reader:!1},defaultOptions:_6,normalizeOptions(e){let t=g6.has(e?.preset)?e.preset:_6.preset,n=g6.get(t);return{preset:t,accent:r6(e?.accent,n.accent)}},controls:[{type:`swatches`,key:`preset`,label:`精选纯色`,desc:`选择浅色或深色极简基调`,items:h6.map(e=>({id:e.id,label:e.label,title:e.title,swatch:e.swatch,accent:e.accent,patch:{accent:e.accent}}))},{type:`color`,key:`accent`,label:`强调色`,desc:`自定义按钮与高亮颜色`}],getLabel(e){return`极简 · ${(g6.get(e?.preset)||h6[0]).label}`},getIcon(e){return(g6.get(e?.preset)||h6[0]).tone===`dark`?`fa-solid fa-moon`:`fa-regular fa-sun`},getPreview(e){return v6(e).preview},getBootBg(e){return v6(e).bootBg},resolveTokens(e){let t=v6(e);return{tone:t.tone,vars:t.vars,nativeOverrides:t.nativeOverrides}}};function b6({name:e,commentTitle:t,colorScheme:n,rev:r=5,ril:i,rd:a,scrollbarColor:o,chatBg:s,avatarShadow:c,mesBlockShadow:l,dashFillHex:u,dashFillOpacity:d,blockquoteNestedBg:f,blockquoteNestedBorder:p,linkUnderlineColor:m,codeBg:h,codeBorder:g,preBg:_,preBorder:v,hljs:y,thBg:b,selectionBg:x,reasoningHeaderBg:S,reasoningBodyBg:C,sendFormBg:w,sendFormShadow:T,textareaBg:E,textareaBorder:D,textareaPlaceholder:O,qrBtnBg:k,nativeColors:A}){let ee=encodeURIComponent(u),j=`/* BetterTavern Built-in Theme: ${t} [btu-rev:${r}] */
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
}`;return{name:e,blur_strength:0,main_text_color:A.mainText,italics_text_color:A.italicsText,underline_text_color:A.underlineText,quote_text_color:A.quoteText,blur_tint_color:A.blurTint,chat_tint_color:A.chatTint,user_mes_blur_tint_color:A.userMesBlurTint,bot_mes_blur_tint_color:A.botMesBlurTint,shadow_color:`rgba(0, 0, 0, 0)`,shadow_width:0,border_color:A.border,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:0,chat_display:0,noShadows:!0,chat_width:50,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:j}}var x6=`BetterTavern - 文库纸`,S6=`BetterTavern - 暮色纸`,C6=5;function w6(){return b6({name:x6,commentTitle:`文库纸 (Paper)`,colorScheme:`light`,rev:C6,ril:{paper:`#e4dfd5`,paperSoft:`rgba(236, 232, 224, 0.94)`,paperDeep:`rgba(220, 214, 202, 0.94)`,ink:`#2c3036`,inkSoft:`rgba(44, 48, 54, 0.58)`,inkFaint:`rgba(44, 48, 54, 0.16)`,navy:`#4a6984`,navyFaint:`rgba(74, 105, 132, 0.09)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.22)`,rule:`#4a6984`,noteBg:`rgba(255, 253, 248, 0.42)`,noteShadow:`0 1px 2px rgba(44, 48, 54, 0.1)`},rd:{surface:`rgba(245, 242, 235, 0.95)`,hover:`rgba(232, 227, 217, 0.98)`,fg:`#2c3036`,fgMuted:`rgba(44, 48, 54, 0.68)`,border:`rgba(44, 48, 54, 0.18)`,accent:`#4a6984`,accentBg:`rgba(74, 105, 132, 0.14)`,accentBorder:`rgba(74, 105, 132, 0.46)`,shadow:`0 4px 14px rgba(44, 48, 54, 0.1), inset 0 1px 0 rgba(255, 253, 248, 0.88)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(228, 223, 213, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(44, 48, 54, 0.16)`,mesBlockShadow:`0 1px 2px rgba(44, 48, 54, 0.04)`,dashFillHex:`#4A6984`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(74, 105, 132, 0.05)`,blockquoteNestedBorder:`rgba(74, 105, 132, 0.45)`,linkUnderlineColor:`rgba(74, 105, 132, 0.4)`,codeBg:`rgba(44, 48, 54, 0.06)`,codeBorder:`rgba(44, 48, 54, 0.1)`,preBg:`rgba(44, 48, 54, 0.05)`,preBorder:`rgba(44, 48, 54, 0.12)`,hljs:{comment:`#98938a`,keyword:`#4a6984`,string:`#5f7a57`,number:`#b4714f`,title:`#35566e`,type:`#7a5a8e`,variable:`#2c3036`,deletion:`#a85d5d`},thBg:`rgba(74, 105, 132, 0.09)`,selectionBg:`rgba(74, 105, 132, 0.25)`,reasoningHeaderBg:`rgba(74, 105, 132, 0.14)`,reasoningBodyBg:`rgba(74, 105, 132, 0.07)`,sendFormBg:`rgba(236, 232, 224, 0.97)`,sendFormShadow:`0 -1px 4px rgba(44, 48, 54, 0.05)`,textareaBg:`rgba(255, 255, 255, 0.55)`,textareaBorder:`rgba(44, 48, 54, 0.14)`,textareaPlaceholder:`rgba(44, 48, 54, 0.42)`,qrBtnBg:`rgba(255, 253, 248, 0.72)`,nativeColors:{mainText:`rgba(44, 48, 54, 1)`,italicsText:`rgba(74, 105, 132, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(74, 105, 132, 1)`,blurTint:`rgba(236, 232, 224, 0.97)`,chatTint:`rgba(228, 223, 213, 0.95)`,userMesBlurTint:`rgba(236, 232, 224, 0.94)`,botMesBlurTint:`rgba(220, 214, 202, 0.94)`,border:`rgba(44, 48, 54, 0.16)`}})}function T6(){return b6({name:S6,commentTitle:`暮色纸 (Dusk)`,colorScheme:`dark`,rev:C6,ril:{paper:`#1a1e24`,paperSoft:`rgba(38, 44, 52, 0.94)`,paperDeep:`rgba(29, 34, 41, 0.94)`,ink:`#c9c5be`,inkSoft:`rgba(201, 197, 190, 0.54)`,inkFaint:`rgba(201, 197, 190, 0.14)`,navy:`#7395b3`,navyFaint:`rgba(115, 149, 179, 0.1)`,apricot:`#c68263`,apricotFaint:`rgba(198, 130, 99, 0.26)`,rule:`#7395b3`,noteBg:`rgba(255, 255, 255, 0.04)`,noteShadow:`0 1px 3px rgba(0, 0, 0, 0.35)`},rd:{surface:`rgba(32, 37, 45, 0.95)`,hover:`rgba(44, 51, 61, 0.98)`,fg:`#d4d0c8`,fgMuted:`rgba(201, 197, 190, 0.72)`,border:`rgba(201, 197, 190, 0.16)`,accent:`#7395b3`,accentBg:`rgba(115, 149, 179, 0.18)`,accentBorder:`rgba(115, 149, 179, 0.48)`,shadow:`0 4px 16px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.05)`},scrollbarColor:`#7d7e87`,chatBg:`rgba(26, 30, 36, 0.95)`,avatarShadow:`0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(0, 0, 0, 0.32)`,mesBlockShadow:`0 1px 2px rgba(0, 0, 0, 0.18)`,dashFillHex:`#7395B3`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(115, 149, 179, 0.06)`,blockquoteNestedBorder:`rgba(115, 149, 179, 0.5)`,linkUnderlineColor:`rgba(115, 149, 179, 0.45)`,codeBg:`rgba(201, 197, 190, 0.06)`,codeBorder:`rgba(201, 197, 190, 0.13)`,preBg:`rgba(201, 197, 190, 0.05)`,preBorder:`rgba(201, 197, 190, 0.13)`,hljs:{comment:`#837e76`,keyword:`#7395b3`,string:`#9dbe8e`,number:`#d9a184`,title:`#8fb0ce`,type:`#b39bc9`,variable:`#c9c5be`,deletion:`#c98a8a`},thBg:`rgba(115, 149, 179, 0.14)`,selectionBg:`rgba(115, 149, 179, 0.3)`,reasoningHeaderBg:`rgba(115, 149, 179, 0.14)`,reasoningBodyBg:`rgba(115, 149, 179, 0.08)`,sendFormBg:`rgba(28, 32, 39, 0.97)`,sendFormShadow:`0 -1px 6px rgba(0, 0, 0, 0.28)`,textareaBg:`rgba(201, 197, 190, 0.07)`,textareaBorder:`rgba(201, 197, 190, 0.14)`,textareaPlaceholder:`rgba(201, 197, 190, 0.38)`,qrBtnBg:`rgba(38, 44, 52, 0.9)`,nativeColors:{mainText:`rgba(201, 197, 190, 1)`,italicsText:`rgba(115, 149, 179, 1)`,underlineText:`rgba(198, 130, 99, 1)`,quoteText:`rgba(115, 149, 179, 1)`,blurTint:`rgba(28, 32, 39, 0.97)`,chatTint:`rgba(26, 30, 36, 0.95)`,userMesBlurTint:`rgba(38, 44, 52, 0.94)`,botMesBlurTint:`rgba(29, 34, 41, 0.94)`,border:`rgba(201, 197, 190, 0.14)`}})}var E6={"--sh-bg-solid":`#e4dfd5`,"--sh-bg-rail":`#dcd6ca`,"--sh-bg-side":`#e7e2d8`,"--sh-bg-main":`#ece8e0`,"--sh-bg-card":`#f5f2eb`,"--sh-bg-card-hover":`#ebe6dc`,"--sh-bg-input":`#e2ddd2`,"--sh-fg":`#2c3036`,"--sh-fg2":`#555c66`,"--sh-fg3":`#7c828c`,"--sh-line":`rgba(44, 48, 54, 0.14)`,"--sh-line-strong":`rgba(44, 48, 54, 0.24)`,"--sh-hover":`rgba(74, 105, 132, 0.085)`,"--sh-inset-hi":`rgba(255, 253, 248, 0.85)`,"--sh-accent":`#4a6984`,"--sh-accent-fg":`#3b5870`,"--sh-ring":`rgba(74, 105, 132, 0.24)`,"--sh-sel-bg":`rgba(74, 105, 132, 0.12)`,"--sh-sel-line":`rgba(74, 105, 132, 0.44)`,"--sh-sel-fg":`#2c3036`,"--sh-primary":`#4a6984`,"--sh-primary-fg":`#fffdf8`,"--sh-primary-hover":`#3b5870`,"--sh-danger":`#b84440`,"--sh-danger-bg":`rgba(184, 68, 64, 0.1)`,"--sh-danger-line":`rgba(184, 68, 64, 0.34)`,"--sh-warn":`#b66c49`,"--sh-shadow-xs":`0 1px 2px rgba(44, 48, 54, 0.07)`,"--sh-shadow-sm":`0 2px 8px rgba(44, 48, 54, 0.09), inset 0 1px 0 rgba(255, 253, 248, 0.8)`,"--sh-shadow-md":`0 10px 28px rgba(44, 48, 54, 0.14), inset 0 1px 0 rgba(255, 253, 248, 0.88)`,"--sh-backdrop":`rgba(44, 48, 54, 0.32)`},eb={"--SmartThemeEmColor":`#4a6984`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#4a6984`,"--SmartThemeBorderColor":`rgba(44, 48, 54, 0.2)`,"--SmartThemeBlurTintColor":`#f5f2eb`,"--SmartThemeChatTintColor":`#ece8e0`,"--SmartThemeUserMesBlurTintColor":`#e7e2d8`,"--SmartThemeBotMesBlurTintColor":`#f5f2eb`,"--black30a":`rgba(44, 48, 54, 0.05)`,"--black50a":`rgba(44, 48, 54, 0.085)`,"--black70a":`rgba(44, 48, 54, 0.13)`,"--black90a":`rgba(44, 48, 54, 0.19)`,"--grey10":`#e3ded4`,"--grey30":`#cdc7ba`,"--grey30a":`rgba(44, 48, 54, 0.085)`,"--grey50":`#9398a0`,"--grey70":`#606770`,"--grey7070a":`rgba(44, 48, 54, 0.15)`,"--white20a":`rgba(44, 48, 54, 0.055)`,"--white30a":`rgba(44, 48, 54, 0.095)`,"--white50a":`rgba(44, 48, 54, 0.48)`,"--white70a":`rgba(44, 48, 54, 0.72)`,"--italics-text-color":`#4a6984`,"--quote-text-color":`#4a6984`,"--chat-tint-color":`#ece8e0`,"--blur-tint-color":`#f5f2eb`,"--border-color":`rgba(44, 48, 54, 0.22)`,"--button-hover-bg":`#e2ddd2`},tb={"--sh-bg-solid":`#1a1e24`,"--sh-bg-rail":`#14181e`,"--sh-bg-side":`#191d23`,"--sh-bg-main":`#1d2229`,"--sh-bg-card":`#262c34`,"--sh-bg-card-hover":`#2e3540`,"--sh-bg-input":`#15191f`,"--sh-fg":`#d4d0c8`,"--sh-fg2":`rgba(201, 197, 190, 0.74)`,"--sh-fg3":`rgba(201, 197, 190, 0.5)`,"--sh-line":`rgba(201, 197, 190, 0.11)`,"--sh-line-strong":`rgba(201, 197, 190, 0.2)`,"--sh-hover":`rgba(115, 149, 179, 0.11)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.045)`,"--sh-accent":`#7395b3`,"--sh-accent-fg":`#8fb0ce`,"--sh-ring":`rgba(115, 149, 179, 0.3)`,"--sh-sel-bg":`rgba(115, 149, 179, 0.16)`,"--sh-sel-line":`rgba(115, 149, 179, 0.45)`,"--sh-sel-fg":`#e2ded6`,"--sh-primary":`#6387a7`,"--sh-primary-fg":`#f6f4ef`,"--sh-primary-hover":`#7395b3`,"--sh-danger":`#d97875`,"--sh-danger-bg":`rgba(217, 120, 117, 0.14)`,"--sh-danger-line":`rgba(217, 120, 117, 0.36)`,"--sh-warn":`#c68263`,"--sh-shadow-xs":`0 1px 2px rgba(0, 0, 0, 0.36)`,"--sh-shadow-sm":`0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,"--sh-shadow-md":`0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,"--sh-backdrop":`rgba(8, 11, 16, 0.62)`},nb={"--SmartThemeEmColor":`#7395b3`,"--SmartThemeUnderlineColor":`#c68263`,"--SmartThemeQuoteColor":`#7395b3`,"--SmartThemeBorderColor":`rgba(201, 197, 190, 0.18)`,"--grey30a":`rgba(201, 197, 190, 0.1)`,"--grey7070a":`rgba(201, 197, 190, 0.16)`,"--white20a":`rgba(201, 197, 190, 0.08)`,"--white30a":`rgba(201, 197, 190, 0.14)`,"--white50a":`rgba(201, 197, 190, 0.5)`,"--white70a":`rgba(201, 197, 190, 0.74)`};function rb(e){return e?.variant===`dusk`}var ib={id:`paper`,label:`纸质`,icon:`fa-solid fa-book-open`,category:`editorial`,surfaceStyle:`matte`,iconSet:`editorial`,description:`温暖再生纸与深色暮色双配色，支持同步至聊天页`,optionsTitle:`纸质配色`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`10px`},variants:[{id:`paper`,label:`文库纸`,icon:`fa-solid fa-book-open`,swatch:`#e4dfd5`,preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},{id:`dusk`,label:`暮色纸`,icon:`fa-regular fa-moon`,swatch:`#1c2026`,preview:{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}}],preview:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/paper/shell.css`,defaultOptions:{variant:`paper`},normalizeOptions(e){return{variant:e?.variant===`dusk`?`dusk`:`paper`}},controls:[],nativeThemeName:x6,nativeThemeNames:[x6,S6],nativeThemeRev:C6,getLabel(e){return rb(e)?`暮色纸`:`文库纸`},getIcon(e){return rb(e)?`fa-regular fa-moon`:`fa-solid fa-book-open`},getPreview(e){return rb(e)?{bg:`#1a1e24`,card:`#262c34`,accent:`#7395b3`,style:`flat`}:{bg:`#e4dfd5`,card:`#f5f2eb`,accent:`#4a6984`,style:`flat`}},getNativeThemeName(e){return rb(e)?S6:x6},matchNativeThemeOptions(e){return e===`BetterTavern - 暮色纸`?{variant:`dusk`}:e===`BetterTavern - 文库纸`?{variant:`paper`}:null},getBootBg(e){return rb(e)?`#1a1e24`:`#ece8e0`},resolveTokens(e){return rb(e)?{tone:`dark`,vars:tb,nativeOverrides:nb}:{tone:`light`,vars:E6,nativeOverrides:eb}},buildNativeTheme(e){return rb(e)?T6():w6()}},ab=new URL(new URL(`wutong-rain.webp`,import.meta.url).href,``+import.meta.url).href,ob=new URL(new URL(`wutong-night.webp`,import.meta.url).href,``+import.meta.url).href,sb=[{id:`wutong-rain`,label:`梧桐雨`,type:`image`,srcUrl:ab,glassTint:[16,32,18],glassTintDeep:[10,22,12],highlightRoll:.1,topShade:.06,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`}},{id:`wutong-night`,label:`梧桐夜雨`,type:`image`,srcUrl:ob,glassTint:[10,22,14],glassTintDeep:[6,15,10],highlightRoll:0,topShade:0,preview:{bg:`#142419`,card:`rgba(255, 255, 255, 0.16)`,accent:`#ffffff`}},{id:`wallpaper`,label:`酒馆壁纸`,type:`wallpaper`,openModule:`backgrounds-button`,glassTint:[14,18,20],glassTintDeep:[10,14,16],highlightRoll:0,topShade:0,preview:{bg:`#161a1e`,card:`rgba(255, 255, 255, 0.14)`,accent:`#ffffff`}}],cb=new Map(sb.map(e=>[e.id,e])),lb=`wutong-rain`;function ub(e){return cb.has(String(e??``))}function db(e){return cb.get(String(e??``))||sb[0]}var fb=`BetterTavern - 玻璃`;function pb(){return{name:fb,blur_strength:0,main_text_color:`rgba(244, 247, 249, 1)`,italics_text_color:`rgba(255, 255, 255, 0.74)`,underline_text_color:`rgba(255, 255, 255, 0.86)`,quote_text_color:`rgba(255, 255, 255, 1)`,blur_tint_color:`rgba(13, 24, 22, 0.62)`,chat_tint_color:`rgba(10, 18, 16, 0.0)`,user_mes_blur_tint_color:`rgba(255, 255, 255, 0.16)`,bot_mes_blur_tint_color:`rgba(13, 28, 24, 0.52)`,shadow_color:`rgba(0, 0, 0, 0.34)`,shadow_width:1,border_color:`rgba(255, 255, 255, 0.22)`,font_scale:1,fast_ui_mode:!1,waifuMode:!1,avatar_style:2,chat_display:0,noShadows:!1,chat_width:52,timer_enabled:!1,timestamps_enabled:!0,timestamp_model_icon:!1,mesIDDisplay_enabled:!1,hideChatAvatars_enabled:!1,message_token_count_enabled:!1,expand_message_actions:!1,custom_css:`/* BetterTavern Built-in Theme: 玻璃 (Glass) [btu-rev:4] */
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
}`}}var mb=new Set([`frosted`,`clear`]),hb=new Set([`off`,`drizzle`,`light`,`normal`,`heavy`]),gb={material:`clear`,rain:`drizzle`,wired:!1,artwork:lb};function _b(e,t){if(!t||typeof t!=`object`)return e;let n={...e};return!Object.hasOwn(t,`material`)&&Object.hasOwn(t,`frost`)?n.material=t.frost===`clear`||t.frost===`off`?`clear`:`frosted`:(t.material===`fine`||t.material===`coarse`)&&(n.material=`frosted`),!Object.hasOwn(t,`rain`)&&(Object.hasOwn(t,`weather`)||Object.hasOwn(t,`fx`)||Object.hasOwn(t,`fxIntensity`))&&(n.rain=t.weather===`none`||t.fx===`none`?`off`:t.fxIntensity===`low`?`drizzle`:t.fxIntensity===`high`?`heavy`:`drizzle`),!Object.hasOwn(t,`wired`)&&typeof t.pattern==`string`&&(n.wired=t.pattern===`wired`),!Object.hasOwn(t,`artwork`)&&t.backdrop===`wallpaper`&&(n.artwork=`wallpaper`),n}function vb(e){let t=e.material===`clear`,n=db(e.artwork),r=t?`0px`:`18px`,i=t?`10px`:`26px`,a=t?`118%`:`138%`,o=`#121518`,s=t?`rgba(10, 14, 16, 0.22)`:`rgba(14, 18, 20, 0.44)`,c=t?`rgba(10, 14, 16, 0.20)`:`rgba(14, 18, 20, 0.42)`,l=t?`rgba(10, 14, 16, 0.16)`:`rgba(14, 18, 20, 0.36)`,u=t?`rgba(10, 14, 16, 0.14)`:`rgba(12, 16, 18, 0.18)`,d=t?`rgba(255, 255, 255, 0.08)`:`rgba(255, 255, 255, 0.10)`,f=t?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.16)`,p=t?`rgba(6, 10, 12, 0.26)`:`rgba(6, 10, 12, 0.34)`,m=t?`linear-gradient(158deg, rgba(16, 20, 22, 0.34), rgba(10, 14, 16, 0.46) 59%, rgba(12, 16, 18, 0.40))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,h=t?`linear-gradient(158deg, rgba(14, 18, 20, 0.78), rgba(10, 14, 16, 0.86) 59%, rgba(12, 16, 18, 0.82))`:`linear-gradient(158deg, rgba(14, 18, 20, 0.82), rgba(10, 14, 16, 0.90) 59%, rgba(12, 16, 18, 0.86))`,g={"--sh-bg-solid":o,"--sh-bg-main":o,"--sh-bg-rail":s,"--sh-bg-side":c,"--sh-bg-card":d,"--sh-bg-card-hover":f,"--sh-bg-input":p,"--sh-bg-bar-float":`rgba(16, 22, 24, 0.50)`,"--sh-bg-drawer":`rgba(16, 21, 24, 0.58)`,"--sh-bar-blur":`blur(20px) saturate(142%)`,"--sh-bg-popover":`rgba(14, 17, 20, 0.93)`,"--sh-bg-modal":`rgba(14, 17, 20, 0.94)`,"--sh-scroll-track-main":`#121518`,"--sh-scroll-track-side":`#14181b`,"--sh-scroll-track-rail":`#121518`,"--sh-scroll-track-card":`#161a1e`,"--sh-scroll-track-input":`#101316`,"--sh-fg":`#ffffff`,"--sh-fg2":`rgba(255, 255, 255, 0.80)`,"--sh-fg3":`rgba(255, 255, 255, 0.54)`,"--sh-line":`rgba(255, 255, 255, 0.16)`,"--sh-line-strong":`rgba(255, 255, 255, 0.28)`,"--sh-hover":`rgba(255, 255, 255, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.28)`,"--sh-accent":`#ffffff`,"--sh-accent-fg":`#ffffff`,"--sh-ring":`rgba(255, 255, 255, 0.30)`,"--sh-sel-bg":`rgba(255, 255, 255, 0.20)`,"--sh-sel-line":`rgba(255, 255, 255, 0.46)`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`rgba(255, 255, 255, 0.92)`,"--sh-primary-fg":`#121619`,"--sh-primary-hover":`#ffffff`,"--sh-danger":`#ff868c`,"--sh-danger-bg":`rgba(255, 110, 118, 0.18)`,"--sh-danger-line":`rgba(255, 134, 140, 0.44)`,"--sh-warn":`#ffd089`,"--sh-shadow-xs":`inset 0 0 0 1px rgba(255, 255, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.16)`,"--sh-shadow-sm":`inset 0 0 0 1px rgba(255, 255, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 8px 24px rgba(0, 0, 0, 0.24)`,"--sh-shadow-md":`0 18px 46px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.22)`,"--sh-backdrop":`rgba(4, 7, 9, 0.42)`,"--gl-ui-blur":r,"--gl-ui-blur-lg":i,"--gl-ui-sat":a,"--gl-spring":`cubic-bezier(0.2, 0.94, 0.32, 1.16)`,"--gl-settle":`cubic-bezier(0.22, 1, 0.36, 1)`,"--gl-text-shadow":`0 1px 3px rgba(0, 0, 0, 0.42)`,"--gl-surface-rail":s,"--gl-surface-side":c,"--gl-surface-head":l,"--gl-surface-ws-backdrop":u,"--gl-surface-float-glass":`linear-gradient(160deg, rgba(20, 26, 28, 0.42), rgba(12, 16, 18, 0.52))`,"--gl-surface-drawer-glass":`linear-gradient(158deg, rgba(22, 28, 30, 0.48), rgba(12, 16, 18, 0.60) 60%, rgba(16, 22, 24, 0.54))`,"--gl-surface-ws-shell":m,"--gl-surface-ws-read":h,"--gl-surface-tile":`linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))`,"--gl-surface-tile-hover":`linear-gradient(145deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.09))`,"--gl-surface-pill":`linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.06))`,"--gl-surface-active":`rgba(255, 255, 255, 0.22)`,"--gl-surface-groove":`rgba(4, 10, 12, 0.28)`,"--gl-surface-pop-shelf":t?`linear-gradient(158deg, rgba(18, 22, 24, 0.36), rgba(10, 14, 16, 0.48) 59%, rgba(12, 16, 18, 0.42))`:`linear-gradient(158deg, rgba(18, 22, 24, 0.46), rgba(10, 14, 16, 0.60) 59%, rgba(12, 16, 18, 0.52))`,"--gl-surface-modal-shelf":t?`linear-gradient(158deg, rgba(16, 20, 22, 0.44), rgba(10, 14, 16, 0.58) 59%, rgba(12, 16, 18, 0.50))`:`linear-gradient(158deg, rgba(16, 20, 22, 0.54), rgba(10, 14, 16, 0.68) 59%, rgba(12, 16, 18, 0.60))`,"--gl-surface-pop":t?`rgba(14, 18, 20, 0.86)`:`rgba(14, 18, 20, 0.90)`,"--gl-surface-modal":h,"--gl-edge":`inset 0 0 0 1px rgba(255, 255, 255, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.28)`,"--gl-edge-strong":`inset 0 0 0 1px rgba(255, 255, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.46), inset 0 -1px 0 rgba(255, 255, 255, 0.10)`,"--gl-rim-grad":`linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.34) 32%, rgba(255, 255, 255, 0.12) 51%, rgba(255, 255, 255, 0.54) 91%, rgba(255, 255, 255, 0.82))`,"--gl-bloom":`radial-gradient(ellipse at 4% -16%, rgba(255, 255, 255, 0.20), transparent 52%)`,"--gl-group-sep":`rgba(255, 255, 255, 0.22)`},_={"--gl-rd-tint":Array.isArray(n.glassTint)?n.glassTint.join(`, `):`14, 18, 20`,"--gl-rd-tint-deep":Array.isArray(n.glassTintDeep)?n.glassTintDeep.join(`, `):`10, 14, 16`,"--gl-rd-a1":t?`0.44`:`0.50`,"--gl-rd-a2":t?`0.56`:`0.62`,"--gl-rd-a3":t?`0.50`:`0.56`,"--gl-rd-user-base-a":t?`0.34`:`0.40`,"--gl-rd-input-a1":t?`0.50`:`0.54`,"--gl-rd-input-a2":t?`0.60`:`0.64`};return{tone:`dark`,bootBg:o,preview:{bg:n.preview?.bg||`#34522f`,card:n.preview?.card||`rgba(255, 255, 255, 0.18)`,accent:n.preview?.accent||`#ffffff`,style:`glass`},vars:g,readerVars:_,nativeOverrides:{"--SmartThemeBlurTintColor":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--SmartThemeChatTintColor":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--SmartThemeUserMesBlurTintColor":t?`rgba(255, 255, 255, 0.09)`:`rgba(255, 255, 255, 0.11)`,"--SmartThemeBotMesBlurTintColor":t?`rgba(10, 16, 18, 0.26)`:`rgba(12, 18, 20, 0.34)`,"--chat-tint-color":t?`rgba(10, 14, 16, 0.24)`:`rgba(12, 16, 18, 0.40)`,"--blur-tint-color":t?`rgba(10, 16, 18, 0.28)`:`rgba(12, 18, 20, 0.36)`,"--grey10":`rgba(255, 255, 255, 0.10)`,"--grey30":`rgba(255, 255, 255, 0.18)`,"--greyCAIbg":`rgba(10, 16, 18, 0.30)`,"--black30a":`rgba(8, 12, 14, 0.20)`,"--black50a":`rgba(8, 12, 14, 0.34)`,"--black70a":`rgba(8, 12, 14, 0.48)`,"--black90a":`rgba(8, 12, 14, 0.62)`}}}var yb={id:`glass`,label:`玻璃`,badge:`耗性能`,icon:`fa-solid fa-droplet`,category:`fx`,surfaceStyle:`glass`,iconSet:`rounded`,keepFxBehindWorkspace:!0,keepFxInReader:!0,description:`通透磨砂玻璃与雨窗氛围，书架与聊天页同步生效（较耗性能）`,optionsTitle:`玻璃`,preview:{bg:`#34522f`,card:`rgba(255, 255, 255, 0.18)`,accent:`#ffffff`,style:`glass`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/glass/shell.css`,nativeThemeName:fb,nativeThemeNames:[fb],nativeThemeRev:4,defaultOptions:gb,normalizeOptions(e,t=null){let n=_b(e||{},t);return{material:mb.has(n.material)?n.material:gb.material,rain:hb.has(n.rain)?n.rain:gb.rain,wired:typeof n.wired==`boolean`?n.wired:gb.wired,artwork:ub(n.artwork)?n.artwork:lb}},controls:[{type:`segment`,key:`material`,label:`玻璃质感`,desc:`切换界面的磨砂或透明效果`,options:[{value:`frosted`,label:`磨砂`},{value:`clear`,label:`透明`}]},{type:`segment`,key:`rain`,label:`窗面雨滴`,desc:`调整窗面雨滴的疏密程度`,options:[{value:`off`,label:`关闭`},{value:`drizzle`,label:`细雨`},{value:`light`,label:`小雨`},{value:`normal`,label:`中雨`},{value:`heavy`,label:`大雨`}]},{type:`toggle`,key:`wired`,label:`夹丝网格`,desc:`在玻璃背景上叠加细密的网格纹理`},{type:`segment`,key:`artwork`,label:`背景画面`,desc:`选择玻璃背后的风景画面`,options:sb.map(e=>({value:e.id,label:e.label,...e.openModule?{openModule:e.openModule}:null}))}],getBootBg(e){return vb(e).bootBg},getPreview(e){return vb(e).preview},getBodyAttrs(e){return{"data-glass-material":mb.has(e.material)?e.material:gb.material,"data-glass-rain":hb.has(e.rain)?e.rain:gb.rain,"data-glass-wired":e.wired?`1`:`0`,"data-glass-artwork":ub(e.artwork)?e.artwork:lb}},resolveTokens(e){let t=vb(e);return{tone:t.tone,vars:t.vars,readerVars:t.readerVars,nativeOverrides:t.nativeOverrides}},buildNativeTheme(){return pb()},async mountFx(e,t){let{mountGlassStage:n}=await a(async()=>{let{mountGlassStage:e}=await import(`./chunks/gl-stage.yh-54FBy.js`);return{mountGlassStage:e}},__vite__mapDeps([0,1]),import.meta.url),r=n(e,t.getState());return r.setPaused(t.isPaused()),r}},bb={"--sh-bg-solid":`#f6efe3`,"--sh-bg-rail":`#ede2cf`,"--sh-bg-side":`#f3eadb`,"--sh-bg-main":`#faf4ea`,"--sh-bg-card":`#fffbf3`,"--sh-bg-card-hover":`#f7eedf`,"--sh-bg-input":`#efe4d3`,"--sh-fg":`#3b2b20`,"--sh-fg2":`#6d5443`,"--sh-fg3":`#967c68`,"--sh-line":`rgba(116, 79, 51, 0.16)`,"--sh-line-strong":`rgba(116, 79, 51, 0.28)`,"--sh-hover":`rgba(201, 109, 59, 0.09)`,"--sh-inset-hi":`rgba(255, 252, 245, 0.9)`,"--sh-accent":`#c96d3b`,"--sh-accent-fg":`#a65326`,"--sh-ring":`rgba(201, 109, 59, 0.26)`,"--sh-sel-bg":`rgba(201, 109, 59, 0.14)`,"--sh-sel-line":`rgba(201, 109, 59, 0.48)`,"--sh-sel-fg":`#3b2b20`,"--sh-primary":`#c96d3b`,"--sh-primary-fg":`#fffaf2`,"--sh-primary-hover":`#b45a2a`,"--sh-danger":`#c24343`,"--sh-danger-bg":`rgba(194, 67, 67, 0.11)`,"--sh-danger-line":`rgba(194, 67, 67, 0.35)`,"--sh-warn":`#c97b32`,"--sh-shadow-xs":`0 1px 2px rgba(72, 46, 26, 0.08)`,"--sh-shadow-sm":`0 3px 10px rgba(72, 46, 26, 0.09), inset 0 1px 0 rgba(255, 252, 245, 0.85)`,"--sh-shadow-md":`0 12px 30px rgba(72, 46, 26, 0.14)`,"--sh-backdrop":`rgba(59, 43, 32, 0.32)`},xb={"--SmartThemeEmColor":`#c96d3b`,"--SmartThemeUnderlineColor":`#d88c52`,"--SmartThemeQuoteColor":`#b45a2a`,"--SmartThemeBorderColor":`rgba(116, 79, 51, 0.22)`,"--SmartThemeBlurTintColor":`#fffbf3`,"--SmartThemeChatTintColor":`#faf4ea`,"--SmartThemeUserMesBlurTintColor":`#f3eadb`,"--SmartThemeBotMesBlurTintColor":`#fffbf3`,"--black30a":`rgba(72, 46, 26, 0.05)`,"--black50a":`rgba(72, 46, 26, 0.09)`,"--black70a":`rgba(72, 46, 26, 0.14)`,"--black90a":`rgba(72, 46, 26, 0.2)`,"--grey10":`#efe5d6`,"--grey30":`#decbb3`,"--grey30a":`rgba(116, 79, 51, 0.1)`,"--grey50":`#9c8370`,"--grey70":`#6d5443`,"--grey7070a":`rgba(116, 79, 51, 0.16)`,"--white20a":`rgba(116, 79, 51, 0.06)`,"--white30a":`rgba(116, 79, 51, 0.1)`,"--white50a":`rgba(116, 79, 51, 0.45)`},Sb={"--sh-bg-solid":`#192030`,"--sh-bg-rail":`#131926`,"--sh-bg-side":`#171d2c`,"--sh-bg-main":`#1b2232`,"--sh-bg-card":`#232c41`,"--sh-bg-card-hover":`#2a354e`,"--sh-bg-input":`#141a28`,"--sh-fg":`#e6eefb`,"--sh-fg2":`#a8bad8`,"--sh-fg3":`#7689ab`,"--sh-line":`rgba(130, 174, 240, 0.16)`,"--sh-line-strong":`rgba(130, 174, 240, 0.28)`,"--sh-hover":`rgba(109, 182, 255, 0.11)`,"--sh-inset-hi":`rgba(216, 232, 255, 0.07)`,"--sh-accent":`#6db6ff`,"--sh-accent-fg":`#8ac7ff`,"--sh-ring":`rgba(109, 182, 255, 0.28)`,"--sh-sel-bg":`rgba(109, 182, 255, 0.16)`,"--sh-sel-line":`rgba(109, 182, 255, 0.48)`,"--sh-sel-fg":`#e6eefb`,"--sh-primary":`#58a4f2`,"--sh-primary-fg":`#0b1422`,"--sh-primary-hover":`#72b4f8`,"--sh-danger":`#ec6f78`,"--sh-danger-bg":`rgba(236, 111, 120, 0.14)`,"--sh-danger-line":`rgba(236, 111, 120, 0.36)`,"--sh-warn":`#e5aa58`,"--sh-shadow-xs":`0 1px 3px rgba(6, 10, 18, 0.35)`,"--sh-shadow-sm":`0 4px 14px rgba(6, 10, 18, 0.4), inset 0 1px 0 rgba(216, 232, 255, 0.06)`,"--sh-shadow-md":`0 14px 32px rgba(6, 10, 18, 0.56)`,"--sh-backdrop":`rgba(6, 10, 18, 0.56)`},Cb={"--SmartThemeEmColor":`#6db6ff`,"--SmartThemeUnderlineColor":`#f0a6ca`,"--SmartThemeQuoteColor":`#8ac7ff`,"--SmartThemeBorderColor":`rgba(130, 174, 240, 0.2)`,"--SmartThemeBlurTintColor":`#232c41`,"--SmartThemeChatTintColor":`#1b2232`,"--SmartThemeUserMesBlurTintColor":`#28334c`,"--SmartThemeBotMesBlurTintColor":`#20283b`,"--black30a":`rgba(6, 10, 18, 0.24)`,"--black50a":`rgba(6, 10, 18, 0.38)`,"--black70a":`rgba(6, 10, 18, 0.54)`,"--black90a":`rgba(6, 10, 18, 0.72)`,"--grey10":`#29334a`,"--grey30":`#3b4866`,"--grey30a":`rgba(130, 174, 240, 0.14)`,"--grey50":`#697c9e`,"--grey70":`#99add0`,"--grey7070a":`rgba(130, 174, 240, 0.22)`,"--white20a":`rgba(216, 232, 255, 0.08)`,"--white30a":`rgba(216, 232, 255, 0.14)`,"--white50a":`rgba(216, 232, 255, 0.48)`};function wb(e){return b6(e===`bluecat`?{name:`BetterTavern - 蓝色猫`,commentTitle:`蓝色猫夜空物语`,colorScheme:`dark`,rev:`cat-blue-1`,ril:{paper:`#1b2232`,paperSoft:`#222b3e`,paperDeep:`#151b28`,ink:`#e4ecfa`,inkSoft:`#9fb3d4`,inkFaint:`rgba(130, 174, 240, 0.18)`,navy:`#6db6ff`,navyFaint:`rgba(109, 182, 255, 0.12)`,apricot:`#f0a6ca`,apricotFaint:`rgba(240, 166, 202, 0.12)`,rule:`rgba(130, 174, 240, 0.12)`,noteBg:`rgba(35, 44, 65, 0.94)`,noteShadow:`0 2px 6px rgba(6, 10, 18, 0.28)`},rd:{surface:`rgba(23, 29, 44, 0.94)`,hover:`rgba(109, 182, 255, 0.14)`,fg:`#e6eefb`,fgMuted:`#a8bad8`,border:`rgba(130, 174, 240, 0.22)`,accent:`#8ac7ff`,accentBg:`rgba(109, 182, 255, 0.18)`,accentBorder:`rgba(109, 182, 255, 0.48)`,shadow:`0 4px 16px rgba(6, 10, 18, 0.44)`},scrollbarColor:`#5c7094`,chatBg:`rgba(27, 34, 50, 0.96)`,avatarShadow:`0 0 0 2px rgba(109, 182, 255, 0.28), 0 2px 6px rgba(6, 10, 18, 0.36)`,mesBlockShadow:`0 1px 3px rgba(6, 10, 18, 0.22)`,dashFillHex:`#6db6ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(109, 182, 255, 0.08)`,blockquoteNestedBorder:`rgba(109, 182, 255, 0.5)`,linkUnderlineColor:`rgba(109, 182, 255, 0.45)`,codeBg:`rgba(216, 232, 255, 0.07)`,codeBorder:`rgba(130, 174, 240, 0.16)`,preBg:`rgba(19, 25, 38, 0.9)`,preBorder:`rgba(130, 174, 240, 0.18)`,hljs:{comment:`#7689ab`,keyword:`#6db6ff`,string:`#8fd9b6`,number:`#f0b889`,title:`#9bd0ff`,type:`#f0a6ca`,variable:`#e4ecfa`,deletion:`#ec6f78`},thBg:`rgba(109, 182, 255, 0.16)`,selectionBg:`rgba(109, 182, 255, 0.32)`,reasoningHeaderBg:`rgba(109, 182, 255, 0.16)`,reasoningBodyBg:`rgba(109, 182, 255, 0.08)`,sendFormBg:`rgba(23, 29, 44, 0.97)`,sendFormShadow:`0 -1px 8px rgba(6, 10, 18, 0.32)`,textareaBg:`rgba(216, 232, 255, 0.07)`,textareaBorder:`rgba(130, 174, 240, 0.18)`,textareaPlaceholder:`rgba(168, 186, 216, 0.42)`,qrBtnBg:`rgba(35, 44, 65, 0.92)`,nativeColors:{mainText:`rgba(228, 236, 250, 1)`,italicsText:`rgba(109, 182, 255, 1)`,underlineText:`rgba(240, 166, 202, 1)`,quoteText:`rgba(138, 199, 255, 1)`,blurTint:`rgba(23, 29, 44, 0.96)`,chatTint:`rgba(27, 34, 50, 0.96)`,userMesBlurTint:`rgba(40, 51, 76, 0.94)`,botMesBlurTint:`rgba(32, 40, 59, 0.94)`,border:`rgba(130, 174, 240, 0.18)`}}:{name:`BetterTavern - 艾露猫`,commentTitle:`艾露猫暖棕日记`,colorScheme:`light`,rev:`cat-palico-1`,ril:{paper:`#faf4ea`,paperSoft:`#f3eadb`,paperDeep:`#ebe0ce`,ink:`#3b2b20`,inkSoft:`#6d5443`,inkFaint:`rgba(116, 79, 51, 0.16)`,navy:`#c96d3b`,navyFaint:`rgba(201, 109, 59, 0.1)`,apricot:`#d88c52`,apricotFaint:`rgba(216, 140, 82, 0.12)`,rule:`rgba(116, 79, 51, 0.12)`,noteBg:`rgba(255, 251, 243, 0.94)`,noteShadow:`0 2px 6px rgba(72, 46, 26, 0.08)`},rd:{surface:`rgba(246, 239, 227, 0.95)`,hover:`rgba(201, 109, 59, 0.1)`,fg:`#3b2b20`,fgMuted:`#6d5443`,border:`rgba(116, 79, 51, 0.24)`,accent:`#a65326`,accentBg:`rgba(201, 109, 59, 0.14)`,accentBorder:`rgba(201, 109, 59, 0.44)`,shadow:`0 4px 16px rgba(72, 46, 26, 0.12)`},scrollbarColor:`#b79e89`,chatBg:`rgba(250, 244, 234, 0.96)`,avatarShadow:`0 0 0 2px rgba(201, 109, 59, 0.24), 0 2px 5px rgba(72, 46, 26, 0.12)`,mesBlockShadow:`0 1px 3px rgba(72, 46, 26, 0.06)`,dashFillHex:`#c96d3b`,dashFillOpacity:`0.5`,blockquoteNestedBg:`rgba(201, 109, 59, 0.06)`,blockquoteNestedBorder:`rgba(201, 109, 59, 0.46)`,linkUnderlineColor:`rgba(201, 109, 59, 0.42)`,codeBg:`rgba(116, 79, 51, 0.06)`,codeBorder:`rgba(116, 79, 51, 0.15)`,preBg:`rgba(243, 234, 219, 0.85)`,preBorder:`rgba(116, 79, 51, 0.16)`,hljs:{comment:`#967c68`,keyword:`#c96d3b`,string:`#5e8855`,number:`#b85c2e`,title:`#8a4c28`,type:`#9d627d`,variable:`#3b2b20`,deletion:`#c24343`},thBg:`rgba(201, 109, 59, 0.12)`,selectionBg:`rgba(201, 109, 59, 0.24)`,reasoningHeaderBg:`rgba(201, 109, 59, 0.12)`,reasoningBodyBg:`rgba(201, 109, 59, 0.06)`,sendFormBg:`rgba(246, 239, 227, 0.97)`,sendFormShadow:`0 -1px 6px rgba(72, 46, 26, 0.08)`,textareaBg:`rgba(255, 251, 243, 0.9)`,textareaBorder:`rgba(116, 79, 51, 0.18)`,textareaPlaceholder:`rgba(116, 79, 51, 0.4)`,qrBtnBg:`rgba(255, 251, 243, 0.92)`,nativeColors:{mainText:`rgba(59, 43, 32, 1)`,italicsText:`rgba(201, 109, 59, 1)`,underlineText:`rgba(216, 140, 82, 1)`,quoteText:`rgba(180, 90, 42, 1)`,blurTint:`rgba(246, 239, 227, 0.96)`,chatTint:`rgba(250, 244, 234, 0.96)`,userMesBlurTint:`rgba(243, 234, 219, 0.94)`,botMesBlurTint:`rgba(255, 251, 243, 0.94)`,border:`rgba(116, 79, 51, 0.2)`}})}var Tb={id:`cat`,label:`猫猫物语`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-cat`,category:`themed`,surfaceStyle:`plush`,iconSet:`cat`,description:`猫咪手账风格，含专属萌系图标与双配色，支持同步聊天页`,optionsTitle:`猫猫系列定制`,shelfLayout:{aspectRatio:`4 / 5`,radiusCard:`16px`,cardBorder:`1.5px solid var(--sh-line-strong)`},variants:[{id:`palico`,label:`艾露猫`,swatch:`#f6efe3`,defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},{id:`bluecat`,label:`蓝色猫`,swatch:`#1b2232`,defaultFx:`sparkles`,preview:{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星光`},{id:`petals`,label:`樱瓣`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/cat/shell.css`,defaultOptions:{variant:`palico`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`bluecat`?`bluecat`:`palico`,fx:e?.fx===`petals`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`cat-2`,getLabel(e){return e?.variant===`bluecat`?`蓝色猫`:`艾露猫`},getPreview(e){return e?.variant===`bluecat`?{bg:`#1b2232`,card:`#232c41`,accent:`#6db6ff`,style:`flat`}:{bg:`#f6efe3`,card:`#fffbf3`,accent:`#c96d3b`,style:`flat`}},getBootBg(e){return e?.variant===`bluecat`?`#1b2232`:`#faf4ea`},resolveTokens(e){return e?.variant===`bluecat`?{tone:`dark`,vars:Sb,nativeOverrides:Cb}:{tone:`light`,vars:bb,nativeOverrides:xb}},buildNativeTheme(e){return wb(e?.variant===`bluecat`?`bluecat`:`palico`)}},Eb={"--sh-bg-solid":`#f3f7fd`,"--sh-bg-rail":`#e7eef9`,"--sh-bg-side":`#edf3fc`,"--sh-bg-main":`#f6f9fe`,"--sh-bg-card":`#ffffff`,"--sh-bg-card-hover":`#eef5ff`,"--sh-bg-input":`#e9f0fb`,"--sh-fg":`#141c2e`,"--sh-fg2":`#3b4b6b`,"--sh-fg3":`#697a9c`,"--sh-line":`rgba(20, 28, 46, 0.18)`,"--sh-line-strong":`rgba(20, 28, 46, 0.34)`,"--sh-hover":`rgba(0, 136, 255, 0.1)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.95)`,"--sh-accent":`#0088ff`,"--sh-accent-fg":`#006bd6`,"--sh-ring":`rgba(0, 136, 255, 0.28)`,"--sh-sel-bg":`rgba(0, 136, 255, 0.14)`,"--sh-sel-line":`#0088ff`,"--sh-sel-fg":`#141c2e`,"--sh-primary":`#0088ff`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#0072db`,"--sh-danger":`#e62e6b`,"--sh-danger-bg":`rgba(230, 46, 107, 0.11)`,"--sh-danger-line":`rgba(230, 46, 107, 0.42)`,"--sh-warn":`#e58e00`,"--sh-shadow-xs":`2px 2px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-sm":`3px 3px 0 rgba(20, 28, 46, 0.14)`,"--sh-shadow-md":`5px 5px 0 rgba(20, 28, 46, 0.18)`,"--sh-backdrop":`rgba(14, 20, 34, 0.36)`},e8={"--SmartThemeEmColor":`#0088ff`,"--SmartThemeUnderlineColor":`#ff3d7f`,"--SmartThemeQuoteColor":`#006bd6`,"--SmartThemeBorderColor":`rgba(20, 28, 46, 0.25)`,"--SmartThemeBlurTintColor":`#ffffff`,"--SmartThemeChatTintColor":`#f6f9fe`,"--SmartThemeUserMesBlurTintColor":`#edf3fc`,"--SmartThemeBotMesBlurTintColor":`#ffffff`,"--black30a":`rgba(20, 28, 46, 0.05)`,"--black50a":`rgba(20, 28, 46, 0.09)`,"--black70a":`rgba(20, 28, 46, 0.15)`,"--black90a":`rgba(20, 28, 46, 0.22)`,"--grey10":`#e8effa`,"--grey30":`#cfdaf0`,"--grey30a":`rgba(20, 28, 46, 0.1)`,"--grey50":`#7a8caf`,"--grey70":`#465778`,"--grey7070a":`rgba(20, 28, 46, 0.18)`,"--white20a":`rgba(20, 28, 46, 0.06)`,"--white30a":`rgba(20, 28, 46, 0.1)`,"--white50a":`rgba(20, 28, 46, 0.5)`},t8={"--sh-bg-solid":`#131420`,"--sh-bg-rail":`#0e0f18`,"--sh-bg-side":`#161827`,"--sh-bg-main":`#151725`,"--sh-bg-card":`#1e2034`,"--sh-bg-card-hover":`#262943`,"--sh-bg-input":`#10121e`,"--sh-fg":`#f4f6ff`,"--sh-fg2":`#b2b8d6`,"--sh-fg3":`#7c84ab`,"--sh-line":`rgba(255, 79, 154, 0.22)`,"--sh-line-strong":`rgba(56, 214, 255, 0.36)`,"--sh-hover":`rgba(255, 79, 154, 0.12)`,"--sh-inset-hi":`rgba(255, 255, 255, 0.08)`,"--sh-accent":`#ff4f9a`,"--sh-accent-fg":`#ff77b3`,"--sh-ring":`rgba(255, 79, 154, 0.34)`,"--sh-sel-bg":`rgba(255, 79, 154, 0.18)`,"--sh-sel-line":`#ff4f9a`,"--sh-sel-fg":`#ffffff`,"--sh-primary":`#ff4f9a`,"--sh-primary-fg":`#ffffff`,"--sh-primary-hover":`#ff68a8`,"--sh-danger":`#ff5b6e`,"--sh-danger-bg":`rgba(255, 91, 110, 0.16)`,"--sh-danger-line":`rgba(255, 91, 110, 0.42)`,"--sh-warn":`#ffd159`,"--sh-shadow-xs":`2px 2px 0 rgba(56, 214, 255, 0.22)`,"--sh-shadow-sm":`3px 3px 0 rgba(255, 79, 154, 0.28)`,"--sh-shadow-md":`5px 5px 0 rgba(255, 79, 154, 0.36)`,"--sh-backdrop":`rgba(6, 7, 14, 0.62)`},n8={"--SmartThemeEmColor":`#ff4f9a`,"--SmartThemeUnderlineColor":`#38d6ff`,"--SmartThemeQuoteColor":`#ff77b3`,"--SmartThemeBorderColor":`rgba(56, 214, 255, 0.28)`,"--SmartThemeBlurTintColor":`#1e2034`,"--SmartThemeChatTintColor":`#151725`,"--SmartThemeUserMesBlurTintColor":`#252742`,"--SmartThemeBotMesBlurTintColor":`#1b1d30`,"--black30a":`rgba(6, 7, 14, 0.26)`,"--black50a":`rgba(6, 7, 14, 0.42)`,"--black70a":`rgba(6, 7, 14, 0.58)`,"--black90a":`rgba(6, 7, 14, 0.76)`,"--grey10":`#252740`,"--grey30":`#35395a`,"--grey30a":`rgba(56, 214, 255, 0.16)`,"--grey50":`#6f77a0`,"--grey70":`#a8b0d4`,"--grey7070a":`rgba(56, 214, 255, 0.22)`,"--white20a":`rgba(244, 246, 255, 0.08)`,"--white30a":`rgba(244, 246, 255, 0.14)`,"--white50a":`rgba(244, 246, 255, 0.5)`};function r8(e){return b6(e===`neon`?{name:`BetterTavern - 霓虹漫`,commentTitle:`霓虹夜街分镜`,colorScheme:`dark`,rev:`anime-neon-1`,ril:{paper:`#151725`,paperSoft:`#1b1d30`,paperDeep:`#10121d`,ink:`#f4f6ff`,inkSoft:`#b2b8d6`,inkFaint:`rgba(56, 214, 255, 0.2)`,navy:`#ff4f9a`,navyFaint:`rgba(255, 79, 154, 0.12)`,apricot:`#38d6ff`,apricotFaint:`rgba(56, 214, 255, 0.12)`,rule:`rgba(56, 214, 255, 0.16)`,noteBg:`rgba(30, 32, 52, 0.95)`,noteShadow:`3px 3px 0 rgba(255, 79, 154, 0.24)`},rd:{surface:`rgba(22, 24, 39, 0.95)`,hover:`rgba(255, 79, 154, 0.14)`,fg:`#f4f6ff`,fgMuted:`#b2b8d6`,border:`rgba(56, 214, 255, 0.3)`,accent:`#ff77b3`,accentBg:`rgba(255, 79, 154, 0.2)`,accentBorder:`#ff4f9a`,shadow:`3px 3px 0 rgba(255, 79, 154, 0.28)`},scrollbarColor:`#6972a0`,chatBg:`rgba(21, 23, 37, 0.96)`,avatarShadow:`2px 2px 0 #ff4f9a`,mesBlockShadow:`0 1px 3px rgba(6, 7, 14, 0.24)`,dashFillHex:`#ff4f9a`,dashFillOpacity:`0.6`,blockquoteNestedBg:`rgba(56, 214, 255, 0.08)`,blockquoteNestedBorder:`#38d6ff`,linkUnderlineColor:`rgba(56, 214, 255, 0.5)`,codeBg:`rgba(244, 246, 255, 0.07)`,codeBorder:`rgba(56, 214, 255, 0.2)`,preBg:`rgba(14, 15, 24, 0.92)`,preBorder:`rgba(56, 214, 255, 0.24)`,hljs:{comment:`#7c84ab`,keyword:`#ff4f9a`,string:`#7df5b8`,number:`#ffd159`,title:`#38d6ff`,type:`#b894ff`,variable:`#f4f6ff`,deletion:`#ff5b6e`},thBg:`rgba(255, 79, 154, 0.16)`,selectionBg:`rgba(255, 79, 154, 0.34)`,reasoningHeaderBg:`rgba(56, 214, 255, 0.14)`,reasoningBodyBg:`rgba(56, 214, 255, 0.07)`,sendFormBg:`rgba(16, 18, 30, 0.97)`,sendFormShadow:`0 -2px 0 rgba(56, 214, 255, 0.24)`,textareaBg:`rgba(244, 246, 255, 0.06)`,textareaBorder:`rgba(56, 214, 255, 0.26)`,textareaPlaceholder:`rgba(178, 184, 214, 0.42)`,qrBtnBg:`rgba(30, 32, 52, 0.94)`,nativeColors:{mainText:`rgba(244, 246, 255, 1)`,italicsText:`rgba(255, 79, 154, 1)`,underlineText:`rgba(56, 214, 255, 1)`,quoteText:`rgba(255, 119, 179, 1)`,blurTint:`rgba(22, 24, 39, 0.96)`,chatTint:`rgba(21, 23, 37, 0.96)`,userMesBlurTint:`rgba(37, 39, 66, 0.94)`,botMesBlurTint:`rgba(27, 29, 48, 0.94)`,border:`rgba(56, 214, 255, 0.26)`}}:{name:`BetterTavern - 青空漫`,commentTitle:`青空少年漫分镜`,colorScheme:`light`,rev:`anime-cyan-1`,ril:{paper:`#f6f9fe`,paperSoft:`#edf3fc`,paperDeep:`#e2ecfa`,ink:`#141c2e`,inkSoft:`#3b4b6b`,inkFaint:`rgba(20, 28, 46, 0.18)`,navy:`#0088ff`,navyFaint:`rgba(0, 136, 255, 0.1)`,apricot:`#ff3d7f`,apricotFaint:`rgba(255, 61, 127, 0.1)`,rule:`rgba(20, 28, 46, 0.14)`,noteBg:`rgba(255, 255, 255, 0.96)`,noteShadow:`3px 3px 0 rgba(20, 28, 46, 0.12)`},rd:{surface:`rgba(237, 243, 252, 0.96)`,hover:`rgba(0, 136, 255, 0.12)`,fg:`#141c2e`,fgMuted:`#3b4b6b`,border:`rgba(20, 28, 46, 0.28)`,accent:`#006bd6`,accentBg:`rgba(0, 136, 255, 0.14)`,accentBorder:`#0088ff`,shadow:`3px 3px 0 rgba(20, 28, 46, 0.14)`},scrollbarColor:`#7a90b8`,chatBg:`rgba(246, 249, 254, 0.97)`,avatarShadow:`2px 2px 0 #141c2e`,mesBlockShadow:`0 1px 2px rgba(20, 28, 46, 0.08)`,dashFillHex:`#0088ff`,dashFillOpacity:`0.55`,blockquoteNestedBg:`rgba(0, 136, 255, 0.06)`,blockquoteNestedBorder:`#0088ff`,linkUnderlineColor:`rgba(0, 136, 255, 0.45)`,codeBg:`rgba(20, 28, 46, 0.06)`,codeBorder:`rgba(20, 28, 46, 0.18)`,preBg:`rgba(237, 243, 252, 0.9)`,preBorder:`rgba(20, 28, 46, 0.2)`,hljs:{comment:`#697a9c`,keyword:`#0088ff`,string:`#0e8f65`,number:`#ff3d7f`,title:`#005bb5`,type:`#6f42c1`,variable:`#141c2e`,deletion:`#e62e6b`},thBg:`rgba(0, 136, 255, 0.12)`,selectionBg:`rgba(0, 136, 255, 0.22)`,reasoningHeaderBg:`rgba(0, 136, 255, 0.11)`,reasoningBodyBg:`rgba(0, 136, 255, 0.05)`,sendFormBg:`rgba(237, 243, 252, 0.98)`,sendFormShadow:`0 -2px 0 rgba(20, 28, 46, 0.14)`,textareaBg:`#ffffff`,textareaBorder:`rgba(20, 28, 46, 0.24)`,textareaPlaceholder:`rgba(59, 75, 107, 0.45)`,qrBtnBg:`#ffffff`,nativeColors:{mainText:`rgba(20, 28, 46, 1)`,italicsText:`rgba(0, 136, 255, 1)`,underlineText:`rgba(255, 61, 127, 1)`,quoteText:`rgba(0, 107, 214, 1)`,blurTint:`rgba(237, 243, 252, 0.96)`,chatTint:`rgba(246, 249, 254, 0.97)`,userMesBlurTint:`rgba(237, 243, 252, 0.95)`,botMesBlurTint:`rgba(255, 255, 255, 0.95)`,border:`rgba(20, 28, 46, 0.22)`}})}var i8={id:`anime`,label:`动漫 Pop`,locked:!0,lockedReason:`该主题尚未完成，敬请期待`,inTopbarCycle:!1,icon:`fa-solid fa-bolt`,category:`pop`,surfaceStyle:`comic`,iconSet:`pop`,description:`明快漫画分镜风格，提供青空与霓虹双配色，支持同步聊天页`,optionsTitle:`动漫 Pop 定制`,shelfLayout:{aspectRatio:`5 / 7`,radiusCard:`9px`,cardBorder:`2px solid var(--sh-line-strong)`,cardShadow:`3px 3px 0 var(--sh-line)`},variants:[{id:`cyan`,label:`青空漫`,swatch:`#f3f7fd`,defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},{id:`neon`,label:`霓虹漫`,swatch:`#151725`,defaultFx:`sparkles`,preview:{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}}],fxPresets:[{id:`sparkles`,label:`星闪`},{id:`snow`,label:`流光`},{id:`none`,label:`关闭`}],defaultFx:`sparkles`,preview:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`},capabilities:{shell:!0,reader:!0},shellCss:`themes/skins/anime/shell.css`,defaultOptions:{variant:`cyan`,fx:`sparkles`},normalizeOptions(e){return{variant:e?.variant===`neon`?`neon`:`cyan`,fx:e?.fx===`snow`||e?.fx===`none`?e.fx:`sparkles`}},controls:[],nativeThemeRev:`anime-1`,getLabel(e){return e?.variant===`neon`?`霓虹漫`:`青空漫`},getPreview(e){return e?.variant===`neon`?{bg:`#151725`,card:`#1e2034`,accent:`#ff4f9a`,style:`flat`}:{bg:`#f3f7fd`,card:`#ffffff`,accent:`#0088ff`,style:`flat`}},getBootBg(e){return e?.variant===`neon`?`#151725`:`#f6f9fe`},resolveTokens(e){return e?.variant===`neon`?{tone:`dark`,vars:t8,nativeOverrides:n8}:{tone:`light`,vars:Eb,nativeOverrides:e8}},buildNativeTheme(e){return r8(e?.variant===`neon`?`neon`:`cyan`)}},a8=new Map,o8=new Set;function s8(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({...r,id:e,label:String(r.label??e).trim()||e}))}return t}function c8(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){if(typeof r==`string`){let e=r.trim();if(!e||n.has(e))continue;n.add(e),t.push({id:e,label:e});continue}if(!r||typeof r!=`object`)continue;let e=String(r.id??``).trim();e&&/^[a-z0-9_-]+$/i.test(e)&&!n.has(e)&&(n.add(e),t.push({id:e,label:String(r.label??e).trim()||e,hint:r.hint?String(r.hint):``}))}return t}function l8(e){if(!e||typeof e!=`object`)return null;let t=String(e.id??``).trim();if(!t||!/^[a-z0-9_-]+$/i.test(t))return null;let n=String(e.label??t).trim()||t,r={shell:!!e.capabilities?.shell,reader:!!e.capabilities?.reader,nativeSync:!!(e.capabilities?.nativeSync??e.capabilities?.reader)},i=s8(e.variants),a=c8(e.fxPresets),o=e.defaultOptions&&typeof e.defaultOptions==`object`?{...e.defaultOptions}:{};i.length>0&&!o.variant&&(o.variant=i[0].id);let s=typeof e.defaultFx==`string`&&e.defaultFx.trim()?e.defaultFx.trim():`none`;return a.length>0&&o.fx===void 0&&(o.fx=s),{...e,id:t,label:n,badge:String(e.badge??``).trim(),locked:!!e.locked,lockedReason:String(e.lockedReason??`该主题尚未完成，敬请期待`).trim()||`该主题尚未完成，敬请期待`,icon:String(e.icon??`fa-solid fa-palette`),description:String(e.description??``),category:String(e.category??`custom`),inTopbarCycle:!e.locked&&e.inTopbarCycle!==!1,surfaceStyle:String(e.surfaceStyle??`default`),iconSet:String(e.iconSet??`default`),variants:i,fxPresets:a,defaultFx:s,shelfLayout:e.shelfLayout&&typeof e.shelfLayout==`object`?{...e.shelfLayout}:null,preview:e.preview&&typeof e.preview==`object`?{...e.preview}:null,capabilities:r,defaultOptions:o,controls:Array.isArray(e.controls)?e.controls:[]}}function u8(){for(let e of[...o8])try{e()}catch{}}function d8(e,{replace:t=!0}={}){let n=l8(e);return n?!t&&a8.has(n.id)?!1:(a8.set(n.id,n),u8(),!0):(console.warn(`[BetterTavern UI] 无效的皮肤描述符，已忽略:`,e),!1)}function f8(e){return!e||e===`theme`||!a8.has(e)?!1:(a8.delete(e),u8(),!0)}function p8(){return[...a8.values()]}function m8(e,{includeLocked:t=!1}={}){let n=String(e??``),r=a8.get(n);return r&&(t||!r.locked)?r:a8.get(`theme`)??[...a8.values()].find(e=>!e.locked)??[...a8.values()][0]??null}function h8(){let e=new Set([`BetterTavern UI`]);for(let t of a8.values())if(t.capabilities?.reader&&(t.nativeThemeName&&e.add(t.nativeThemeName),Array.isArray(t.nativeThemeNames)))for(let n of t.nativeThemeNames)n&&e.add(String(n));return e}function g8(e){let t=String(e??``).trim();if(!t)return null;for(let e of a8.values())if(e.capabilities?.reader){if(typeof e.matchNativeThemeOptions==`function`){let n=e.matchNativeThemeOptions(t);if(n)return{skin:e,optionsPatch:n}}if(e.nativeThemeName===t||Array.isArray(e.nativeThemeNames)&&e.nativeThemeNames.includes(t))return{skin:e,optionsPatch:null}}return null}function _8(e,t=null){let n=e?.defaultOptions??{},r={...n};if(t&&typeof t==`object`&&!Array.isArray(t)){for(let[e,i]of Object.entries(t))if(Object.hasOwn(n,e)){let t=n[e];if(typeof t==`boolean`)r[e]=!!i;else if(typeof t==`number`){let t=Number(i);Number.isFinite(t)&&(r[e]=t)}else typeof t==`string`&&typeof i==`string`&&i.length>0&&(r[e]=i)}}return typeof e?.normalizeOptions==`function`?e.normalizeOptions(r,t):r}function v8(e,t={}){let n=Array.isArray(e?.variants)?e.variants:[];if(!n.length)return null;let r=String(t?.variant??e?.defaultOptions?.variant??n[0]?.id??``).trim();return n.find(e=>e.id===r)||n[0]||null}function y8(e,t={},n=null){let r=Array.isArray(e?.fxPresets)?e.fxPresets:[];if(!r.length)return`none`;let i=new Set(r.map(e=>e.id)),a=String(t?.fx??``).trim();if(a&&i.has(a))return a;let o=String(n?.defaultFx??``).trim();if(o&&i.has(o))return o;let s=String(e?.defaultFx??``).trim();return s&&i.has(s)?s:`none`}function b8(e,t={}){if(!e)return{options:{},variant:null,fxPreset:`none`,label:`跟随主题`,icon:`fa-solid fa-palette`,surfaceStyle:`default`,iconSet:`default`,shelfLayout:{},preview:{}};let n=_8(e,t),r=v8(e,n);return{options:n,variant:r,fxPreset:y8(e,n,r),label:typeof e.getLabel==`function`?e.getLabel(n,r):r?.label?`${e.label} · ${r.label}`:e.label,icon:typeof e.getIcon==`function`?e.getIcon(n,r):r?.icon||e.icon||`fa-solid fa-palette`,surfaceStyle:String(n.surfaceStyle||r?.surfaceStyle||e.surfaceStyle||`default`),iconSet:String(n.iconSet||r?.iconSet||e.iconSet||`default`),shelfLayout:{...e.shelfLayout||{},...r?.shelfLayout||{}},preview:{...e.preview||{},...r?.preview||{}}}}d8(t6),d8(y6),d8(yb),d8(ib),d8(Tb),d8(i8);var x8=`input, textarea, select, [contenteditable="true"], .neo-range-slider, .st-col-resizer, .st-pc-frame, .st-phone-frame, .st-mob-chips, .st-ws-mob-tabs, .st-ws-mrail, .st-wi-mob-chips, .st-wi-hub-tools, .st-cbar-left, .st-d-tabs, .st-wi-ed-banner`,S8=`input, textarea, select, [contenteditable="true"], .neo-range-slider`;function C8(e,t){let n=u(e)?e:null;for(;n&&n!==t&&n!==document.body;){if(n.scrollWidth>n.clientWidth+2){let e=getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`)return!0}n=n.parentElement}return!1}function w8(e,{maxWidth:t=768,isOpen:n,canOpen:r=()=>!0,canClose:i=()=>!0,onOpen:a,onClose:o,extraExcludeSelector:s=``}={}){if(!e||typeof n!=`function`)return()=>{};let c=!1,l=``,d=!1,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=s?`${x8}, ${s}`:x8,b=()=>{c=!1,l=``,f=!1},x=(a,o,s,f)=>{if(b(),window.innerWidth>t)return!1;let v=!!n();if(v?!i():!r())return!1;let x=u(o)?o:null;if(x){if(v){if(x.closest(S8))return!1}else if(x.closest(y)||C8(x,e))return!1}return c=!0,l=a,d=v,p=s,m=f,h=s,g=f,_=performance.now(),!0},S=(e,t)=>{h=e,g=t;let n=h-p,r=g-m;if(!f){let e=Math.abs(n),t=Math.abs(r);if(e<14&&t<14)return;if(t*1.35>=e||!d&&n<0||d&&n>0){b();return}f=!0}},C=()=>{if(!c||!f){b();return}let e=h-p,s=g-m,l=Math.max(1,performance.now()-_),u=Math.abs(e),v=Math.abs(s),y=u/l,x=d;b(),window.innerWidth>t||l>700||(x?e<0&&(u>=48||u>=32&&y>=.32)&&u>=v*1.35&&v<=72&&n()&&i()&&o?.():e>0&&(u>=56||u>=36&&y>=.36)&&u>=v*1.5&&v<=64&&!n()&&r()&&a?.())},w=e=>{if(v=performance.now(),!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];x(`touch`,e.target,t.clientX,t.clientY)},T=e=>{if(!c||l!==`touch`)return;if(!e.touches||e.touches.length!==1){b();return}let t=e.touches[0];S(t.clientX,t.clientY)},E=()=>{l===`touch`&&C()},D=e=>{e.button===0&&(performance.now()-v<700||(document.documentElement?.classList.contains(`__tt-touch-active`)||(navigator.maxTouchPoints||0)>1||window.matchMedia?.(`(pointer: coarse)`)?.matches)&&x(`mouse`,e.target,e.clientX,e.clientY))},O=e=>{c&&l===`mouse`&&(e.buttons&1?S(e.clientX,e.clientY):C())},k=()=>{l===`mouse`&&C()};return e.addEventListener(`touchstart`,w,{passive:!0}),e.addEventListener(`touchmove`,T,{passive:!0}),e.addEventListener(`touchend`,E,{passive:!0}),e.addEventListener(`touchcancel`,b,{passive:!0}),e.addEventListener(`mousedown`,D,{passive:!0}),window.addEventListener(`mousemove`,O,{passive:!0}),window.addEventListener(`mouseup`,k,{passive:!0}),window.addEventListener(`blur`,b),()=>{b(),e.removeEventListener(`touchstart`,w),e.removeEventListener(`touchmove`,T),e.removeEventListener(`touchend`,E),e.removeEventListener(`touchcancel`,b),e.removeEventListener(`mousedown`,D),window.removeEventListener(`mousemove`,O),window.removeEventListener(`mouseup`,k),window.removeEventListener(`blur`,b)}}var T8=`st-shelf`,E8=`st-tag-manager`,ex=`st-batch-tag-modal`,tx=`st-batch-del-modal`,nx=`st-batch-lore-modal`,rx=150,ix=48,ax=5,ox=8,sx=6500,cx=32,lx=36,ux=12,dx=4,fx=600,px=420,mx=8,hx=768,gx=`better-tavern-ui:mob-shelf-folded:v1`,_x=`better-tavern-ui:mob-chips-collapsed:v1`,vx=20,yx=24,bx=220,xx=[`#4f8cff`,`#34c38f`,`#f5a623`,`#ef6461`,`#a855f7`,`#ec4899`,`#06b6d4`,`#84cc16`,`#f97316`,`#64748b`],Sx=[{id:`recent`,label:`最近聊天`},{id:`name_asc`,label:`A - Z`},{id:`name_desc`,label:`Z - A`},{id:`newest`,label:`最新创建`},{id:`oldest`,label:`最旧创建`},{id:`fav`,label:`收藏夹优先`},{id:`most_chats`,label:`最多聊天`},{id:`least_chats`,label:`最少聊天`},{id:`most_tokens`,label:`最多词符`},{id:`least_tokens`,label:`最少词符`},{id:`random`,label:`随机排序`},{id:`play`,label:`游玩时长`},{id:`words`,label:`聊天字数`}],q={mounted:!1,els:null,tagMgrEl:null,batchTagEl:null,batchDelEl:null,batchLoreEl:null,filter:`all`,onlyFav:!1,selectedFilterTags:new Set,tagFilterMode:`and`,query:``,sort:N().shelfSort||`recent`,randomRanks:new Map,openMenu:null,enteringRead:!1,cachedSnap:null,lastVisibleRows:[],lastVisibleAvatars:[],hasVisibleWorldSlot:!1,hiddenSummary:{count:0,tags:[],hasQuery:!1},hiddenJumpTimer:0,searchFilterTimer:0,resizeRafId:0,unsubUpdater:null,onWindowResizeHandler:null,onCacheClearedHandler:null,unbindSwipe:null,draggingCharAvatars:[],draggingTagIds:[],charSelectMode:!1,selectedCharAvatars:new Set,lastSelectedCharAvatar:null,suppressCardClickUntil:0,tagSelectMode:!1,selectedTagIds:new Set,lastSelectedTagId:null,tagBatchColorOpen:!1,suppressTagClickUntil:0,tagMgrOpen:!1,tagMgrQuery:``,tagMgrSelected:new Set,tagMgrColorId:null,batchTagOpen:!1,batchTagQuery:``,batchTagChanges:new Map,batchDelOpen:!1,batchDelBusy:!1,batchDelAvatars:[],batchDelWorlds:[],batchLoreOpen:!1,batchLoreBusy:!1,batchLoreScanning:!1,batchLoreScanSeq:0,batchLoreCancel:!1,batchLoreScope:`all`,batchLoreQuery:``,batchLoreRenderLimit:120,batchLoreIncludeDangling:!0,batchLoreItems:[],batchLoreBookCache:new Map,batchLoreSelected:new Set,batchLoreSkippedBound:0,batchLoreDanglingCount:0,batchLoreTotalScanned:0,batchLoreSourceAvatars:null,onSkinCycle:null,onOpenWorldInfo:null,onOpenBatchImport:null,onOpenNativeChars:null};function J(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function Cx(...e){console.log(`%c[BetterTavern UI / 书架]`,`color:#4f8cff`,...e)}function wx(){let e=m()?.characters;return Array.isArray(e)?e:[]}function Tx(){let e=m()?.characterId;if(e==null||e===``)return-1;let t=Number(e);return Number.isFinite(t)?t:-1}function Ex(){let e=m();if(!e)return;let t=Tx(),n=t>=0?e.characters?.[t]:null;n?.avatar&&(to(),_a(),ia({avatar:n.avatar,name:n.name,chat:String(e.chatId??n.chat??``).replace(/\.jsonl$/i,``)}))}var e5=null;function t5(e=m()){return e?Tx()>=0||e.groupId||document.getElementById(`chat`)?.getAttribute(`data-tt-chat-surface`)===`bounded`?!0:!document.querySelector(`#chat > .welcomePanel`)&&Array.isArray(e.chat)&&e.chat.length>0:!1}async function n5({alreadyCaptured:e=!1}={}){if(e5)return e5;let t=m();if(!t||(e||Ex(),!t5(t)))return!0;let n=(async()=>{document.body.classList.add(`st-shelf-exiting`);try{try{let e=await a(()=>import(`/script.js`),[],import.meta.url);if(typeof e.closeCurrentChat==`function`)return await e.closeCurrentChat()!==!1}catch(e){Cx(`调用 closeCurrentChat 失败，尝试兜底按钮:`,e)}let e=document.getElementById(`option_close_chat`);return e instanceof HTMLElement&&e.click(),!0}finally{document.body.classList.remove(`st-shelf-exiting`)}})();e5=n;try{return await n}finally{e5===n&&(e5=null)}}function r5(e){return window.innerWidth<=768?e.cardWidthMobile:e.cardWidthDesktop}function i5(e){let t=!!e;q.els?.shelf?.classList.toggle(`is-side-open`,t),t&&gv(!1)}var a5=new WeakMap;function o5(e){let t=Number(e?.date_added);if(Number.isFinite(t)&&t>0)return t;let n=e?.create_date;if(typeof n==`number`&&Number.isFinite(n))return n;if(typeof n==`string`&&n.trim()){let e=n.match(/(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s/);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),Number(e[4]),Number(e[5]),Number(e[6])).getTime();let t=Date.parse(n);if(Number.isFinite(t))return t}return 0}function s5(e){let t=String(e.name??``),n=String(e?.data?.creator??e?.creator??``),r=String(e?.data?.extensions?.world??``),i=e?.date_added,a=e?.create_date,o=a5.get(e);if(o&&o.nameStr===t&&o.creator===n&&o.world===r&&o.dateAdded===i&&o.createDate===a)return o;let s={nameStr:t,creator:n,world:r,dateAdded:i,createDate:a,createTs:o5(e),baseHay:[t,n,r].filter(Boolean).join(`
`).toLowerCase()};return a5.set(e,s),s}function c5(){q.cachedSnap=null}function l5(e=m()){let t=Array.isArray(e?.characters)?e.characters:[],n=Array.isArray(e?.tags)?e.tags:[],r=e?.tagMap&&typeof e.tagMap==`object`?e.tagMap:null,i=w(e),a=new Map;for(let e=0;e<n.length;e++){let t=n[e];if(!t?.name||a.has(t.name))continue;let r=t.sort_order,i=r==null||r===``?999999:Number.isFinite(Number(r))?Number(r):999999;a.set(t.name,{id:t.id,name:t.name,color:t.color||``,count:0,sortOrder:i})}let o=[],s=new Map,c=0,l=0;for(let e=0;e<t.length;e++){let n=t[e];if(!n)continue;let u=String(n.avatar??``),d=C(n),f=Number(n.date_last_chat)||0;d&&(c+=1),f>0&&(l+=1);let p=s5(n),m=[],h=u&&r?r[u]:null,g=``;if(Array.isArray(h)&&h.length>0){let e=h.length>1?new Set:null;for(let t=0;t<h.length;t++){let n=h[t];if(e){if(e.has(n))continue;e.add(n)}let r=i.get(n);if(!r?.name)continue;let o={id:r.id,name:r.name,color:r.color||``};m.push(o),g+=g?`
${r.name}`:r.name;let s=a.get(r.name);s?(s.count+=1,!s.color&&r.color&&(s.color=r.color)):a.set(r.name,{id:r.id,name:r.name,color:r.color||``,count:1,sortOrder:999999})}}let _=g?p.baseHay?`${p.baseHay}
${g.toLowerCase()}`:g.toLowerCase():p.baseHay,v={ch:n,idx:e,avatar:u,nameStr:p.nameStr,creator:p.creator,world:p.world,hasWorld:!!p.world,fav:d,lastChatTs:f,createTs:p.createTs,chatSize:Number(n.chat_size)||0,dataSize:Number(n.data_size)||0,tags:m,stats:Sa(u),searchHaystack:_};o.push(v),u&&s.set(u,v)}let u=[...a.values()].sort((e,t)=>e.sortOrder-t.sortOrder||t.count-e.count||S.compare(e.name,t.name)),d={charsRef:t,charsLen:t.length,tagsRef:n,tagsLen:n.length,totalCount:t.length,favCount:c,recentCount:l,items:o,byAvatar:s,tagById:i,tagList:u};return q.cachedSnap=d,d}function u5(){let e=m(),t=e?.characters,n=e?.tags;return q.cachedSnap&&q.cachedSnap.charsRef===t&&q.cachedSnap.charsLen===(Array.isArray(t)?t.length:0)&&q.cachedSnap.tagsRef===n&&q.cachedSnap.tagsLen===(Array.isArray(n)?n.length:0)?q.cachedSnap:l5(e)}function d5(e){let t=String(e??``);return q.randomRanks.has(t)||q.randomRanks.set(t,Math.random()),q.randomRanks.get(t)}function f5(e,t){if(e.length<t.length)return!1;for(let n=0;n<t.length;n++){let r=t[n],i=!1;for(let t=0;t<e.length;t++)if(e[t].name===r){i=!0;break}if(!i)return!1}return!0}function p5(e,t){for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<e.length;t++)if(e[t].name===r)return!0}return!1}function m5(e=N()){return new Set(Array.isArray(e?.hiddenTags)?e.hiddenTags:[])}function h5(e,t,n=q.selectedFilterTags){if(!t||t.size===0||!e?.tags?.length)return!1;let r=!1;for(let i=0;i<e.tags.length;i++){let a=e.tags[i].name;if(t.has(a)){if(n&&n.has(a))return!1;r=!0}}return r}function g5(e,t=null){if(!e)return;let n=En(`hiddenTags`),r=n.includes(e),i=t===null?!r:!!t;if(i===r)return;tr(`hiddenTags`,i?[...n,e]:n.filter(t=>t!==e));let a=e.replace(/\u200B/g,``);J(`info`,i?`已在首页隐藏标签「${a}」`:`已取消隐藏标签「${a}」`),q.tagMgrOpen&&mC()}function _5(e){if(!Array.isArray(e)||e.length===0)return``;let t=e.map(e=>e.name.replace(/\u200B/g,``));return t.length===1?`「${t[0]}」`:t.length===2?`「${t[0]}」「${t[1]}」`:`「${t[0]}」「${t[1]}」等 ${t.length} 个标签`}function v5(){let e=q.els;if(!e)return;let t=window.innerWidth<=hx;t&&i5(!0);let n=()=>{let t=e.sideScroll?.querySelector(`.st-col-hidden-tags`)||e.sideScroll?.querySelector(`.st-col-tags-zone`);t&&(t.scrollIntoView?.({behavior:`smooth`,block:`nearest`}),t.classList.remove(`is-jump-highlight`),t.offsetWidth,t.classList.add(`is-jump-highlight`),window.clearTimeout(q.hiddenJumpTimer),q.hiddenJumpTimer=window.setTimeout(()=>{t.classList.remove(`is-jump-highlight`)},1600))};t?window.setTimeout(n,120):requestAnimationFrame(n)}function y5(e=u5()){let t=q.query.trim().toLowerCase(),n=q.selectedFilterTags.size>0?[...q.selectedFilterTags]:null,r=q.tagFilterMode===`or`,i=q.onlyFav,a=q.filter===`recent`,o=m5(),s=e.items,c=[],l=0,u=new Map;for(let e=0;e<s.length;e++){let d=s[e];if((!i||d.fav)&&(!a||d.lastChatTs>0)&&(!n||d.tags.length!==0&&(r?p5(d.tags,n):f5(d.tags,n)))&&(!t||d.searchHaystack.includes(t))){if(o.size>0&&h5(d,o,q.selectedFilterTags)){l+=1;for(let e=0;e<d.tags.length;e++){let t=d.tags[e];if(!o.has(t.name))continue;let n=u.get(t.name);n?n.count+=1:u.set(t.name,{count:1,color:t.color||``})}}else c.push(d)}}let d=[...u.entries()].map(([e,t])=>({name:e,count:t.count,color:t.color})).sort((e,t)=>t.count-e.count||S.compare(e.name,t.name));q.hiddenSummary={count:l,tags:d,hasQuery:!!t};let f=(e,t)=>S.compare(e.nameStr,t.nameStr),p=(e,t)=>S.compare(t.nameStr,e.nameStr),m=(e,t)=>t.lastChatTs-e.lastChatTs,h=(e,t)=>t.createTs-e.createTs,g=(e,t)=>e.createTs-t.createTs,_=(e,t)=>t.chatSize-e.chatSize,v=(e,t)=>e.chatSize-t.chatSize,y=(e,t)=>t.dataSize-e.dataSize,b=(e,t)=>e.dataSize-t.dataSize,x=(e,t)=>(t.stats?.playSeconds||0)-(e.stats?.playSeconds||0),C=(e,t)=>(t.stats?.totalChars||0)-(e.stats?.totalChars||0);switch(q.sort){case`name_asc`:case`name`:c.sort(f);break;case`name_desc`:c.sort(p);break;case`newest`:case`added`:c.sort((e,t)=>h(e,t)||f(e,t));break;case`oldest`:c.sort((e,t)=>g(e,t)||f(e,t));break;case`fav`:c.sort((e,t)=>Number(t.fav)-Number(e.fav)||m(e,t)||f(e,t));break;case`most_chats`:c.sort((e,t)=>_(e,t)||f(e,t));break;case`least_chats`:c.sort((e,t)=>v(e,t)||f(e,t));break;case`most_tokens`:c.sort((e,t)=>y(e,t)||f(e,t));break;case`least_tokens`:c.sort((e,t)=>b(e,t)||f(e,t));break;case`random`:c.sort((e,t)=>d5(e.avatar)-d5(t.avatar));break;case`play`:c.sort((e,t)=>x(e,t)||m(e,t)||f(e,t));break;case`words`:c.sort((e,t)=>C(e,t)||m(e,t)||f(e,t));break;default:c.sort((e,t)=>m(e,t)||f(e,t))}return c}function b5(){let e=wx(),t=Tx();if(t>=0&&e[t])return{idx:t,ch:e[t],chat:null};let n=aa();if(!n?.avatar)return null;let r=e.findIndex(e=>e?.avatar===n.avatar);return r<0?null:{idx:r,ch:e[r],chat:n.chat||null}}function x5(){let e=q.els;if(!e)return;let t=b5();t?(e.resumeBtn.hidden=!1,e.resumeBtn.dataset.resumeIdx=String(t.idx),e.resumeBtn.dataset.resumeChat=t.chat??``,e.resumeImg.src=b(t.ch),e.resumeName.textContent=t.ch.name??`上次阅读`):e.resumeBtn.hidden=!0;let{skin:n,skinScope:r,skinOptions:i}=N(),a=m8(n),o=_8(a,i?.[a?.id]),s=typeof a?.getLabel==`function`?a.getLabel(o):a?.label||`跟随主题`,c=typeof a?.getIcon==`function`?a.getIcon(o):a?.icon||`fa-solid fa-palette`,l=a?.capabilities?.reader?r===`shell`?` · 仅书架`:` · 全部界面`:``;e.skinBtn.title=`当前外观：${s}${l}（点击切换）`,e.skinBtn.innerHTML=`<i class="${c}"></i>`,e.searchClear.hidden=!q.query}function S5(e=u5()){let t=[];for(let n of[...q.selectedCharAvatars]){let r=e.byAvatar.get(n);r?.ch?t.push(r.ch):q.selectedCharAvatars.delete(n)}return t}function C5(){let e=Array.isArray(m()?.tags)?m().tags:[],t=new Set,n=[];for(let r of e)r?.id&&(t.add(r.id),q.selectedTagIds.has(r.id)&&n.push(r));for(let e of[...q.selectedTagIds])t.has(e)||q.selectedTagIds.delete(e);return n}function w5(e=u5()){let t=q.els;if(!t)return;let n=m5(),r=e.totalCount,i=e.favCount,a=e.recentCount;if(n.size>0){a=i=r=0;for(let t=0;t<e.items.length;t++){let o=e.items[t];h5(o,n,null)||(r+=1,o.fav&&(i+=1),o.lastChatTs>0&&(a+=1))}}let o=e.tagList,s=[],l=[];for(let e of o)n.has(e.name)?l.push(e):s.push(e);C5(),t.shelf.classList.toggle(`is-tag-selecting`,q.tagSelectMode);let u=q.draggingCharAvatars.length,d=u>1?`+ 收藏 ${u} 张`:`+ 收藏`,f=u>1?`+ 添加 ${u} 张`:`+ 添加`,p=q.filter===`all`&&!q.onlyFav&&q.selectedFilterTags.size===0,m=`
        <div class="st-col-group">
            <button type="button" class="st-shelf-item${p?` is-active`:``}" data-filter="all">
                <span class="st-shelf-item-name">角色卡</span>
                <span class="st-shelf-item-count">${r}</span>
            </button>
            <button type="button" class="st-shelf-item${q.onlyFav?` is-active`:``}" data-filter="fav" data-drop-fav="1" title="仅看收藏">
                <i class="fa-solid fa-star st-shelf-item-ico is-star"></i>
                <span class="st-shelf-item-name">我的收藏</span>
                <span class="st-shelf-drop-badge">${d}</span>
                <span class="st-shelf-item-count">${i}</span>
            </button>
            <button type="button" class="st-shelf-item${q.filter===`recent`?` is-active`:``}" data-filter="recent">
                <i class="fa-regular fa-clock st-shelf-item-ico"></i>
                <span class="st-shelf-item-name">最近阅读</span>
                <span class="st-shelf-item-count">${a}</span>
            </button>
        </div>`;m+=`
        <div class="st-col-tags-zone">
            <div class="st-col-label-row">
                <span class="st-col-label">${q.tagSelectMode?`已选 ${q.selectedTagIds.size}`:`标签`}</span>
                <div class="st-col-tag-ops">
                    <button type="button" class="st-col-add st-col-select-btn${q.tagSelectMode?` is-active`:``}" data-act="toggle-tag-select" title="${q.tagSelectMode?`退出标签多选`:`多选标签`}">
                        <i class="fa-regular fa-square-check"></i><span>${q.tagSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-col-add" data-act="create-tag" data-drop-create-tag="1" title="新建标签">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                    <button type="button" class="st-col-add st-col-manage" data-act="manage-tags" title="管理标签">
                        <i class="fa-solid fa-sliders"></i><span>管理</span>
                    </button>
                </div>
            </div>
            <div class="st-drag-tag-tip"><i class="fa-solid fa-tags"></i> ${u>1?`拖到下方标签，为 ${u} 张角色卡添加标签`:`拖到下方标签或「新建」添加标签`}</div>`;let h=(e,t)=>{let n=q.selectedFilterTags.has(e.name),r=ie(e.name),i=q.tagSelectMode&&q.selectedTagIds.has(e.id),a=e.name.replace(/\u200B/g,``),o=t?`点击单独显示「${a}」（已在首页隐藏）`:r?`自动备份标签（不可删除）`:a;return`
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
            </div>`),m+=`</div>`,t.sideScroll.innerHTML=m,t.mobChips){let e=o.filter(e=>!n.has(e.name)||q.selectedFilterTags.has(e.name)),s=[`<button type="button" class="st-mchip${p?` is-active`:``}" data-filter="all">全部 (${r})</button>`,`<button type="button" class="st-mchip${q.onlyFav?` is-active`:``}" data-filter="fav"><i class="fa-solid fa-star"></i> 收藏 (${i})</button>`,`<button type="button" class="st-mchip${q.filter===`recent`?` is-active`:``}" data-filter="recent">最近 (${a})</button>`,...e.slice(0,12).map(e=>`<button type="button" class="st-mchip${q.selectedFilterTags.has(e.name)?` is-active`:``}" data-tag="${c(e.name)}">${e.color?`<span class="st-tag-dot" style="background:${c(e.color)}"></span>`:``}${c(e.name)}</button>`)];t.mobChips.innerHTML=s.join(``)}T5(o),o7({relayoutVirtual:!0})}function T5(e=u5().tagList){let t=q.els?.tagBatchBar;if(!t)return;let n=q.tagSelectMode||q.draggingTagIds.length>0;if(t.hidden=!n,!n)return;let r=q.selectedTagIds.size,i=e.length>0&&e.every(e=>q.selectedTagIds.has(e.id)),a=q.charSelectMode?q.selectedCharAvatars.size:0,o=m5(),s=r>0?C5():[],c=s.length>0&&s.every(e=>o.has(e.name)),l=q.tagBatchColorOpen&&r>0?`<div class="st-tbar-palette">
               ${xx.map(e=>`<button type="button" class="st-tbar-swatch" data-tbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
               <button type="button" class="st-tbar-clear-color" data-tbar-color="">清除颜色</button>
           </div>`:``;t.innerHTML=`
        ${q.draggingTagIds.length>0?`<div class="st-drop-trash is-tag-trash" data-drop-delete-tags="1">
               <i class="fa-solid fa-trash-can"></i>
               <span>拖到此处删除 ${q.draggingTagIds.length} 个标签</span>
           </div>`:``}
        ${l}
        ${q.tagSelectMode?`<div class="st-tbar-top">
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
                       <button type="button" class="st-tbar-btn${q.tagBatchColorOpen?` is-active`:``}" data-tbar="color"${r===0?` disabled`:``} title="批量设置颜色">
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
                   </div>`:``}`}var Y={active:!1,renderSeq:0,lastRenderedSeq:-1,lastStartIdx:0,lastEndIdx:0,lastFocusIdx:0,visStartIdx:0,visEndIdx:0,scrollDir:1,rows:[],totalRows:0,cols:1,rowStride:0,basePadTop:0,basePadBot:0,view:`cover`,lastAvatar:``,hasWorldSlot:!1,prefsSnap:null,layoutKey:``,strideCache:new Map,baseStyleCache:new Map,fastScrollIdleTimer:0,scrollRafId:0,lastScrollTop:0,lastScrollAt:0,isFastScrolling:!1,resizeObs:null,tpl:null,warmedUrls:new Set,warmupQueue:[],warmupActive:0,warmupIdleId:0,warmupUseRic:!1},X={mode:`scroll`,isMobile:!1,trayHeight:0,pinnedExtra:0,scrollCollapsed:!1,scrollFloating:!1,scrollVisualRaf:0,lastScrollTop:0,scrollDir:0,scrollAccum:0,suppressScrollUntil:0,chipsCollapsed:!1,buttonFolded:!1,buttonAnimTimer:0,buttonAnimRaf:0,trayResizeObs:null,pinnedResizeObs:null};function E5(){Y.active&&!q.resizeRafId&&(q.resizeRafId=requestAnimationFrame(()=>{q.resizeRafId=0,q.els&&Z()&&Y.active&&(Y.prefsSnap={...N()},T7({forceFull:!1}))}))}function e7(){X.scrollVisualRaf&&(cancelAnimationFrame(X.scrollVisualRaf),X.scrollVisualRaf=0)}function t7(){window.clearTimeout(X.buttonAnimTimer),X.buttonAnimTimer=0,X.buttonAnimRaf&&(cancelAnimationFrame(X.buttonAnimRaf),X.buttonAnimRaf=0),q.els?.mobTray?.classList.remove(`is-mob-tray-animating`)}function n7(){let e=q.els?.mobFoldBtn;if(!e)return;let t=X.mode===`button`&&X.buttonFolded;e.classList.toggle(`is-folded`,t),e.setAttribute(`aria-expanded`,t?`false`:`true`),e.title=t?`展开工具栏`:`收起工具栏`}function r7(){let e=q.els;if(!e?.mobChipsBar)return;let t=!!X.chipsCollapsed;e.mobChipsBar.classList.toggle(`is-chips-collapsed`,t),e.mobChipsToggle&&(e.mobChipsToggle.setAttribute(`aria-expanded`,t?`false`:`true`),e.mobChipsToggle.title=`收起标签栏`),e.mobChipsTab&&(e.mobChipsTab.hidden=!t,e.mobChipsTab.setAttribute(`aria-expanded`,`false`))}function i7(e,{persist:t=!0,relayoutVirtual:n=!0}={}){let r=!!e;X.chipsCollapsed=r,t&&function(e){try{localStorage.setItem(_x,e?`1`:`0`)}catch{}}(r),r7(),X.isMobile&&X.mode===`scroll`?(X.suppressScrollUntil=performance.now()+260,X.scrollDir=0,X.scrollAccum=0,r||(X.scrollCollapsed=!1),X.lastScrollTop=Math.max(0,q.els?.mainScroll?.scrollTop||0),o7({relayoutVirtual:n}),a7()):n&&Y.active&&E5()}function a7(){let e=q.els;if(!e?.mobTray||!e?.shelf)return;if(!X.isMobile||X.mode!==`scroll`){e.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),e.mainHeading?.classList.remove(`has-mob-tray-floating`),X.isMobile&&X.mode===`button`&&X.buttonFolded||e.mainHeading?.classList.remove(`has-mob-tray-scrolled`);return}let t=X.scrollCollapsed,n=!t&&X.scrollFloating;e.mobTray.classList.toggle(`is-mob-tray-collapsed`,t),e.mobTray.classList.toggle(`is-mob-tray-floating`,n),e.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,t),e.mainHeading?.classList.toggle(`has-mob-tray-floating`,n)}function o7({relayoutVirtual:e=!0}={}){if(q.rendering)return;let t=q.els;if(!t?.shelf||!t?.mobTray||!Z()||!X.isMobile||X.mode!==`scroll`)return;let n=Math.round(t.mobTrayInner?.offsetHeight||t.mobTray.offsetHeight||0),r=(t.mainHead?.offsetTop||0)+(t.mainHead?.offsetHeight||0),i=t.mainScroll?Math.max(0,Math.round(t.mainScroll.offsetTop-r)):0,a=!1;if(n>0&&Math.abs(n-X.trayHeight)>=1&&(X.trayHeight=n,t.shelf.style.setProperty(`--st-mob-tray-h`,`${n}px`),a=!0),Math.abs(i-X.pinnedExtra)>=1&&(X.pinnedExtra=i,t.shelf.style.setProperty(`--st-mob-pinned-extra`,`${i}px`)),a){let n=Math.max(0,t.mainScroll?.scrollTop||0);X.suppressScrollUntil=Math.max(X.suppressScrollUntil,performance.now()+260),X.lastScrollTop=n,X.scrollDir=0,X.scrollAccum=0,n<=8&&(X.scrollCollapsed=!1,X.scrollFloating=!1),a7(),e&&Y.active&&E5()}}function s7(){e7(),X.scrollCollapsed=!1,X.scrollFloating=!1,X.scrollDir=0,X.scrollAccum=0,X.lastScrollTop=Math.max(0,q.els?.mainScroll?.scrollTop||0),X.isMobile&&X.mode===`scroll`&&a7(),_v(q.els?.mainScroll)}function c7(){if(!X.isMobile||X.mode!==`scroll`)return;let e=Math.max(0,q.els?.mainScroll?.scrollTop||0);X.lastScrollTop=e,X.scrollAccum=0,e<=8&&(X.scrollCollapsed=!1,X.scrollFloating=!1,a7(),_v(q.els?.mainScroll))}function l7(e,{animate:t=!0,persist:n=!0}={}){let r=q.els,i=!!e;i&&q.openMenu!==null&&vC(null),X.buttonFolded=i,n&&function(e){try{localStorage.setItem(gx,e?`1`:`0`)}catch{}}(i),n7(),r?.mobTray&&(!X.isMobile||X.mode!==`button`?(t7(),r.mobTray.classList.remove(`is-mob-tray-folded`)):!t||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches||!Z()?(t7(),r.mobTray.classList.toggle(`is-mob-tray-folded`,i),r.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i),Y.active&&E5()):(t7(),r.mobTray.classList.add(`is-mob-tray-animating`),r.mobTray.offsetHeight,X.buttonAnimRaf=requestAnimationFrame(()=>{X.buttonAnimRaf=0,q.els?.mobTray&&(q.els.mobTray.classList.toggle(`is-mob-tray-folded`,i),q.els.mainHeading?.classList.toggle(`has-mob-tray-scrolled`,i))}),X.buttonAnimTimer=window.setTimeout(()=>{X.buttonAnimTimer=0,q.els?.mobTray?.classList.remove(`is-mob-tray-animating`),Y.active&&E5()},bx)))}function u7({resetFold:e=!1,relayoutVirtual:t=!0}={}){var n;let r=q.els;if(!r?.shelf||!r?.mobTray)return;let i=window.innerWidth<=hx,a=(n=N().shelfMobToolbarMode,sn.has(n)?n:`scroll`),o=X.mode!==a||X.isMobile!==i;X.isMobile=i,X.mode=a,r.shelf.dataset.mobToolbarMode=a,r7(),(o||e)&&(e7(),t7()),!i||a===`fixed`?(X.scrollCollapsed=!1,X.scrollFloating=!1,X.trayHeight=0,X.pinnedExtra=0,X.scrollDir=0,X.scrollAccum=0,X.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`),r.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),n7(),t&&o&&Y.active&&E5()):a===`button`?(X.scrollCollapsed=!1,X.scrollFloating=!1,X.trayHeight=0,X.pinnedExtra=0,X.scrollDir=0,X.scrollAccum=0,r.mobTray.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`),r.shelf.style.removeProperty(`--st-mob-tray-h`),r.shelf.style.removeProperty(`--st-mob-pinned-extra`),l7(X.buttonFolded,{animate:!1,persist:!1}),t&&o&&Y.active&&E5()):(r.mobTray.classList.remove(`is-mob-tray-folded`,`is-mob-tray-animating`),n7(),(e||o)&&(X.scrollCollapsed=!1,X.scrollFloating=!1,X.scrollDir=0,X.scrollAccum=0),X.lastScrollTop=Math.max(0,r.mainScroll?.scrollTop||0),o7({relayoutVirtual:t}),a7(),Z()&&X.trayHeight<=0&&requestAnimationFrame(()=>{q.mounted&&Z()&&(o7({relayoutVirtual:!0}),a7())}))}function d7(e){let t=q.els?.mainScroll;if(!t||!X.isMobile||X.mode!==`scroll`)return;let n=Math.max(0,e);if(performance.now()<X.suppressScrollUntil){X.lastScrollTop=n,X.scrollDir=0,X.scrollAccum=0;return}let r=n-X.lastScrollTop;if(X.lastScrollTop=n,Math.abs(r)<.5||X.trayHeight<=0&&(o7({relayoutVirtual:!1}),X.trayHeight<=0))return;let i=X.scrollCollapsed,a=X.scrollFloating;if(n<=8)X.scrollDir=0,X.scrollAccum=0,a=i=!1;else{let e=r>0?1:-1;if(e!==X.scrollDir&&(X.scrollDir=e,X.scrollAccum=0),X.scrollAccum+=Math.abs(r),e>0){q.openMenu!==null&&vC(null);let e=Math.max(24,X.trayHeight*.45);!i&&n>=e&&X.scrollAccum>=vx&&(i=!0,a=!1,X.scrollAccum=0)}else!(t.scrollHeight-t.clientHeight-n<=6)&&i&&X.scrollAccum>=yx&&(i=!1,a=n>12,X.scrollAccum=0);i||(a=n>12)}(i!==X.scrollCollapsed||a!==X.scrollFloating)&&(X.scrollCollapsed=i,X.scrollFloating=a,X.scrollVisualRaf||(X.scrollVisualRaf=requestAnimationFrame(()=>{X.scrollVisualRaf=0,a7()})))}function f7(){let e=q.els?.grid;e&&(e.style.paddingTop=``,e.style.paddingBottom=``)}function p7(){Y.warmupQueue.length=0,Y.warmupIdleId&&(Y.warmupUseRic&&typeof window.cancelIdleCallback==`function`?window.cancelIdleCallback(Y.warmupIdleId):window.clearTimeout(Y.warmupIdleId),Y.warmupIdleId=0)}function m7(e){if(!e||Y.warmedUrls.has(e))return!1;if(Y.warmedUrls.size>=fx){let e=Y.warmedUrls.values().next().value;e!==void 0&&Y.warmedUrls.delete(e)}return Y.warmedUrls.add(e),!0}function h7(){if(q.mounted&&Z()&&Y.active&&!Y.isFastScrolling)for(;Y.warmupActive<dx&&Y.warmupQueue.length>0;){let e=Y.warmupQueue.shift();if(!e||e.seq!==Y.renderSeq||Math.abs(e.idx-Y.lastFocusIdx)>160||!m7(e.url))continue;Y.warmupActive+=1;let t=new Image;t.decoding=`async`;let n=!1,r=()=>{n||(n=!0,window.clearTimeout(i),Y.warmupActive=Math.max(0,Y.warmupActive-1),Y.warmupQueue.length>0&&q.mounted&&Z()&&!Y.isFastScrolling&&h7())},i=window.setTimeout(r,8e3);t.onload=()=>{typeof t.decode==`function`?t.decode().catch(()=>{}).finally(r):r()},t.onerror=r,t.src=e.url}}function g7(e,t,n){if(p7(),!Y.active||Y.isFastScrolling||!Z()||e.length<=n-t)return;let r=Y.scrollDir>=0?1:-1,i=Y.renderSeq,a=lx,o=ux,s=[],c=t=>{let n=e[t],r=n?.ch?b(n.ch):``;r&&!Y.warmedUrls.has(r)&&s.push({url:r,idx:t,seq:i})};if(r>=0){let r=Math.min(e.length,n+a);for(let e=n;e<r;e++)c(e);let i=Math.max(0,t-o);for(let e=t-1;e>=i;e--)c(e)}else{let r=Math.max(0,t-a);for(let e=t-1;e>=r;e--)c(e);let i=Math.min(e.length,n+o);for(let e=n;e<i;e++)c(e)}s.length!==0&&(Y.warmupQueue=s,typeof window.requestIdleCallback==`function`?(Y.warmupUseRic=!0,Y.warmupIdleId=window.requestIdleCallback(()=>{Y.warmupIdleId=0,h7()},{timeout:60})):(Y.warmupUseRic=!1,Y.warmupIdleId=window.setTimeout(()=>{Y.warmupIdleId=0,h7()},12)))}function _7(e,t=!1){let n=e.dataset.src;n&&(t&&`fetchPriority`in e&&(e.fetchPriority=`high`),e.src=n,e.removeAttribute(`data-src`),e.removeAttribute(`data-prio`),m7(n))}function v7(){window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,Y.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`);let e=q.els?.grid;if(!e)return;let t=e.querySelectorAll(`img.st-book-img[data-src][data-prio="high"]`);for(let e=0;e<t.length;e++)_7(t[e],!0);let n=e.querySelectorAll(`img.st-book-img[data-src]`);for(let e=0;e<n.length;e++)_7(n[e],!1);Y.active&&Y.rows.length>0&&g7(Y.rows,Y.lastStartIdx,Y.lastEndIdx)}function y7(e,{deferImg:t=!1,highPriority:n=!1}={}){let r=c(e);return t?`<img class="st-book-img" data-src="${r}"${n?` data-prio="high"`:``} alt="" decoding="async" draggable="false">`:(e&&m7(e),`<img class="st-book-img" src="${r}"${n?` fetchpriority="high"`:``} alt="" decoding="async" draggable="false">`)}function b7(e,t,n,r,i,{deferImg:a=!1,hasWorldSlot:o=!1,highStart:s=-1,highEnd:c=-1}={}){let l=``;if(i.view===`list`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=r9(t.hiddenSummary,`list`,{hasWorldSlot:o}):l+=n9(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else if(i.view===`grid`)for(let i=t;i<n;i++){let t=e[i];t?.isHiddenTail?l+=r9(t.hiddenSummary,`grid`,{hasWorldSlot:o}):l+=t9(t,r,{deferImg:a,highPriority:i>=s&&i<c})}else for(let u=t;u<n;u++){let t=e[u];t?.isHiddenTail?l+=r9(t.hiddenSummary,`cover`,{hasWorldSlot:o}):l+=e9(t,r,i,{deferImg:a,hasWorldSlot:o,highPriority:u>=s&&u<c})}return l}function x7(e){return Y.tpl||(Y.tpl=document.createElement(`template`)),Y.tpl.innerHTML=e,Y.tpl.content}function S7(e,t){let n=`${t}|${+(window.innerWidth<=768)}`;if(Y.baseStyleCache.has(n))return Y.baseStyleCache.get(n);let r=e.style.paddingTop,i=e.style.paddingBottom;r&&(e.style.paddingTop=``),i&&(e.style.paddingBottom=``);let a=getComputedStyle(e),o={basePadTop:Number.parseFloat(a.paddingTop)||0,basePadBot:Number.parseFloat(a.paddingBottom)||0,padLeft:Number.parseFloat(a.paddingLeft)||0,padRight:Number.parseFloat(a.paddingRight)||0,rowGap:Number.parseFloat(a.rowGap)||0,colGap:Number.parseFloat(a.columnGap)||0};return r&&(e.style.paddingTop=r),i&&(e.style.paddingBottom=i),Y.baseStyleCache.set(n,o),o}function C7(e,t,n,r){let i=q.els,a=i.grid,o=i.mainScroll,s=S7(a,e),c=window.innerWidth<=768,l=a.clientWidth||o.clientWidth||Math.max(320,window.innerWidth-(c?0:280)),u=Math.max(160,l-s.padLeft-s.padRight),d=Math.max(240,o.clientHeight||window.innerHeight||640),f=1,p=u;if(e===`grid`)f=c?1:Math.max(1,Math.floor((u+s.colGap)/(300+s.colGap))),p=(u-s.colGap*(f-1))/f;else if(e===`cover`){let e=Math.max(64,r5(t));f=Math.max(1,Math.floor((u+s.colGap)/(e+s.colGap))),p=(u-s.colGap*(f-1))/f}else p=Math.min(1020,u);let m=Math.ceil(n.length/f),h=String(t.skinOptions?.[t.skin]?.variant||``),g=`${e}|${c?`m`:`d`}|${f}|${Math.round(p*2)}|${+!!r}|${+!!t.showTime}|${+!!t.showBadge}|${t.skin}|${h}|${t.skinScope}`,_=Y.strideCache.get(g),v=_||0;return v||(v=e===`list`?78+s.rowGap:e===`grid`?118+s.rowGap:Math.round(p*7/5)+7+20+(r?26:0)+s.rowGap),{...s,viewportH:d,cols:f,colW:p,totalRows:m,layoutKey:g,rowStride:Math.max(40,v),hasMeasuredStride:!!_}}function w7(e,t,n){let r=e.children;if(!r||r.length===0)return 0;if(r.length>t){let e=r[t].offsetTop-r[0].offsetTop;if(Number.isFinite(e)&&e>20)return e}let i=r[0].getBoundingClientRect();return Number.isFinite(i.height)&&i.height>20?i.height+n:0}function T7({forceFull:e=!1}={}){if(!Y.active||!q.els)return;let{grid:t,mainScroll:n}=q.els,r=Y.rows;if(r.length===0)return;let i=Y.prefsSnap||N(),a=C7(i.view,i,r,Y.hasWorldSlot),o=Y.cols,s=t.offsetTop||0,c=a.layoutKey!==Y.layoutKey,l=!1;if(c&&!e&&Y.lastRenderedSeq===Y.renderSeq&&o!==a.cols&&n.scrollTop>0){let e=Math.min(r.length-1,Y.lastStartIdx+o),t=Math.floor(e/a.cols);n.scrollTop=Math.max(0,s+a.basePadTop+t*a.rowStride),X.lastScrollTop=Math.max(0,n.scrollTop),l=!0}Y.cols=a.cols,Y.totalRows=a.totalRows,Y.basePadTop=a.basePadTop,Y.basePadBot=a.basePadBot,Y.rowStride=a.rowStride,Y.layoutKey=a.layoutKey;let u=n.scrollTop,d=Math.max(0,u-s-a.basePadTop),f=Math.floor(d/a.rowStride),p=Math.max(1,Math.ceil(a.viewportH/a.rowStride)),m=Math.min(a.totalRows,f+p),h=Y.scrollDir<0?ox:ax,g=Y.scrollDir>=0?ox:ax,_=Math.max(0,Math.min(a.totalRows-1,f-h)),v=Math.max(_+1,Math.min(a.totalRows,m+g)),y=_*a.cols,b=Math.min(r.length,v*a.cols),x=Math.min(r.length,f*a.cols),S=Math.min(r.length,m*a.cols);Y.visStartIdx=x,Y.visEndIdx=S,Y.lastFocusIdx=Math.floor((x+S)/2);let C=!e&&!c&&Y.lastRenderedSeq===Y.renderSeq&&y<Y.lastEndIdx&&b>Y.lastStartIdx;if(C&&y===Y.lastStartIdx&&b===Y.lastEndIdx)return;let w=a.basePadTop+_*a.rowStride,T=a.basePadBot+Math.max(0,a.totalRows-v)*a.rowStride;if(C){let e=Y.lastStartIdx,n=Y.lastEndIdx,a=Math.max(e,y),o=Math.min(n,b);for(let n=e;n<a;n++)t.firstElementChild?.remove();for(let e=o;e<n;e++)t.lastElementChild?.remove();if(y<a){let e=b7(r,y,a,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});t.prepend(x7(e))}if(o<b){let e=b7(r,o,b,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});t.append(x7(e))}}else t.innerHTML=b7(r,y,b,Y.lastAvatar,i,{deferImg:Y.isFastScrolling,hasWorldSlot:Y.hasWorldSlot,highStart:x,highEnd:S});if(t.style.paddingTop=`${w}px`,t.style.paddingBottom=`${T}px`,Y.lastRenderedSeq=Y.renderSeq,Y.lastStartIdx=y,Y.lastEndIdx=b,!a.hasMeasuredStride&&t.children.length>0){let e=w7(t,a.cols,a.rowGap);e>20&&(Y.strideCache.set(a.layoutKey,e),Y.rowStride=e,Math.abs(e-a.rowStride)>=.5&&(t.style.paddingTop=`${a.basePadTop+_*e}px`,t.style.paddingBottom=`${a.basePadBot+Math.max(0,a.totalRows-v)*e}px`))}l&&c7(),g7(r,y,b)}function E7(){let e=q.els?.mainScroll;if(!e)return;let t=e.scrollTop;if(d7(t),vv(e),!Y.active)return;let n=performance.now(),r=t-Y.lastScrollTop,i=Math.max(1,n-Y.lastScrollAt),a=i<250?Math.abs(r)/i*1e3:0;Math.abs(r)>=2&&(Y.scrollDir=r>0?1:-1),Y.lastScrollTop=t,Y.lastScrollAt=n,a>sx?(Y.isFastScrolling=!0,N().fxLevel===`dynamic`&&document.body?.classList.add(`st-vgrid-scrolling`),p7(),window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=window.setTimeout(v7,cx)):Y.isFastScrolling&&(a<=2400?v7():(window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=window.setTimeout(v7,cx))),T7({forceFull:!1})}function e9({ch:e,idx:t,tags:n,stats:r},i,a,{deferImg:o=!1,hasWorldSlot:s=!1,highPriority:l=!1}={}){let u=e.name??`未命名`,d=C(e),f=p(e.date_last_chat)||`未开始`,m=e?.data?.extensions?.world??``,h=e.avatar&&e.avatar===i,g=a.showBadge&&n.length>0?`<span class="st-book-tags">${n.slice(0,2).map(e=>`<span class="st-book-tag">${e.color?`<i class="st-book-tag-dot" style="background:${c(e.color)}"></i>`:``}${c(e.name)}</span>`).join(``)}</span>`:``,_=Ca(r?.totalChars),v=wa(r?.playSeconds),y=_||v,x=r?.totalChars>0?` · 角色 ${r.charPct}% / 用户 ${r.userPct}%`:``,S=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <article class="st-book-card${h?` is-last`:``}${S?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" draggable="true">
            <div class="st-book" role="button" tabindex="0" data-act="card" title="${c(u)}">
                <span class="st-sel-chk st-card-sel-chk${S?` is-checked`:``}" aria-hidden="true">${S?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-book-fallback">${c(String(u).slice(0,1))}</span>
                ${y7(b(e),{deferImg:o,highPriority:l})}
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
        </article>`}function t9({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=[p(e.date_last_chat)||`未开始`,Ca(r?.totalChars),wa(r?.playSeconds)].filter(Boolean).join(` · `),f=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),m=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <div class="st-gcard${e.avatar===i?` is-current`:``}${m?` is-selected`:``}" role="button" tabindex="0" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-gcard-sel-chk${m?` is-checked`:``}" aria-hidden="true">${m?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-gcard-thumb">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${y7(b(e),{deferImg:a,highPriority:o})}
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
        </div>`}function n9({ch:e,idx:t,tags:n,stats:r},i,{deferImg:a=!1,highPriority:o=!1}={}){let s=e.name??`未命名`,l=e?.data?.creator??e?.creator??``,u=e?.data?.extensions?.world??``,d=p(e.date_last_chat)||`未开始`,f=Ca(r?.totalChars),m=wa(r?.playSeconds),h=n.slice(0,3).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),g=[l,d,f,m].filter(Boolean).join(` · `),_=q.charSelectMode&&!!e.avatar&&q.selectedCharAvatars.has(e.avatar);return`
        <div class="st-row${e.avatar===i?` is-current`:``}${_?` is-selected`:``}" data-idx="${t}" data-avatar="${c(e.avatar??``)}" data-act="card" draggable="true">
            <span class="st-sel-chk st-row-sel-chk${_?` is-checked`:``}" aria-hidden="true">${_?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-row-cover">
                <span class="st-book-fallback is-mini">${c(String(s).slice(0,1))}</span>
                ${y7(b(e),{deferImg:a,highPriority:o})}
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
        </div>`}function r9(e,t,{hasWorldSlot:n=!1}={}){let r=Number(e?.count)||0,i=Array.isArray(e?.tags)?e.tags:[],a=_5(i),o=e?.hasQuery?`已隐藏 ${r} 张匹配角色卡`:`已隐藏 ${r} 张角色卡`,s=a?`来自 ${a}`:`来自已隐藏标签`,l=i.slice(0,2).map(e=>`<span class="st-chip">${c(e.name)}</span>`).join(``),u=i.length>2?`<span class="st-chip">+${i.length-2}</span>`:``;return t===`list`?`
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
        </article>`}function i9(){let e=q.els?.activeTagsBar;if(!e)return;let t=[...q.selectedFilterTags],n=t.length>0;if(e.hidden=!n,!n){e.innerHTML=``,o7({relayoutVirtual:!1});return}let r=m(),i=m5(),a=new Map;for(let e of r?.tags??[])e?.name&&e.color&&a.set(e.name,e.color);let o=(q.onlyFav?`<span class="st-atag-pill is-fav">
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
                   <button type="button" class="st-atag-mbtn${q.tagFilterMode===`or`?``:` is-active`}" data-atag-mode="and" title="须同时包含所有已选标签">全部匹配</button>
                   <button type="button" class="st-atag-mbtn${q.tagFilterMode===`or`?` is-active`:``}" data-atag-mode="or" title="包含任意一个已选标签即可">任一匹配</button>
               </div>`:``;e.innerHTML=`
        <span class="st-atag-lab"><i class="fa-solid fa-filter"></i> ${q.onlyFav?`组合筛选`:`已选标签`}</span>
        <div class="st-atag-pills">${o}</div>
        ${s}
        <button type="button" class="st-atag-clear" data-atag-clear="1">清空筛选</button>`,o7({relayoutVirtual:!1})}function a9(){let e=q.els?.charSelectBtns;if(!Array.isArray(e)||e.length===0)return;let t=q.charSelectMode,n=t?`<i class="fa-solid fa-check-double"></i><span class="st-csel-txt">退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span class="st-csel-txt">多选</span>`;for(let r of e)r.classList.toggle(`is-active`,t),r.innerHTML=n,r.title=t?`退出多选模式`:`多选角色卡`}function o9(e=u5(),{resetScroll:t=!1}={}){let n=q.els;if(!n)return;let r=N(),i=y5(e);q.lastVisibleRows=i,q.lastVisibleAvatars=i.map(e=>e.avatar).filter(Boolean),q.hasVisibleWorldSlot=i.some(e=>e.hasWorld);let a=e.totalCount,o=b5()?.ch?.avatar??``,s=[...q.selectedFilterTags],c=s.length===0?``:s.length===1?s[0]:`多标签筛选 (${s.length})`;q.onlyFav&&c?n.title.textContent=`收藏 · ${c}`:q.onlyFav?n.title.textContent=q.filter===`recent`?`收藏 · 最近阅读`:`我的收藏`:c?n.title.textContent=q.filter===`recent`?`最近 · ${c}`:c:q.filter===`recent`?n.title.textContent=`最近阅读`:n.title.textContent=`角色卡`,n.count.textContent=`${i.length} 张`,i9(),n.grid.dataset.view=r.view,n.grid.classList.toggle(`has-world-slot`,q.hasVisibleWorldSlot),n.grid.style.setProperty(`--st-card-w`,`${r5(r)}px`),yC(),t&&n.mainScroll&&(n.mainScroll.scrollTop=0,s7());let l=q.hiddenSummary,u=l?.count>0?[...i,{isHiddenTail:!0,hiddenSummary:l}]:i;if(u.length===0){Y.active=!1,Y.rows=[],Y.renderSeq+=1,p7(),f7();let e=a===0?`还没有角色卡`:`没有找到匹配的角色卡`,t=a===0?`点击右上角「导入文件」或直接将文件拖入页面即可导入角色卡。`:`换个关键词试试，或点击左侧「角色卡」查看全部。`;n.grid.innerHTML=`
            <div class="st-empty">
                <i class="fa-regular fa-folder-open st-empty-ico"></i>
                <div class="st-empty-title">${e}</div>
                <div class="st-empty-desc">${t}</div>
            </div>`}else u.length<=ix?(Y.active=!1,Y.rows=u,Y.renderSeq+=1,p7(),f7(),n.grid.innerHTML=b7(u,0,u.length,o,r,{deferImg:!1,hasWorldSlot:q.hasVisibleWorldSlot,highStart:0,highEnd:Math.min(u.length,18)})):(Y.active=!0,Y.rows=u,Y.view=r.view,Y.lastAvatar=o,Y.hasWorldSlot=q.hasVisibleWorldSlot,Y.prefsSnap={...r},Y.renderSeq+=1,t&&(Y.scrollDir=1),Y.isFastScrolling=!1,document.body?.classList.remove(`st-vgrid-scrolling`),window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,T7({forceFull:!0}));for(let e of n.viewBtns)e.classList.toggle(`is-active`,e.dataset.view===r.view);let d=Sx.find(e=>e.id===q.sort)??Sx[0];n.sortLabel.textContent=d.label;for(let e of n.sortMenu.querySelectorAll(`[data-sort]`))e.classList.toggle(`is-active`,e.dataset.sort===q.sort);n.shelf.classList.toggle(`is-char-selecting`,q.charSelectMode),a9(),c9(i,e),t||c7()}function s9(e=u5()){let t=q.els?.dragTrashDock;if(!t)return;let n=q.draggingCharAvatars.length;if(t.hidden=n===0,n===0){t.classList.remove(`is-drop-over`);return}let r=`松手删除已拖动的 ${n} 张角色卡（需确认）`;if(n===1){let t=e.byAvatar.get(q.draggingCharAvatars[0])?.ch;r=t?.name?`松手删除「${t.name}」（需确认）`:`松手删除此角色卡（需确认）`}t.innerHTML=`
        <span class="st-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-trash-dock-txt">${c(r)}</span>`}function c9(e=q.lastVisibleRows,t=u5()){s9(t);let n=q.els?.charBatchBar;if(!n)return;let r=q.charSelectMode;if(n.hidden=!r,!r){o7({relayoutVirtual:!1});return}let i=S5(t),a=i.length,o=e===q.lastVisibleRows&&q.lastVisibleAvatars.length===e.length?q.lastVisibleAvatars:e.map(e=>e.ch?.avatar).filter(Boolean),s=o.length>0&&o.every(e=>q.selectedCharAvatars.has(e)),l=a>0&&i.every(C),u=q.selectedFilterTags.size===1?[...q.selectedFilterTags][0]:``,d=!!u;n.innerHTML=`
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
        </div>`,o7({relayoutVirtual:!1})}function l9(){if(!q.els)return;ho(m()),c5();let e=u5(),t=q.els.mainScroll.scrollTop;q.rendering=!0;try{x5(),w5(e),o9(e)}finally{q.rendering=!1}o7({relayoutVirtual:!1}),q.els.mainScroll.scrollTop!==t&&(q.els.mainScroll.scrollTop=t),c7(),Y.active&&T7({forceFull:!1})}async function u9(e,t=null,{scrollToMesId:n=null}={}){let r=m(),i=wx()[e];if(!r||!i)return;q.enteringRead=!0;let a=xC();try{let i=t?String(t).replace(/\.jsonl$/i,``):null;Tx()!==e&&await r.selectCharacterById(e,{switchMenu:!1}),i&&String(m()?.chatId??``).replace(/\.jsonl$/i,``)!==i&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(i),_a(),requestAnimationFrame(()=>{vy({onlySnapshots:a}),Number.isInteger(n)&&n>=0&&window.setTimeout(()=>{let e=document.querySelector(`#chat .mes[mesid="${n}"]`);e instanceof HTMLElement&&(e.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.add(`st-tl-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-tl-jump-flash`),1600))},140)})}catch(e){Cx(`切换角色/存档失败:`,e),await bC({skipCloseChat:!0})}finally{q.enteringRead=!1}}async function d9(e){let t=m(),n=wx()[e];if(!t||!n)return;q.enteringRead=!0;let r=xC();try{Tx()!==e&&await t.selectCharacterById(e,{switchMenu:!1});let n=await a(()=>import(`/script.js`),[],import.meta.url);typeof n.doNewChat==`function`?await n.doNewChat({deleteCurrentChat:!1}):document.getElementById(`option_start_new_chat`)?.click(),_a(),requestAnimationFrame(()=>vy({onlySnapshots:r}))}catch(e){Cx(`新建对话失败:`,e)}finally{q.enteringRead=!1}}async function f9(){let e=m(),t;if(!e||(t=typeof e.callGenericPopup==`function`&&e.POPUP_TYPE?await e.callGenericPopup(`输入新角色卡名称：`,e.POPUP_TYPE.INPUT,``,{okButton:`创建`,cancelButton:`取消`}):window.prompt(`输入新角色卡名称：`,``))===!1||t==null)return;let n=String(t).trim();if(n)try{let t=new FormData;t.append(`ch_name`,n),t.append(`description`,``),t.append(`personality`,``),t.append(`scenario`,``),t.append(`first_mes`,``),t.append(`mes_example`,``),t.append(`creator_notes`,``),t.append(`system_prompt`,``),t.append(`post_history_instructions`,``),t.append(`creator`,``),t.append(`character_version`,``),t.append(`tags`,``),t.append(`talkativeness`,`0.5`),t.append(`extensions`,`{}`);let r=await fetch(`/api/characters/create`,{method:`POST`,headers:y(e),body:t,cache:`no-cache`});if(!r.ok)throw Error(`HTTP ${r.status}`);let i=(await r.text()).trim(),o=await a(()=>import(`/script.js`),[],import.meta.url);typeof o.getCharacters==`function`?await o.getCharacters():typeof e.getCharacters==`function`&&await e.getCharacters(),l9();try{globalThis.toastr?.success?.(`已新建角色卡「${n}」`)}catch{}let s=wx(),c=i?s.findIndex(e=>e?.avatar===i):-1;c<0&&(c=s.findIndex(e=>e?.name===n)),c>=0&&ld(c,{tab:`overview`})}catch(e){Cx(`新建空角色卡失败:`,e);try{globalThis.toastr?.error?.(`新建角色卡失败：${e?.message||e}`)}catch{}}else try{globalThis.toastr?.warning?.(`请输入角色名称`)}catch{}}async function p9(){q.enteringRead=!0;let e=xC();try{let t=await a(()=>import(`/script.js`),[],import.meta.url);typeof t.newAssistantChat==`function`?await t.newAssistantChat({temporary:!0}):document.getElementById(`temporary_chat_button`)?.click(),requestAnimationFrame(()=>vy({onlySnapshots:e})),window.innerWidth>768&&document.getElementById(`send_textarea`)?.focus()}catch(e){Cx(`启动临时聊天失败:`,e),await bC({skipCloseChat:!0})}finally{q.enteringRead=!1}}function m9(e,t,n=null){if(t===`open-world`){let e=n?.dataset.world||``;q.onOpenWorldInfo?.(e)}else{if(t===`chats`||t===`detail`)return void ld(e,{tab:`chats`});if(t===`open`)return void u9(e,null);if(N().clickAction===`detail`)return void ld(e,{tab:`chats`});u9(e,null)}}function h9(e,t=m()){let n=String(e??``).trim();if(!n||!t||!Array.isArray(t.tags))return null;let r=t.tags.find(e=>e?.name?.toLowerCase()===n.toLowerCase());if(r)return{tag:r,created:!1};let i={id:typeof t.uuidv4==`function`?t.uuidv4():`tag-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:n,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...t.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()};return t.tags.push(i),t.saveSettingsDebounced?.(),{tag:i,created:!0}}async function g9({attachToChar:e=null,attachToChars:t=null}={}){let n=m();if(!n)return;let r=Array.isArray(t)?t.filter(Boolean):e?[e]:[],i=r.length>1?`为选中的 ${r.length} 张角色卡新建并添加标签：`:r.length===1?`为「${r[0].name}」新建并添加标签：`:`输入新标签名称：`,a=``;if(typeof n.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(i,n.POPUP_TYPE.INPUT,``,{okButton:r.length>0?`创建并添加`:`创建`,cancelButton:`取消`});a=typeof e==`string`?e.trim():``}else a=String(window.prompt(i)??``).trim();if(!a)return;let o=h9(a,n);o?.tag&&(r.length>0?await rS([o.tag],r):(q.filter=`all`,q.selectedFilterTags.clear(),q.selectedFilterTags.add(o.tag.name),l9()))}async function _9(e,t=`确认删除`){let n=m();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(e,n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}function v9(e){let t=m();if(!t||!Array.isArray(t.tags))return 0;let n=new Set;for(let e of t.tags)e?.id&&ie(e.name)&&n.add(e.id);let r=new Set((e??[]).filter(e=>e&&!n.has(e)));if(r.size===0)return 0;let i=new Set;for(let e of t.tags)e?.id&&r.has(e.id)&&e.name&&i.add(e.name);for(let e of Object.keys(t.tagMap??{}))Array.isArray(t.tagMap[e])&&(t.tagMap[e]=t.tagMap[e].filter(e=>!r.has(e)));let a=0;for(let e=t.tags.length-1;e>=0;e--)r.has(t.tags[e]?.id)&&(t.tags.splice(e,1),a+=1);for(let e of r){q.tagMgrSelected.delete(e),q.selectedTagIds.delete(e),q.tagMgrColorId===e&&(q.tagMgrColorId=null);try{document.querySelectorAll(`.tag[id="${CSS.escape(e)}"]`).forEach(e=>e.remove())}catch{}}if(q.selectedFilterTags.size>0)for(let e of i)q.selectedFilterTags.delete(e);let o=En(`hiddenTags`),s=o.filter(e=>!i.has(e));return s.length!==o.length&&tr(`hiddenTags`,s),t.saveSettingsDebounced?.(),l9(),q.tagMgrOpen&&mC(),a}function y9(e){let t=m();if(!t?.tagMap||!e)return 0;let n=0;for(let r of Object.keys(t.tagMap)){let i=t.tagMap[r];Array.isArray(i)&&i.includes(e)&&(t.tagMap[r]=i.filter(t=>t!==e),n+=1)}return t.saveSettingsDebounced?.(),l9(),q.tagMgrOpen&&mC(),n}async function b9(e){let t=(m()?.tags??[]).find(t=>t?.id===e);t&&(ie(t.name)?J(`info`,`自动备份标签不可删除`):await _9(`确定删除标签「${t.name}」吗？
仅移除此标签及角色卡上的标记，不会删除任何角色卡。`,`删除标签`)&&v9([e])>0&&J(`success`,`已删除标签「${t.name}」`))}function x9(){let e=q.els;if(!e)return;e.shelf.classList.toggle(`is-char-selecting`,q.charSelectMode),a9();let t=e.grid.querySelectorAll(`[data-idx]`);for(let e of t){let t=e.dataset.avatar||``,n=q.charSelectMode&&!!t&&q.selectedCharAvatars.has(t);e.classList.toggle(`is-selected`,n);let r=e.querySelector(`.st-sel-chk`);r&&r.classList.contains(`is-checked`)!==n&&(r.classList.toggle(`is-checked`,n),r.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}c9(),T5()}function S9(e=null){q.charSelectMode=!0,e&&(q.selectedCharAvatars.add(e),q.lastSelectedCharAvatar=e),x9()}function C9(){(q.charSelectMode||q.selectedCharAvatars.size!==0)&&(q.charSelectMode=!1,q.selectedCharAvatars.clear(),q.lastSelectedCharAvatar=null,pS(),yS(),iC(),x9())}function w9(e,{shiftKey:t=!1}={}){if(e){if(q.charSelectMode||(q.charSelectMode=!0),t&&q.lastSelectedCharAvatar&&q.lastSelectedCharAvatar!==e){let t=q.lastVisibleRows.length>0?q.lastVisibleRows:y5(),n=t.findIndex(e=>e.ch?.avatar===q.lastSelectedCharAvatar),r=t.findIndex(t=>t.ch?.avatar===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!q.selectedCharAvatars.has(e);for(let e=i;e<=a;e++){let n=t[e]?.ch?.avatar;n&&(o?q.selectedCharAvatars.add(n):q.selectedCharAvatars.delete(n))}q.lastSelectedCharAvatar=e,x9();return}}q.selectedCharAvatars.has(e)?q.selectedCharAvatars.delete(e):q.selectedCharAvatars.add(e),q.lastSelectedCharAvatar=e,x9()}}function T9(e=null){q.tagSelectMode=!0,q.tagBatchColorOpen=!1,e&&(q.selectedTagIds.add(e),q.lastSelectedTagId=e),w5()}function E9(){(q.tagSelectMode||q.selectedTagIds.size!==0)&&(q.tagSelectMode=!1,q.selectedTagIds.clear(),q.lastSelectedTagId=null,q.tagBatchColorOpen=!1,w5())}function eS(e,{shiftKey:t=!1}={}){if(e){if(q.tagSelectMode||(q.tagSelectMode=!0),t&&q.lastSelectedTagId&&q.lastSelectedTagId!==e){let t=u5().tagList,n=t.findIndex(e=>e.id===q.lastSelectedTagId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!q.selectedTagIds.has(e);for(let e=i;e<=a;e++)o?q.selectedTagIds.add(t[e].id):q.selectedTagIds.delete(t[e].id);q.lastSelectedTagId=e,w5();return}}q.selectedTagIds.has(e)?q.selectedTagIds.delete(e):q.selectedTagIds.add(e),q.lastSelectedTagId=e,w5()}}function tS(e,{selector:t,ignoreSelector:n=`button, input, a, label`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},px))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>mx&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}function nS(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}async function rS(e,t){let n=m(),r=(e??[]).filter(e=>e?.id),i=(t??[]).filter(e=>e?.avatar);if(!n||r.length===0||i.length===0)return;n.tagMap=n.tagMap||{};let a=0,o=0;for(let e=0;e<i.length;e++){let t=i[e].avatar,s=Array.isArray(n.tagMap[t])?n.tagMap[t]:[],c=null;for(let e=0;e<r.length;e++){let t=r[e].id;(c??s).includes(t)||(c||(c=[...s]),c.push(t),a+=1)}c&&(n.tagMap[t]=c,o+=1)}a===0?J(`info`,i.length===1&&r.length===1?`「${i[0].name}」已有标签「${r[0].name}」`:`选中的角色卡均已拥有这些标签`):(n.saveSettingsDebounced?.(),i.length===1&&r.length===1?J(`success`,`已为「${i[0].name}」添加标签「${r[0].name}」`):r.length===1?J(`success`,`已为 ${o} 张角色卡添加标签「${r[0].name}」`):J(`success`,`已为 ${o} 张角色卡批量添加 ${r.length} 个标签`),l9(),q.tagMgrOpen&&mC())}function iS(e,t){let n=m();if(!n?.tagMap||!e?.id)return 0;let r=(t??[]).filter(e=>e?.avatar),i=0;for(let t of r){let r=n.tagMap[t.avatar];Array.isArray(r)&&r.includes(e.id)&&(n.tagMap[t.avatar]=r.filter(t=>t!==e.id),i+=1)}return i>0?(n.saveSettingsDebounced?.(),J(`success`,`已将 ${i} 张角色卡移出标签「${e.name}」`),l9(),q.tagMgrOpen&&mC()):J(`info`,`选中的角色卡均不在此标签中`),i}async function aS(e,t=!0){let n=m(),r=(e??[]).filter(e=>e?.avatar);if(!n||r.length===0)return;let i=r.filter(e=>C(e)!==!!t);if(i.length===0){J(`info`,t?`选中的角色卡均已在收藏夹中`:`选中的角色卡均未收藏`);return}let a=0,o=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},s=0,c=Math.min(4,i.length);await Promise.all(Array.from({length:c},async()=>{for(;s<i.length;){let e=i[s++];try{if(!(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:o,body:JSON.stringify({avatar:e.avatar,fav:!!t,data:{extensions:{fav:!!t}}})})).ok)continue;e.fav=!!t,e.data?.extensions&&(e.data.extensions.fav=!!t),a+=1}catch{}}})),a>0?(J(`success`,a===1&&r.length===1?t?`已将「${i[0].name}」加入收藏`:`已取消收藏「${i[0].name}」`:t?`已将 ${a} 张角色卡加入收藏`:`已取消收藏 ${a} 张角色卡`),l9()):J(`error`,t?`批量加入收藏失败`:`批量取消收藏失败`)}function oS(e,t){let n=m();if(!n||!Array.isArray(n.tags))return 0;let r=new Set((e??[]).filter(Boolean)),i=0;for(let e of n.tags)e?.id&&r.has(e.id)&&(e.color=String(t??``).trim(),i+=1);return i>0&&(n.saveSettingsDebounced?.(),l9(),q.tagMgrOpen&&mC()),i}function sS(e){let t=m();if(!t?.tagMap)return 0;let n=new Set((e??[]).filter(Boolean));if(n.size===0)return 0;let r=0;for(let e of Object.keys(t.tagMap)){let i=t.tagMap[e];if(!Array.isArray(i))continue;let a=i.filter(e=>!n.has(e));a.length!==i.length&&(t.tagMap[e]=a,r+=1)}return t.saveSettingsDebounced?.(),l9(),q.tagMgrOpen&&mC(),r}async function cS(e){let t=m();if(!t||!Array.isArray(t.tags))return;let n=t.tags.filter(t=>t?.id&&e.includes(t.id));if(n.length<2)return;let r=n[0].name,i=``,a=`将选中的 ${n.length} 个标签合并为一个标签，请输入合并后的名称：`;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(a,t.POPUP_TYPE.INPUT,r,{okButton:`确认合并`,cancelButton:`取消`});i=typeof e==`string`?e.trim():``}else i=String(window.prompt(a,r)??``).trim();if(!i)return;let o=t.tags.find(e=>e?.name?.toLowerCase()===i.toLowerCase());o||(o=n[0],o.name=i);let s=new Set(n.map(e=>e.id).filter(e=>e!==o.id));t.tagMap=t.tagMap||{};for(let e of Object.keys(t.tagMap)){let n=t.tagMap[e];if(!Array.isArray(n)||!n.some(e=>s.has(e)))continue;let r=n.filter(e=>!s.has(e));r.includes(o.id)||r.push(o.id),t.tagMap[e]=r}for(let e=t.tags.length-1;e>=0;e--)s.has(t.tags[e]?.id)&&t.tags.splice(e,1);if(q.selectedTagIds.clear(),q.selectedTagIds.add(o.id),q.selectedFilterTags.size>0){let e=!1;for(let t of n)q.selectedFilterTags.delete(t.name)&&(e=!0);e&&q.selectedFilterTags.add(o.name)}let c=En(`hiddenTags`),l=new Set(n.map(e=>e.name));if(c.some(e=>l.has(e))){let e=c.filter(e=>!l.has(e));c.includes(o.name)&&!e.includes(o.name)&&e.push(o.name),tr(`hiddenTags`,e)}t.saveSettingsDebounced?.(),J(`success`,`已将 ${n.length} 个标签合并为「${o.name}」`),l9(),q.tagMgrOpen&&mC()}function lS(e,t,n=`before`){let r=m();if(!r||!Array.isArray(r.tags))return!1;let i=new Set((e??[]).filter(Boolean));if(i.size===0||!t||i.has(t))return!1;let a=O(wx(),r).map(e=>e.id),o=a.filter(e=>i.has(e));if(o.length===0)return!1;let s=a.filter(e=>!i.has(e)),c=s.indexOf(t);if(c<0)return!1;s.splice(n===`after`?c+1:c,0,...o);let l=new Map(s.map((e,t)=>[e,t+1]));for(let e of r.tags)e?.id&&l.has(e.id)&&(e.sort_order=l.get(e.id));return r.saveSettingsDebounced?.(),w5(),!0}function uS(){let e=q.draggingCharAvatars.length>0;q.draggingCharAvatars=[],document.body.classList.remove(`st-dragging-card`),q.els?.shelf?.querySelectorAll(`.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),q.els?.shelf?.querySelectorAll(`.is-drop-over`).forEach(e=>e.classList.remove(`is-drop-over`)),e&&(w5(),c9())}function dS(){let e=q.draggingTagIds.length>0;q.draggingTagIds=[],document.body.classList.remove(`st-dragging-tag`),q.els?.shelf?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after, .is-tag-drop-target`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`,`is-tag-drop-target`)),e&&T5()}function fS(){if(S5().length===0)return;q.batchTagEl||gS(),q.batchTagOpen=!0,q.batchTagQuery=``,q.batchTagChanges.clear();let e=q.batchTagEl.querySelector(`.st-bt-search`);e&&(e.value=``),q.batchTagEl.classList.add(`is-open`),q.batchTagEl.setAttribute(`aria-hidden`,`false`),hS()}function pS(){q.batchTagEl&&(q.batchTagOpen=!1,q.batchTagChanges.clear(),q.batchTagEl.classList.remove(`is-open`),q.batchTagEl.setAttribute(`aria-hidden`,`true`))}function mS(e,t,n){let r=0;for(let i of t){let t=n?.tagMap?.[i.avatar];Array.isArray(t)&&t.includes(e)&&(r+=1)}return r===0?{state:`none`,count:r}:r===t.length?{state:`all`,count:r}:{state:`partial`,count:r}}function hS(){let e=q.batchTagEl;if(!e||!q.batchTagOpen)return;let t=m(),n=u5(),r=S5(n),i=n.tagList,a=q.batchTagQuery.trim().toLowerCase(),o=a?i.filter(e=>e.name.toLowerCase().includes(a)):i,s=new Map,l=t?.tagMap;if(l&&typeof l==`object`)for(let e=0;e<r.length;e++){let t=l[r[e].avatar];if(Array.isArray(t))for(let e=0;e<t.length;e++){let n=t[e];s.set(n,(s.get(n)??0)+1)}}let u=e.querySelector(`.st-bt-sub`);u&&(u.textContent=`已选 ${r.length} 张角色卡`);let d=e.querySelector(`[data-bt="apply"]`);if(d){let e=q.batchTagChanges.size;d.disabled=e===0,d.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}let f=e.querySelector(`.st-bt-list`);f&&(f.innerHTML=o.length===0?`<div class="st-tm-empty">${i.length===0?`还没有标签，在上方新建并自动勾选。`:`没有匹配的标签。`}</div>`:o.map(e=>{let t=s.get(e.id)??0,n=t===0?`none`:t===r.length?`all`:`partial`,i=q.batchTagChanges.get(e.id)||null,a=i===`add`?`all`:i===`remove`?`none`:n,o=i===`add`?`<span class="st-bt-diff is-add">+ 批量添加</span>`:i===`remove`?`<span class="st-bt-diff is-rm">- 批量移除</span>`:n===`partial`?`<span class="st-bt-diff is-mix">${t}/${r.length} 已有</span>`:n===`all`?`<span class="st-bt-diff is-done">全部已有</span>`:``;return`
                <button type="button" class="st-bt-row${a===`all`?` is-all`:a===`partial`?` is-partial`:``}" data-bt-tag="${c(e.id)}">
                    <span class="st-bt-box">
                        ${a===`all`?`<i class="fa-solid fa-check"></i>`:a===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-tag-dot"${e.color?` style="background:${c(e.color)}"`:``}></span>
                    <span class="st-bt-name">${c(e.name)}</span>
                    ${o}
                </button>`}).join(``))}function gS(){document.getElementById(ex)?.remove();let e=document.createElement(`div`);e.id=ex,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),q.batchTagEl=e;let t=e.querySelector(`.st-bt-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=h9(e);n?.tag&&(t.value=``,q.batchTagChanges.set(n.tag.id,`add`),w5(),hS())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-bt-search`);r?.addEventListener(`input`,()=>{q.batchTagQuery=r.value,hS()}),e.addEventListener(`click`,async t=>{if(t.target===e)return pS();let r=t.target.closest(`[data-bt]`)?.dataset.bt;if(r===`close`)return pS();if(r===`create`)return n();if(r===`apply`){let e=m(),t=S5();if(!e||t.length===0)return pS();e.tagMap=e.tagMap||{};let n=0,r=0;for(let[i,a]of q.batchTagChanges.entries())for(let o of t){let t=Array.isArray(e.tagMap[o.avatar])?e.tagMap[o.avatar]:[];a===`add`?t.includes(i)||(e.tagMap[o.avatar]=[...t,i],n+=1):a===`remove`&&t.includes(i)&&(e.tagMap[o.avatar]=t.filter(e=>e!==i),r+=1)}e.saveSettingsDebounced?.(),pS();let i=[];n>0&&i.push(`添加 ${n} 项`),r>0&&i.push(`移除 ${r} 项`),J(`success`,i.length>0?`标签已更新（${i.join(`，`)}）`:`标签无变更`),l9(),q.tagMgrOpen&&mC();return}let i=t.target.closest(`[data-bt-tag]`);if(i){let e=i.dataset.btTag,t=mS(e,S5(),m()),n=q.batchTagChanges.get(e)||null;n===`add`?t.state===`none`?q.batchTagChanges.delete(e):q.batchTagChanges.set(e,`remove`):n===`remove`?t.state===`all`?q.batchTagChanges.delete(e):q.batchTagChanges.set(e,`add`):t.state===`all`?q.batchTagChanges.set(e,`remove`):q.batchTagChanges.set(e,`add`),hS()}})}function _S(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}async function vS(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;q.batchDelEl||SS(),q.batchDelAvatars=t,q.batchDelOpen=!0,q.batchDelBusy=!1,q.batchDelWorlds=[];let n=wx(),r=new Set(t),i=n.filter(e=>e?.avatar&&r.has(e.avatar));if(i.length===0)return;let o=null;try{o=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)}catch{o=null}let s=Array.isArray(o?.world_names)?o.world_names:[],c=s.length>0?new Set(s):null,l=Array.isArray(o?.world_info?.charLore)?o.world_info.charLore:[],u=new Map;for(let e of l)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.length>0&&u.set(e.name,e.extraBooks);let d=new Set,f=[];for(let e of i){let t=String(e?.data?.extensions?.world??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t));let n=_S(e),r=u.get(n);if(r)for(let e of r){let t=String(e??``).trim();t&&!d.has(t)&&(!c||c.has(t))&&(d.add(t),f.push(t))}}let p=new Map;if(d.size>0)for(let e=0;e<n.length;e++){let t=n[e];if(!t?.avatar||r.has(t.avatar))continue;let i=t.name||t.avatar,a=String(t?.data?.extensions?.world??``).trim();a&&d.has(a)&&(p.has(a)||p.set(a,[]),p.get(a).push(i));let o=_S(t),s=u.get(o);if(s)for(let e=0;e<s.length;e++){let t=String(s[e]??``).trim();t&&t!==a&&d.has(t)&&(p.has(t)||p.set(t,[]),p.get(t).push(i))}}q.batchDelWorlds=f.map(e=>({name:e,sharedWith:p.get(e)??[]})),q.batchDelEl.classList.add(`is-open`),q.batchDelEl.setAttribute(`aria-hidden`,`false`),bS()}function yS(){q.batchDelEl&&!q.batchDelBusy&&(q.batchDelOpen=!1,q.batchDelAvatars=[],q.batchDelWorlds=[],q.batchDelEl.classList.remove(`is-open`),q.batchDelEl.setAttribute(`aria-hidden`,`true`))}function bS(){let e=q.batchDelEl;if(!e||!q.batchDelOpen)return;let t=new Set(q.batchDelAvatars),n=wx().filter(e=>e?.avatar&&t.has(e.avatar)),r=n.slice(0,8).map(e=>e.name||e.avatar),i=Math.max(0,n.length-r.length),a=q.batchDelWorlds.filter(e=>e.sharedWith.length===0);e.innerHTML=`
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
                        <span><i class="fa-solid fa-book-atlas"></i> 关联世界书（${q.batchDelWorlds.length} 本）</span>
                        ${a.length>0?`<button type="button" class="st-bd-sel-exc" data-bd="select-exclusive">全选未共用 (${a.length})</button>`:q.batchDelWorlds.length>0?`<em>均与其他角色共用</em>`:`<em>无关联世界书</em>`}
                    </div>
                    ${q.batchDelWorlds.length>0?`<div class="st-bd-world-list">
                                   ${q.batchDelWorlds.map(e=>`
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
        </div>`}async function xS(){let e=q.batchDelEl;if(!e||q.batchDelBusy)return;let t=[...q.batchDelAvatars];if(t.length===0)return yS();let n=!!e.querySelector(`input[name="bdel-chats"]`)?.checked,r=[...e.querySelectorAll(`input[name="bdel-world"]:checked`)].map(e=>e.value).filter(Boolean);q.batchDelBusy=!0;let i=e.querySelector(`[data-bd="confirm"]`),a=e.querySelector(`[data-bd="cancel"]`),o=e.querySelector(`.st-bd-progress`);i&&(i.disabled=!0),a&&(a.disabled=!0);let s=0,c=0,l=[];try{let{deleted:e,failed:i}=await k(t,{deleteChats:n,onProgress:(e,t)=>{o&&(o.textContent=`正在删除角色 ${e+1} / ${t}…`)}});s=e.length,c=i.length;for(let t of e)q.selectedCharAvatars.delete(t);if(i.length>0&&Cx(`批量删除部分失败:`,i),r.length>0)try{let e=await vf(r,{onProgress:(e,t)=>{o&&(o.textContent=`正在清理世界书 ${e+1} / ${t}…`)}});l.push(...e.deleted),e.failed.length>0&&Cx(`删除世界书部分失败:`,e.failed),e.syncError&&Cx(`删除世界书后同步失败:`,e.syncError)}catch(e){Cx(`删除世界书异常:`,e)}let a=[`已删除 ${s} 张角色卡`];n&&a.push(`已删聊天记录`),l.length>0&&a.push(`已删 ${l.length} 本世界书`),c>0&&a.push(`${c} 张失败`),J(c>0?`warning`:`success`,a.join(` · `))}catch(e){J(`error`,`批量删除失败：${e.message}`)}finally{q.batchDelBusy=!1,yS(),q.selectedCharAvatars.size===0&&(q.charSelectMode=!1),l9()}}function SS(){document.getElementById(tx)?.remove();let e=document.createElement(`div`);e.id=tx,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),q.batchDelEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return yS();let n=t.target.closest(`[data-bd]`)?.dataset.bd;if(n===`cancel`)return yS();if(n===`confirm`)return void xS();if(n===`select-exclusive`){let t=[...e.querySelectorAll(`input[name="bdel-world"][data-exclusive="1"]`)],n=t.length>0&&t.every(e=>e.checked);for(let e of t)e.checked=!n}})}function CS(e){let t=e?.data?.character_book??e?.character_book;if(!t||typeof t!=`object`||!t.entries)return null;let n=Array.isArray(t.entries)?t.entries.length:typeof t.entries==`object`?Object.keys(t.entries).length:0;return n<=0?null:{book:t,entryCount:n,rawName:String(t.name??``).trim()}}function wS(e,t=null){let n=new Set,r=e?.world_info?.charLore;if(!Array.isArray(r))return n;for(let e of r)e?.name&&Array.isArray(e.extraBooks)&&e.extraBooks.some(e=>{let n=String(e??``).trim();return n?!t||t.has(n):!1})&&n.add(String(e.name));return n}function TS(e,t,n){let r=String(e?.data?.extensions?.world??``).trim();if(r!==``)return!n||n.has(r)?{status:`bound`,primary:r}:{status:`dangling`,primary:r};let i=String(e?.avatar??``).replace(/\.[^.]+$/,``);return i&&t.has(i)?{status:`bound`,primary:``}:{status:`unbound`,primary:``}}async function ES(e,t){try{let n=await fetch(`/api/characters/get`,{method:`POST`,headers:t,body:JSON.stringify({avatar_url:e})});return n.ok?await n.json():null}catch{return null}}function eC(e,t){let n=String(e??``).trim()||`内嵌世界书`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!1};let r=n.replace(/\s*\(\d+\)$/,``)||n;for(let e=1;e<1e5;e++){let n=`${r} (${e})`;if(!t.has(n.toLowerCase()))return t.add(n.toLowerCase()),{targetName:n,renamed:!0}}let i=`${r} (${Date.now()})`;return t.add(i.toLowerCase()),{targetName:i,renamed:!0}}function tC(e,t){let n=q.batchLoreEl;if(!n||!q.batchLoreOpen)return;let r=t>0?Math.min(100,Math.round(e/t*100)):0,i=n.querySelector(`.st-bl-scan-num`),a=n.querySelector(`.st-bl-prog-fill`);i&&a?(i.textContent=`${e} / ${t}`,a.style.width=`${r}%`):n.innerHTML=`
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
        </div>`}async function nC(e){let t=++q.batchLoreScanSeq;q.batchLoreScanning=!0,q.batchLoreBookCache.clear();let n=null,r=null;try{await(n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)).updateWorldInfoList?.(),Array.isArray(n.world_names)&&(r=new Set(n.world_names.map(e=>String(e??``))))}catch{r=n=null}if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let i=new Set((Array.isArray(n?.world_names)?n.world_names:[]).map(e=>String(e??``).trim().toLowerCase()).filter(Boolean)),o=wS(n,r),s=wx(),c=s;if(e===`selected`&&q.batchLoreSourceAvatars instanceof Set)c=s.filter(e=>e?.avatar&&q.batchLoreSourceAvatars.has(e.avatar));else if(e===`visible`){let e=new Set(q.lastVisibleAvatars);c=s.filter(t=>t?.avatar&&e.has(t.avatar))}let l=[],u=0;for(let e=0;e<c.length;e++){let t=c[e];if(!t?.avatar)continue;let n=TS(t,o,r);n.status===`bound`?u+=1:l.push({ch:t,danglingWorld:n.status===`dangling`?n.primary:``})}let d=l.filter(e=>!!e.ch.shallow),f=new Map;if(d.length>0){let e=m(),n=typeof e?.getRequestHeaders==`function`?e.getRequestHeaders():{"Content-Type":`application/json`},r=0,i=0,a=0;if(tC(0,d.length),await Promise.all(Array.from({length:Math.min(6,d.length)},async()=>{for(;i<d.length;){if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let e=d[i++],o=await ES(e.ch.avatar,n);if(t!==q.batchLoreScanSeq||!q.batchLoreOpen)return;let s=o?CS(o):null;f.set(e.ch.avatar,s),r+=1;let c=performance.now();(r===d.length||c-a>=80)&&(a=c,tC(r,d.length))}})),t!==q.batchLoreScanSeq||!q.batchLoreOpen)return}let p=[],h=0;for(let e=0;e<l.length;e++){let{ch:t,danglingWorld:n}=l[e],r=t.shallow?f.get(t.avatar):CS(t);if(!r)continue;let{targetName:a,renamed:o}=eC(r.rawName||`${t.name||`角色`} 内嵌世界书`,i);n&&(h+=1),p.push({avatar:t.avatar,name:String(t.name||t.avatar),entryCount:r.entryCount,rawName:r.rawName,targetName:a,renamed:o,danglingWorld:n}),p.length<=80&&r.book&&q.batchLoreBookCache.set(t.avatar,r.book)}q.batchLoreScanning=!1,q.batchLoreScope=e,q.batchLoreIncludeDangling=!0,q.batchLoreItems=p,q.batchLoreSelected=new Set(p.map(e=>e.avatar)),q.batchLoreSkippedBound=u,q.batchLoreDanglingCount=h,q.batchLoreTotalScanned=c.length,q.batchLoreRenderLimit=120}async function rC({scope:e=`all`,avatars:t=null}={}){if(q.batchLoreBusy)return;q.batchLoreEl||dC(),q.batchLoreSourceAvatars=Array.isArray(t)&&t.length>0?new Set(t):null;let n=q.batchLoreSourceAvatars?`selected`:e;q.batchLoreQuery=``,q.batchLoreCancel=!1,q.batchLoreOpen=!0,q.batchLoreEl.classList.add(`is-open`),q.batchLoreEl.setAttribute(`aria-hidden`,`false`),q.batchLoreEl.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <div class="st-bl-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在扫描角色卡内嵌世界书…</div>
        </div>`,await nC(n),q.batchLoreOpen&&!q.batchLoreScanning&&lC()}function iC(){q.batchLoreEl&&!q.batchLoreBusy&&(q.batchLoreScanSeq+=1,q.batchLoreScanning=!1,q.batchLoreOpen=!1,q.batchLoreCancel=!1,q.batchLoreItems=[],q.batchLoreBookCache.clear(),q.batchLoreSelected.clear(),q.batchLoreSourceAvatars=null,q.batchLoreQuery=``,q.batchLoreEl.classList.remove(`is-open`),q.batchLoreEl.setAttribute(`aria-hidden`,`true`))}function aC(){return q.batchLoreIncludeDangling?q.batchLoreItems:q.batchLoreItems.filter(e=>!e.danglingWorld)}function oC(){let e=aC(),t=q.batchLoreQuery.trim().toLowerCase();return t?e.filter(e=>e.name.toLowerCase().includes(t)||e.targetName.toLowerCase().includes(t)):e}function sC(){let e=q.batchLoreEl;if(!e||!q.batchLoreOpen)return;let t=aC(),n=oC(),r=t.filter(e=>q.batchLoreSelected.has(e.avatar)).length,i=n.length>0&&n.every(e=>q.batchLoreSelected.has(e.avatar)),a=e.querySelector(`[data-bl="toggle-all"]`);a instanceof HTMLInputElement&&(a.checked=i,a.disabled=n.length===0||q.batchLoreBusy);let o=e.querySelector(`.st-bl-sel-stat`);o&&(o.textContent=`已选 ${r} / ${t.length}`);let s=e.querySelector(`[data-bl="confirm"]`);s instanceof HTMLButtonElement&&!q.batchLoreBusy&&(s.disabled=r===0,s.innerHTML=`<i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}`)}function cC(){let e=q.batchLoreEl?.querySelector(`.st-bl-list`);if(!e)return;let t=aC(),n=oC();if(n.length===0){e.innerHTML=`<div class="st-bl-empty">${c(t.length===0?q.batchLoreSkippedBound>0?`所有携带内嵌世界书的角色卡均已绑定，无需处理。`:q.batchLoreDanglingCount>0&&!q.batchLoreIncludeDangling?`暂无未绑定的角色卡；勾选「含失效绑定」可修复已丢失的世界书绑定。`:`没有需要绑定内嵌世界书的角色卡。`:`没有匹配的角色卡或世界书。`)}</div>`,sC();return}let r=q.batchLoreRenderLimit,i=n.slice(0,r),a=n.length-i.length,o=i.map(e=>{let t=q.batchLoreSelected.has(e.avatar),n=e.danglingWorld?`绑定已失效 · ${e.entryCount} 条`:`${e.entryCount} 条`,r=e.renamed?`已有同名世界书，将保存为「${e.targetName}」`:`将导入并绑定「${e.targetName}」`;return`
                <label class="st-bl-row${t?` is-checked`:``}">
                    <input type="checkbox" class="st-bl-chk" data-bl-avatar="${c(e.avatar)}"${t?` checked`:``}${q.batchLoreBusy?` disabled`:``}>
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
                </label>`}).join(``);a>0&&(o+=`<button type="button" class="st-btn st-btn-ghost st-btn-xs st-bl-more-btn" data-bl="show-more">展开更多（还有 ${a} 张）</button>`),e.innerHTML=o,sC()}function lC(){let e=q.batchLoreEl;if(!e||!q.batchLoreOpen)return;let t=aC(),n=q.batchLoreItems.length,r=t.filter(e=>q.batchLoreSelected.has(e.avatar)).length,i=!q.batchLoreSourceAvatars&&(q.filter!==`all`||q.onlyFav||q.selectedFilterTags.size>0||!!q.query.trim()),a=[`为未绑定的角色卡导入内置世界书，已有绑定保持不变`];q.batchLoreSkippedBound>0&&a.push(`已跳过 ${q.batchLoreSkippedBound} 张`),e.innerHTML=`
        <div class="st-bl-card" role="dialog" aria-label="绑定内嵌世界书">
            <header class="st-tm-head">
                <div class="st-tm-title-wrap">
                    <i class="fa-solid fa-book-bookmark"></i>
                    <h3>绑定内嵌世界书</h3>
                    <span class="st-tm-total">${t.length} 张</span>
                </div>
                <button type="button" class="st-icon-btn" data-bl="cancel" title="关闭"${q.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </header>

            <div class="st-bl-top">
                <div class="st-bl-meta-row">
                    <p class="st-bl-desc">${c(a.join(` · `))}</p>
                    ${i?`<div class="st-bl-scope-seg">
                                   <button type="button" class="${q.batchLoreScope===`all`?`is-active`:``}" data-bl-scope="all"${q.batchLoreBusy?` disabled`:``}>全部</button>
                                   <button type="button" class="${q.batchLoreScope===`visible`?`is-active`:``}" data-bl-scope="visible"${q.batchLoreBusy?` disabled`:``}>当前筛选</button>
                               </div>`:``}
                </div>
                ${n>8?`<input type="search" class="st-bl-search" placeholder="搜索角色卡或世界书…" value="${c(q.batchLoreQuery)}" autocomplete="off" spellcheck="false"${q.batchLoreBusy?` disabled`:``}>`:``}
                ${n>0?`<div class="st-bl-bar">
                               <div class="st-bl-bar-left">
                                   <label class="st-bl-all-chk">
                                       <input type="checkbox" class="st-bl-chk" data-bl="toggle-all">
                                       <span>全选</span>
                                   </label>
                                   <span class="st-bl-sel-stat">已选 ${r} / ${t.length}</span>
                               </div>
                               ${q.batchLoreDanglingCount>0?`<label class="st-bl-all-chk st-bl-dangling-chk" title="原绑定世界书已被删除的角色卡">
                                              <input type="checkbox" class="st-bl-chk" data-bl="toggle-dangling"${q.batchLoreIncludeDangling?` checked`:``}${q.batchLoreBusy?` disabled`:``}>
                                              <span>含失效绑定 (${q.batchLoreDanglingCount})</span>
                                          </label>`:``}
                           </div>`:``}
            </div>

            <div class="st-bl-list"></div>

            <div class="st-bl-progress" hidden></div>

            <footer class="st-tm-foot">
                <button type="button" class="st-btn st-btn-ghost" data-bl="cancel">${q.batchLoreBusy?`停止剩余`:`取消`}</button>
                <button type="button" class="st-btn st-btn-primary" data-bl="confirm"${r===0||q.batchLoreBusy?` disabled`:``}>
                    <i class="fa-solid fa-link"></i> ${r>0?`绑定选中（${r}）`:`开始绑定`}
                </button>
            </footer>
        </div>`;let o=e.querySelector(`.st-bl-search`);o?.addEventListener(`input`,()=>{q.batchLoreQuery=o.value,q.batchLoreRenderLimit=120,cC()}),cC()}async function uC(){if(q.batchLoreBusy||!q.batchLoreOpen)return;let e=aC().filter(e=>q.batchLoreSelected.has(e.avatar));if(e.length===0)return;let t=m();if(!t)return;q.batchLoreBusy=!0,q.batchLoreCancel=!1;let n=q.batchLoreEl,r=n?.querySelector(`.st-bl-progress`),i=n?.querySelector(`[data-bl="confirm"]`),o=[...n?.querySelectorAll(`[data-bl="cancel"]`)??[]],s=n?.querySelector(`.st-tm-head [data-bl="cancel"]`),l=n?.querySelector(`.st-tm-foot [data-bl="cancel"]`);s instanceof HTMLButtonElement&&(s.disabled=!0),l instanceof HTMLButtonElement&&(l.textContent=`停止剩余`),i instanceof HTMLButtonElement&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在绑定…`);for(let e of n?.querySelectorAll(`.st-bl-list input, .st-bl-bar input, [data-bl-scope]`)??[])(e instanceof HTMLInputElement||e instanceof HTMLButtonElement)&&(e.disabled=!0);let u=(e,t,n)=>{if(!r)return;let i=t>0?Math.min(100,Math.round(e/t*100)):0;r.hidden=!1,r.innerHTML=`
            <div class="st-bl-prog-row">
                <span class="st-bl-prog-txt"><i class="fa-solid fa-spinner fa-spin"></i> ${c(n)}</span>
                <span class="st-bl-prog-num">${e} / ${t}</span>
            </div>
            <div class="st-bl-prog-track"><span class="st-bl-prog-fill" style="width:${i}%"></span></div>`},d=0,f=0,p=[];try{let n=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url),r=null;try{r=(await a(()=>import(`/scripts/util/AccountStorage.js`),[],import.meta.url))?.accountStorage??null}catch{r=null}let i=Array.isArray(n.world_names)?new Set(n.world_names.map(e=>String(e??``))):null,o=wS(n,i),s=new Map;for(let e of wx())e?.avatar&&s.set(e.avatar,e);let c=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`};for(let t=0;t<e.length&&!q.batchLoreCancel;t++){let a=e[t];u(t,e.length,`正在绑定「${a.name}」…`);let l=s.get(a.avatar);if(!l){p.push({name:a.name,error:`角色卡不存在`});continue}let m=TS(l,o,i);if(m.status===`bound`||m.status===`dangling`&&!q.batchLoreIncludeDangling){f+=1;continue}let h=q.batchLoreBookCache.get(l.avatar)??CS(l)?.book??null;if(q.batchLoreBookCache.delete(l.avatar),!h&&l.shallow){let e=await ES(l.avatar,c);h=e?CS(e)?.book??null:null}if(!h)f+=1;else try{let e=Array.isArray(h.entries)?h:{...h,entries:Object.values(h.entries)},t=typeof n.convertCharacterBook==`function`?n.convertCharacterBook(e):{entries:{}};if(typeof n.saveWorldInfo!=`function`)throw Error(`当前酒馆版本暂不支持保存世界书`);let o=await ds(a.targetName,t,{wiMod:n,updateList:!1}),s=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:c,body:JSON.stringify({avatar:l.avatar,data:{extensions:{world:o}}})});if(!s.ok)throw Error(`HTTP ${s.status}`);l.data=l.data||{},l.data.extensions=l.data.extensions||{},l.data.extensions.world=o,i?.add(o);try{r?.setItem?.(`AlertWI_${l.avatar}`,`true`)}catch{}d+=1}catch(e){console.warn(`[BetterTavern UI] 批量绑定内嵌世界书失败:`,a.name,e),p.push({name:a.name,error:e?.message||String(e)})}}u(e.length,e.length,`正在刷新世界书列表…`);try{await n.updateWorldInfoList?.()}catch(e){console.warn(`[BetterTavern UI] 批量绑定后刷新世界书列表失败:`,e)}let l=[];d>0&&l.push(`已绑定 ${d} 张`),f>0&&l.push(`跳过 ${f} 张`),q.batchLoreCancel&&l.push(`已停止剩余任务`),p.length>0&&l.push(`失败 ${p.length} 张`),p.length>0?J(`warning`,`内嵌世界书绑定完成：${l.join(`，`)}`):d>0?J(`success`,`已为 ${d} 张角色卡导入并绑定内嵌世界书${q.batchLoreCancel?`（已停止剩余）`:``}`):J(`info`,l.join(`，`)||`没有需要更新的绑定`)}catch(e){J(`error`,`批量绑定内嵌世界书失败：${e?.message||e}`)}finally{q.batchLoreBusy=!1,q.batchLoreCancel=!1;for(let e of o)e instanceof HTMLButtonElement&&(e.disabled=!1);iC(),c5(),l9()}}function dC(){document.getElementById(nx)?.remove();let e=document.createElement(`div`);e.id=nx,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),q.batchLoreEl=e,e.addEventListener(`change`,e=>{if(q.batchLoreBusy)return;let t=e.target;if(!(t instanceof HTMLInputElement))return;if(t.dataset.bl===`toggle-dangling`){q.batchLoreIncludeDangling=t.checked,q.batchLoreRenderLimit=120,lC();return}if(t.dataset.bl===`toggle-all`){let e=oC();if(t.checked)for(let t of e)q.batchLoreSelected.add(t.avatar);else for(let t of e)q.batchLoreSelected.delete(t.avatar);cC();return}let n=t.dataset.blAvatar;n&&(t.checked?q.batchLoreSelected.add(n):q.batchLoreSelected.delete(n),t.closest(`.st-bl-row`)?.classList.toggle(`is-checked`,t.checked),sC())}),e.addEventListener(`click`,async t=>{if(t.target===e){q.batchLoreBusy||iC();return}let n=t.target.closest(`[data-bl-scope]`);if(n&&!q.batchLoreBusy){let e=n.dataset.blScope;e&&e!==q.batchLoreScope&&(await nC(e),q.batchLoreOpen&&!q.batchLoreScanning&&lC());return}let r=t.target.closest(`[data-bl]`)?.dataset.bl;if(r===`cancel`){if(q.batchLoreBusy){q.batchLoreCancel=!0;let t=e.querySelector(`.st-tm-foot [data-bl="cancel"]`);t instanceof HTMLButtonElement&&(t.disabled=!0,t.textContent=`正在停止…`)}else iC()}else{if(r===`confirm`)return void uC();r===`show-more`&&(q.batchLoreRenderLimit+=120,cC())}})}function fC(){q.tagMgrEl||hC(),q.tagMgrOpen=!0,q.tagMgrQuery=``,q.tagMgrSelected.clear(),q.tagMgrColorId=null,q.tagMgrEl.classList.add(`is-open`),q.tagMgrEl.setAttribute(`aria-hidden`,`false`),mC()}function pC(){q.tagMgrEl&&(q.tagMgrOpen=!1,q.tagMgrColorId=null,q.tagMgrSelected.clear(),q.tagMgrEl.classList.remove(`is-open`),q.tagMgrEl.setAttribute(`aria-hidden`,`true`))}function mC(){let e=q.tagMgrEl;if(!e||!q.tagMgrOpen)return;let t=m(),n=O(wx(),t),r=q.tagMgrQuery.trim().toLowerCase(),i=r?n.filter(e=>e.name.toLowerCase().includes(r)):n,a=n.filter(e=>e.count===0&&!ie(e.name)),o=i.filter(e=>!ie(e.name)),s=o.length>0&&o.every(e=>q.tagMgrSelected.has(e.id)),l=e.querySelector(`.st-tm-total`);l&&(l.textContent=`${n.length} 个`);let u=e.querySelector(`.st-tm-search-wrap`);u&&(u.hidden=n.length<6);let d=e.querySelector(`[data-tm="toggle-all"]`);d&&(d.checked=s,d.disabled=i.length===0);let f=e.querySelector(`[data-tm="clean-unused"]`);f&&(f.disabled=a.length===0,f.innerHTML=`<i class="fa-solid fa-broom"></i> 清理空标签（${a.length}）`);let p=e.querySelector(`[data-tm="delete-selected"]`);p&&(p.disabled=q.tagMgrSelected.size===0,p.innerHTML=`<i class="fa-solid fa-trash-can"></i> 批量删除（${q.tagMgrSelected.size}）`);let h=e.querySelector(`.st-tm-list`);if(!h)return;if(i.length===0){h.innerHTML=`<div class="st-tm-empty">${n.length===0?`还没有标签，在上方输入名称即可创建。`:`没有匹配的标签。`}</div>`;return}let g=m5();h.innerHTML=i.map(e=>{let t=ie(e.name),n=g.has(e.name),r=e.name.replace(/\u200B/g,``),i=!t&&q.tagMgrSelected.has(e.id),a=q.tagMgrColorId===e.id?`<div class="st-tm-palette">
                       ${xx.map(t=>`<button type="button" class="st-tm-swatch${e.color===t?` is-active`:``}" data-tm-set-color="${c(e.id)}" data-color="${t}" style="background:${t}" title="选择颜色"></button>`).join(``)}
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
                </div>`}).join(``)}function hC(){document.getElementById(E8)?.remove();let e=document.createElement(`div`);e.id=E8,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),q.tagMgrEl=e;let t=e.querySelector(`.st-tm-new-in`),n=()=>{let e=String(t?.value??``).trim();if(!e)return;let n=h9(e);n?.tag&&(t.value=``,J(n.created?`success`:`info`,n.created?`已创建标签「${n.tag.name}」`:`标签「${n.tag.name}」已存在`),l9(),mC())};t?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),n())});let r=e.querySelector(`.st-tm-search`);r?.addEventListener(`input`,()=>{q.tagMgrQuery=r.value,mC()}),e.addEventListener(`click`,async t=>{if(t.target===e){pC();return}let r=t.target.closest(`[data-tm]`)?.dataset.tm;if(r===`close`)return pC();if(r===`create`)return n();if(r===`clean-unused`){let e=O(wx(),m()).filter(e=>e.count===0&&!ie(e.name));if(e.length===0||!await _9(`确定清理全部 ${e.length} 个空标签吗？`,`清理 ${e.length} 个空标签`))return;let t=v9(e.map(e=>e.id));t>0&&J(`success`,`已清理 ${t} 个空标签`);return}if(r===`delete-selected`){let e=[...q.tagMgrSelected];if(e.length===0||!await _9(`确定批量删除选中的 ${e.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${e.length} 个标签`))return;let t=v9(e);t>0&&J(`success`,`已批量删除 ${t} 个标签`);return}let i=t.target.closest(`[data-tm-color-toggle]`);if(i){let e=i.dataset.tmColorToggle;q.tagMgrColorId=q.tagMgrColorId===e?null:e,mC();return}let a=t.target.closest(`[data-tm-set-color]`);if(a){let e=a.dataset.tmSetColor,t=a.dataset.color||``,n=m(),r=(n?.tags??[]).find(t=>t?.id===e);r&&(r.color=t,n.saveSettingsDebounced?.(),l9(),mC());return}let o=t.target.closest(`[data-tm-hide]`);if(o){g5(o.dataset.tmHide);return}let s=t.target.closest(`[data-tm-jump]`);if(s){q.filter=`all`,q.selectedFilterTags.clear(),q.selectedFilterTags.add(s.dataset.tmJump),pC(),i5(!1),l9();return}let c=t.target.closest(`[data-tm-unbind]`);if(c){let e=c.dataset.tmUnbind,t=(m()?.tags??[]).find(t=>t?.id===e);if(!t)return;if(ie(t.name)){J(`info`,`自动备份标签不可批量清空`);return}if(!await _9(`确定移除所有角色卡上的「${t.name}」标签吗？（标签本身会保留）`,`清空关联`))return;J(`success`,`已从 ${y9(e)} 张角色卡移除标签「${t.name}」`);return}let l=t.target.closest(`[data-tm-del]`);l&&await b9(l.dataset.tmDel)}),e.addEventListener(`change`,e=>{if(e.target.matches(`[data-tm="toggle-all"]`)){let t=O(wx(),m()),n=q.tagMgrQuery.trim().toLowerCase(),r=n?t.filter(e=>e.name.toLowerCase().includes(n)):t;if(e.target.checked)for(let e of r)ie(e.name)||q.tagMgrSelected.add(e.id);else for(let e of r)q.tagMgrSelected.delete(e.id);mC();return}let t=e.target.closest(`[data-tm-chk]`);if(t){let e=t.dataset.tmChk;t.checked?q.tagMgrSelected.add(e):q.tagMgrSelected.delete(e),mC();return}let n=e.target.closest(`[data-tm-color-pick]`);if(n){let e=n.dataset.tmColorPick,t=m(),r=(t?.tags??[]).find(t=>t?.id===e);r&&(r.color=n.value,t.saveSettingsDebounced?.(),l9(),mC());return}let r=e.target.closest(`[data-tm-rename]`);if(r){let e=r.dataset.tmRename,t=r.value.trim(),n=m(),i=(n?.tags??[]).find(t=>t?.id===e);if(!i)return;if(ie(i.name)){r.value=i.name,J(`info`,`自动备份标签不可重命名`);return}if(!t){r.value=i.name;return}if(t===i.name)return;if((n.tags??[]).find(n=>n?.id!==e&&n?.name?.toLowerCase()===t.toLowerCase())){J(`warning`,`已存在同名标签「${t}」`),r.value=i.name;return}let a=i.name;i.name=t,q.selectedFilterTags.has(a)&&(q.selectedFilterTags.delete(a),q.selectedFilterTags.add(t));let o=En(`hiddenTags`);o.includes(a)&&tr(`hiddenTags`,o.map(e=>e===a?t:e)),n.saveSettingsDebounced?.(),J(`success`,`标签已重命名为「${t}」`),l9(),mC()}})}function gC(e){if(vC(null),e===`batch`)q.onOpenBatchImport?.({tab:`local`});else if(e===`url`)q.onOpenBatchImport?.({tab:`url`});else if(e===`file`){let e=document.getElementById(`character_import_file`);e instanceof HTMLElement&&e.click()}else e===`create-empty`?f9():e===`temp-chat`?p9():e===`bind-embedded-worlds`?rC({scope:`all`}):e===`native-manage`&&q.onOpenNativeChars?.()}function _C(){let e=q.els,t=q.openMenu;if(!e||!t)return;let n=window.innerWidth<=hx,r=null,i=null,a=n?`start`:`end`;t===`width`?(r=e.widthMenu,i=e.widthBtn):t===`sort`?(r=e.sortMenu,i=e.sortBtn):t===`import`&&(r=e.importMenu,i=e.importCaret?.closest(`.st-split-btn`)||e.importCaret,a=n?`center`:`end`),r&&i&&ee(r,i,{align:a,preferSide:`bottom`,gap:6,margin:8,safeBottom:n?66:12,maxHeight:420})}function vC(e){if(q.openMenu=e,!q.els)return;if(q.els.sortMenu.classList.toggle(`is-open`,e===`sort`),q.els.importMenu.classList.toggle(`is-open`,e===`import`),q.els.widthMenu?.classList.toggle(`is-open`,e===`width`),q.els.mobTray?.classList.toggle(`has-open-menu`,!!e),!e){A(q.els.sortMenu),A(q.els.importMenu),A(q.els.widthMenu);return}gv(!1);let t=!1;X.isMobile&&(X.mode===`scroll`?(t=!!X.scrollCollapsed,e7(),X.scrollCollapsed=!1,X.scrollAccum=0,a7()):X.mode===`button`&&!X.buttonFolded&&(t=!!q.els.mobTray?.classList.contains(`is-mob-tray-folded`),t7(),q.els.mobTray?.classList.remove(`is-mob-tray-folded`),q.els.mainHeading?.classList.remove(`has-mob-tray-scrolled`))),e===`width`&&yC(),_C(),t&&requestAnimationFrame(()=>{q.openMenu===e&&_C()})}function yC(){let e=q.els;if(!e?.widthMenu)return;let t=N(),n=window.innerWidth<=768,r=n?t.cardWidthMobile:t.cardWidthDesktop;e.widthBtnVal&&(e.widthBtnVal.textContent=`${r}px`),e.widthPcIn&&(e.widthPcIn.value=String(t.cardWidthDesktop)),e.widthPcVal&&(e.widthPcVal.textContent=`${t.cardWidthDesktop}px`),e.widthMobIn&&(e.widthMobIn.value=String(t.cardWidthMobile)),e.widthMobVal&&(e.widthMobVal.textContent=`${t.cardWidthMobile}px`),e.widthPcNow&&(e.widthPcNow.hidden=n),e.widthMobNow&&(e.widthMobNow.hidden=!n)}async function bC({resetFilter:e=!1,skipCloseChat:t=!1}={}){if(!q.mounted)return;cy(),dd(),i5(!1),e&&(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear(),q.query=``,q.els&&(q.els.search.value=``));let n=!t&&t5();n&&(Ex(),document.body.classList.add(`st-shelf-exiting`));try{document.body.classList.add(`st-shelf-open`),ai(),ew(!0),o4(`shelf`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),q.dirty=!1,l9(),u7({resetFold:!0,relayoutVirtual:!0}),n&&(await n5({alreadyCaptured:!0}),x5())}finally{n&&!e5&&document.body.classList.remove(`st-shelf-exiting`)}}function xC(){if(!q.mounted)return new Map;cy(),dd(),pC(),pS(),yS(),iC(),C9(),E9(),uS(),dS(),vC(null),e7(),t7(),p7();let e=vy()??new Map;return document.body.classList.remove(`st-shelf-open`),ai(),ew(!1),o4(`read`),e}function Z(){return document.body.classList.contains(`st-shelf-open`)}async function SC(){Z()&&!q.enteringRead&&(Tx()>=0||m()?.groupId)&&(await n5(),x5())}function CC(){q.mounted&&(Z()?(q.dirty=!1,l9()):q.dirty=!0)}function wC(){q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear(),q.els&&(q.els.mainScroll.scrollTop=0),s7(),l9()}function TC(){return q.mounted?q.openMenu?(vC(null),!0):q.batchLoreOpen?(iC(),!0):q.batchDelOpen?(yS(),!0):q.batchTagOpen?(pS(),!0):q.tagMgrOpen?(pC(),!0):_d&&hd?.handleBack?.()?!0:pd()?(fd(),!0):!1:!1}function EC(){return!q.mounted||!Z()?!1:q.els?.shelf?.classList.contains(`is-side-open`)?(i5(!1),!0):q.charSelectMode?(C9(),!0):q.tagSelectMode?(E9(),!0):q.query.trim()?(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.query=``,q.els?.search&&(q.els.search.value=``),q.els?.searchClear&&(q.els.searchClear.hidden=!0),o9(u5(),{resetScroll:!0}),!0):q.filter!==`all`||q.onlyFav||q.selectedFilterTags.size>0?(wC(),!0):!1}function ew(e){let t=document.getElementById(`sheld`);t&&(t.inert=e,t.style.visibility=e?`hidden`:``)}function tw(e){let t=e=>{let t=Math.max(180,Math.min(360,Math.round(e)));return q.els?.shelf&&q.els.shelf.style.setProperty(`--st-col-w`,`${t}px`),t};t(N().sidebarWidth),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let r=parseInt(getComputedStyle(document.body).getPropertyValue(`--st-rail-w`),10)||64,i=N().sidebarWidth,a=e=>{i=t(e.clientX-r)},o=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerup`,o),tr(`sidebarWidth`,i)};window.addEventListener(`pointermove`,a),window.addEventListener(`pointerup`,o)})}function nw(){let e=document.createElement(`div`);e.id=T8,e.className=`st-shell-root`,e.setAttribute(`role`,`main`),e.setAttribute(`aria-label`,`角色卡书架`),e.innerHTML=`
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
                                ${Sx.map(e=>`<button type="button" data-sort="${e.id}">${e.label}</button>`).join(``)}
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
        </div>`,document.body.appendChild(e);let t={shelf:e,searchWrap:e.querySelector(`.st-top-search-wrap`),search:e.querySelector(`.st-top-search input`),searchClear:e.querySelector(`.st-search-clear`),searchPop:e.querySelector(`.st-search-pop`),resumeBtn:e.querySelector(`.st-resume-btn`),resumeImg:e.querySelector(`.st-resume-img`),resumeName:e.querySelector(`.st-resume-name`),skinBtn:e.querySelector(`.st-skin-cycle`),col:e.querySelector(`.st-col`),sideScroll:e.querySelector(`.st-col-scroll`),sideVeil:e.querySelector(`.st-col-veil`),tagBatchBar:e.querySelector(`.st-col-batch-bar`),updatePill:e.querySelector(`.st-update-pill`),updatePillTxt:e.querySelector(`.st-upd-pill-txt`),mobUpdateBtn:e.querySelector(`.st-mob-update-btn`),mainHead:e.querySelector(`.st-main-head`),mainHeading:e.querySelector(`.st-main-heading`),mobFoldBtn:e.querySelector(`.st-mob-fold-btn`),mobTray:e.querySelector(`.st-mob-tray`),mobTrayInner:e.querySelector(`.st-mob-tray-inner`),mobHeadSpacer:e.querySelector(`.st-mob-head-spacer`),charSelectBtns:[...e.querySelectorAll(`.st-char-select-btn`)],charBatchBar:e.querySelector(`.st-char-batch-bar`),dragTrashDock:e.querySelector(`.st-drag-trash-dock`),mobChipsBar:e.querySelector(`.st-mob-chips-bar`),mobChipsToggle:e.querySelector(`.st-mob-chips-toggle`),mobChipsTab:e.querySelector(`.st-mob-chips-tab`),mobChips:e.querySelector(`.st-mob-chips`),activeTagsBar:e.querySelector(`.st-active-tags-bar`),resizer:e.querySelector(`.st-col-resizer`),title:e.querySelector(`.st-main-title`),count:e.querySelector(`.st-main-count`),viewBtns:[...e.querySelectorAll(`.st-view-seg [data-view], .st-wpop-view-seg [data-view]`)],widthBtn:e.querySelector(`.st-width-btn`),widthBtnVal:e.querySelector(`.st-width-btn-val`),widthMenu:e.querySelector(`.st-width-menu`),widthPcIn:e.querySelector(`.st-wpop-pc-in`),widthPcVal:e.querySelector(`.st-wpop-pc-val`),widthPcNow:e.querySelector(`.st-wpop-pc-now`),widthMobIn:e.querySelector(`.st-wpop-mob-in`),widthMobVal:e.querySelector(`.st-wpop-mob-val`),widthMobNow:e.querySelector(`.st-wpop-mob-now`),sortBtn:e.querySelector(`.st-sort-btn`),sortLabel:e.querySelector(`.st-sort-label`),sortMenu:e.querySelector(`.st-sort-menu`),importCaret:e.querySelector(`.st-split-caret`),importMenu:e.querySelector(`.st-import-menu`),mainScroll:e.querySelector(`.st-main-scroll`),grid:e.querySelector(`.st-grid`)};q.els=t,tw(t.resizer);let n=[],r=-1,i=0,a={module:`模块`,outline:`分组`,"sub-outline":`子分组`,setting:`设置项`},o=(e,t)=>{let n=String(e??``),r=String(t??``).trim();if(!r)return c(n);let i=r.split(/\s+/).filter(Boolean).sort((e,t)=>t.length-e.length);if(i.length===0)return c(n);let a=RegExp(`(${i.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`ig`),o=``,s=0;for(let e of n.matchAll(a)){let t=e.index??0;t>s&&(o+=c(n.slice(s,t))),o+=`<mark>${c(e[0])}</mark>`,s=t+e[0].length}return s<n.length&&(o+=c(n.slice(s))),o},s=e=>{let t=[];e.moduleTitle&&t.push(e.moduleTitle),e.outlineTitle&&e.outlineTitle!==e.moduleTitle&&e.outlineTitle!==e.title&&t.push(e.outlineTitle),e.subOutlineTitle&&e.subOutlineTitle!==e.outlineTitle&&e.subOutlineTitle!==e.title&&t.push(e.subOutlineTitle);let n=t.join(` › `);return e.level===`setting`&&e.desc&&e.desc!==n?n?`${n} · ${e.desc}`:e.desc:n||e.desc||e.moduleTitle},l=()=>{if(t.searchPop&&!t.searchPop.hidden&&t.searchWrap){if(window.innerWidth<=hx){A(t.searchPop);let e=t.searchWrap.getBoundingClientRect(),n=window.innerHeight||780,r=Math.max(8,Math.round(e.bottom+6)),i=Math.max(120,Math.min(420,n-r-66));t.searchPop.style.top=`${r}px`,t.searchPop.style.maxHeight=`${i}px`}else ee(t.searchPop,t.searchWrap,{align:`center`,preferSide:`bottom`,gap:6,margin:10,safeBottom:12,maxHeight:460})}},u=()=>{clearTimeout(i),i=0,n=[],r=-1,t.searchPop&&(t.searchPop.hidden=!0,t.searchPop.innerHTML=``,A(t.searchPop))},d=()=>{t.searchPop&&t.searchPop.querySelectorAll(`.st-search-hit`).forEach((e,t)=>{let n=t===r;e.classList.toggle(`is-active`,n),n&&e.scrollIntoView?.({block:`nearest`})})},f=()=>{let e=q.query.trim();if(!e||!t.searchPop||document.activeElement!==t.search){e||u();return}let i=Ed?wd:null;i?(n=i.searchWorkspaceEntries(e,12),r=-1,n.length===0?u():(t.searchPop.innerHTML=`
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
            </div>`,t.searchPop.hidden=!1,l())):nf().then(n=>{n&&q.mounted&&document.activeElement===t.search&&q.query.trim()===e&&f()})},p=e=>{let r=n[e];r&&(u(),t.search.blur(),af(r.moduleId,{forceOpen:!0,target:r}))},g=()=>{clearTimeout(i),q.query.trim()?i=window.setTimeout(()=>{i=0,f()},rx):u()},_=()=>{window.clearTimeout(q.searchFilterTimer),q.query.trim()?q.searchFilterTimer=window.setTimeout(()=>{q.searchFilterTimer=0,o9(u5(),{resetScroll:!0})},rx):(q.searchFilterTimer=0,o9(u5(),{resetScroll:!0}))};t.searchPop?.addEventListener(`mousedown`,e=>{e.preventDefault()}),t.searchPop?.addEventListener(`click`,e=>{let t=e.target.closest(`.st-search-hit`);t&&p(Number(t.dataset.hitIdx))}),t.search.addEventListener(`focus`,()=>{cy(),nf(),q.query.trim()&&f()}),t.search.addEventListener(`input`,()=>{cy(),q.query=t.search.value,t.searchClear.hidden=!q.query,_(),g()}),t.search.addEventListener(`keydown`,e=>{t.searchPop&&!t.searchPop.hidden&&n.length!==0&&(e.key===`ArrowDown`?(e.preventDefault(),r=(r+1)%n.length,d()):e.key===`ArrowUp`?(e.preventDefault(),r=r<=0?n.length-1:r-1,d()):e.key===`Enter`&&r>=0?(e.preventDefault(),p(r)):e.key===`Escape`&&(e.stopPropagation(),u()))}),t.searchClear.addEventListener(`click`,()=>{window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,q.query=``,t.search.value=``,t.searchClear.hidden=!0,u(),t.search.focus(),o9(u5(),{resetScroll:!0})}),document.addEventListener(`pointerdown`,e=>{t.searchPop&&!t.searchPop.hidden&&(t.searchWrap?.contains(e.target)||u())}),t.resumeBtn.addEventListener(`click`,()=>{let e=Number(t.resumeBtn.dataset.resumeIdx),n=t.resumeBtn.dataset.resumeChat||null;Number.isFinite(e)&&e>=0&&u9(e,n)}),t.skinBtn.addEventListener(`click`,()=>{tr(`skin`,function(e){let t=[...a8.values()].filter(e=>e.inTopbarCycle&&!e.locked);return t.length===0?`theme`:t[(t.findIndex(t=>t.id===e)+1+t.length)%t.length].id}(N().skin)),q.onSkinCycle?.(),x5()});let v=e=>{let n=!(!e?.hasUpdate||e?.dismissed);if(t.updatePill&&(t.updatePill.hidden=!n),t.mobUpdateBtn&&(t.mobUpdateBtn.hidden=!n),!n)return;let r=e.remoteVersion&&e.remoteVersion!==`新提交`?`v${e.remoteVersion.replace(/^v/i,``)}`:`新版本`,i=`发现 BetterTavern UI ${r}（当前 v${e.localVersion}），点击查看更新`;t.updatePillTxt&&(t.updatePillTxt.textContent=`有更新 ${r}`),t.updatePill&&(t.updatePill.title=i),t.mobUpdateBtn&&(t.mobUpdateBtn.title=i)};v(a3()),q.unsubUpdater?.(),q.unsubUpdater=o3(v),t.updatePill?.addEventListener(`click`,()=>T3()),t.mobUpdateBtn?.addEventListener(`click`,()=>T3()),t.mobFoldBtn?.addEventListener(`click`,()=>{X.isMobile&&X.mode===`button`&&l7(!X.buttonFolded,{animate:!0,persist:!0})}),t.mobChipsToggle?.addEventListener(`click`,()=>{i7(!0,{persist:!0,relayoutVirtual:!0})}),t.mobChipsTab?.addEventListener(`click`,()=>{i7(!1,{persist:!0,relayoutVirtual:!0})});for(let e of t.charSelectBtns)e.addEventListener(`click`,()=>{q.charSelectMode?C9():S9()});e.querySelector(`[data-act="toggle-side"]`)?.addEventListener(`click`,()=>{i5(!e.classList.contains(`is-side-open`))}),e.querySelector(`[data-act="close-side"]`)?.addEventListener(`click`,()=>i5(!1)),t.sideVeil?.addEventListener(`click`,()=>i5(!1)),q.unbindSwipe?.(),q.unbindSwipe=w8(e,{maxWidth:hx,isOpen:()=>!!q.els?.shelf?.classList.contains(`is-side-open`),canOpen:()=>Z()&&!document.body.classList.contains(`st-ws-open`)&&!document.body.classList.contains(`st-modal-open`)&&!q.tagMgrOpen&&!q.batchTagOpen&&!q.batchDelOpen&&!q.batchLoreOpen&&q.draggingCharAvatars.length===0&&q.draggingTagIds.length===0&&q.openMenu===null,canClose:()=>Z()&&!q.tagMgrOpen&&!q.batchTagOpen&&!q.batchDelOpen&&!q.batchLoreOpen,onOpen:()=>i5(!0),onClose:()=>i5(!1)}),tS(t.grid,{selector:`[data-idx]`,ignoreSelector:`button, input, a, label`,onTrigger:e=>{let t=e.dataset.avatar||wx()[Number(e.dataset.idx)]?.avatar;t&&(q.suppressCardClickUntil=Date.now()+550,q.charSelectMode?w9(t):S9(t))}}),tS(t.sideScroll,{selector:`.st-shelf-tag-item`,ignoreSelector:`button, input`,onTrigger:e=>{let t=e.dataset.tagId;t&&(q.suppressTagClickUntil=Date.now()+550,q.tagSelectMode?eS(t):T9(t))}});let y=e=>{let n=e.target.closest(`[data-act]`);if(n){let e=n.dataset.act;if(e===`toggle-tag-select`){q.tagSelectMode?E9():T9();return}if(e===`create-tag`){g9();return}if(e===`manage-tags`){fC();return}}let r=e.target.closest(`[data-tag]`);if(r){if(e.currentTarget===t.sideScroll){if(Date.now()<q.suppressTagClickUntil)return;if(q.tagSelectMode){let t=r.dataset.tagId;t&&eS(t,{shiftKey:e.shiftKey});return}}let n=r.dataset.tag;if(!n)return;let i=m5().has(n);q.selectedFilterTags.has(n)?q.selectedFilterTags.delete(n):(q.selectedFilterTags.add(n),i&&e.currentTarget===t.sideScroll&&i5(!1));let a=u5();w5(a),o9(a,{resetScroll:!0});return}let i=e.target.closest(`[data-filter]`);if(i){let e=i.dataset.filter;e===`fav`?q.onlyFav=!q.onlyFav:e===`recent`?q.filter=q.filter===`recent`?`all`:`recent`:(q.filter=`all`,q.onlyFav=!1,q.selectedFilterTags.clear()),i5(!1);let t=u5();w5(t),o9(t,{resetScroll:!0})}};t.sideScroll.addEventListener(`click`,y),t.sideScroll.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target.closest(`.st-shelf-tag-item`);t&&!e.target.closest(`button`)&&(e.preventDefault(),t.click())}),t.mobChips?.addEventListener(`click`,y),t.activeTagsBar?.addEventListener(`click`,e=>{if(e.target.closest(`[data-atag-rm-fav]`)){q.onlyFav=!1;let e=u5();w5(e),o9(e,{resetScroll:!0});return}let t=e.target.closest(`[data-atag-unhide]`);if(t){g5(t.dataset.atagUnhide,!1);return}let n=e.target.closest(`[data-atag-rm]`);if(n){q.selectedFilterTags.delete(n.dataset.atagRm);let e=u5();w5(e),o9(e,{resetScroll:!0});return}let r=e.target.closest(`[data-atag-mode]`);if(r)q.tagFilterMode=r.dataset.atagMode===`or`?`or`:`and`,o9(u5(),{resetScroll:!0});else if(e.target.closest(`[data-atag-clear]`)){q.selectedFilterTags.clear(),q.onlyFav=!1,q.filter=`all`;let e=u5();w5(e),o9(e,{resetScroll:!0})}}),t.tagBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-tbar-color]`);if(t){let e=[...q.selectedTagIds];if(e.length===0)return;let n=oS(e,t.dataset.tbarColor||``);q.tagBatchColorOpen=!1,n>0&&J(`success`,`已更新 ${n} 个标签颜色`),w5();return}let n=e.target.closest(`[data-tbar]`)?.dataset.tbar;if(!n)return;if(n===`exit`)return E9();if(n===`toggle-all`){let e=u5().tagList;if(e.length>0&&e.every(e=>q.selectedTagIds.has(e.id)))q.selectedTagIds.clear();else for(let t of e)q.selectedTagIds.add(t.id);w5();return}if(n===`color`){q.tagBatchColorOpen=!q.tagBatchColorOpen,T5();return}let r=[...q.selectedTagIds];if(r.length!==0){if(n===`apply-to-chars`)await rS(C5(),S5());else if(n===`toggle-hide`){let e=C5();if(e.length===0)return;let t=En(`hiddenTags`),n=new Set(t),r=e.every(e=>n.has(e.name));tr(`hiddenTags`,r?t.filter(t=>!e.some(e=>e.name===t)):[...t,...e.map(e=>e.name).filter(e=>!n.has(e))]),J(`info`,r?`已取消隐藏 ${e.length} 个标签`:`已在首页隐藏 ${e.length} 个标签`),q.tagMgrOpen&&mC()}else if(n===`merge`)await cS(r);else if(n===`unbind`){if(!await _9(`确定清空选中的 ${r.length} 个标签下的全部角色关联吗？（标签本身会保留）`,`清空关联`))return;J(`success`,`已移除 ${sS(r)} 张角色卡的所选标签`)}else if(n===`delete`){if(!await _9(`确定批量删除选中的 ${r.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${r.length} 个标签`))return;let e=v9(r);e>0&&J(`success`,`已批量删除 ${e} 个标签`),q.selectedTagIds.size===0&&E9()}}}),t.charBatchBar?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-cbar]`)?.dataset.cbar;if(!t)return;if(t===`exit`)return C9();if(t===`clear`){q.selectedCharAvatars.clear(),x9();return}if(t===`select-all`){let e=q.lastVisibleAvatars;if(e.length>0&&e.every(e=>q.selectedCharAvatars.has(e)))for(let t of e)q.selectedCharAvatars.delete(t);else for(let t of e)q.selectedCharAvatars.add(t);x9();return}if(t===`invert`){let e=q.lastVisibleAvatars;for(let t of e)q.selectedCharAvatars.has(t)?q.selectedCharAvatars.delete(t):q.selectedCharAvatars.add(t);x9();return}let n=S5();if(n.length!==0){if(t===`tags`)return fS();if(t===`bind-embedded-worlds`)rC({scope:`selected`,avatars:n.map(e=>e.avatar).filter(Boolean)});else if(t===`remove-cur-tag`){if(q.selectedFilterTags.size!==1)return;let e=[...q.selectedFilterTags][0],t=(m()?.tags??[]).find(t=>t?.name===e);t&&iS(t,n)}else t===`fav`?await aS(n,!n.every(C)):t===`delete`&&await vS(n.map(e=>e.avatar))}}),t.grid.addEventListener(`dragstart`,e=>{let n=e.target.closest(`[data-idx]`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=Number(n.dataset.idx),i=wx()[r];if(!Number.isFinite(r)||!i?.avatar){e.preventDefault();return}let a=q.charSelectMode&&q.selectedCharAvatars.has(i.avatar)?[...q.selectedCharAvatars]:[i.avatar];if(q.draggingCharAvatars=a,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-char-idx`,String(r)),e.dataTransfer.setData(`application/x-st-char-avatars`,JSON.stringify(a)),a.length>1)){let t=nS(`正在拖动 ${a.length} 张角色卡`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let o=new Set(a);t.grid.querySelectorAll(`[data-avatar]`).forEach(e=>{o.has(e.dataset.avatar)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-card`),requestAnimationFrame(()=>{q.draggingCharAvatars.length!==0&&(w5(),c9())})}),t.sideScroll.addEventListener(`dragstart`,e=>{let n=e.target.closest(`.st-shelf-tag-item`);if(!n||e.target.closest(`button`)){e.preventDefault();return}let r=n.dataset.tagId;if(!r){e.preventDefault();return}let i=q.tagSelectMode&&q.selectedTagIds.has(r)?[...q.selectedTagIds]:[r];if(q.draggingTagIds=i,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-tag-ids`,JSON.stringify(i)),i.length>1)){let t=nS(`正在拖动 ${i.length} 个标签`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let a=new Set(i);t.sideScroll.querySelectorAll(`.st-shelf-tag-item`).forEach(e=>{a.has(e.dataset.tagId)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-tag`),requestAnimationFrame(()=>{q.draggingTagIds.length!==0&&T5()})});let b=()=>{uS(),dS()};t.grid.addEventListener(`dragend`,b),t.sideScroll.addEventListener(`dragend`,b),window.addEventListener(`dragend`,b),window.addEventListener(`blur`,b);let x=e=>{let t=[...q.draggingCharAvatars];if(t.length===0)try{let n=JSON.parse(e.dataTransfer?.getData(`application/x-st-char-avatars`)||`[]`);Array.isArray(n)&&(t=n.filter(Boolean))}catch{}if(t.length===0){let n=Number(e.dataTransfer?.getData(`application/x-st-char-idx`)),r=Number.isFinite(n)?wx()[n]:null;r?.avatar&&(t=[r.avatar])}let n=new Set(t);return wx().filter(e=>e?.avatar&&n.has(e.avatar))},S=e=>{if(q.draggingTagIds.length>0)return[...q.draggingTagIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-tag-ids`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},w=`[data-drop-tag], [data-drop-fav], [data-drop-create-tag]`;t.col.addEventListener(`dragover`,e=>{if(q.draggingCharAvatars.length>0||document.body.classList.contains(`st-dragging-card`)){let n=e.target.closest(w);if(t.col.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==n&&e.classList.remove(`is-drop-over`)}),!n)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-drop-over`)}else if(q.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.col.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),n){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),n.classList.add(`is-drop-over`);return}if(r&&!q.draggingTagIds.includes(r.dataset.tagId)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=r.getBoundingClientRect(),n=e.clientY>t.top+t.height/2;r.classList.add(n?`is-drop-after`:`is-drop-before`)}}}),t.col.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${w}, [data-drop-delete-tags], [data-drop-tag-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),t.col.addEventListener(`drop`,async e=>{if(q.draggingTagIds.length>0||document.body.classList.contains(`st-dragging-tag`)){let t=S(e),n=e.target.closest(`[data-drop-delete-tags]`),r=e.target.closest(`[data-drop-tag-order]`);if(t.length===0||!n&&!r)return;e.preventDefault(),e.stopPropagation();let i=r?e.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.tagId;if(dS(),n){if(await _9(`确定删除拖入的 ${t.length} 个标签吗？
不会删除任何角色卡。`,`删除 ${t.length} 个标签`)){let e=v9(t);e>0&&J(`success`,`已删除 ${e} 个标签`)}return}a&&!t.includes(a)&&lS(t,a,i?`after`:`before`);return}let t=e.target.closest(w);if(!t)return;let n=x(e);if(n.length===0)return;if(e.preventDefault(),e.stopPropagation(),uS(),t.dataset.dropFav){aS(n,!0);return}if(t.dataset.dropCreateTag){g9({attachToChars:n});return}let r=t.dataset.tagId,i=t.dataset.dropTag,a=m(),o=(a?.tags??[]).find(e=>e?.id===r)??(a?.tags??[]).find(e=>e?.name===i);o&&rS([o],n)}),t.dragTrashDock?.addEventListener(`dragover`,e=>{(q.draggingCharAvatars.length!==0||document.body.classList.contains(`st-dragging-card`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.dragTrashDock.classList.add(`is-drop-over`))}),t.dragTrashDock?.addEventListener(`dragleave`,e=>{t.dragTrashDock.contains(e.relatedTarget)||t.dragTrashDock.classList.remove(`is-drop-over`)}),t.dragTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),uS(),vS(t.map(e=>e.avatar)))}),t.grid.addEventListener(`dragover`,e=>{if(q.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let n=e.target.closest(`[data-idx]`);t.grid.querySelectorAll(`.is-tag-drop-target`).forEach(e=>{e!==n&&e.classList.remove(`is-tag-drop-target`)}),n&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),n.classList.add(`is-tag-drop-target`))}),t.grid.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-idx]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-tag-drop-target`)}),t.grid.addEventListener(`drop`,e=>{if(q.draggingTagIds.length===0&&!document.body.classList.contains(`st-dragging-tag`))return;let t=e.target.closest(`[data-idx]`);if(!t)return;let n=S(e);if(n.length===0)return;e.preventDefault(),e.stopPropagation(),dS();let r=Number(t.dataset.idx),i=wx()[r];if(!i?.avatar)return;let a=(m()?.tags??[]).filter(e=>e?.id&&n.includes(e.id));a.length!==0&&rS(a,q.charSelectMode&&q.selectedCharAvatars.has(i.avatar)?S5():[i])}),t.mainScroll.addEventListener(`scroll`,E7,{passive:!0}),X.buttonFolded=function(){try{return localStorage.getItem(gx)===`1`}catch{return!1}}(),X.chipsCollapsed=function(){try{return localStorage.getItem(_x)===`1`}catch{return!1}}(),u7({resetFold:!0,relayoutVirtual:!1}),typeof ResizeObserver==`function`&&(Y.resizeObs?.disconnect(),Y.resizeObs=new ResizeObserver(()=>{q.els&&Z()&&E5()}),Y.resizeObs.observe(t.mainScroll),X.trayResizeObs?.disconnect(),X.trayResizeObs=new ResizeObserver(()=>{q.els&&Z()&&o7({relayoutVirtual:!0})}),t.mobTrayInner&&X.trayResizeObs.observe(t.mobTrayInner),X.pinnedResizeObs?.disconnect(),X.pinnedResizeObs=new ResizeObserver(()=>{q.els&&Z()&&o7({relayoutVirtual:!1})}),t.mainHead&&X.pinnedResizeObs.observe(t.mainHead),t.activeTagsBar&&X.pinnedResizeObs.observe(t.activeTagsBar),t.charBatchBar&&X.pinnedResizeObs.observe(t.charBatchBar)),q.onWindowResizeHandler=()=>{q.els&&Z()&&(q.els.grid.style.setProperty(`--st-card-w`,`${r5(N())}px`),yC(),u7({resetFold:window.innerWidth>hx,relayoutVirtual:!0}),q.openMenu&&_C(),q.els.searchPop&&!q.els.searchPop.hidden&&l(),E5())},window.addEventListener(`resize`,q.onWindowResizeHandler,{passive:!0}),q.onCacheClearedHandler=()=>{X.buttonFolded=!1,l7(!1,{animate:!1,persist:!1}),i7(!1,{persist:!1,relayoutVirtual:!0})},window.addEventListener(`btu:local-cache-cleared`,q.onCacheClearedHandler);for(let e of t.viewBtns)e.addEventListener(`click`,()=>tr(`view`,e.dataset.view));t.widthBtn?.addEventListener(`click`,e=>{e.stopPropagation(),vC(q.openMenu===`width`?null:`width`)}),t.widthMenu?.addEventListener(`click`,e=>{if(e.stopPropagation(),e.target.closest(`[data-wpop-reset]`)){tr(`cardWidthDesktop`,156),tr(`cardWidthMobile`,108),yC();return}let t=e.target.closest(`[data-wpreset]`);if(t){let e=t.dataset.wpreset;window.innerWidth<=768?tr(`cardWidthMobile`,e===`compact`?92:e===`large`?148:108):tr(`cardWidthDesktop`,e===`compact`?132:e===`large`?204:156),yC()}}),t.widthPcIn?.addEventListener(`input`,()=>{tr(`cardWidthDesktop`,Number(t.widthPcIn.value)),yC()}),t.widthMobIn?.addEventListener(`input`,()=>{tr(`cardWidthMobile`,Number(t.widthMobIn.value)),yC()}),t.sortBtn.addEventListener(`click`,e=>{e.stopPropagation(),vC(q.openMenu===`sort`?null:`sort`)}),t.sortMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sort]`);if(!t)return;let n=t.dataset.sort,r=n===q.sort;n===`random`&&q.randomRanks.clear(),q.sort=n,tr(`shelfSort`,n),vC(null),r&&o9(u5(),{resetScroll:!0})}),e.querySelector(`.st-split-main`).addEventListener(`click`,()=>gC(`batch`)),t.importCaret.addEventListener(`click`,e=>{e.stopPropagation(),vC(q.openMenu===`import`?null:`import`)}),t.importMenu.addEventListener(`click`,e=>{let t=e.target.closest(`[data-import]`);t&&gC(t.dataset.import)}),document.addEventListener(`click`,()=>{q.openMenu&&vC(null)}),t.grid.addEventListener(`click`,e=>{if(Date.now()<q.suppressCardClickUntil){e.preventDefault();return}if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),e.stopPropagation(),v5();return}let t=e.target.closest(`[data-idx]`);if(!t)return;let n=Number(t.dataset.idx),r=t.dataset.avatar||wx()[n]?.avatar;if(q.charSelectMode){e.preventDefault(),e.stopPropagation(),r&&w9(r,{shiftKey:e.shiftKey});return}let i=e.target.closest(`[data-act]`),a=i?.dataset.act;a&&a!==`card`?(e.stopPropagation(),m9(n,a,i)):m9(n,null,null)}),t.grid.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;if(e.target.closest(`[data-act="jump-hidden-sidebar"]`)){e.preventDefault(),v5();return}let t=e.target.closest(`[data-idx]`);if(!t||e.target.closest(`button`))return;e.preventDefault();let n=Number(t.dataset.idx);if(q.charSelectMode){let r=t.dataset.avatar||wx()[n]?.avatar;r&&w9(r,{shiftKey:e.shiftKey})}else m9(n,null,null)}),t.grid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-book-img`)&&t.classList.add(`is-broken`)},!0),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(q.openMenu?vC(null):q.batchLoreOpen?iC():q.batchDelOpen?yS():q.batchTagOpen?pS():q.tagMgrOpen?pC():pd()?fd():q.charSelectMode?C9():q.tagSelectMode&&E9())});let T={...N()};or(e=>{let t=T;T={...e},q.sort=e.shelfSort||`recent`,Number.isFinite(e.sidebarWidth)&&q.els?.shelf&&e.sidebarWidth!==t.sidebarWidth&&q.els.shelf.style.setProperty(`--st-col-w`,`${e.sidebarWidth}px`),(e.cardWidthDesktop!==t.cardWidthDesktop||e.cardWidthMobile!==t.cardWidthMobile)&&q.els?.grid&&(q.els.grid.style.setProperty(`--st-card-w`,`${r5(e)}px`),yC(),Z()&&Y.active&&!q.resizeRafId&&(q.resizeRafId=requestAnimationFrame(()=>{q.resizeRafId=0,q.els&&Z()&&Y.active&&(Y.prefsSnap={...N()},T7({forceFull:!1}))})));let n=e.shelfMobToolbarMode!==t.shelfMobToolbarMode;n&&u7({resetFold:!0,relayoutVirtual:Z()});let r=e.skin!==t.skin||e.skinScope!==t.skinScope||JSON.stringify(e.skinOptions?.[e.skin]||null)!==JSON.stringify(t.skinOptions?.[t.skin]||null),i=(e.hiddenTags||[]).join(``)!==(t.hiddenTags||[]).join(``),a=e.view!==t.view||e.shelfSort!==t.shelfSort,o=a||i||e.showBadge!==t.showBadge||e.showTime!==t.showTime;if(!Z())(o||r||n)&&(q.dirty=!0);else if(r&&(Y.strideCache.clear(),x5(),Y.active&&(Y.prefsSnap={...N()},T7({forceFull:!1}))),i){let e=u5();w5(e),o9(e,{resetScroll:!1})}else o&&o9(u5(),{resetScroll:a})}),function(e){return Ci.add(e),()=>Ci.delete(e)}(()=>{if(q.cachedSnap)for(let e of q.cachedSnap.items)e.stats=Sa(e.avatar);Z()&&o9()})}function rw({onSkinCycle:e,onOpenWorldInfo:t,onOpenBatchImport:n,onOpenNativeChars:r}={}){q.mounted||(q.mounted=!0,q.onSkinCycle=e??null,q.onOpenWorldInfo=t??null,q.onOpenBatchImport=n??null,q.onOpenNativeChars=r??null,document.getElementById(T8)?.remove(),nw(),cd({onOpenChat:(e,t)=>void u9(e,t),onNewChat:e=>void d9(e),onOpenTimeline:e=>void Sd(e),onOpenWorldInfo:e=>q.onOpenWorldInfo?.(e),onOpenNativeChars:()=>q.onOpenNativeChars?.(),onChanged:()=>l9()}),xd({onOpenChat:(e,t,n)=>void u9(e,t,n),onChanged:()=>l9()}),bC({skipCloseChat:!0}))}function iw(){q.mounted&&(window.clearTimeout(q.searchFilterTimer),q.searchFilterTimer=0,window.clearTimeout(Y.fastScrollIdleTimer),Y.fastScrollIdleTimer=0,p7(),Y.warmedUrls.clear(),q.resizeRafId&&(cancelAnimationFrame(q.resizeRafId),q.resizeRafId=0),Y.resizeObs?.disconnect(),Y.resizeObs=null,e7(),t7(),X.trayResizeObs?.disconnect(),X.trayResizeObs=null,X.pinnedResizeObs?.disconnect(),X.pinnedResizeObs=null,X.trayHeight=0,X.pinnedExtra=0,X.scrollCollapsed=!1,X.scrollFloating=!1,X.lastScrollTop=0,X.scrollDir=0,X.scrollAccum=0,X.suppressScrollUntil=0,q.onWindowResizeHandler&&(window.removeEventListener(`resize`,q.onWindowResizeHandler),q.onWindowResizeHandler=null),q.onCacheClearedHandler&&(window.removeEventListener(`btu:local-cache-cleared`,q.onCacheClearedHandler),q.onCacheClearedHandler=null),q.unbindSwipe?.(),q.unbindSwipe=null,q.els?.shelf&&(q.els.shelf.style.removeProperty(`--st-mob-tray-h`),q.els.shelf.style.removeProperty(`--st-mob-pinned-extra`),delete q.els.shelf.dataset.mobToolbarMode),q.els?.mobTray?.classList.remove(`is-mob-tray-collapsed`,`is-mob-tray-floating`,`is-mob-tray-folded`,`is-mob-tray-animating`,`has-open-menu`),q.els?.mobChipsBar?.classList.remove(`is-chips-collapsed`),q.els?.mainHeading?.classList.remove(`has-mob-tray-scrolled`,`has-mob-tray-floating`),Y.active=!1,Y.rows=[],Y.strideCache.clear(),Y.baseStyleCache.clear(),q.cachedSnap=null,q.lastVisibleRows=[],q.lastVisibleAvatars=[],md(),Cd(),q.tagMgrEl?.remove(),q.tagMgrEl=null,q.tagMgrOpen=!1,q.batchTagEl?.remove(),q.batchTagEl=null,q.batchTagOpen=!1,q.batchDelEl?.remove(),q.batchDelEl=null,q.batchDelOpen=!1,q.batchLoreEl?.remove(),q.batchLoreEl=null,q.batchLoreOpen=!1,q.batchLoreBusy=!1,q.batchLoreScanning=!1,q.batchLoreScanSeq+=1,q.batchLoreItems=[],q.batchLoreBookCache.clear(),q.batchLoreSelected.clear(),q.charSelectMode=!1,q.selectedCharAvatars.clear(),q.tagSelectMode=!1,q.selectedTagIds.clear(),uS(),dS(),q.unsubUpdater?.(),q.unsubUpdater=null,q.els?.shelf.remove(),q.els=null,q.mounted=!1,document.body.classList.remove(`st-shelf-open`,`st-shelf-exiting`),ai(),ew(!1),o4(`read`))}var aw=[{id:`amber`,label:`荧光黄`},{id:`lime`,label:`荧光绿`},{id:`cyan`,label:`荧光青`},{id:`rose`,label:`荧光粉`},{id:`orange`,label:`明橙橘`},{id:`sky`,label:`亮天蓝`},{id:`mint`,label:`薄荷绿`},{id:`lavender`,label:`亮紫罗兰`}],ow=new Set(aw.map(e=>e.id)),sw=`pre, code, style, script, textarea, button, select, input, .mes_reasoning, .note-btu-badge`,cw=160,lw=60,uw=!1,dw=!1,fw=null,pw=null,mw=new Map,hw=[],gw=null;async function _w(){return fw||(fw=await a(()=>import(`/script.js`),[],import.meta.url).catch(()=>null)),fw}async function vw(){return pw||(pw=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url).catch(()=>null)),pw}function yw(){return N().readSelectionToolbar!==!1}function bw(e){let t=0x811c9dc5,n=String(e||``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function xw(e){let t=String(e??``);return`${t.length}:${bw(t.slice(0,80))}:${bw(t.slice(-48))}`}function Sw(e){let t=Number(e?.swipe_id);return Number.isInteger(t)&&t>=0?t:0}function Cw(e=`m`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function ww({create:e=!1}={}){let t=m(),n=t?.chatMetadata;if(!n||typeof n!=`object`)return{ctx:t,meta:null,marks:[],bookmarks:[]};if(!Array.isArray(n.btu_marks)){if(!e)return{ctx:t,meta:n,marks:[],bookmarks:[]};n.btu_marks=[]}if(!Array.isArray(n.btu_bookmarks)){if(!e)return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:[]};n.btu_bookmarks=[]}return{ctx:t,meta:n,marks:n.btu_marks,bookmarks:n.btu_bookmarks}}function Tw(){let e=m();try{if(typeof e?.saveMetadataDebounced==`function`){e.saveMetadataDebounced();return}typeof e?.saveMetadata==`function`&&e.saveMetadata()}catch{}}function Ew(){mw=new Map;let{marks:e}=ww({create:!1});for(let t of e){if(!t||typeof t!=`object`||!t.exact)continue;let e=Number(t.mesId);if(!Number.isInteger(e)||e<0)continue;let n=mw.get(e);n||(n=[],mw.set(e,n)),n.push(t)}}function eT(){let{ctx:e,marks:t,bookmarks:n}=ww({create:!1}),r=e?.chat;if(!Array.isArray(r)||r.length===0){mw=new Map;return}let i=!1,a=(e,t)=>{if(!e)return-1;if(Number.isInteger(t)&&t>=0&&t<r.length&&xw(r[t]?.mes)===e)return t;for(let t=0;t<r.length;t+=1)if(xw(r[t]?.mes)===e)return t;return-1};for(let e of t){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&xw(t.mes)===e.mesSig){e.orphaned&&(delete e.orphaned,i=!0);continue}let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,delete e.orphaned,i=!0)}for(let e of n){if(!e||typeof e!=`object`||!e.mesSig)continue;let t=r[e.mesId];if(t&&xw(t.mes)===e.mesSig)continue;let n=a(e.mesSig,e.mesId);n>=0&&n!==e.mesId&&(e.mesId=n,i=!0)}Ew(),i&&(Tw(),gw?.())}function tT(e){return e===`“`||e===`”`?`"`:e===`‘`||e===`’`?`'`:e}function nT(e){let t=[],n=[],r=String(e??``);for(let e=0;e<r.length;e+=1){let i=r[e];/[\s\u200B-\u200D\uFEFF]/.test(i)||(t.push(tT(i)),n.push(e))}return{norm:t.join(``),map:n}}function rT(e,t,n,r,i,a){let o=0;if(r){let n=e.slice(Math.max(0,t-r.length),t),i=0,a=Math.min(n.length,r.length);for(let e=1;e<=a&&n[n.length-e]===r[r.length-e];e+=1)i+=1;o+=i/Math.max(1,r.length)*50}if(i){let r=e.slice(t+n,t+n+i.length),a=0,s=Math.min(r.length,i.length);for(let e=0;e<s&&r[e]===i[e];e+=1)a+=1;o+=a/Math.max(1,i.length)*50}if(Number.isFinite(a)){let n=e.length>0?t/e.length:0;o+=Math.max(0,12-Math.abs(n-a)*18)}return o}function iT(e,t){let n=nT(t?.exact||``).norm;if(!n)return null;let{norm:r,map:i}=nT(e);if(!r)return null;let a=nT(t?.prefix||``).norm,o=nT(t?.suffix||``).norm,s=Number(t?.ratio),c=[],l=r.indexOf(n);for(;l>=0&&c.length<48;)c.push(l),l=r.indexOf(n,l+1);if(c.length===0)return null;let u=c[0];if(c.length>1){let e=-1;for(let t of c){let i=rT(r,t,n.length,a,o,s);i>e&&(e=i,u=t)}}return{start:i[u],end:i[u+n.length-1]+1}}function aT(e){let t=String(e??``),n=[],r=[],i=0,a=!0;for(;i<t.length;){let e=t[i];if(e===`
`||e===`\r`)n.push(e),r.push(i),i+=1,a=!0;else{if(a){let n=t.slice(i).match(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+)/);if(n){i+=n[0].length,a=!1;continue}e!==` `&&e!==`	`&&(a=!1)}if(e===`<`){if(t.startsWith(`<!--`,i)){let e=t.indexOf(`-->`,i+4);i=e>=0?e+3:t.length;continue}let e=t.slice(i).match(/^<\/?[a-zA-Z][^>]*>/);if(e){i+=e[0].length;continue}}e===`\\`&&i+1<t.length&&/[\\`*_{}[\]()#+\-.!~|>"']/.test(t[i+1])?(n.push(t[i+1]),r.push(i+1),i+=2):(e===`*`||e===`_`||e===`~`||e==="`"||(n.push(e),r.push(i)),i+=1)}}return{stripped:n.join(``),indexMap:r}}function oT(e,t){let n=String(e??``);if(!n||!t?.exact)return null;let{stripped:r,indexMap:i}=aT(n),a=iT(r,t);if(a){let e=i[a.start],t=i[a.end-1]+1;if(Number.isInteger(e)&&Number.isInteger(t)&&t>e)return{start:e,end:t}}return iT(n,t)}function sT(e,t){if(!e||!t||e.collapsed)return null;let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(sw)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),r=``,i=-1,a=-1,o=[],s;for(;s=n.nextNode();){let e=s.nodeValue.length,t=r.length;r+=s.nodeValue,o.push({node:s,start:t,end:t+e})}if(!r)return null;let c=(t,n,r)=>{if(t.nodeType===Node.TEXT_NODE){let e=o.find(e=>e.node===t);if(e)return e.start+Math.min(n,t.nodeValue.length)}for(let t=0;t<o.length;t+=1){let n=o[t];try{let t=e.comparePoint(n.node,0),i=e.comparePoint(n.node,n.node.nodeValue.length);if(!r&&i>=0)return n.start;r&&t<=0&&(a=n.end)}catch{}}return r?a:-1};if(i=c(e.startContainer,e.startOffset,!1),a=c(e.endContainer,e.endOffset,!0),i<0||a<=i){let t=String(e.toString()||``).trim();if(!t)return null;let n=r.indexOf(t);if(n<0)return{exact:t,prefix:``,suffix:``,ratio:.5};i=n,a=n+t.length}let l=r.slice(i,a).trim();if(!l)return null;let u=r.slice(i,a).search(/\S/),d=i+Math.max(0,u),f=d+l.length;return{exact:l,prefix:r.slice(Math.max(0,d-18),d),suffix:r.slice(f,Math.min(r.length,f+18)),ratio:r.length>0?d/r.length:0}}function cT(e,t,n,r){let i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(sw)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),a=0,o=[],s;for(;s=i.nextNode();){let e=s.nodeValue.length,r=a,i=a+e;if(a=i,i<=t)continue;if(r>=n)break;let c=Math.max(0,t-r),l=Math.min(e,n-r);l>c&&o.push({node:s,localStart:c,localEnd:l})}if(o.length===0)return!1;let c=ow.has(r.color)?r.color:`amber`,l=!!(r.note&&String(r.note).trim()),u=null;for(let{node:e,localStart:t,localEnd:n}of o){let i=e.nodeValue,a=document.createDocumentFragment();t>0&&a.appendChild(document.createTextNode(i.slice(0,t)));let o=document.createElement(`mark`);o.className=`note-btu-hl note-btu-c-${c}${l?` note-btu-has-note`:``}`,o.setAttribute(`data-btu-mark-id`,r.id),o.setAttribute(`data-btu-color`,c),l&&o.setAttribute(`data-btu-has-note`,`1`),o.textContent=i.slice(t,n),a.appendChild(o),u=o,n<i.length&&a.appendChild(document.createTextNode(i.slice(n))),e.replaceWith(a)}if(l&&u?.parentNode){let e=document.createElement(`span`);e.className=`note-btu-badge`,e.setAttribute(`data-btu-note-id`,r.id),e.setAttribute(`title`,String(r.note).trim().slice(0,120));let t=document.createElement(`i`);t.className=`fa-regular fa-comment-dots`,t.setAttribute(`aria-hidden`,`true`),e.appendChild(t),u.after(e)}return!0}function lT(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(e){let t=e.parentElement;return!t||t.closest(sw)?NodeFilter.FILTER_REJECT:e.nodeValue?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),n=``,r;for(;r=t.nextNode();)n+=r.nodeValue;return n}function uT(e,t){if(!uw||!yw()||!e||t?.isSystem||t?.isReasoning)return e;let n=Number(t?.messageId);if(!Number.isInteger(n)||n<0)return e;let r=mw.get(n);if(!r||r.length===0)return e;let i=m()?.chat?.[n];if(!i)return e;let a=Sw(i),o=r.filter(e=>Number(e.swipeId??0)===a);if(o.length===0)return e;try{let t=document.createElement(`template`);t.innerHTML=e;for(let e of o){let n=iT(lT(t.content),e);n&&cT(t.content,n.start,n.end,e)}return t.innerHTML}catch(t){return console.warn(`[BetterTavern UI] 渲染划词高亮失败:`,t),e}}async function dT(e){let t=Number(e);if(!Number.isInteger(t)||t<0)return;let n=m(),r=n?.chat?.[t];if(r)try{if(h()){let e=await _w();if(typeof e?.rerenderChatMessage==`function`&&e?.isBoundedChatSurfaceView?.()){e.rerenderChatMessage(t);return}}if(typeof n?.updateMessageBlock==`function`){n.updateMessageBlock(t,r,{rerenderMessage:!0});return}(await _w())?.updateMessageBlock?.(t,r,{rerenderMessage:!0})}catch(e){console.warn(`[BetterTavern UI] 重绘楼层失败:`,e)}}function fT(){let{marks:e}=ww({create:!1});return[...e]}function pT(e){let{marks:t}=ww({create:!1});return t.find(t=>t.id===e)||null}function mT(e,t){let n=m()?.chat?.[e];if(!n||!t?.exact)return null;let r=Sw(n),i=(mw.get(Number(e))||[]).filter(e=>Number(e.swipeId??0)===r),a=nT(t.exact).norm;return a&&(i.find(e=>nT(e.exact).norm===a&&(!t.prefix||!e.prefix||e.prefix.slice(-8)===t.prefix.slice(-8)))||i.find(e=>{let t=nT(e.exact).norm;return t.includes(a)||a.includes(t)}))||null}async function hT({id:e=``,mesId:t,anchor:n,color:r=`amber`,note:i=``,type:a=``}){let{ctx:o,marks:s}=ww({create:!0}),c=o?.chat?.[t];if(!c||!n?.exact)return null;let l=ow.has(r)?r:`amber`,u=String(i??``).trim(),d=a||(u?`note`:`highlight`),f=Sw(c),p=xw(c.mes),m=e?s.find(t=>t.id===e):null;return m?(m.color=l,m.note=u,m.type=u?`note`:d,m.updatedAt=Date.now()):(m={id:Cw(`hl`),type:d,color:l,mesId:Number(t),swipeId:f,mesSig:p,exact:n.exact,prefix:n.prefix||``,suffix:n.suffix||``,ratio:Number.isFinite(n.ratio)?Number(n.ratio.toFixed(4)):0,note:u,createdAt:Date.now()},s.push(m)),Ew(),Tw(),gw?.(),await dT(t),m}async function gT(e){let{marks:t}=ww({create:!1}),n=t.findIndex(t=>t.id===e);if(n<0)return!1;let[r]=t.splice(n,1);return Ew(),Tw(),gw?.(),r&&await dT(r.mesId),!0}function _T(){let{bookmarks:e}=ww({create:!1});return[...e]}function vT(e,t=``){let{ctx:n,bookmarks:r}=ww({create:!0}),i=Number(e),a=n?.chat?.[i];if(!a)return null;let o=Sw(a),s=xw(a.mes),c=String(a.mes||``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>-]+/g,` `).replace(/\s+/g,` `).trim().slice(0,72),l=r.find(e=>e.mesId===i&&e.swipeId===o);if(l)return t.trim()&&(l.label=t.trim()),l.updatedAt=Date.now(),Tw(),gw?.(),l;let u={id:Cw(`bm`),mesId:i,swipeId:o,mesSig:s,label:t.trim()||`第 ${i+1} 楼`,preview:c,createdAt:Date.now()};return r.push(u),Tw(),gw?.(),u}function yT(e){let{bookmarks:t}=ww({create:!1}),n=t.findIndex(t=>t.id===e);return n<0?!1:(t.splice(n,1),Tw(),gw?.(),!0)}function bT(e){let t=m()?.chat?.[e?.mesId];if(!t)return{valid:!1,reason:`missing-floor`,swipeMismatch:!1};let n=Sw(t);if(Number(e.swipeId??0)!==n)return{valid:!1,reason:`swipe-mismatch`,swipeMismatch:!0,curSwipe:n};let{stripped:r}=aT(t.mes),i=iT(r,e)||iT(t.mes,e);return{valid:!!i,reason:i?`ok`:`edited`,swipeMismatch:!1}}function xT(){return new Promise(e=>requestAnimationFrame(()=>e()))}function ST(e,t){let n=e.value||``,r=n.slice(0,t),i=Math.max(1,n.split(`
`).length),a=getComputedStyle(e),o=parseFloat(a.lineHeight)||(parseFloat(a.fontSize)||14)*1.45,s=parseFloat(a.paddingTop)||0,c=Math.max(160,e.clientWidth-(parseFloat(a.paddingLeft)||0)-(parseFloat(a.paddingRight)||0)),l=Math.max(7,(parseFloat(a.fontSize)||14)*.72),u=Math.max(12,Math.floor(c/l)),d=0;for(let e of r.split(`
`))d+=Math.max(1,Math.ceil((e.length+1)/u));let f=s+Math.max(0,d-1)*o,p=Math.max(0,e.scrollHeight-e.clientHeight);return i>1&&e.scrollHeight>o*2?Math.min(Math.max(0,e.scrollHeight-o),f):Math.min(p,f)}async function CT(e,t,n=null){let r=Number(e);if(!m()?.chat?.[r])return!1;let i=document.getElementById(`chat`),a=i?.querySelector(`.mes[mesid="${r}"]`),o=a?.querySelector(`.mes_edit`);if(!(o instanceof HTMLElement))return!1;let s=i?i.scrollTop:0,c=Number.isFinite(n)?n:(window.innerHeight||780)*.36;o.click();let l=null;for(let e=0;e<8;e+=1){await xT();let e=a.querySelector(`#curEditTextarea`);if(e instanceof HTMLTextAreaElement){l=e;break}}if(!l)return!1;let u=oT(l.value,t);try{l.focus({preventScroll:!0})}catch{l.focus()}u&&l.setSelectionRange(u.start,u.end);let d=()=>{if(!i||!l.isConnected)return;let e=u?ST(l,u.start):0;l.scrollHeight>l.clientHeight+8&&(l.scrollTop=Math.max(0,e-l.clientHeight*.35));let t=l.getBoundingClientRect().top+(e-l.scrollTop)-c;Math.abs(t)>14&&(i.scrollTop=Math.max(0,i.scrollTop+t))};i&&Math.abs(i.scrollTop-s)>40&&(i.scrollTop=s),d();let f=window.visualViewport;if(f){let e=!1,t=()=>{e=!0},n=()=>{e||d()};i?.addEventListener(`touchstart`,t,{once:!0,passive:!0}),f.addEventListener(`resize`,n,{passive:!0}),window.setTimeout(()=>{f.removeEventListener(`resize`,n),i?.removeEventListener(`touchstart`,t)},650)}return!0}function wT(e){return String(e??``).replace(/<[^>]+>/g,` `).replace(/[*_`~#>]+/g,``).replace(/\s+/g,` `).trim()}function TT(e,{maxResults:t=cw}={}){let n=String(e??``).trim();if(!n)return[];let r=n.toLowerCase(),i=m()?.chat;if(!Array.isArray(i)||i.length===0)return[];let a=[];for(let e=i.length-1;e>=0;--e){let o=i[e];if(!o||typeof o.mes!=`string`)continue;let s=wT(o.mes),c=s.toLowerCase().indexOf(r);if(c<0)continue;let l=Math.max(0,c-26),u=Math.min(s.length,c+n.length+52),d=`${l>0?`…`:``}${s.slice(l,u)}${u<s.length?`…`:``}`;if(a.push({mesId:e,isUser:!!o.is_user,name:o.name||(o.is_user?`我`:`角色`),snippet:d,matchStart:c-l+ +(l>0),matchLen:n.length,sendDate:o.send_date||``}),a.length>=t)break}return a}async function ET(){let e=m(),t=new Set,n=e?.characters?.[e?.characterId],r=n?.data?.extensions?.world;r&&t.add(r);let i=await vw(),a=String(n?.avatar||``).replace(/\.[^.]+$/,``);if(a&&Array.isArray(i?.world_info?.charLore)){let e=i.world_info.charLore.find(e=>e?.name===a);if(Array.isArray(e?.extraBooks))for(let n of e.extraBooks)n&&t.add(n)}let o=e?.chatMetadata?.world_info;if(o&&t.add(o),Array.isArray(i?.selected_world_info))for(let e of i.selected_world_info)e&&t.add(e);return[...t]}async function eE(e,{maxResults:t=lw}={}){let n=String(e??``).trim().toLowerCase();if(!n)return[];let r=await vw();if(typeof r?.loadWorldInfo!=`function`)return[];let i=await ET(),a=[];for(let e of i){let i=null;try{i=await r.loadWorldInfo(e)}catch{continue}let o=i?.entries;if(o&&typeof o==`object`)for(let r of Object.values(o)){if(!r||r.disable)continue;let i=Array.isArray(r.key)?r.key.join(`, `):String(r.key||``),o=String(r.comment||``),s=String(r.content||``);if((i.toLowerCase().includes(n)||o.toLowerCase().includes(n)||s.toLowerCase().includes(n))&&(a.push({bookName:e,uid:r.uid,title:o||i||`条目 #${r.uid}`,keys:i,content:s.slice(0,180)}),a.length>=t))return a}}return a}function tE(e,{markId:t=``,query:n=``}={}){if(!e)return;let r=e;if(t){let n=e.querySelector(`.note-btu-hl[data-btu-mark-id="${CSS.escape(t)}"]`);n&&(r=n)}r.scrollIntoView({behavior:`smooth`,block:`center`}),e.classList.remove(`st-btu-jump-flash`),e.offsetWidth,e.classList.add(`st-btu-jump-flash`),window.setTimeout(()=>e.classList.remove(`st-btu-jump-flash`),1700),t&&r!==e&&(r.classList.remove(`st-btu-mark-flash`),r.offsetWidth,r.classList.add(`st-btu-mark-flash`),window.setTimeout(()=>r.classList.remove(`st-btu-mark-flash`),1700)),n&&(e.dataset.btuJumpQuery=n,window.setTimeout(()=>delete e.dataset.btuJumpQuery,1800))}async function nE(e,{swipeId:t=null,markId:n=``,query:r=``}={}){let i=Number(e),a=m(),o=a?.chat;if(!Array.isArray(o)||!o[i])return!1;let s=document.getElementById(`chat`);if(!s)return!1;let c=s.querySelector(`.mes[mesid="${i}"]`);if(!c){let e=await _w();if(h()&&e?.isBoundedChatSurfaceView?.()&&typeof e?.jumpBoundedChatSurfaceToMessage==`function`)c=e.jumpBoundedChatSurfaceToMessage(i);else if(typeof e?.showMoreMessages==`function`){let t=s.querySelector(`.mes[mesid]`),n=t?Number(t.getAttribute(`mesid`)):o.length,r=Math.max(1,n-i+4);await e.showMoreMessages(r),c=s.querySelector(`.mes[mesid="${i}"]`)}}return c?(Number.isInteger(t)&&t>=0&&Sw(o[i])!==t&&Array.isArray(o[i].swipes)&&t<o[i].swipes.length&&(typeof a?.swipe?.to==`function`&&await a.swipe.to(null,void 0,{forceMesId:i,forceSwipeId:t,source:`swipe_picker`}),c=s.querySelector(`.mes[mesid="${i}"]`)||c),tE(c,{markId:n,query:r}),!0):!1}function rE({onChange:e}={}){gw=typeof e==`function`?e:null,uw=!0;let t=m();if(!dw&&t?.messageFormatter?.addHook)try{let e=t.messageFormatter.order?.LATE??90,n=t.messageFormatter.stage?.AFTER_MARKDOWN??`afterMarkdown`;t.messageFormatter.addHook(uT,{stage:n,order:e}),dw=!0}catch(e){console.warn(`[BetterTavern UI] 注册 MessageFormatter 钩子失败:`,e)}Ew(),aE();let n=t?.eventSource,r=t?.eventTypes;if(n&&r&&hw.length===0){let e=()=>{eT()},t=()=>{eT()},i=()=>{gw?.()};for(let[a,o]of[[`CHAT_CHANGED`,e],[`MESSAGE_DELETED`,t],[`MESSAGE_SWIPED`,i],[`MESSAGE_EDITED`,i]]){let e=r[a];e&&(n.on(e,o),hw.push([n,e,o]))}}}function iE(){uw=!1,gw=null;for(let[e,t,n]of hw)try{e.removeListener?.(t,n)}catch{}hw=[],mw=new Map}function aE(){if(!uw||!yw()||mw.size===0)return;let e=document.getElementById(`chat`);if(!e)return;let t=m();for(let n of e.querySelectorAll(`:scope > .mes[mesid]`)){let e=Number(n.getAttribute(`mesid`));if(!mw.has(e))continue;let r=t?.chat?.[e];if(!r)continue;let i=Sw(r);mw.get(e).some(e=>Number(e.swipeId??0)===i)&&(n.querySelector(`.note-btu-hl`)||dT(e))}}var oE=`BetterTavern UI`,sE=`better-tavern-ui:native-theme-migrated:v2`,cE=`better-tavern-ui:native-theme-revs:v1`,lE=`/* BetterTavern Built-in Theme:`,uE=0,dE=null,fE=!1,pE=new Map;function mE(e){let t=0x811c9dc5,n=String(e??``);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function hE(e,t=null){return e?.nativeThemeRev!==void 0&&e?.nativeThemeRev!==null?String(e.nativeThemeRev):mE(t?.custom_css??``)}function gE(e,t,n=null){let r=hE(e,n),i=String(t?.variant??e?.defaultOptions?.variant??``).trim();return`${e?.id||`skin`}:${i||`default`}:${r}`}function _E(e,t,{overrideName:n=``}={}){if(typeof e?.buildNativeTheme!=`function`)return null;let r=e.buildNativeTheme(t);if(!r||typeof r!=`object`)return null;let i={...r},a=String(r.name||`BetterTavern - ${e.label}`);i.name=n?String(n).trim():oE;let o=gE(e,t,i),s=String(i.custom_css??``);return s=s.includes(`[btu-rev:`)?s.replace(/\[btu-rev:[^\]]*\]/g,`[btu-rev:${o}]`):`${lE} ${i.name} [btu-rev:${o}] */
${s}`,i.custom_css=s,{themeObj:i,expectedRev:o,defaultExportName:a}}function vE(e,t,{managed:n=!0}={}){if(n&&typeof e?.buildNativeTheme==`function`)return oE;if(typeof e?.getNativeThemeName==`function`){let n=e.getNativeThemeName(t);if(n)return String(n)}return e?.nativeThemeName?String(e.nativeThemeName):typeof e?.buildNativeTheme==`function`?String(e.buildNativeTheme(t)?.name||``):``}function yE(e){let t=String(e??``).trim();return t?t===`BetterTavern UI`||function(e){return h8().has(String(e??``))}(t):!1}function bE(){try{let e=localStorage.getItem(cE);if(!e)return{};let t=JSON.parse(e);return t&&typeof t==`object`&&!Array.isArray(t)?t:{}}catch{return{}}}function xE(e,t){if(e&&t)try{let n=bE();if(n[e]===String(t))return;n[e]=String(t),localStorage.setItem(cE,JSON.stringify(n))}catch{}}async function SE(e){let t=globalThis.__TAURITAVERN_PANEL_RUNTIME__,n=document.getElementById(`user-settings-block`),r=n?.dataset?.ttRuntimeSlotId||`panel:user-settings-block`,i=!!(t&&n?.isConnected&&r&&typeof t.setVisible==`function`),a=!1;if(i&&(!document.getElementById(`themes`)||!document.getElementById(`customCSS`)))try{t.setVisible(r,!0),t.reconcile?.(),a=!0;let e=Date.now()+480;for(;!document.getElementById(`themes`)&&Date.now()<e;)await new Promise(e=>window.setTimeout(e,30))}catch{}try{return await e()}finally{if(a&&n?.isConnected&&!n.classList.contains(`openDrawer`)&&!n.classList.contains(`st-ws-hosted`))try{t.setVisible(r,!1),t.reconcile?.()}catch{}}}function CE(){let e=document.getElementById(`themes`);return e instanceof HTMLSelectElement?[...e.options].map(e=>String(e.value??``)).filter(Boolean):[]}function wE(e,t=document.getElementById(`themes`)){return String(e?.power_user?.theme||m()?.powerUserSettings?.theme||(t instanceof HTMLSelectElement?t.value:``)||``).trim()}async function TE(){try{return await a(()=>import(`/scripts/power-user.js`),[],import.meta.url)}catch{return null}}function EE(e,t,n){if(typeof n?.getThemeObject!=`function`)return t;let r=n.getThemeObject(e);for(let e of Object.keys(t))Object.hasOwn(r,e)&&(r[e]=t[e]);return r.name=e,r}async function eD(e,t,n){try{let r=m(),i=EE(e,t,n);return!!(await fetch(`/api/themes/save`,{method:`POST`,headers:r?.getRequestHeaders?r.getRequestHeaders():{"Content-Type":`application/json`},body:JSON.stringify(i)})).ok}catch(e){return console.warn(`[BetterTavern UI] 保存内置主题失败:`,e),!1}}var tD=[[`main_text_color`,`--SmartThemeBodyColor`],[`italics_text_color`,`--SmartThemeEmColor`],[`underline_text_color`,`--SmartThemeUnderlineColor`],[`quote_text_color`,`--SmartThemeQuoteColor`],[`blur_tint_color`,`--SmartThemeBlurTintColor`],[`chat_tint_color`,`--SmartThemeChatTintColor`],[`user_mes_blur_tint_color`,`--SmartThemeUserMesBlurTintColor`],[`bot_mes_blur_tint_color`,`--SmartThemeBotMesBlurTintColor`],[`shadow_color`,`--SmartThemeShadowColor`],[`border_color`,`--SmartThemeBorderColor`]];function nD(e,t){if(!e?.name||typeof e.custom_css!=`string`)return!1;let n=t?.power_user;if(n&&n.theme!==e.name)return!1;let r=String(n?.custom_css??``).trim();if(r&&!r.startsWith(lE))return!1;let i=!1,a=document.documentElement?.style;for(let[t,r]of tD){let o=e[t];if(typeof o==`string`&&o&&(n&&n[t]!==o&&(n[t]=o,i=!0),a)){if(a.setProperty(r,o),t===`main_text_color`){let e=o.match(/\(([^)]+)\)/)?.[1]?.split(`,`).map(e=>e.trim())||[];e.length>=3&&(a.setProperty(`--SmartThemeCheckboxBgColorR`,e[0]),a.setProperty(`--SmartThemeCheckboxBgColorG`,e[1]),a.setProperty(`--SmartThemeCheckboxBgColorB`,e[2]),e[3]!==void 0&&a.setProperty(`--SmartThemeCheckboxBgColorA`,e[3]))}else t===`blur_tint_color`&&document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,o)}}if(r===e.custom_css.trim())return i;let o=document.getElementById(`customCSS`);o instanceof HTMLTextAreaElement&&(o.value=e.custom_css,o.dispatchEvent(new Event(`input`,{bubbles:!0}))),n&&n.custom_css!==e.custom_css&&(n.custom_css=e.custom_css);let s=document.getElementById(`custom-style`);return s&&s.textContent!==e.custom_css&&(s.textContent=e.custom_css),!0}async function rD(e,t,{currentNativeTheme:n=``,puMod:r=null,overrideName:i=``}={}){let a=_E(e,t,{overrideName:i});if(!a?.themeObj?.name)return{ok:!1,themeObj:null,expectedRev:``};let{themeObj:o,expectedRev:s}=a,c=o.name,l=r||await TE();if(CE().includes(c)){let e=bE()[c],t=n===c?String(l?.power_user?.custom_css??``):``,r=n===c&&t.trimStart().startsWith(lE)&&!t.includes(`[btu-rev:${s}]`);return(e!==s||r)&&await eD(c,o,l)&&(xE(c,s),pE.set(c,{themeObj:o,expectedRev:s}),n===c&&nD(o,l)),{ok:!0,themeObj:o,expectedRev:s}}let u=document.getElementById(`ui_preset_import_file`);if(u instanceof HTMLInputElement&&typeof DataTransfer==`function`)try{let e=new File([JSON.stringify(o,null,2)],`${c}.json`,{type:`application/json`}),t=new DataTransfer;t.items.add(e),u.files=t.files,uE+=1;try{u.dispatchEvent(new Event(`change`,{bubbles:!0}))}finally{uE=Math.max(0,uE-1)}let n=Date.now()+4e3;for(;Date.now()<n;){if(CE().includes(c))return xE(c,s),{ok:!0,themeObj:o,expectedRev:s};await new Promise(e=>window.setTimeout(e,60))}}catch(e){console.warn(`[BetterTavern UI] 通过原生导入管道安装内置主题失败，尝试直接保存:`,e)}if(!await eD(c,o,l))return{ok:!1,themeObj:o,expectedRev:s};let d=document.getElementById(`themes`);if(d instanceof HTMLSelectElement&&![...d.options].some(e=>e.value===c)){let e=document.createElement(`option`);e.value=c,e.textContent=c,d.appendChild(e)}return xE(c,s),pE.set(c,{themeObj:o,expectedRev:s}),{ok:!0,themeObj:o,expectedRev:s}}async function iD(e){if(!e)return!1;let t=document.getElementById(`themes`),n=await TE();uE+=1;try{if(t instanceof HTMLSelectElement&&[...t.options].some(t=>t.value===e))try{let r=globalThis.jQuery||globalThis.$;typeof r==`function`?r(t).val(e).trigger(`change`):(t.value=e,t.dispatchEvent(new Event(`change`,{bubbles:!0})));let i=wE(n,t);if(!i||i===e)return!0}catch(e){console.warn(`[BetterTavern UI] 触发 #themes 切换异常:`,e)}if(typeof n?.applyGlobalTheme==`function`)try{return n.applyGlobalTheme(e),!0}catch(e){console.warn(`[BetterTavern UI] applyGlobalTheme 失败:`,e)}return!1}finally{uE=Math.max(0,uE-1)}}var aD=Promise.resolve();function oD({skin:e,skinScope:t,userAction:n=!1,prevNativeTheme:r=``}={}){let i={switched:!1,targetName:``};return aD=aD.catch(()=>{}).then(async()=>{let a=N(),o=m8(e??a.skin),s=(t??a.skinScope)===`shell`?`shell`:`all`,c=!!(o?.capabilities?.reader&&typeof o.buildNativeTheme==`function`&&s===`all`);return await SE(async()=>{let e=await TE(),t=wE(e,document.getElementById(`themes`));if(c){let n=_8(o,nr(o.id)),r=vE(o,n);if(!r)return;t&&!yE(t)&&a.prevNativeTheme!==t&&tr(`prevNativeTheme`,t);let{ok:s,themeObj:c,expectedRev:l}=await rD(o,n,{currentNativeTheme:t,puMod:e});if(s&&t!==r&&await iD(r)&&(i={switched:!0,targetName:r}),s&&c){let t=String(e?.power_user?.custom_css??``);(pE.has(r)||t.trimStart().startsWith(lE)&&!t.includes(`[btu-rev:${l}]`))&&nD(c,e)}}else if(n&&yE(t)){let e=CE(),n=String(r||N().prevNativeTheme||``).trim(),a=n&&!yE(n)&&(e.length===0||e.includes(n))&&n||e.find(e=>/^Default\b/i.test(e)&&!yE(e))||e.find(e=>!yE(e))||``;a&&a!==t&&await iD(a)&&(i={switched:!0,targetName:a})}}),i})}async function sD(){let e=N(),t=m8(e.skin);if(!t?.capabilities?.reader||e.skinScope===`shell`||typeof t.buildNativeTheme!=`function`)return!1;let n=_8(t,nr(t.id)),r=oE,i=gE(t,n);if(i&&bE()[r]===i)return!1;let a=!1;return await(aD=aD.catch(()=>{}).then(async()=>{await SE(async()=>{if(CE().length===0)return;let e=await TE(),i=document.getElementById(`themes`),o=String(e?.power_user?.theme||(i instanceof HTMLSelectElement?i.value:``)||``).trim();if(o!==r)return;let{ok:s}=await rD(t,n,{currentNativeTheme:o,puMod:e});a=s})})),a}function cD(e){if(uE>0)return;let t=e.target;if(!(t instanceof HTMLSelectElement)||t.id!==`themes`)return;let n=String(t.value||``).trim();if(!n)return;let r=N(),i=m8(r.skin);if(!i?.capabilities?.reader||r.skinScope===`shell`||vE(i,_8(i,nr(i.id)))===n)return;let a=g8(n);a?(tr(`skin`,a.skin.id),a.optionsPatch&&rr(a.skin.id,a.optionsPatch)):(tr(`prevNativeTheme`,n),tr(`skinScope`,`shell`)),dE?.({selectedName:n,matchedSkinId:a?.skin?.id||``})}function lD({onExternalThemeChange:e}={}){dE=typeof e==`function`?e:null,fE||(fE=!0,document.addEventListener(`change`,cD,!1))}function uD(){fE&&(document.removeEventListener(`change`,cD,!1),fE=!1),dE=null}async function dD({skinId:e=N().skin,customName:t=``}={}){let n=m8(e);if(!n?.capabilities?.reader||typeof n.buildNativeTheme!=`function`)return{ok:!1,name:``,reason:`当前主题不支持导出为酒馆主题`};let r=_8(n,nr(n.id)),i=_E(n,r),a=String(t||i?.defaultExportName||`BetterTavern - ${n.label}`).trim(),o={ok:!1,name:a};return await(aD=aD.catch(()=>{}).then(async()=>{await SE(async()=>{let e=await TE(),{ok:t}=await rD(n,r,{currentNativeTheme:wE(e),puMod:e,overrideName:a});t&&(o={ok:!0,name:a})})})),o}async function fD(){try{if(localStorage.getItem(sE)===`1`)return!1}catch{}let e=N(),t=m8(e.skin);if(!(t?.capabilities?.reader&&e.skinScope!==`shell`)){try{localStorage.setItem(sE,`1`)}catch{}return!1}let n=!1;return await SE(async()=>{if(CE().length!==0){await oD({skin:t.id,skinScope:`all`,userAction:!1}),n=!0;try{localStorage.setItem(sE,`1`)}catch{}}}),n}var pD=import.meta.url,mD=pD.lastIndexOf(`/dist/`),hD=new URL(mD>=0?pD.slice(0,mD+1):`../`,pD),gD=mD>=0?new URL(`dist/`,hD):hD,_D=`st-modern-skin-vars`,vD=`.st-shell-root`,yD=`:is(dialog.popup, .popup, #dialogue_popup, #select_chat_popup, #character_popup, #completion_prompt_manager_popup, #movingDivs, #logprobsViewer, .select2-container--open, .select2-dropdown, #options, #extensionsMenu, #character_context_menu, #export_format_popup, .list-group, .actionButtonsModal)`,bD=0,xD=``,SD=``,CD=``,wD=new Set,TD=new Set,Q={seq:0,skinId:``,keepBehindWorkspace:!1,keepInReader:!1,container:null,controller:null,payload:null,paused:!0,bodyObserver:null,visListener:null,motionMql:null,motionListener:null};function ED(){try{return!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches}catch{return!1}}function eO(){let e=document.body;return e?!e.classList.contains(`st-shelf-open`)&&Q.keepInReader&&!!Q.skinId&&e.dataset.rdSkin===Q.skinId:!1}function tO(){let e=document.body;if(!e||document.hidden)return!0;let t=e.classList.contains(`st-shelf-open`),n=eO();return!!(!t&&!n||e.classList.contains(`st-ws-open`)&&(!t||!Q.keepBehindWorkspace)||e.classList.contains(`st-modal-open`)||e.classList.contains(`st-vgrid-scrolling`))}function nO(){if(Q.bodyObserver?.disconnect(),Q.bodyObserver=null,Q.visListener&&(document.removeEventListener(`visibilitychange`,Q.visListener),Q.visListener=null),Q.motionMql&&Q.motionListener)try{Q.motionMql.removeEventListener?.(`change`,Q.motionListener)}catch{}Q.motionMql=null,Q.motionListener=null}function rO(){let e=Q.controller,t=tO(),n=ED(),r=eO(),i=!!Q.payload?.reducedMotion,a=!!Q.payload?.inReader;if(Q.payload&&(n!==i||r!==a)){Q.payload={...Q.payload,reducedMotion:n,inReader:r};try{e?.update?.(Q.payload)}catch{}}if(t!==Q.paused){Q.paused=t;try{e?.setPaused?.(t)}catch{}}}function iO(){nO(),document.body&&typeof MutationObserver==`function`&&(Q.bodyObserver=new MutationObserver(()=>rO()),Q.bodyObserver.observe(document.body,{attributes:!0,attributeFilter:[`class`,`data-rd-skin`]})),Q.visListener=()=>rO(),document.addEventListener(`visibilitychange`,Q.visListener);try{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)??null;e&&(Q.motionMql=e,Q.motionListener=()=>rO(),e.addEventListener?.(`change`,Q.motionListener))}catch{}}function aO(){Q.seq+=1;let e=Q.controller;if(Q.controller=null,Q.skinId=``,Q.keepBehindWorkspace=!1,Q.keepInReader=!1,Q.container=null,Q.payload=null,Q.paused=!0,nO(),e&&typeof e.destroy==`function`)try{e.destroy()}catch{}document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged}function oO(e=null,t=null){let n=N(),r=m8(e??n.skin),i=n.fxLevel===`static`||n.fxLevel===`off`?n.fxLevel:`dynamic`,a=document.querySelector(`#st-shelf > .st-shelf-fx`);if(!r||typeof r.mountFx!=`function`||i===`off`||!(a instanceof HTMLElement)){aO();return}let o=b8(r,t??nr(r.id)),s=!!r.keepFxBehindWorkspace,c=!!r.keepFxInReader,l=document.body,u=!!(l&&!l.classList.contains(`st-shelf-open`)&&c&&l.dataset.rdSkin===r.id),d={skinId:r.id,options:o.options,variant:o.variant,fxLevel:i,reducedMotion:ED(),inReader:u};if(l&&l.dataset.skinFxManaged!==`1`&&(l.dataset.skinFxManaged=`1`),Q.skinId===r.id&&Q.container===a){Q.keepBehindWorkspace=s,Q.keepInReader=c;let e=tO();if(Q.payload=d,Q.paused=e,Q.controller)try{Q.controller.update?.(d),Q.controller.setPaused?.(e)}catch{}return}aO();let f=++Q.seq;Q.skinId=r.id,Q.keepBehindWorkspace=s,Q.keepInReader=c,Q.container=a,Q.payload=d,Q.paused=tO(),document.body&&(document.body.dataset.skinFxManaged=`1`),iO();let p={getState:()=>Q.payload||d,isPaused:()=>tO()};Promise.resolve().then(()=>r.mountFx(a,p)).then(e=>{if(f!==Q.seq||!a.isConnected){try{e?.destroy?.()}catch{}return}Q.controller=e||null;let t=tO();if(Q.paused=t,e)try{e.update?.(Q.payload||d),e.setPaused?.(t)}catch{}}).catch(e=>{f===Q.seq&&(console.warn(`[BetterTavern UI] 皮肤特效挂载失败，已降级为静态外观:`,e),document.body&&`skinFxManaged`in document.body.dataset&&delete document.body.dataset.skinFxManaged)})}function sO(e){for(let t of[...TD])try{t(e)}catch{}}function cO(e){return typeof e==`function`?(TD.add(e),()=>TD.delete(e)):()=>{}}function lO(e,t,n={}){let r=e===`light`,i=t[`--sh-fg`]||(r?`#181c24`:`#ececf2`),a=t[`--sh-fg2`]||(r?`#525a68`:`rgba(236, 236, 242, 0.72)`),o=t[`--sh-accent`]||(r?`#0066cc`:`#4e94ff`),s=t[`--sh-accent-fg`]||o,c=t[`--sh-primary-fg`]||`#ffffff`,l=t[`--sh-line-strong`]||(r?`#cdd3df`:`rgba(255, 255, 255, 0.16)`),u=t[`--sh-bg-solid`]||(r?`#f7f8fa`:`#1f2027`),d=t[`--sh-bg-side`]||u,f=t[`--sh-bg-main`]||u,p=t[`--sh-bg-card`]||u,m=t[`--sh-bg-card-hover`]||p,h=t[`--sh-bg-input`]||d,g=t[`--sh-hover`]||(r?`rgba(15, 23, 42, 0.05)`:`rgba(255, 255, 255, 0.07)`);return{...r?{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#676872`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":a,"--SmartThemeUnderlineColor":o,"--SmartThemeQuoteColor":s,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":d,"--SmartThemeUserMesBlurTintColor":h,"--SmartThemeBotMesBlurTintColor":p,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(15, 23, 42, 0.045)`,"--black50a":`rgba(15, 23, 42, 0.075)`,"--black70a":`rgba(15, 23, 42, 0.12)`,"--black90a":`rgba(15, 23, 42, 0.18)`,"--grey10":`#e5e8ef`,"--grey30":`#d0d5e0`,"--grey30a":`rgba(15, 23, 42, 0.08)`,"--grey50":`#9aa3b2`,"--grey70":`#6b7280`,"--grey7070a":`rgba(15, 23, 42, 0.14)`,"--greyCAIbg":h,"--white20a":`rgba(15, 23, 42, 0.05)`,"--white30a":`rgba(15, 23, 42, 0.09)`,"--white50a":`rgba(15, 23, 42, 0.48)`,"--white70a":`rgba(15, 23, 42, 0.72)`,"--white100":i,"--main-text-color":i,"--italics-text-color":a,"--quote-text-color":s,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":f,"--blur-tint-color":d,"--border-color":l,"--button-hover-bg":g,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`}:{"--sh-scroll-thumb":`#7d7e87`,"--sh-scroll-thumb-hover":`#93949f`,"--SmartThemeBodyColor":i,"--SmartThemeEmColor":o,"--SmartThemeUnderlineColor":s,"--SmartThemeQuoteColor":o,"--SmartThemeBorderColor":l,"--SmartThemeBlurTintColor":p,"--SmartThemeChatTintColor":u,"--SmartThemeUserMesBlurTintColor":p,"--SmartThemeBotMesBlurTintColor":f,"--SmartThemeShadowColor":`transparent`,"--SmartThemeCheckboxTickColor":c,"--active":o,"--black30a":`rgba(0, 0, 0, 0.24)`,"--black50a":`rgba(0, 0, 0, 0.42)`,"--black70a":`rgba(0, 0, 0, 0.62)`,"--black90a":`rgba(0, 0, 0, 0.8)`,"--grey10":`#2b313a`,"--grey30":`#3d4551`,"--grey30a":`rgba(220, 226, 238, 0.1)`,"--grey50":`#6e7580`,"--grey70":`#9da3ac`,"--grey7070a":`rgba(220, 226, 238, 0.16)`,"--greyCAIbg":d,"--white20a":`rgba(220, 226, 238, 0.08)`,"--white30a":`rgba(220, 226, 238, 0.14)`,"--white50a":`rgba(220, 226, 238, 0.5)`,"--white70a":`rgba(220, 226, 238, 0.74)`,"--white100":i,"--main-text-color":i,"--italics-text-color":o,"--quote-text-color":o,"--code-bg-color":h,"--code-text-shadow":`transparent`,"--chat-tint-color":u,"--blur-tint-color":p,"--border-color":l,"--button-hover-bg":m,"--button-hover-border":o,"--extensions_settings-box-shadow":`transparent`},...n&&typeof n==`object`?n:null}}function uO(){let e=document.getElementById(_D);if(e instanceof HTMLStyleElement)return e;e=document.createElement(`style`),e.id=_D,e.dataset.stModernSkinVars=`1`;let t=document.head.querySelector(`link[data-st-modern-skin-css]`);return t?document.head.insertBefore(e,t):document.head.appendChild(e),e}function dO(e){if(!e||typeof e!=`object`)return{};let t={};return e.aspectRatio&&(t[`--st-card-aspect`]=String(e.aspectRatio)),e.radiusCard&&(t[`--st-r-card`]=String(e.radiusCard)),e.cardGap&&(t[`--st-card-gap`]=String(e.cardGap)),e.cardBorder&&(t[`--st-card-border`]=String(e.cardBorder)),e.cardShadow&&(t[`--st-card-shadow`]=String(e.cardShadow)),t}function fO(e,t,n=null){if(!e||!t?.vars){document.getElementById(_D)?.remove();return}let r=t.tone===`light`?`light`:`dark`,i={...t.vars||{},...n?.variant?.vars||{},...dO(n?.shelfLayout)},a={"--sh-bg-bar-float":i[`--sh-bg-rail`]||i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-drawer":i[`--sh-bg-side`]||i[`--sh-bg-solid`],"--sh-bg-popover":i[`--sh-bg-card`]||i[`--sh-bg-solid`],"--sh-bg-modal":i[`--sh-bg-main`]||i[`--sh-bg-solid`],"--sh-bar-blur":`none`,...i,...lO(r,i,t.nativeOverrides)},o=[`    color-scheme: ${r};`];for(let[e,t]of Object.entries(a))e.startsWith(`--`)&&t!=null&&t!==``&&o.push(`    ${e}: ${t};`);let s=[[`body.st-modern[data-sh-skin='${e}'] ${vD},`,`body.st-modern[data-popup-skin='${e}'] ${yD} {`,...o,`}`].join(`
`)];if(t.readerVars&&typeof t.readerVars==`object`){let n=[];for(let[e,r]of Object.entries(t.readerVars))e.startsWith(`--`)&&r!=null&&r!==``&&n.push(`    ${e}: ${r};`);n.length>0&&s.push([`body.st-modern[data-rd-skin='${e}'] {`,...n,`}`].join(`
`))}let c=s.join(`

`),l=uO();l.textContent!==c&&(l.textContent=c)}function pO(){let e=document.body;if(e){for(let t of wD)e.removeAttribute(t);wD.clear()}}function mO(e,t,n=null){let r=document.body;if(!r)return;let i=n||b8(e,t),a=N().fxLevel||`dynamic`,o=new Map;i.variant?.id&&o.set(`data-skin-variant`,i.variant.id),i.surfaceStyle&&i.surfaceStyle!=="default"&&o.set(`data-skin-surface`,i.surfaceStyle),i.iconSet&&i.iconSet!=="default"&&o.set(`data-skin-icon-set`,i.iconSet),o.set(`data-fx-level`,a),a!==`off`&&i.fxPreset&&i.fxPreset!==`none`&&o.set(`data-skin-fx`,i.fxPreset);let s=[i.variant?.bodyAttrs,typeof e?.getBodyAttrs==`function`?e.getBodyAttrs(i.options,i.variant):null];for(let e of s)if(e&&typeof e==`object`)for(let[t,n]of Object.entries(e)){if(!t||n==null||n===``)continue;let e=t.startsWith(`data-`)?t:`data-skin-${t}`;o.set(e,String(n))}for(let e of[...wD])o.has(e)||(r.removeAttribute(e),wD.delete(e));for(let[e,t]of o)r.getAttribute(e)!==t&&r.setAttribute(e,t),wD.add(e)}function hO(e=null){for(let t of document.head.querySelectorAll(`link[data-st-modern-skin-css], link[data-st-modern-theme]`))t!==e&&t.remove()}function gO(e,{forceReload:t=!1,cacheBust:n=``}={}){let r=++bD,i=e?.capabilities?.shell&&e.shellCss?String(e.shellCss):``;if(!i)return SD=xD=``,hO(),Promise.resolve();let a=new URL(i,gD).href,o=document.head.querySelector(`link[data-st-modern-skin-css='${e.id}']`);if(!t&&o&&xD===e.id&&SD===a)return hO(o),Promise.resolve();let s=n||Date.now().toString(36),c=document.createElement(`link`);return c.rel=`stylesheet`,c.dataset.stModernSkinCss=e.id,c.href=`${a}?b=${encodeURIComponent(s)}`,new Promise(t=>{let n=n=>{r===bD?(n&&(xD=e.id,SD=a,hO(c)),t()):(c.remove(),t())};c.onload=()=>n(!0),c.onerror=()=>{console.warn(`[BetterTavern UI] 皮肤样式表加载失败:`,i),n(!1)},document.head.appendChild(c)})}function _O(e=N()){try{let t=m8(e?.skin);if(t?.capabilities?.shell&&typeof t.getBootBg==`function`){let n=b8(t,e?.skinOptions?.[t.id]),r=t.getBootBg(n.options,n.variant);if(r)return r}let n=getComputedStyle(document.body).backgroundColor;if(n&&n!==`rgba(0, 0, 0, 0)`&&n!==`transparent`)return n}catch{}return`#1e1f22`}function vO(){aO(),bD+=1,CD=SD=xD=``,document.getElementById(_D)?.remove(),hO(),pO(),document.body&&(delete document.body.dataset.shSkin,delete document.body.dataset.rdSkin,delete document.body.dataset.popupSkin,P(document.body,`st-skin-popup`,!1))}function yO(e=N().skin,t=null,{silent:n=!1}={}){let r=m8(e),i=b8(r,t??(r?nr(r.id):{}));if(!r?.capabilities?.shell){fO(null,null),mO(r,i.options,i);return}let a=typeof r.resolveTokens==`function`?r.resolveTokens(i.options,i.variant):null;if(fO(r.id,a,i),mO(r,i.options,i),oO(r.id,i.options),!n&&t===null){let e=N().skinScope===`shell`?`shell`:`all`;sO({phase:`tokens`,skinId:r.id,variantId:i.variant?.id||``,scope:e})}}function bO({onThemeReady:e,syncNative:t=!1,forceReloadCss:n=!1,cacheBust:r=``,prevNativeTheme:i=``,onlyIfChanged:a=!1}={}){let o=N(),s=m8(o.skin),c=o.skinScope===`shell`?`shell`:`all`,l=!!s?.capabilities?.shell,u=!!s?.capabilities?.reader,d=b8(s,nr(s.id)),f=JSON.stringify([s.id,c,l,u,d.options,o.fxLevel]);if(a&&!n&&!t&&f===CD)return Promise.resolve();CD=f;let p=l?s.id:``,m=u&&c===`all`?s.id:``;if(document.body&&(p?document.body.dataset.shSkin!==p&&(document.body.dataset.shSkin=p):`shSkin`in document.body.dataset&&delete document.body.dataset.shSkin,m?document.body.dataset.rdSkin!==m&&(document.body.dataset.rdSkin=m):`rdSkin`in document.body.dataset&&delete document.body.dataset.rdSkin),l){let e=typeof s.resolveTokens==`function`?s.resolveTokens(d.options,d.variant):null;fO(s.id,e,d),mO(s,d.options,d)}else fO(``,null),mO(s,d.options,d);vr(),ai(),oO(s.id,d.options),sO({phase:`sync`,skinId:s.id,variantId:d.variant?.id||``,scope:c,nativeSwitched:!1});let h=gO(s,{forceReload:n,cacheBust:r}),g=t?oD({skin:s.id,skinScope:c,userAction:!0,prevNativeTheme:i}).catch(()=>({switched:!1,targetName:``})):Promise.resolve({switched:!1,targetName:``});return Promise.all([h.catch(()=>{}),g]).then(([,t])=>{let n=!!t?.switched;vr(),sO({phase:`ready`,skinId:s.id,scope:c,nativeSwitched:n}),e?.()})}var xO=`__btuNav`,SO=`__btuBackGuard`,CO=2e3,wO=350,TO=50,EO=[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`],ek=[[`dialogue_popup`,`dialogue_popup_cancel`],[`dialogue_popup`,`dialogue_popup_ok`],[`select_chat_popup`,`select_chat_cross`],[`character_popup`,`character_cross`],[`dialogue_del_mes_cancel`,`dialogue_del_mes_cancel`],[`logprobsViewer`,`logprobsViewerClose`]],tk=[`dialogue_popup`,`select_chat_popup`,`character_popup`,`dialogue_del_mes_cancel`,`logprobsViewer`];function nk(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function rk(e,t=0){if(t>6||!e||typeof e!=`object`)return e;if(e instanceof Date)return new Date(e.getTime());if(Array.isArray(e))return e.map(e=>rk(e,t+1));let n={};for(let r of Object.keys(e))n[r]=rk(e[r],t+1);return n}function ik(e,t,n=0){if(Object.is(e,t))return!0;if(n>6||!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r+=1)if(!ik(e[r],t[r],n+1))return!1;return!0}let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!Object.prototype.hasOwnProperty.call(t,i)||!ik(e[i],t[i],n+1))return!1;return!0}function ak(e){if(!nk(e))return{};let t={};for(let n of Object.keys(e))n!==xO&&n!==SO&&(t[n]=rk(e[n]));return t}function ok(e,t){let n=Object.keys(t);if(e==null)return n.length===0;if(!nk(e))return!1;let r=0;for(let n of Object.keys(e))if(n!==xO&&n!==SO&&(r+=1,!Object.prototype.hasOwnProperty.call(t,n)||!ik(e[n],t[n])))return!1;return r===n.length}function sk(e,t){return{...rk(e),[xO]:t}}function ck(e,t){if(!nk(e))return null;let n=e[xO];return!nk(n)||n.sid!==t?null:n}function lk(e,t=globalThis){if(!e||typeof e.getClientRects!=`function`||e.getClientRects().length===0)return!1;try{return t.getComputedStyle(e).visibility!==`hidden`}catch{return!0}}function uk(e=globalThis){let t=Number(e?.innerWidth??0),n=Number(e?.navigator?.maxTouchPoints??0);if(t>0&&t<=900||n>0)return!0;try{if(e?.matchMedia?.(`(pointer: coarse)`)?.matches||e?.matchMedia?.(`(any-pointer: coarse)`)?.matches)return!0}catch{}return!1}function dk(e=globalThis){let t=e?.navigator?.userActivation;return!t||t.isActive!==!1}function fk(e={}){let t=e.win??globalThis,n=e.doc??globalThis.document,r=e.isBooted??(()=>!0),i=e.isTauriTavern??(()=>!1),a=e.isShelfOpen??(()=>!1),o=e.openShelf??(()=>{}),s=e.handleChromeBack??(()=>!1),c=e.handleReaderToolsBack??(()=>!1),l=e.handleOnboardingBack??(()=>!1),u=e.handleUpdaterModalBack??(()=>!1),d=e.isImporterOpen??(()=>!1),f=e.closeImporter??(()=>{}),p=e.handleShelfModalBack??(()=>!1),m=e.handleWorkspaceBack??(()=>!1),h=e.closeThirdPartyNativeDrawers??(()=>!1),g=e.handleShelfBack??(()=>!1),_=e.notifyExitHint??(e=>{try{t.toastr?.info?.(e,``,{timeOut:1800})}catch{}}),v={installed:!1,sid:``,initialForeignSnapshot:{},baseStamped:!1,baseForeignSnapshot:{},baseHistoryLength:0,guardArmed:!1,guardGen:0,guardHistoryLength:0,origTauriBack:null,hasTauriBackHook:!1,popstateHandler:null,interactionHandler:null,pendingTauriHistoryBack:!1,pendingTauriBackTimer:0,lastExitBackAt:0};function y(){try{return t.history?.state??null}catch{return null}}function b(){try{return Number(t.history?.length??0)}catch{return 0}}function x(e,t){let n=ck(e,v.sid);return!n||n.role!==t?!1:ok(e,v.baseForeignSnapshot)}function S(){if(v.baseStamped)return!0;if(typeof t.history?.replaceState!=`function`)return!1;let e=ak(y());try{return t.history.replaceState(sk(e,{sid:v.sid,role:`base`,gen:0}),``),v.baseStamped=!0,v.baseForeignSnapshot=e,v.baseHistoryLength=b(),!0}catch{return!1}}function C(){if(typeof t.history?.pushState!=`function`||!v.baseStamped&&!S()||!x(y(),`base`))return!1;try{let e=v.guardGen+1;return t.history.pushState(sk(v.baseForeignSnapshot,{sid:v.sid,role:`guard`,gen:e}),``),v.guardGen=e,v.guardArmed=!0,v.guardHistoryLength=b(),!0}catch{return!1}}function w(){v.pendingTauriBackTimer&&(t.clearTimeout?.(v.pendingTauriBackTimer),v.pendingTauriBackTimer=0),v.pendingTauriHistoryBack=!1}function T(){if(typeof t.history?.back!=`function`)return!1;let e=b();if(e<=1)return!1;let n=y();if(v.guardArmed)return!(x(n,`guard`)||x(n,`base`));if(v.baseStamped){if(x(n,`base`)||x(n,`guard`))return!1;if(e>v.baseHistoryLength||ck(n,v.sid)?.role===`base`&&e>=TO)return!0}return!1}function E(){if(!n?.querySelectorAll)return[];let e=[];try{e=Array.from(n.querySelectorAll(`dialog[open]:modal:not([closing])`))}catch{e=Array.from(n.querySelectorAll(`dialog.popup[open]:not([closing])`))}return e.filter(e=>lk(e,t))}function D(){return n?.querySelectorAll?Array.from(n.querySelectorAll(`dialog[open]:not([closing])`)).filter(e=>lk(e,t)):[]}function O(e){if(!e)return!1;let t=e.querySelector?.(`.popup-button-close`);return t&&typeof t.click==`function`?(t.click(),!0):typeof e.close==`function`&&(e.close(),!0)}function k(){if(!n?.getElementById)return!1;for(let[e,r]of ek){let i=n.getElementById(e),a=n.getElementById(r);if(lk(i,t)&&a&&typeof a.click==`function`)return a.click(),!0}return!1}function A(){if(!n?.querySelectorAll)return!1;let e=n.querySelectorAll(`#movingDivs .floating_panel_close`);for(let n of e)if(lk(n,t))return!0;let r=n.querySelectorAll(`.openDrawer:not(.pinnedOpen)`);for(let e of r)if(!e.closest?.(`#st-workspace`)&&lk(e,t))return!0;return lk(n.getElementById?.(`options`),t)||lk(n.getElementById?.(`extensionsMenu`),t)||n.querySelector?.(`.extraMesButtons.visible`)?!0:Array.from(n.querySelectorAll(`.actionButtonsModal`)).some(e=>lk(e,t))}function ee(){if(!n)return!1;let e=Array.from(n.querySelectorAll?.(`#movingDivs .floating_panel_close`)??[]);for(let n=e.length-1;n>=0;--n)if(lk(e[n],t))return e[n].click(),!0;return n.documentElement&&typeof t.MouseEvent==`function`&&(n.documentElement.dispatchEvent(new t.MouseEvent(`mousedown`,{bubbles:!0})),n.documentElement.dispatchEvent(new t.MouseEvent(`click`,{bubbles:!0}))),!0}function j({fromTauriBridge:e=!1,skipForeignHistory:i=!1}={}){if(!r())return!1;let y=E();if(y.length>0){let t=y[y.length-1],n=D();return e&&typeof v.origTauriBack==`function`&&n.length>0&&n[n.length-1]===t?!!v.origTauriBack():O(t)}if(n?.getElementById&&tk.some(e=>lk(n.getElementById(e),t)))return k();if(e&&!i&&T()){w(),v.pendingTauriHistoryBack=!0,typeof t.setTimeout==`function`&&(v.pendingTauriBackTimer=t.setTimeout(()=>{v.pendingTauriBackTimer=0,v.pendingTauriHistoryBack=!1},wO));try{return t.history.back(),!0}catch{w()}}if(c()||s()||l()||u())return!0;if(d())return f(),!0;if(p()||m()||h())return!0;let b=D();if(b.length>0)return O(b[b.length-1]);if(!a())return A()?typeof v.origTauriBack==`function`?!!v.origTauriBack():ee():(o(),!0);if(g())return!0;if(e){let e=Date.now();return e-v.lastExitBackAt<CO?(v.lastExitBackAt=0,!1):(v.lastExitBackAt=e,_(`再按一次返回退出应用`),!0)}return!1}function te(e){v.installed&&r()&&e?.isTrusted&&(v.guardArmed||uk(t)&&dk(t)&&(v.baseStamped||ok(y(),v.initialForeignSnapshot)&&S())&&x(y(),`base`)&&(v.lastExitBackAt=0,C()))}function ne(){if(!v.installed||!r())return;let e=y(),n=v.pendingTauriHistoryBack?(w(),!0):!1;if(x(e,`guard`))v.guardArmed=!0;else if(x(e,`base`)&&(v.guardArmed||n)){if(v.guardArmed=!1,n)j({fromTauriBridge:!0,skipForeignHistory:!0});else if(j({fromTauriBridge:!1}))dk(t)&&C();else if(i())dk(t)&&C();else if(uk(t)){let e=Date.now();e-v.lastExitBackAt>=CO?(v.lastExitBackAt=e,_(`再滑动一次返回离开页面`)):v.lastExitBackAt=0}}}return{install:function(){if(!v.installed){v.installed=!0,v.sid=`btu-${typeof globalThis.crypto?.randomUUID==`function`?globalThis.crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}`,v.initialForeignSnapshot=ak(y()),v.baseStamped=!1,v.baseForeignSnapshot={},v.baseHistoryLength=0,v.guardArmed=!1,v.guardGen=0,v.guardHistoryLength=0,v.lastExitBackAt=0,w(),(i()||typeof t.__TAURITAVERN_HANDLE_BACK__==`function`)&&(v.origTauriBack=typeof t.__TAURITAVERN_HANDLE_BACK__==`function`?t.__TAURITAVERN_HANDLE_BACK__:null,v.hasTauriBackHook=!0,t.__TAURITAVERN_HANDLE_BACK__=()=>j({fromTauriBridge:!0})),uk(t)&&(S(),dk(t)&&C()),v.interactionHandler=te;for(let e of EO)t.addEventListener?.(e,v.interactionHandler,{capture:!0,passive:!0});v.popstateHandler=ne,t.addEventListener?.(`popstate`,v.popstateHandler)}},uninstall:function(){if(v.installed){if(v.installed=!1,w(),v.hasTauriBackHook){if(typeof v.origTauriBack==`function`)t.__TAURITAVERN_HANDLE_BACK__=v.origTauriBack;else try{delete t.__TAURITAVERN_HANDLE_BACK__}catch{t.__TAURITAVERN_HANDLE_BACK__=void 0}v.origTauriBack=null,v.hasTauriBackHook=!1}if(v.interactionHandler){for(let e of EO)t.removeEventListener?.(e,v.interactionHandler,{capture:!0});v.interactionHandler=null}v.popstateHandler&&(t.removeEventListener?.(`popstate`,v.popstateHandler),v.popstateHandler=null),v.sid=``,v.initialForeignSnapshot={},v.baseStamped=!1,v.baseForeignSnapshot={},v.baseHistoryLength=0,v.guardArmed=!1,v.guardGen=0,v.guardHistoryLength=0,v.lastExitBackAt=0}},handleBackNavigation:j,hasForeignHistoryEntryOnTop:T,getStatus:()=>({installed:v.installed,sid:v.sid,baseStamped:v.baseStamped,guardArmed:v.guardArmed,guardGen:v.guardGen,guardHistoryLength:v.guardHistoryLength,baseHistoryLength:v.baseHistoryLength,pendingTauriHistoryBack:v.pendingTauriHistoryBack})}}var pk=`0.10.0`,mk=`0.10.0+myas5kpj`,hk=import.meta.url,gk=hk.lastIndexOf(`/dist/`),_k=gk>=0,vk=new URL(_k?hk.slice(0,gk+1):`./`,hk);(function({distRootUrl:e,buildId:t,isDist:n}={}){e&&(hl=e instanceof URL?e:new URL(String(e))),t!==void 0&&(gl=String(t||`0`)),typeof n==`boolean`&&(_l=n),vl=gl})({distRootUrl:_k?new URL(`dist/`,vk):vk,buildId:mk,isDist:_k});var $={booted:!1,bootVeilStyle:null,boundEvents:[],welcomeObserver:null,backNav:null,updateCheckTimer:0,onboardingTimer:0,skinSettleTimer:0,unsubSkinApplied:null,unsubFastBlurPrefs:null};function yk(...e){console.log(`%c[BetterTavern UI]`,`color:#4f8cff;font-weight:600`,...e)}function bk(){try{return globalThis.SillyTavern?.getContext?.()??null}catch{return null}}function xk(){if($.bootVeilStyle)return;let e=_O(N()),t=document.createElement(`style`);t.dataset.stModernUi=`boot-veil`,t.textContent=`
        html, body { background-color: ${e} !important; }
        #sheld, #top-settings-holder, #top-bar { visibility: hidden !important; opacity: 0 !important; }
    `,document.head.appendChild(t),$.bootVeilStyle=t}function Sk(){$.bootVeilStyle?.remove(),$.bootVeilStyle=null}async function Ck({forceBust:e=!1}={}){await Tl({forceBust:e})}function wk({resetLazyCss:e=!0}={}){Sk(),eu({resetLazyCss:e})}function Tk(){$.backNav?.uninstall(),$.backNav=fk({isBooted:()=>$.booted,isTauriTavern:h,isShelfOpen:Z,openShelf:bC,handleChromeBack:yy,handleReaderToolsBack:rp,handleOnboardingBack:Ef,handleUpdaterModalBack:e6,isImporterOpen:td,closeImporter:ed,handleShelfModalBack:TC,handleWorkspaceBack:sf,closeThirdPartyNativeDrawers:sy,handleShelfBack:EC}),$.backNav.install()}function Ek(){$.backNav?.uninstall(),$.backNav=null}function eA(){if(!$.booted||Z()||q.enteringRead||go>0||document.body?.classList?.contains(`st-luker-cardapp`)||hr())return;let e=bk();if(!e||e.characterId!==void 0&&e.characterId!==null&&e.characterId!==``&&Number(e.characterId)>=0||e.groupId)return;let t=document.getElementById(`chat`);t&&t.querySelector(`:scope > .welcomePanel`)&&bC({skipCloseChat:!0})}function tA(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null;let e=document.getElementById(`chat`);if(!e||typeof MutationObserver!=`function`)return;let t=new MutationObserver(()=>{eA()});t.observe(e,{childList:!0}),$.welcomeObserver=t}function nA(){$.welcomeObserver?.disconnect(),$.welcomeObserver=null}var rA=[`CHARACTER_PAGE_LOADED`,`CHARACTER_EDITED`,`CHARACTER_RENAMED`,`CHARACTER_DELETED`,`GROUP_UPDATED`],iA=[`MESSAGE_SENT`,`MESSAGE_RECEIVED`,`MESSAGE_EDITED`,`MESSAGE_DELETED`,`MESSAGE_SWIPED`];function aA(e){let t=e?.eventSource,n=e?.eventTypes;if(!t||!n)return;let r=0,i=0;$.cancelScheduledRefresh=()=>{r&&(clearTimeout(r),r=0),i&&(cancelAnimationFrame(i),i=0)};let a=()=>{r||i||(r=window.setTimeout(()=>{r=0,i=requestAnimationFrame(()=>{i=0,CC()})},80))};for(let e of rA){let r=n[e];r&&(t.on(r,a),$.boundEvents.push([t,r,a]))}let o=()=>{vr(),e2(),Z()||(ga(),tp(),window.setTimeout(eA,160)),su(),a()};n.CHAT_CHANGED&&(t.on(n.CHAT_CHANGED,o),$.boundEvents.push([t,n.CHAT_CHANGED,o]));let s=()=>{vr(),Tn(),ho(bk()),bO(),fD().then(e=>e?!0:sD()).then(e=>{e&&(li(),T2())}),v0({refreshPalette:!0}),a(),ye(),hf(),window.setTimeout(()=>{v0({refreshPalette:!0}),su()},220),window.setTimeout(()=>void SC(),400)};n.APP_READY&&(t.on(n.APP_READY,s),$.boundEvents.push([t,n.APP_READY,s])),n.EXTENSION_SETTINGS_LOADED&&(t.on(n.EXTENSION_SETTINGS_LOADED,s),$.boundEvents.push([t,n.EXTENSION_SETTINGS_LOADED,s]));let c=()=>{Z()||ga()};for(let e of iA){let r=n[e];r&&(t.on(r,c),$.boundEvents.push([t,r,c]))}let l=()=>{vr(),Tn(),ho(bk()),bO({onlyIfChanged:!0}),su(),a(),ye(),hf()};n.SETTINGS_UPDATED&&(t.on(n.SETTINGS_UPDATED,l),$.boundEvents.push([t,n.SETTINGS_UPDATED,l]));let u=()=>{hf()};n.WORLDINFO_SETTINGS_UPDATED&&(t.on(n.WORLDINFO_SETTINGS_UPDATED,u),$.boundEvents.push([t,n.WORLDINFO_SETTINGS_UPDATED,u]));let d=(e,t)=>{{let n=e,r=t;uf?.handleExternalWorldInfoUpdated?.(n,r)}};n.WORLDINFO_UPDATED&&(t.on(n.WORLDINFO_UPDATED,d),$.boundEvents.push([t,n.WORLDINFO_UPDATED,d]))}function oA(){$.cancelScheduledRefresh?.(),$.cancelScheduledRefresh=null;for(let[e,t,n]of $.boundEvents)try{e.removeListener?.(t,n)}catch{}$.boundEvents=[]}function sA(e=28){let t=bk();t?.characters?.length?(ho(t),li(),CC()):e<=0?CC():window.setTimeout(()=>sA(e-1),250)}function cA(){let e=(t=20)=>{let n=document.getElementById(`extensions_settings`);if(!n){t>0&&window.setTimeout(()=>e(t-1),250);return}if(n.querySelector(`.st-modern-card`))return;let r=document.createElement(`div`);r.className=`st-modern-card`,r.innerHTML=`
            <div class="st-modern-card-head">
                <span class="st-modern-card-title">BetterTavern UI</span>
                <span class="st-modern-card-ver">v${pk}</span>
            </div>
            <p class="st-modern-card-desc">现代角色卡书架与沉浸式阅读界面，内置世界书管理与批量导入。</p>
            <div class="st-modern-card-actions">
                <div class="menu_button st-modern-open">回到书架</div>
                <div class="menu_button st-modern-import">批量导入</div>
                <div class="menu_button st-modern-reload">重载样式</div>
            </div>`,r.querySelector(`.st-modern-open`)?.addEventListener(`click`,()=>{of(),bC()}),r.querySelector(`.st-modern-import`)?.addEventListener(`click`,()=>void Eu()),r.querySelector(`.st-modern-reload`)?.addEventListener(`click`,async()=>{Sk(),vO(),await tu(),await bO({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),yk(`样式已重载`)}),n.prepend(r),l3().then(e=>{let t=r.querySelector(`.st-modern-card-ver`);t&&e?.version&&(t.textContent=`v${e.version}`)})};e()}async function lA(){if(!$.booted&&($.booted=!0,bl+=1,window.self===window.top))try{xk(),await Ck(),P(document.documentElement,`st-modern-root`,!0),P(document.body,`st-modern`,!0),P(document.body,`st-shelf-open`,!0),vr(),Tn();let e=e=>{ou({enabled:!!e?.experimentalFastBlur,radius:e?.fastBlurStrength});let t=e?.fxLevel||`dynamic`;document.body&&document.body.dataset.fxLevel!==t&&yO(e?.skin)};$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=or(e),e(N()),$.unsubSkinApplied?.(),$.unsubSkinApplied=cO(e=>{e?.phase===`ready`?(T2(),v0({refreshPalette:!0}),su(),(e.nativeSwitched||e.skinId===`theme`)&&(clearTimeout($.skinSettleTimer),$.skinSettleTimer=window.setTimeout(()=>{$.skinSettleTimer=0,T2(),v0({refreshPalette:!0}),su()},160))):(T2(),v0({refreshPalette:!0}),su())}),lD({onExternalThemeChange:()=>{bO({syncNative:!1})}}),await bO({cacheBust:mk}),fD().then(e=>e?!0:sD()).then(e=>{e&&(li(),T2())}),ci();let t=bk();rf({onStateChange:e=>oy(e),onMountWorldInfo:(e,t)=>{pf(e,{...t,onOpenBatchImport:()=>void Eu(),onOpenCharDetail:e=>void ld(e,{tab:`chats`})})},onUnmountWorldInfo:()=>mf(),getQuickTools:()=>lv(),triggerQuickTool:(e,t,n)=>uv(e,t,n)}),a4({onShelfHome:({closedWorkspace:e})=>{e||wC()},onOpenShelf:()=>void bC(),onCharDetail:()=>void ud({tab:`chats`}),onOpenReaderNotes:e=>void np(e)}),rE({onChange:()=>ip()}),Tu({onImported:()=>{CC(),hf()}}),rw({onSkinCycle:()=>{bO({syncNative:!0})},onOpenWorldInfo:e=>void af(`worldinfo`,{forceOpen:!0,bookName:e}),onOpenBatchImport:e=>void Eu(e),onOpenNativeChars:()=>void af(`rightNavHolder`,{forceOpen:!0})}),oO(),Sk(),v0({refreshPalette:!0}),Tk(),tA(),no(),aA(t),cA(),sA(),cp(),tp().then(()=>aE()),window.setTimeout(()=>void SC(),450),clearTimeout($.updateCheckTimer),$.updateCheckTimer=window.setTimeout(()=>void g3(),2400),clearTimeout($.onboardingTimer),N().onboardingDone||($.onboardingTimer=window.setTimeout(()=>{$.onboardingTimer=0,$.booted&&!N().onboardingDone&&Tf()},900)),yk(`已挂载 ·`,mk,`· 角色数`,t?.characters?.length??0)}catch(e){console.error(`[BetterTavern UI] 挂载失败:`,e);try{lp()}catch{}try{iw()}catch{}try{iE()}catch{}try{s4()}catch{}wk(),Sk(),clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,uD(),vO(),Ek(),nA(),yr(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-modal-open`,`st-skin-popup`,`st-vgrid-scrolling`),$.booted=!1}}function uA(){clearTimeout($.updateCheckTimer),$.updateCheckTimer=0,clearTimeout($.onboardingTimer),$.onboardingTimer=0,clearTimeout($.skinSettleTimer),$.skinSettleTimer=0,ro(),Ek(),nA(),oA(),clearTimeout(e3),e3=0,w4=C4=!1,S4?.remove(),S4=null,iw(),iE(),lp(),s4(),yr(),document.documentElement.classList.remove(`st-modern-root`),document.body.classList.remove(`st-modern`,`st-shelf-open`,`st-shelf-exiting`,`st-ws-open`,`st-read-compact`,`st-modal-open`,`st-skin-popup`,`st-fast-blur`,`st-vgrid-scrolling`),$.unsubFastBlurPrefs?.(),$.unsubFastBlurPrefs=null,$.unsubSkinApplied?.(),$.unsubSkinApplied=null,uD(),vO(),si(),delete document.body.dataset.stThemeTone,document.querySelector(`.st-modern-card`)?.remove(),wk(),$.booted=!1,yk(`已卸载`)}async function dA(){await lA()}async function fA(){await lA()}async function pA(){uA()}async function mA(){uA()}var hA={version:mk,isDevBuild:!1,ctx:bk,openShelf:bC,closeShelf:xC,openWorkspace:af,closeWorkspace:of,openImporter:Eu,openReaderNotes:np,syncReadingAnchors:T2,checkForUpdate:g3,openUpdateModal:T3,registerSkin:d8,unregisterSkin:f8,themes:{registerSkin:d8,unregisterSkin:f8,getAllSkins:p8,getSkinById:m8,applySkin:bO},blur:{isEnabled:function(){return!!nu?.isFastBlurEnabled?.()},getRadius:()=>cu(N().fastBlurStrength),setEnabled(e){tr(`experimentalFastBlur`,!!e)},setRadius(e){tr(`fastBlurStrength`,iu(e))},refresh:su,getBlurredWallpaperUrl:function(){return nu?.getBlurredWallpaperUrl?.()??``},blurImage:async function(e,t={}){let n=await au();if(!n)throw Error(`快速模糊模块加载失败`);return n.blurImage(e,t)}},async reloadStyles(){Sk(),vO(),await tu(),await bO({forceReloadCss:!0,cacheBust:Date.now().toString(36)}),yk(`样式已重载`)}};window.betterTavernUI=hA,window.stModernUI=hA,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>lA(),{once:!0}):lA();export{_o as $,be as $t,gf as A,rr as At,mc as B,St as Bt,lb as C,A as Cn,oi as Ct,o3 as D,N as Dt,a3 as E,un as Et,ic as F,yt as Ft,bc as G,rt as Gt,gc as H,rn as Ht,rc as I,wt as It,wc as J,nt as Jt,Ec as K,ot as Kt,nl as L,Ct as Lt,Tf as M,ir as Mt,ou as N,tr as Nt,T3 as O,nr as Ot,_f as P,bt as Pt,us as Q,ae as Qt,ol as R,vt as Rt,_8 as S,p as Sn,fr as St,g3 as T,a as Tn,P as Tt,fc as U,nn as Ut,Cc as V,xt as Vt,vc as W,oe as Wt,sl as X,Se as Xt,yc as Y,Ce as Yt,_c as Z,xe as Zt,TT as _,C as _n,Ca as _t,vT as a,dA as activate,at as an,ls as at,p8 as b,h as bn,xa as bt,mT as c,_ as cn,bs as ct,pT as d,c as dn,ec as dt,ct as en,ss as et,bT as f,x as fn,nc as ft,eE as g,l as gn,wa as gt,gT as h,E as hn,Ta as ht,aw as i,lt as in,ns as it,iu as j,ar as jt,vf as k,or as kt,_T as l,b as ln,xs as lt,yT as m,m as mn,Ea as mt,yO as n,st as nn,_s as nt,CT as o,tt as on,mA as onClean,pA as onDisable,fA as onEnable,yo as ot,nE as p,T as pn,ra as pt,Tc as q,Te as qt,dD as r,et as rn,cs as rt,sT as s,y as sn,Ts as st,bO as t,it as tn,is as tt,fT as u,k as un,ds as ut,hT as v,d as vn,Sa as vt,db as w,S as wn,ai as wt,m8 as x,ee as xn,ba as xt,w8 as y,f as yn,ya as yt,pc as z,Tt as zt};