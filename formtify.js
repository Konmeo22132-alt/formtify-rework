// ==UserScript==
// @name         Formify Pro
// @version      15.1.0
// @description  AI-powered Google Forms solver
// @author       rohitaryal
// @license      MIT
// @grant        GM_addStyle
// @namespace    https://docs.google.com/
// @match        https://docs.google.com/forms/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=docs.google.com
// ==/UserScript==

GM_addStyle(`
*{margin:0;padding:0;box-sizing:border-box}
.fp-wrap{position:fixed;top:20px;right:20px;width:440px;max-height:90vh;background:#fff;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.3);z-index:999999;display:none;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}
.fp-wrap.on{display:flex}
.fp-head{background:linear-gradient(135deg,#667eea,#764ba2);padding:18px 20px;cursor:move;user-select:none;display:flex;align-items:center;justify-content:space-between}
.fp-head-title{color:#fff;font-size:18px;font-weight:700;display:flex;align-items:center;gap:10px}
.fp-head-icon{width:28px;height:28px;background:rgba(255,255,255,.2);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px}
.fp-close{background:rgba(255,255,255,.2);border:none;color:#fff;width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center}
.fp-close:hover{background:rgba(255,255,255,.35)}
.fp-body{flex:1;overflow-y:auto;padding:20px}
.fp-body::-webkit-scrollbar{width:6px}
.fp-body::-webkit-scrollbar-thumb{background:#667eea;border-radius:3px}
.fp-group{margin-bottom:20px}
.fp-label{display:block;font-size:11px;font-weight:700;color:#6b7280;margin-bottom:6px;text-transform:uppercase;letter-spacing:.6px}
.fp-input,.fp-select{width:100%;padding:10px 14px;border:2px solid #e5e7eb;border-radius:10px;font-size:14px;transition:border .2s;background:#fff;outline:none}
.fp-input:focus,.fp-select:focus{border-color:#667eea;box-shadow:0 0 0 3px rgba(102,126,234,.1)}
.fp-textarea{width:100%;min-height:130px;padding:10px 14px;border:2px solid #e5e7eb;border-radius:10px;font-size:12px;font-family:'Courier New',monospace;resize:vertical;background:#f9fafb;outline:none;transition:border .2s}
.fp-textarea:focus{border-color:#667eea;background:#fff}
.fp-textarea[readonly]{background:#f3f4f6;cursor:not-allowed}
.fp-btn{width:100%;padding:11px;border:none;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:all .25s;margin-top:8px}
.fp-btn-blue{background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;box-shadow:0 4px 12px rgba(102,126,234,.3)}
.fp-btn-blue:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(102,126,234,.4)}
.fp-btn-green{background:linear-gradient(135deg,#10b981,#059669);color:#fff;box-shadow:0 4px 12px rgba(16,185,129,.3)}
.fp-btn-green:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(16,185,129,.4)}
.fp-btn:disabled{opacity:.5;cursor:not-allowed;transform:none!important}
.fp-status{padding:10px 14px;border-radius:10px;font-size:13px;margin-bottom:12px;display:none;align-items:center;gap:8px}
.fp-status.on{display:flex}
.fp-status.s{background:#d1fae5;color:#065f46;border-left:4px solid #10b981}
.fp-status.e{background:#fee2e2;color:#991b1b;border-left:4px solid #ef4444}
.fp-status.i{background:#dbeafe;color:#1e40af;border-left:4px solid #3b82f6}
.fp-status.w{background:#fef3c7;color:#92400e;border-left:4px solid #f59e0b}
.fp-badge{background:#ede9fe;color:#5b21b6;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:700;text-align:center;margin-bottom:10px}
.fp-divider{height:1px;background:linear-gradient(90deg,transparent,#e5e7eb,transparent);margin:18px 0}
.fp-section{font-size:14px;font-weight:700;color:#111827;margin-bottom:14px;display:flex;align-items:center;gap:8px}
.fp-spin{border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;width:14px;height:14px;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
`);

const store = {
    get: k => { try { return JSON.parse(localStorage.getItem('fp') || '{}')[k] ?? null } catch { return null } },
    set: (k, v) => { try { const s = JSON.parse(localStorage.getItem('fp') || '{}'); s[k] = v; localStorage.setItem('fp', JSON.stringify(s)) } catch {} }
};

const norm = t => t ? t.toString().replace(/\u00A0/g, ' ').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase() : '';

const safeClick = el => {
    if (!el) return false;
    try {
        ['mousedown', 'mouseup', 'click'].forEach(ev =>
            el.dispatchEvent(new MouseEvent(ev, { bubbles: true, cancelable: true, view: window }))
        );
        return true;
    } catch { return false }
};

const parseQuestions = () => {
    const qs = [];
    let idx = 0;

    document.querySelectorAll('.Qr7Oae[role="listitem"]').forEach(c => {
        const heading = c.querySelector('[role="heading"]');
        if (!heading) return;
        const text = heading.textContent.trim();

        const allGroups = c.querySelectorAll('div[role="radiogroup"]');

        if (allGroups.length > 1) {
            const cols = [];
            allGroups[0].querySelectorAll('div[role="radio"]').forEach(r => {
                const parts = (r.getAttribute('aria-label') || '').split(',');
                if (parts.length >= 2) { const col = parts[1].trim(); if (col && !cols.includes(col)) cols.push(col); }
            });
            allGroups.forEach(group => {
                const fr = group.querySelector('div[role="radio"]');
                if (!fr) return;
                const parts = (fr.getAttribute('aria-label') || '').split(',');
                const row = parts[0]?.trim();
                if (row && !qs.find(q => q.gridRow === row && q.originalQ === text)) {
                    qs.push({ id: idx++, question: `${text} → ${row}`, type: 'grid_row', options: cols, gridRow: row, originalQ: text });
                }
            });
            return;
        }

        const radioGroup = c.querySelector('div[role="radiogroup"]');
        const checkboxes = c.querySelectorAll('div[role="checkbox"]');
        const textInput = c.querySelector('input[type="text"]');
        const textArea = c.querySelector('textarea');

        if (radioGroup) {
            const opts = [];
            radioGroup.querySelectorAll('div[role="radio"]').forEach(r => {
                const v = r.getAttribute('data-value') || r.getAttribute('aria-label') || '';
                if (v) opts.push(v);
            });
            qs.push({ id: idx++, question: text, type: 'radio', options: opts });
        } else if (checkboxes.length > 0) {
            const opts = [];
            checkboxes.forEach(cb => { const v = cb.getAttribute('data-value') || cb.getAttribute('aria-label') || ''; if (v) opts.push(v); });
            qs.push({ id: idx++, question: text, type: 'checkbox', options: opts });
        } else if (textInput || textArea) {
            qs.push({ id: idx++, question: text, type: 'text', options: [] });
        }
    });

    document.querySelectorAll('div.E2qMtb').forEach(block => {
        block.querySelectorAll('div[role="radiogroup"]').forEach(group => {
            const qText = group.getAttribute('aria-label') || '';
            if (!qText) return;

            const realRadios = [...group.querySelectorAll('div[role="radio"]')]
                .filter(r => r.getAttribute('data-value') && !r.hasAttribute('aria-disabled'));
            if (realRadios.length === 0) return;

            const opts = [...new Set(realRadios.map(r => r.getAttribute('data-value').trim()).filter(Boolean))];
            qs.push({ id: idx++, question: qText, type: 'column_grid', options: opts, _aria: qText });
        });
    });

    return qs;
};

const buildPrompt = questions => {
    const lines = questions.map(q => {
        const t = { radio: 'r', checkbox: 'cb', text: 'tx', column_grid: 'cg', grid_row: 'gr' }[q.type] || 'tx';
        const opts = q.options?.length ? `[${q.options.join('/')}]` : '';
        return `${q.id}|${t}|${q.question}${opts ? '|' + opts : ''}`;
    }).join('\n');

    const system = `Google Forms expert solver. Language: match questions.
Output: ONLY compact JSON array. No markdown. No explanation.
Schema: [{"i":0,"a":"..."},...]
Types:
- r (radio): string, EXACT match from options
- cg (column grid): string, EXACT match from options
- gr (grid row): string, EXACT match from options
- cb (checkbox): array of strings, EXACT match from options
- tx (text): concise factual string
Rules:
- Answer EVERY id, output must have exactly ${questions.length} objects
- Use knowledge to pick correct answer, not random
- For true/false (Đúng/Sai or similar): reason carefully before picking
- For ordered steps: pick the most logical/correct option
- NEVER leave answer empty or null`;

    const user = `Answer all ${questions.length} questions below.\nFormat: id|type|question|[options]\n\n${lines}\n\nJSON:`;

    return { system, user };
};

const callGroq = async questions => {
    const apiKey = store.get('apiKey');
    const model = store.get('model') || 'llama-3.3-70b-versatile';
    if (!apiKey) throw new Error('API key required');

    const { system, user } = buildPrompt(questions);

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
            model,
            messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
            temperature: 0.1,
            max_tokens: 4000
        })
    });

    if (!res.ok) throw new Error(`Groq ${res.status}: ${await res.text()}`);
    return res.json().then(d => d.choices[0].message.content);
};

const parseResponse = (raw, expected) => {
    let s = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
    const a = s.indexOf('['), b = s.lastIndexOf(']');
    if (a === -1 || b === -1) throw new Error('No JSON array in response');
    s = s.slice(a, b + 1);

    let parsed;
    try { parsed = JSON.parse(s); }
    catch {
        s = s.replace(/,(\s*[}\]])/g, '$1').replace(/'/g, '"').replace(/\s+/g, ' ');
        parsed = JSON.parse(s);
    }

    if (!Array.isArray(parsed)) throw new Error('Response not an array');

    parsed = parsed.map(x => ({ id: x.id ?? x.i, answer: x.answer ?? x.a }));

    if (parsed.length !== expected) console.warn(`[FP] Expected ${expected}, got ${parsed.length}`);

    parsed.forEach((x, i) => {
        if (x.id === undefined || x.answer === undefined) throw new Error(`Bad object at ${i}`);
    });

    return parsed;
};

const autoFill = (questions, answers) => {
    let filled = 0;
    const map = Object.fromEntries(answers.map(a => [a.id, a.answer]));

    questions.forEach(q => {
        const answer = map[q.id];
        if (answer === undefined || answer === null || answer === '') return;

        if (q.type === 'column_grid') {
            let group = null;
            const aria = q._aria || q.question;

            document.querySelectorAll('div.E2qMtb div[role="radiogroup"]').forEach(g => {
                if (group) return;
                if (g.getAttribute('aria-label') !== aria) return;
                const hasReal = g.querySelector('div[role="radio"]:not([aria-disabled])');
                if (hasReal) group = g;
            });

            if (!group) return;

            const normAns = norm(answer);
            for (const radio of group.querySelectorAll('div[role="radio"]:not([aria-disabled])')) {
                if (norm(radio.getAttribute('data-value')) === normAns) {
                    if (radio.getAttribute('aria-checked') !== 'true') safeClick(radio) && filled++;
                    break;
                }
            }
            return;
        }

        const containers = document.querySelectorAll('.Qr7Oae[role="listitem"]');
        let target = null;
        const nq = norm(q.type === 'grid_row' ? q.originalQ : q.question);

        for (const c of containers) {
            const h = c.querySelector('[role="heading"]');
            if (h && norm(h.textContent).includes(nq)) { target = c; break; }
        }
        if (!target) return;

        if (q.type === 'text') {
            const inp = target.querySelector('input[type="text"],textarea');
            if (inp) {
                inp.value = answer;
                inp.dispatchEvent(new Event('input', { bubbles: true }));
                inp.dispatchEvent(new Event('change', { bubbles: true }));
                filled++;
            }
        } else if (q.type === 'radio') {
            const na = norm(answer);
            for (const r of target.querySelectorAll('div[role="radio"]')) {
                const dv = norm(r.getAttribute('data-value') || '');
                const al = norm(r.getAttribute('aria-label') || '');
                if (dv === na || al === na || al.endsWith(na)) {
                    if (r.getAttribute('aria-checked') !== 'true' && safeClick(r)) filled++;
                    break;
                }
            }
        } else if (q.type === 'grid_row') {
            const na = norm(answer);
            const nr = norm(q.gridRow);
            for (const r of target.querySelectorAll('div[role="radio"]')) {
                const al = norm(r.getAttribute('aria-label') || '');
                const dv = norm(r.getAttribute('data-value') || '');
                if (al.includes(nr) && (al.includes(na) || dv === na)) {
                    if (r.getAttribute('aria-checked') !== 'true' && safeClick(r)) filled++;
                    break;
                }
            }
        } else if (q.type === 'checkbox') {
            const arr = Array.isArray(answer) ? answer : [answer];
            arr.forEach(ans => {
                const na = norm(ans);
                for (const cb of target.querySelectorAll('div[role="checkbox"]')) {
                    const dv = norm(cb.getAttribute('data-value') || '');
                    const al = norm(cb.getAttribute('aria-label') || '');
                    if (dv === na || al === na || al.endsWith(na)) {
                        if (cb.getAttribute('aria-checked') !== 'true' && safeClick(cb)) filled++;
                        break;
                    }
                }
            });
        }
    });

    return filled;
};

const mk = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
};

const buildUI = () => {
    const wrap = mk('div', 'fp-wrap');

    const head = mk('div', 'fp-head');
    const headTitle = mk('div', 'fp-head-title');
    headTitle.appendChild(mk('div', 'fp-head-icon', '🤖'));
    headTitle.appendChild(mk('span', '', 'Formify Pro'));
    const closeBtn = mk('button', 'fp-close', '×');
    head.appendChild(headTitle);
    head.appendChild(closeBtn);

    const body = mk('div', 'fp-body');

    const apiGroup = mk('div', 'fp-group');
    apiGroup.appendChild(mk('div', 'fp-section', '🔑 API'));
    apiGroup.appendChild(mk('label', 'fp-label', 'Groq API Key'));
    const keyInput = mk('input', 'fp-input');
    keyInput.type = 'password'; keyInput.id = 'fp-key'; keyInput.placeholder = 'gsk_...';
    keyInput.value = store.get('apiKey') || '';
    apiGroup.appendChild(keyInput);
    apiGroup.appendChild(mk('br'));
    apiGroup.appendChild(mk('label', 'fp-label', 'Model'));
    const modelSel = mk('select', 'fp-select'); modelSel.id = 'fp-model';
    [['llama-3.3-70b-versatile', 'Llama 3.3 70B'], ['llama-3.1-70b-versatile', 'Llama 3.1 70B'], ['mixtral-8x7b-32768', 'Mixtral 8x7B']].forEach(([v, t]) => {
        const o = mk('option', '', t); o.value = v; modelSel.appendChild(o);
    });
    modelSel.value = store.get('model') || 'llama-3.3-70b-versatile';
    apiGroup.appendChild(modelSel);
    body.appendChild(apiGroup);
    body.appendChild(mk('div', 'fp-divider'));

    const qGroup = mk('div', 'fp-group');
    qGroup.appendChild(mk('div', 'fp-section', '📋 Questions'));
    const badge = mk('div', 'fp-badge', 'Not extracted'); badge.id = 'fp-badge';
    qGroup.appendChild(badge);
    const qArea = mk('textarea', 'fp-textarea'); qArea.id = 'fp-q'; qArea.placeholder = 'Click Extract...'; qArea.readOnly = true;
    qGroup.appendChild(qArea);
    const extractBtn = mk('button', 'fp-btn fp-btn-blue'); extractBtn.id = 'fp-extract';
    extractBtn.innerHTML = '📤 Extract';
    qGroup.appendChild(extractBtn);
    body.appendChild(qGroup);
    body.appendChild(mk('div', 'fp-divider'));

    const genGroup = mk('div', 'fp-group');
    genGroup.appendChild(mk('div', 'fp-section', '🤖 Generate'));
    const status = mk('div', 'fp-status'); status.id = 'fp-status';
    genGroup.appendChild(status);
    const genBtn = mk('button', 'fp-btn fp-btn-blue'); genBtn.id = 'fp-gen';
    genBtn.innerHTML = '✨ Generate Answers';
    genGroup.appendChild(genBtn);
    body.appendChild(genGroup);
    body.appendChild(mk('div', 'fp-divider'));

    const fillGroup = mk('div', 'fp-group');
    fillGroup.appendChild(mk('div', 'fp-section', '✅ Fill'));
    const aArea = mk('textarea', 'fp-textarea'); aArea.id = 'fp-a'; aArea.placeholder = 'Answers JSON...';
    fillGroup.appendChild(aArea);
    const fillBtn = mk('button', 'fp-btn fp-btn-green'); fillBtn.id = 'fp-fill';
    fillBtn.innerHTML = '🚀 Fill Form';
    fillGroup.appendChild(fillBtn);
    body.appendChild(fillGroup);

    wrap.appendChild(head);
    wrap.appendChild(body);
    document.body.appendChild(wrap);
};

const showStatus = (msg, type) => {
    const el = document.getElementById('fp-status');
    el.className = `fp-status on ${type}`;
    el.textContent = msg;
    if (type === 's') setTimeout(() => { el.className = 'fp-status'; el.textContent = ''; }, 4000);
};

let questions = [];

const bindEvents = () => {
    const wrap = document.querySelector('.fp-wrap');

    document.getElementById('fp-key').addEventListener('input', e => store.set('apiKey', e.target.value));
    document.getElementById('fp-model').addEventListener('change', e => store.set('model', e.target.value));
    document.querySelector('.fp-close').addEventListener('click', () => wrap.classList.remove('on'));

    document.getElementById('fp-extract').addEventListener('click', () => {
        try {
            questions = parseQuestions();
            document.getElementById('fp-badge').textContent = `${questions.length} questions found`;
            document.getElementById('fp-q').value = JSON.stringify(
                questions.map(({ _aria, ...rest }) => rest), null, 2
            );
            showStatus(`✓ ${questions.length} questions extracted`, 's');
        } catch (e) {
            showStatus('✗ ' + e.message, 'e');
        }
    });

    document.getElementById('fp-gen').addEventListener('click', async () => {
        if (!questions.length) return showStatus('⚠ Extract first', 'w');
        if (!store.get('apiKey')) return showStatus('⚠ Enter API key', 'w');

        const btn = document.getElementById('fp-gen');
        btn.disabled = true;
        btn.innerHTML = '<div class="fp-spin"></div> Generating...';
        showStatus('⏳ Thinking...', 'i');

        try {
            const raw = await callGroq(questions);
            const answers = parseResponse(raw, questions.length);
            document.getElementById('fp-a').value = JSON.stringify(answers, null, 2);
            showStatus(`✓ ${answers.length} answers ready`, 's');
        } catch (e) {
            showStatus('✗ ' + e.message, 'e');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '✨ Generate Answers';
        }
    });

    document.getElementById('fp-fill').addEventListener('click', () => {
        const raw = document.getElementById('fp-a').value;
        if (!raw) return showStatus('⚠ No answers', 'w');
        try {
            const answers = JSON.parse(raw);
            const filled = autoFill(questions, answers);
            const total = questions.length;
            const missed = total - filled;
            showStatus(
                missed === 0 ? `✓ All ${filled} filled` : `⚠ ${filled}/${total} filled — ${missed} missed`,
                missed === 0 ? 's' : 'w'
            );
        } catch (e) {
            showStatus('✗ ' + e.message, 'e');
        }
    });

    let dragging = false, ox, oy;
    document.querySelector('.fp-head').addEventListener('mousedown', e => {
        dragging = true;
        ox = e.clientX - wrap.offsetLeft;
        oy = e.clientY - wrap.offsetTop;
    });
    document.addEventListener('mousemove', e => {
        if (!dragging) return;
        e.preventDefault();
        wrap.style.left = Math.max(0, Math.min(e.clientX - ox, innerWidth - wrap.offsetWidth)) + 'px';
        wrap.style.top = Math.max(0, Math.min(e.clientY - oy, innerHeight - wrap.offsetHeight)) + 'px';
        wrap.style.right = 'auto';
    });
    document.addEventListener('mouseup', () => { dragging = false; });

    document.addEventListener('keydown', e => {
        if (e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); wrap.classList.toggle('on'); }
        if (e.key === 'Escape' && wrap.classList.contains('on')) wrap.classList.remove('on');
    });
};

(function init() {
    buildUI();
    bindEvents();
    setTimeout(() => {
        if (!store.get('apiKey')) {
            document.querySelector('.fp-wrap').classList.add('on');
            showStatus('👋 Enter your Groq API key', 'i');
        }
    }, 800);
})();
