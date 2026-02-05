// ==UserScript==
// @name         Formify Pro Fixed
// @version      13.0.0
// @description  AI-powered Google Forms solver - COMPLETELY FIXED
// @author       rohitaryal (completely remade)
// @license      MIT
// @grant        GM_addElement
// @grant        GM_addStyle
// @grant        unsafeWindow
// @namespace    https://docs.google.com/
// @match        https://docs.google.com/forms/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=docs.google.com
// ==/UserScript==

const css = `
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.formify-container {
    position: fixed;
    top: 20px;
    right: 20px;
    width: 450px;
    max-height: 90vh;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    z-index: 999999;
    display: none;
    flex-direction: column;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
}

.formify-container.active {
    display: flex;
}

.formify-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;
    cursor: move;
    user-select: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.formify-title {
    color: white;
    font-size: 20px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 10px;
}

.formify-logo {
    width: 28px;
    height: 28px;
    background: rgba(255,255,255,0.2);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
}

.formify-close {
    background: rgba(255,255,255,0.2);
    border: none;
    color: white;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
}

.formify-close:hover {
    background: rgba(255,255,255,0.3);
}

.formify-body {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
}

.formify-body::-webkit-scrollbar {
    width: 8px;
}

.formify-body::-webkit-scrollbar-track {
    background: #f1f1f1;
}

.formify-body::-webkit-scrollbar-thumb {
    background: #667eea;
    border-radius: 4px;
}

.form-group {
    margin-bottom: 24px;
}

.form-label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.form-input,
.form-select {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    font-size: 14px;
    transition: all 0.2s;
    background: white;
}

.form-input:focus,
.form-select:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-textarea {
    width: 100%;
    min-height: 140px;
    padding: 12px 16px;
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    font-size: 13px;
    font-family: 'Courier New', monospace;
    resize: vertical;
    transition: all 0.2s;
    background: #f9fafb;
}

.form-textarea:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    background: white;
}

.form-textarea[readonly] {
    background: #f3f4f6;
    cursor: not-allowed;
}

.btn {
    width: 100%;
    padding: 12px 20px;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.btn-success {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.btn-success:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
}

.btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
}

.status-message {
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 13px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    animation: slideIn 0.3s ease;
}

@keyframes slideIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}

.status-success {
    background: #d1fae5;
    color: #065f46;
    border-left: 4px solid #10b981;
}

.status-error {
    background: #fee2e2;
    color: #991b1b;
    border-left: 4px solid #ef4444;
}

.status-info {
    background: #dbeafe;
    color: #1e40af;
    border-left: 4px solid #3b82f6;
}

.status-warning {
    background: #fef3c7;
    color: #92400e;
    border-left: 4px solid #f59e0b;
}

.divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, #e5e7eb, transparent);
    margin: 24px 0;
}

.section-title {
    font-size: 16px;
    font-weight: 700;
    color: #111827;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.spinner {
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: white;
    border-radius: 50%;
    width: 16px;
    height: 16px;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.page-info {
    background: #ede9fe;
    color: #5b21b6;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 12px;
}
`;

const log = (msg, data) => console.log(`[Formify] ${msg}`, data || '');

const getItem = (key) => {
    try {
        const storage = JSON.parse(localStorage.getItem("formify") || "{}");
        return storage[key] || null;
    } catch (e) { return null; }
};

const setItem = (key, value) => {
    try {
        const storage = JSON.parse(localStorage.getItem("formify") || "{}");
        storage[key] = value;
        localStorage.setItem("formify", JSON.stringify(storage));
    } catch (e) {}
};

// ============ FORM PARSER - COMPLETE REMAKE ============
const parseQuestions = () => {
    const containers = document.querySelectorAll('.Qr7Oae[role="listitem"]');
    const questions = [];
    let qIndex = 0;

    containers.forEach(container => {
        const heading = container.querySelector('[role="heading"]');
        if (!heading) return;

        const questionText = heading.textContent.trim();
        
        // Detect question type
        const radioGroup = container.querySelector('div[role="radiogroup"]');
        const checkboxes = container.querySelectorAll('div[role="checkbox"]');
        const textInput = container.querySelector('input[type="text"]');
        const textArea = container.querySelector('textarea');

        let type = 'unknown';
        let options = [];

        if (radioGroup) {
            type = 'radio';
            const radios = radioGroup.querySelectorAll('div[role="radio"]');
            radios.forEach(radio => {
                const label = radio.getAttribute('aria-label') || radio.getAttribute('data-value') || '';
                if (label) options.push(label);
            });
        } else if (checkboxes.length > 0) {
            type = 'checkbox';
            checkboxes.forEach(cb => {
                const label = cb.getAttribute('aria-label') || cb.getAttribute('data-value') || '';
                if (label) options.push(label);
            });
        } else if (textInput) {
            type = 'text';
        } else if (textArea) {
            type = 'textarea';
        }

        // Check if it's a grid by looking for multiple radio groups
        const allRadioGroups = container.querySelectorAll('div[role="radiogroup"]');
        if (allRadioGroups.length > 1) {
            type = 'grid';
            
            // Parse grid structure
            const rows = [];
            allRadioGroups.forEach(group => {
                const firstRadio = group.querySelector('div[role="radio"]');
                if (firstRadio) {
                    const ariaLabel = firstRadio.getAttribute('aria-label') || '';
                    // Extract row name from aria-label (format: "row, column")
                    const parts = ariaLabel.split(',');
                    if (parts.length >= 2) {
                        const rowName = parts[0].trim();
                        if (rowName && !rows.includes(rowName)) {
                            rows.push(rowName);
                        }
                    }
                }
            });

            // Get column options from first radio group
            const firstGroup = allRadioGroups[0];
            const radios = firstGroup.querySelectorAll('div[role="radio"]');
            const cols = [];
            radios.forEach(radio => {
                const ariaLabel = radio.getAttribute('aria-label') || '';
                const parts = ariaLabel.split(',');
                if (parts.length >= 2) {
                    const colName = parts[1].trim();
                    if (colName && !cols.includes(colName)) {
                        cols.push(colName);
                    }
                }
            });

            // Create separate question for each row
            rows.forEach(row => {
                questions.push({
                    id: qIndex++,
                    question: `${questionText} [${row}]`,
                    type: 'grid_row',
                    options: cols,
                    gridRow: row,
                    originalQuestion: questionText
                });
            });
            
            return; // Skip adding the main question
        }

        questions.push({
            id: qIndex++,
            question: questionText,
            type: type,
            options: options
        });
    });

    return questions;
};

// ============ GROQ API - COMPLETELY REMADE PROMPT ============
const callGroqAPI = async (questions) => {
    const apiKey = getItem("apiKey");
    const model = getItem("model") || "llama-3.3-70b-versatile";

    if (!apiKey) throw new Error("API key required");

    // CRITICAL: NEW STRICT PROMPT FORMAT
    const systemPrompt = `You are a Google Forms answering assistant.

CRITICAL RULES:
1. You MUST return a JSON array with EXACTLY ${questions.length} objects
2. Each object MUST have "id" and "answer" fields
3. Format: [{"id": 0, "answer": "..."}, {"id": 1, "answer": "..."}, ...]
4. For checkboxes/multi-select: answer is ARRAY of strings: ["option1", "option2"]
5. For radio/single choice: answer is STRING: "option1"
6. For text fields: answer is STRING with your response
7. For grid rows: answer is STRING with column name
8. Match option text EXACTLY as provided
9. NO markdown, NO explanations, ONLY the JSON array`;

    const userPrompt = `Answer these ${questions.length} questions. Return JSON array with ${questions.length} objects.

Questions:
${questions.map(q => `ID ${q.id}: ${q.question}
Type: ${q.type}
${q.options.length > 0 ? `Options: ${q.options.join(' | ')}` : ''}`).join('\n\n')}

Return JSON array with ${questions.length} answer objects:`;

    log("API Call", { questions: questions.length, estimatedTokens: userPrompt.length / 4 });

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            temperature: 0.1,
            max_tokens: 4000
        })
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`API Error ${response.status}: ${error}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    log("API Response Raw", content);

    return content;
};

// ============ JSON PARSER - COMPLETELY REMADE ============
const parseAIResponse = (rawResponse, expectedCount) => {
    // Clean response
    let cleaned = rawResponse
        .replace(/```json/gi, '')
        .replace(/```/g, '')
        .trim();

    // Find JSON array
    const arrayStart = cleaned.indexOf('[');
    const arrayEnd = cleaned.lastIndexOf(']');

    if (arrayStart === -1 || arrayEnd === -1) {
        throw new Error("No JSON array found in response");
    }

    cleaned = cleaned.substring(arrayStart, arrayEnd + 1);

    log("Cleaned JSON", cleaned);

    let parsed;
    try {
        parsed = JSON.parse(cleaned);
    } catch (e) {
        // Try fixing common issues
        cleaned = cleaned
            .replace(/,(\s*[}\]])/g, '$1')  // Remove trailing commas
            .replace(/'/g, '"')              // Replace single quotes
            .replace(/\n/g, ' ')             // Remove newlines
            .replace(/\r/g, '')              // Remove carriage returns
            .replace(/\t/g, ' ');            // Replace tabs
        
        parsed = JSON.parse(cleaned);
    }

    if (!Array.isArray(parsed)) {
        throw new Error("Response is not an array");
    }

    // CRITICAL VALIDATION
    if (parsed.length !== expectedCount) {
        log("Warning", `Expected ${expectedCount} answers, got ${parsed.length}`);
    }

    // Validate structure
    parsed.forEach((item, idx) => {
        if (typeof item.id === 'undefined' || typeof item.answer === 'undefined') {
            throw new Error(`Invalid answer object at index ${idx}: ${JSON.stringify(item)}`);
        }
    });

    log("Parsed Answers", parsed);
    return parsed;
};

// ============ AUTO-FILL - COMPLETELY REMADE ============
const normalize = (text) => {
    if (!text) return '';
    return text.toString()
        .replace(/\u00A0/g, ' ')
        .replace(/[\r\n\t]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
};

const safeClick = (element) => {
    if (!element) return false;
    
    try {
        element.click();
        
        const events = ['mousedown', 'mouseup', 'click'];
        events.forEach(eventType => {
            try {
                const evt = new MouseEvent(eventType, {
                    bubbles: true,
                    cancelable: true,
                    view: window
                });
                element.dispatchEvent(evt);
            } catch (e) {}
        });
        
        return true;
    } catch (e) {
        return false;
    }
};

const autoFill = (questions, answers) => {
    let filled = 0;
    const containers = document.querySelectorAll('.Qr7Oae[role="listitem"]');

    log("Auto-fill starting", { questions: questions.length, answers: answers.length });

    // Create answer map by ID
    const answerMap = {};
    answers.forEach(a => {
        answerMap[a.id] = a.answer;
    });

    questions.forEach(q => {
        const answer = answerMap[q.id];
        if (!answer) {
            log("No answer for question", q.id);
            return;
        }

        const normQuestion = normalize(q.question);
        
        // Find matching container
        let targetContainer = null;
        for (const container of containers) {
            const heading = container.querySelector('[role="heading"]');
            if (heading && normalize(heading.textContent).includes(normQuestion)) {
                targetContainer = container;
                break;
            }
        }

        if (!targetContainer) {
            log("Container not found", q.question);
            return;
        }

        // Handle different question types
        if (q.type === 'text' || q.type === 'textarea') {
            const input = targetContainer.querySelector('input[type="text"], textarea');
            if (input) {
                input.value = answer;
                input.dispatchEvent(new Event('input', { bubbles: true }));
                input.dispatchEvent(new Event('change', { bubbles: true }));
                filled++;
                log("Filled text", { question: q.question, answer });
            }
        } else if (q.type === 'radio' || q.type === 'grid_row') {
            const normAnswer = normalize(answer);
            const radios = targetContainer.querySelectorAll('div[role="radio"]');
            
            for (const radio of radios) {
                const aria = normalize(radio.getAttribute('aria-label') || '');
                const dataVal = normalize(radio.getAttribute('data-value') || '');
                
                let match = false;
                
                if (q.type === 'grid_row') {
                    // Grid: check if aria contains both row and column
                    const normRow = normalize(q.gridRow);
                    if (aria.includes(normRow) && (aria.includes(normAnswer) || dataVal === normAnswer)) {
                        match = true;
                    }
                } else {
                    // Regular radio: exact match
                    if (aria === normAnswer || dataVal === normAnswer || aria.endsWith(normAnswer)) {
                        match = true;
                    }
                }
                
                if (match && radio.getAttribute('aria-checked') !== 'true') {
                    if (safeClick(radio)) {
                        filled++;
                        log("Clicked radio", { question: q.question, answer });
                    }
                    break;
                }
            }
        } else if (q.type === 'checkbox') {
            const answers = Array.isArray(answer) ? answer : [answer];
            const checkboxes = targetContainer.querySelectorAll('div[role="checkbox"]');
            
            answers.forEach(ans => {
                const normAns = normalize(ans);
                
                for (const checkbox of checkboxes) {
                    const aria = normalize(checkbox.getAttribute('aria-label') || '');
                    const dataVal = normalize(checkbox.getAttribute('data-value') || '');
                    
                    if (aria === normAns || dataVal === normAns || aria.endsWith(normAns)) {
                        if (checkbox.getAttribute('aria-checked') !== 'true') {
                            if (safeClick(checkbox)) {
                                filled++;
                                log("Clicked checkbox", { question: q.question, answer: ans });
                            }
                        }
                        break;
                    }
                }
            });
        }
    });

    log("Auto-fill complete", { filled });
    return filled;
};

const fillRemaining = () => {
    let count = 0;

    // Radio groups
    document.querySelectorAll('div[role="radiogroup"]').forEach(group => {
        if (!group.querySelector('[aria-checked="true"]')) {
            const first = group.querySelector('div[role="radio"]');
            if (first && safeClick(first)) count++;
        }
    });

    // Text inputs
    document.querySelectorAll('input[type="text"], textarea').forEach(input => {
        if (!input.value.trim()) {
            input.value = "N/A";
            input.dispatchEvent(new Event('input', { bubbles: true }));
            count++;
        }
    });

    return count;
};

// ============ UI SETUP ============
const createElement = (tag, className, content) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof content === 'string') el.textContent = content;
    else if (content) el.appendChild(content);
    return el;
};

const createTitle = (emoji, text) => {
    const title = createElement("div", "section-title");
    title.appendChild(createElement("span", "", emoji));
    title.appendChild(createElement("span", "", text));
    return title;
};

const createButton = (className, emoji, text, id) => {
    const btn = createElement("button", className);
    btn.id = id;
    btn.appendChild(createElement("span", "", emoji));
    btn.appendChild(createElement("span", "", text));
    return btn;
};

const ready = () => {
    const container = createElement("div", "formify-container");

    // Header
    const header = createElement("div", "formify-header");
    const title = createElement("div", "formify-title");
    title.appendChild(createElement("div", "formify-logo", "🤖"));
    title.appendChild(createElement("span", "", "Formify Pro"));
    const closeBtn = createElement("button", "formify-close", "×");
    header.appendChild(title);
    header.appendChild(closeBtn);

    // Body
    const body = createElement("div", "formify-body");

    // API Config
    const apiSection = createElement("div", "form-group");
    apiSection.appendChild(createTitle("🔑", "API Configuration"));
    
    apiSection.appendChild(createElement("label", "form-label", "Groq API Key"));
    const apiInput = document.createElement("input");
    apiInput.type = "password";
    apiInput.className = "form-input";
    apiInput.id = "apikey";
    apiInput.placeholder = "gsk_...";
    apiInput.value = getItem('apiKey') || '';
    apiSection.appendChild(apiInput);

    apiSection.appendChild(document.createElement("br"));
    
    apiSection.appendChild(createElement("label", "form-label", "Model"));
    const modelSelect = document.createElement("select");
    modelSelect.className = "form-select";
    modelSelect.id = "ai-model";
    [
        { value: "llama-3.3-70b-versatile", text: "Llama 3.3 70B" },
        { value: "llama-3.1-70b-versatile", text: "Llama 3.1 70B" },
        { value: "mixtral-8x7b-32768", text: "Mixtral 8x7B" }
    ].forEach(m => {
        const opt = createElement("option", "", m.text);
        opt.value = m.value;
        modelSelect.appendChild(opt);
    });
    modelSelect.value = getItem('model') || 'llama-3.3-70b-versatile';
    apiSection.appendChild(modelSelect);

    body.appendChild(apiSection);
    body.appendChild(createElement("div", "divider"));

    // Questions
    const qSection = createElement("div", "form-group");
    qSection.appendChild(createTitle("📋", "Questions"));
    
    const pageInfo = createElement("div", "page-info");
    pageInfo.id = "page-info";
    pageInfo.textContent = "Current Page";
    qSection.appendChild(pageInfo);

    const qTextarea = document.createElement("textarea");
    qTextarea.className = "form-textarea";
    qTextarea.id = "questions-json";
    qTextarea.placeholder = "Click Extract...";
    qTextarea.readOnly = true;
    qSection.appendChild(qTextarea);
    qSection.appendChild(document.createElement("br"));
    qSection.appendChild(createButton("btn btn-primary", "📤", "Extract", "extract-btn"));

    body.appendChild(qSection);
    body.appendChild(createElement("div", "divider"));

    // Generate
    const genSection = createElement("div", "form-group");
    genSection.appendChild(createTitle("🤖", "Generate"));
    
    const statusDiv = createElement("div", "");
    statusDiv.id = "status-message";
    genSection.appendChild(statusDiv);
    genSection.appendChild(createButton("btn btn-primary", "✨", "Generate", "generate-btn"));

    body.appendChild(genSection);
    body.appendChild(createElement("div", "divider"));

    // Fill
    const fillSection = createElement("div", "form-group");
    fillSection.appendChild(createTitle("✅", "Fill"));
    
    const aTextarea = document.createElement("textarea");
    aTextarea.className = "form-textarea";
    aTextarea.id = "answers-json";
    aTextarea.placeholder = "Paste answers...";
    fillSection.appendChild(aTextarea);
    fillSection.appendChild(document.createElement("br"));
    fillSection.appendChild(createButton("btn btn-success", "🚀", "Fill Form", "submit-btn"));

    body.appendChild(fillSection);

    container.appendChild(header);
    container.appendChild(body);
    document.body.appendChild(container);

    setupHandlers();
    setupDrag();
};

const setupDrag = () => {
    let isDragging = false, offsetX, offsetY;
    const container = document.querySelector('.formify-container');
    const header = document.querySelector('.formify-header');

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - container.offsetLeft;
        offsetY = e.clientY - container.offsetTop;
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;
        x = Math.max(0, Math.min(x, window.innerWidth - container.offsetWidth));
        y = Math.max(0, Math.min(y, window.innerHeight - container.offsetHeight));
        container.style.left = x + 'px';
        container.style.top = y + 'px';
        container.style.right = 'auto';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
};

const showStatus = (msg, type) => {
    const statusDiv = document.getElementById('status-message');
    statusDiv.className = 'status-message status-' + type;
    statusDiv.textContent = msg;
    if (type === 'success') {
        setTimeout(() => {
            statusDiv.textContent = '';
            statusDiv.className = '';
        }, 4000);
    }
};

let currentQuestions = [];

const setupHandlers = () => {
    const container = document.querySelector('.formify-container');
    
    document.getElementById('apikey').addEventListener('input', (e) => {
        setItem('apiKey', e.target.value);
    });

    document.getElementById('ai-model').addEventListener('change', (e) => {
        setItem('model', e.target.value);
    });

    document.querySelector('.formify-close').addEventListener('click', () => {
        container.classList.remove('active');
    });

    // Extract
    document.getElementById('extract-btn').addEventListener('click', () => {
        try {
            currentQuestions = parseQuestions();
            document.getElementById('questions-json').value = JSON.stringify(currentQuestions, null, 2);
            document.getElementById('page-info').textContent = `${currentQuestions.length} questions`;
            showStatus(`✓ Extracted ${currentQuestions.length} questions`, 'success');
            log("Extracted", currentQuestions);
        } catch (err) {
            showStatus('✗ ' + err.message, 'error');
            log("Extract error", err);
        }
    });

    // Generate
    document.getElementById('generate-btn').addEventListener('click', async () => {
        if (!currentQuestions.length) {
            showStatus('⚠ Extract first', 'warning');
            return;
        }

        if (!getItem('apiKey')) {
            showStatus('⚠ Enter API key', 'warning');
            return;
        }

        const btn = document.getElementById('generate-btn');
        btn.disabled = true;
        btn.textContent = '';
        btn.appendChild(createElement("div", "spinner"));
        btn.appendChild(createElement("span", "", "Generating..."));

        showStatus('⏳ AI thinking...', 'info');

        try {
            const rawResponse = await callGroqAPI(currentQuestions);
            const answers = parseAIResponse(rawResponse, currentQuestions.length);

            document.getElementById('answers-json').value = JSON.stringify(answers, null, 2);
            showStatus('✓ Generated!', 'success');

        } catch (err) {
            showStatus('✗ ' + err.message, 'error');
            log("Generate error", err);
        } finally {
            btn.disabled = false;
            btn.textContent = '';
            btn.appendChild(createElement("span", "", "✨"));
            btn.appendChild(createElement("span", "", "Generate"));
        }
    });

    // Submit
    document.getElementById('submit-btn').addEventListener('click', () => {
        const answersJson = document.getElementById('answers-json').value;

        if (!answersJson) {
            showStatus('⚠ Paste answers', 'warning');
            return;
        }

        try {
            const answers = JSON.parse(answersJson);
            const filled = autoFill(currentQuestions, answers);
            
            setTimeout(() => {
                const auto = fillRemaining();
                showStatus(`✓ AI: ${filled} | Auto: ${auto}`, 'success');
            }, 500);

        } catch (err) {
            showStatus('✗ ' + err.message, 'error');
            log("Fill error", err);
        }
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            container.classList.toggle('active');
        }
        if (e.key === 'Escape' && container.classList.contains('active')) {
            container.classList.remove('active');
        }
    });
};

// Main
(function() {
    GM_addStyle(css);
    ready();

    setTimeout(() => {
        if (!getItem('apiKey')) {
            document.querySelector('.formify-container').classList.add('active');
            showStatus('👋 Enter API key', 'info');
        }
    }, 1000);

    log("Formify Pro v13.0 - COMPLETELY REMADE");
})();


// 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
// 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
