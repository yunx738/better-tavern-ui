/** Manual rail: keep real launchers in their original DOM and position them in slots. */
import { isLukerInternalElement } from '../themes/palette.js';

const KEY = 'better-tavern-ui:float-rail:v1';
const EXCLUDE = '#st-float-rail, .st-shell-root, #chat, #form_sheld, #top-settings-holder, [role="dialog"], [aria-modal="true"], .popup, .drawer-content, #extensionsMenu';
const ACTION = 'button, [role="button"], a, [onclick]';
const find = sel => {
    try {
        const nodes = document.querySelectorAll(sel);
        return nodes.length === 1 && nodes[0] instanceof HTMLElement ? nodes[0] : null;
    } catch { return null; }
};
const small = r => r.width >= 20 && r.width <= 150 && r.height >= 20 && r.height <= 110;
const allowed = el => el instanceof HTMLElement && !el.closest(EXCLUDE) && !isLukerInternalElement(el)
    && el.id !== 'red_director_dice_dock' && el.querySelectorAll(ACTION).length <= 1;

function selector(el) {
    if (el.id && find('#' + CSS.escape(el.id)) === el) return '#' + CSS.escape(el.id);
    const parent = el.parentElement?.closest('[id]');
    const prefix = parent ? '#' + CSS.escape(parent.id) + ' ' : '';
    for (const cls of el.classList) {
        const sel = prefix + el.tagName.toLowerCase() + '.' + CSS.escape(cls);
        if (find(sel) === el) return sel;
    }
    return '';
}
function pick(target) {
    for (let el = target; el && el !== document.body; el = el.parentElement) {
        if (!allowed(el) || !small(el.getBoundingClientRect())) continue;
        const cs = getComputedStyle(el);
        let floating = cs.position === 'fixed' || (cs.position === 'absolute' && Number(cs.zIndex) >= 50);
        if (!floating && el.matches(ACTION)) {
            for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
                const s = getComputedStyle(p);
                if (s.transform !== 'none' || s.filter !== 'none' || s.perspective !== 'none') break;
                if (s.position === 'fixed') { floating = true; break; }
            }
        }
        if (!floating || !(el.matches(ACTION) || ['pointer','grab','move'].includes(cs.cursor))) continue;
        const sel = selector(el);
        if (sel) return { el, sel };
    }
    return null;
}
function label(el) {
    return (el.getAttribute('aria-label') || el.title || el.textContent.trim() || el.id || '扩展按钮').trim().slice(0,40);
}
function button(text, action, title = '') {
    const el = document.createElement('button');
    el.type = 'button'; el.textContent = text; el.dataset.action = action;
    if (title) { el.title = title; el.setAttribute('aria-label',title); }
    return el;
}
function release(el) {
    delete el.dataset.btuRailSource;
    for (const name of ['x','y','w','h']) el.style.removeProperty('--btu-rail-' + name);
}
function state(el, value) {
    if (el.dataset.btuRailSource !== value) el.dataset.btuRailSource = value;
}
export function createFloatRail() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
    const items = Array.isArray(saved.items) ? saved.items.filter(x => typeof x?.sel === 'string' && typeof x.label === 'string' && CSS.supports('selector('+x.sel+')')) : [];
    const positions = saved.positions || {};
    let root, handle, panel, list, hint, observer, hostObserver, frame = 0;
    let open = false, picking = false, drag = null, device, pos;
    const bound = new Map(), slots = new Map();
    const persist = () => { try { localStorage.setItem(KEY,JSON.stringify({items,positions})); } catch {} };
    const hostHidden = () => ['st-shelf-open','st-ws-open','st-luker-cardapp'].some(c => document.body.classList.contains(c));
    function position() {
        const next = innerWidth <= 768 ? 'mobile' : 'desktop';
        if (device !== next) { device = next; pos = positions[device] || {side:'right',ratio:.42}; }
        const height = window.visualViewport?.height || innerHeight;
        const composer = document.querySelector('#form_sheld')?.getBoundingClientRect();
        const bottom = composer?.height && composer.top > 100 ? Math.min(height, composer.top) : height;
        const y = Math.max(8,Math.min(bottom - 60,Math.round(height * pos.ratio)));
        root.dataset.side = pos.side; root.style.top = y + 'px';
        panel.style.maxHeight = Math.max(100,bottom-16) + 'px';
        panel.style.top = Math.max(8-y,Math.min(0,bottom-y-panel.offsetHeight-8)) + 'px';
    }
    function schedule() {
        if (root && !frame) frame = requestAnimationFrame(() => { frame = 0; refresh(); });
    }
    function render() {
        slots.clear(); list.replaceChildren();
        items.forEach((item,i) => {
            const row = document.createElement('div'); row.className = 'btu-rail-row'; row.dataset.index = i;
            const slot = document.createElement('span'); slot.className = 'btu-rail-slot'; slot.textContent = '未加载';
            const controls = document.createElement('div'); controls.className = 'btu-rail-controls';
            const name = document.createElement('input'); name.type = 'text'; name.maxLength = 40; name.value = item.label;
            name.setAttribute('aria-label','名称');
            name.addEventListener('change',() => { item.label = name.value.trim() || item.label; name.value = item.label; persist(); });
            const actions = document.createElement('div');
            const up = button('↑','up','向上移动'), down = button('↓','down','向下移动');
            up.disabled = i === 0; down.disabled = i === items.length-1;
            actions.append(up,down,button('移出','remove','恢复原位'));
            controls.append(name,actions); row.append(slot,controls); list.append(row); slots.set(item.sel,slot);
        });
        schedule();
    }
    function sync() {
        for (const [sel,el] of bound) {
            if (!items.some(x => x.sel === sel) || !el.isConnected || find(sel) !== el) {
                release(el); bound.delete(sel);
            }
        }
        for (const {sel} of items) {
            if (bound.has(sel)) continue;
            const el = find(sel);
            if (el && allowed(el)) { bound.set(sel,el); state(el,'closed'); }
        }
    }
    function refresh() {
        if (!root) return;
        const hidden = hostHidden();
        if (hidden) { open = picking = false; root.removeAttribute('data-picking'); }
        root.hidden = hidden; panel.hidden = !open; handle.setAttribute('aria-expanded',String(open));
        sync();
        if (!hidden) position();
        const bounds = list.getBoundingClientRect();
        for (const [sel,el] of bound) {
            const slot = slots.get(sel);
            if (hidden || !open || picking || !slot) { state(el,'closed'); continue; }
            const r = slot.getBoundingClientRect();
            if (r.top < bounds.top-1 || r.bottom > bounds.bottom+1) { state(el,'closed'); continue; }
            if (el.dataset.btuRailSource !== 'open') {
                const src = el.getBoundingClientRect();
                if (!small(src)) { state(el,'closed'); slot.textContent = '暂不可用'; continue; }
                el.style.setProperty('--btu-rail-w',src.width+'px'); el.style.setProperty('--btu-rail-h',src.height+'px');
            }
            const w = parseFloat(el.style.getPropertyValue('--btu-rail-w')), h = parseFloat(el.style.getPropertyValue('--btu-rail-h'));
            el.style.setProperty('--btu-rail-x',(r.x+(r.width-w)/2)+'px'); el.style.setProperty('--btu-rail-y',(r.y+(r.height-h)/2)+'px');
            state(el,'open'); slot.textContent = '';
        }
        for (const [sel,slot] of slots) if (!bound.has(sel)) slot.textContent = '未加载';
    }
    function toggle(value) {
        open = value; if (!open) picking = false; root.toggleAttribute('data-picking',picking); refresh();
    }
    function intercept(event) {
        if (!root || root.hidden || !picking || root.contains(event.target)) return;
        event.preventDefault(); event.stopImmediatePropagation();
        if (event.type !== 'click') return;
        const hit = pick(event.target);
        if (!hit) { hint.textContent = '请选择有独立标识的小浮窗按钮'; return; }
        if (!items.some(x=>x.sel===hit.sel)) { items.push({sel:hit.sel,label:label(hit.el)}); persist(); render(); }
        picking = false; root.removeAttribute('data-picking'); toggle(true);
    }
    function outside(event) {
        if (root && !root.hidden && open && !picking && !root.contains(event.target) && !event.target.closest?.('[data-btu-rail-source="open"]')) toggle(false);
    }
    function sourceClick(event) {
        if (root && open && event.target.closest?.('[data-btu-rail-source="open"]')) {
            // Native handlers receive the real event before the rail closes.
            requestAnimationFrame(() => { if (root) toggle(false); });
        }
    }
    function keyboard(event) { if (root && event.key === 'Escape' && (open || picking)) toggle(false); }
    function mount() {
        if (root) return;
        root = document.createElement('aside'); root.id = 'st-float-rail'; root.className = 'st-shell-root';
        handle = button('⋮','toggle','扩展侧边收纳'); handle.className = 'btu-rail-handle';
        panel = document.createElement('section'); panel.className = 'btu-rail-panel'; panel.hidden = true;
        const head = document.createElement('header'); head.className = 'btu-rail-head';
        const title = document.createElement('strong'); title.textContent = '悬浮按钮';
        head.append(title,button('＋','pick','拾取悬浮按钮'),button('×','close','收起'));
        list = document.createElement('div'); list.className = 'btu-rail-list';
        hint = document.createElement('div'); hint.className = 'btu-rail-hint'; hint.textContent = '点选要收纳的小浮窗按钮';
        panel.append(head,list); root.append(handle,panel,hint); document.body.append(root);
        root.addEventListener('click',event => {
            const action = event.target.closest('button')?.dataset.action;
            if (action === 'toggle' && !drag?.moved) toggle(!open && !picking);
            if (action === 'pick') { picking = true; open = false; root.setAttribute('data-picking',''); refresh(); }
            if (action === 'close') toggle(false);
            const i = Number(event.target.closest('[data-index]')?.dataset.index);
            if (!Number.isInteger(i)) return;
            if (action === 'remove') {
                const [item] = items.splice(i,1);
                const el = bound.get(item.sel); if (el) release(el); bound.delete(item.sel);
            } else if (action === 'up' || action === 'down') {
                const j = i+(action==='up'?-1:1);
                if (j<0 || j>=items.length) return;
                [items[i],items[j]]=[items[j],items[i]];
            } else return;
            persist(); render();
        });
        handle.addEventListener('pointerdown',event => {
            if (event.button!==0) return;
            drag={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false}; handle.setPointerCapture(event.pointerId);
        });
        handle.addEventListener('pointermove',event => {
            if (!drag || drag.id!==event.pointerId) return;
            if (!drag.moved && Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<8) return;
            drag.moved=true; pos={side:event.clientX<innerWidth/2?'left':'right',ratio:Math.max(.05,Math.min(.9,event.clientY/(window.visualViewport?.height||innerHeight)))};
            positions[device]=pos; position(); schedule();
        });
        const end=event=>{ if (!drag||drag.id!==event.pointerId)return; if(drag.moved)persist(); setTimeout(()=>{drag=null;},0); };
        handle.addEventListener('pointerup',end); handle.addEventListener('pointercancel',end);
        list.addEventListener('scroll',schedule,{passive:true});
        for(const type of ['pointerdown','pointerup','mousedown','mouseup','click'])document.addEventListener(type,intercept,true);
        document.addEventListener('pointerdown',outside,true); document.addEventListener('click',sourceClick,true);
        document.addEventListener('keydown',keyboard); window.addEventListener('resize',schedule);
        window.visualViewport?.addEventListener('resize',schedule);
        observer=new MutationObserver(records=>{
            if(records.some(r=>r.type==='attributes'||(!root.contains(r.target)&&!r.target.closest?.('#chat') &&
                [...r.addedNodes,...r.removedNodes].some(node=>node instanceof HTMLElement &&
                    (node.id==='card-app-container'||items.some(({sel})=>node.matches(sel)||node.querySelector(sel)))))))schedule();
        });
        observer.observe(document.body,{childList:true,subtree:true});
        hostObserver = new MutationObserver(schedule);
        hostObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
        render(); refresh();
    }
    function unmount() {
        if(!root)return;
        observer?.disconnect(); observer=null; hostObserver?.disconnect(); hostObserver=null;
        if(frame)cancelAnimationFrame(frame); frame=0;
        for(const type of ['pointerdown','pointerup','mousedown','mouseup','click'])document.removeEventListener(type,intercept,true);
        document.removeEventListener('pointerdown',outside,true); document.removeEventListener('click',sourceClick,true);
        document.removeEventListener('keydown',keyboard); window.removeEventListener('resize',schedule);
        window.visualViewport?.removeEventListener('resize',schedule);
        for(const el of bound.values())release(el);
        bound.clear(); root.remove(); root=null; open=picking=false;
    }
    return {mount,unmount,refresh:schedule};
}
