// ==UserScript==
// @name         Formify Pro
// @version      1.0.0.0.0.0.0.0.0.0.0.0.0.0.0
// @description  TOI LA GAY!
// @author       rohitaryal
// @license      MIT
// @grant        GM_addStyle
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

.fp {
    position: fixed;
    top: 20px;
    right: 20px;
    width: 420px;
    max-height: 90vh;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    z-index: 999999;
    display: none;
    flex-direction: column;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.fp.on { display: flex; }

.fp-h {
    background: linear-gradient(135deg, #667eea, #764ba2);
    padding: 16px 20px;
    cursor: move;
    user-select: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.fp-ht {
    color: #fff;
    font-size: 17px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
}

.fp-hi {
    width: 26px;
    height: 26px;
    background: rgba(255,255,255,0.2);
    border-radius: 7px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
}

.fp-x {
    background: rgba(255,255,255,0.2);
    border: none;
    color: #fff;
    width: 28px;
    height: 28px;
    border-radius: 7px;
    cursor: pointer;
    font-size: 17px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.fp-x:hover { background: rgba(255,255,255,0.35); }

.fp-b {
    flex: 1;
    overflow-y: auto;
    padding: 18px;
}

.fp-b::-webkit-scrollbar { width: 5px; }
.fp-b::-webkit-scrollbar-thumb {
    background: #667eea;
    border-radius: 3px;
}

.fp-g { margin-bottom: 18px; }

.fp-l {
    display: block;
    font-size: 11px;
    font-weight: 700;
    color: #6b7280;
    margin-bottom: 5px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
}

.fp-i, .fp-s {
    width: 100%;
    padding: 9px 13px;
    border: 2px solid #e5e7eb;
    border-radius: 9px;
    font-size: 13px;
    transition: border 0.2s;
    background: #fff;
    outline: none;
}

.fp-i:focus, .fp-s:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
}

.fp-ta {
    width: 100%;
    min-height: 110px;
    padding: 9px 13px;
    border: 2px solid #e5e7eb;
    border-radius: 9px;
    font-size: 12px;
    font-family: 'Courier New', monospace;
    resize: vertical;
    background: #f9fafb;
    outline: none;
    transition: border 0.2s;
}

.fp-ta:focus {
    border-color: #667eea;
    background: #fff;
}

.fp-ta[readonly] {
    background: #f3f4f6;
    cursor: not-allowed;
}

.fp-btn {
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    transition: all 0.25s;
    margin-top: 7px;
}

.fp-bp {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    box-shadow: 0 4px 12px rgba(102,126,234,0.3);
}

.fp-bp:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(102,126,234,0.4);
}

.fp-bg {
    background: linear-gradient(135deg, #10b981, #059669);
    color: #fff;
    box-shadow: 0 4px 12px rgba(16,185,129,0.3);
}

.fp-bg:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(16,185,129,0.4);
}

.fp-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
}

.fp-st {
    padding: 9px 13px;
    border-radius: 9px;
    font-size: 12px;
    margin-bottom: 10px;
    display: none;
    align-items: center;
    gap: 7px;
}

.fp-st.on { display: flex; }
.fp-st.s { background: #d1fae5; color: #065f46; border-left: 4px solid #10b981; }
.fp-st.e { background: #fee2e2; color: #991b1b; border-left: 4px solid #ef4444; }
.fp-st.i { background: #dbeafe; color: #1e40af; border-left: 4px solid #3b82f6; }
.fp-st.w { background: #fef3c7; color: #92400e; border-left: 4px solid #f59e0b; }

.fp-badge {
    background: #ede9fe;
    color: #5b21b6;
    padding: 5px 9px;
    border-radius: 7px;
    font-size: 11px;
    font-weight: 700;
    text-align: center;
    margin-bottom: 9px;
}

.fp-div {
    height: 1px;
    background: linear-gradient(90deg, transparent, #e5e7eb, transparent);
    margin: 16px 0;
}

.fp-sec {
    font-size: 13px;
    font-weight: 700;
    color: #111827;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 7px;
}

.fp-spin {
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    width: 13px;
    height: 13px;
    animation: spin 0.7s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
`;

const storageManager = {
    get: (key) => {
        try {
            const data = JSON.parse(localStorage.getItem('fp') || '{}');
            return data[key] ?? null;
        } catch {
            return null;
        }
    },
    set: (key, value) => {
        try {
            const data = JSON.parse(localStorage.getItem('fp') || '{}');
            data[key] = value;
            localStorage.setItem('fp', JSON.stringify(data));
        } catch (error) {
            console.error(error);
        }
    }
};

const normalizeText = (text) => {
    if (!text) return '';
    return text.toString()
        .normalize('NFC')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/\u00A0/g, ' ')
        .replace(/[\r\n\t]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
};

const dispatchSafeClick = (element) => {
    if (!element) return false;
    try {
        element.click();
        const eventTypes = ['mousedown', 'mouseup', 'click'];
        eventTypes.forEach(eventType => {
            element.dispatchEvent(new MouseEvent(eventType, {
                bubbles: true,
                cancelable: true,
                view: window
            }));
        });
        return true;
    } catch {
        return false;
    }
};

const createElement = (tag, className, textContent) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (textContent !== undefined) element.textContent = textContent;
    return element;
};

const parseQuestions = () => {
    const parsedQuestions = [];
    let questionIndex = 0;

    const containers = document.querySelectorAll('.Qr7Oae[role="listitem"]');
    containers.forEach(container => {
        const headingElement = container.querySelector('[role="heading"]');
        if (!headingElement) return;
        
        const questionText = headingElement.textContent.trim();
        const allRadioGroups = container.querySelectorAll('div[role="radiogroup"]');

        if (allRadioGroups.length > 1) {
            const columns = [];
            const firstGroupRadios = allRadioGroups[0].querySelectorAll('div[role="radio"]');
            
            firstGroupRadios.forEach(radio => {
                const parts = (radio.getAttribute('aria-label') || '').split(',');
                if (parts.length >= 2) {
                    const colName = parts[1].trim();
                    if (colName && !columns.includes(colName)) columns.push(colName);
                }
            });

            allRadioGroups.forEach(group => {
                const firstRadio = group.querySelector('div[role="radio"]');
                if (!firstRadio) return;
                
                const rowName = (firstRadio.getAttribute('aria-label') || '').split(',')[0]?.trim();
                const isDuplicate = parsedQuestions.find(q => q.gridRow === rowName && q.originalQ === questionText);
                
                if (rowName && !isDuplicate) {
                    parsedQuestions.push({
                        id: questionIndex++,
                        question: `${questionText} → ${rowName}`,
                        type: 'grid_row',
                        options: columns,
                        gridRow: rowName,
                        originalQ: questionText,
                        _container: group
                    });
                }
            });
            return;
        }

        const radioGroup = container.querySelector('div[role="radiogroup"]');
        const checkboxes = container.querySelectorAll('div[role="checkbox"]');
        const textInput = container.querySelector('input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"])');
        const textArea = container.querySelector('textarea');

        if (radioGroup) {
            const options = [];
            radioGroup.querySelectorAll('div[role="radio"]').forEach(radio => {
                const val = radio.getAttribute('data-value') || radio.getAttribute('aria-label') || '';
                if (val) options.push(val);
            });
            parsedQuestions.push({ 
                id: questionIndex++, 
                question: questionText, 
                type: 'radio', 
                options: options,
                _container: radioGroup 
            });
        } else if (checkboxes.length > 0) {
            const options = [];
            checkboxes.forEach(cb => {
                const val = cb.getAttribute('data-value') || cb.getAttribute('aria-label') || '';
                if (val) options.push(val);
            });
            parsedQuestions.push({ 
                id: questionIndex++, 
                question: questionText, 
                type: 'checkbox', 
                options: options,
                _container: container 
            });
        } else if (textInput || textArea) {
            parsedQuestions.push({ 
                id: questionIndex++, 
                question: questionText, 
                type: 'text', 
                options: [],
                _container: container 
            });
        }
    });

    const gridBlocks = document.querySelectorAll('div.E2qMtb');
    gridBlocks.forEach(block => {
        block.querySelectorAll('div[role="radiogroup"]').forEach(group => {
            const qText = group.getAttribute('aria-label') || '';
            if (!qText) return;
            
            const activeRadios = Array.from(group.querySelectorAll('div[role="radio"]'))
                .filter(r => r.getAttribute('data-value') && !r.hasAttribute('aria-disabled'));
            
            if (activeRadios.length === 0) return;
            
            const options = [...new Set(activeRadios.map(r => r.getAttribute('data-value').trim()).filter(Boolean))];
            parsedQuestions.push({
                id: questionIndex++,
                question: qText,
                type: 'column_grid',
                options: options,
                _aria: qText,
                _container: group
            });
        });
    });

    return parsedQuestions;
};

const callGroqAPI = async (questions) => {
    const apiKey = storageManager.get('apiKey');
    const model = storageManager.get('model') || 'llama-3.3-70b-versatile';
    
    if (!apiKey) throw new Error('API key required');

    const typeMapping = { radio: 'r', checkbox: 'cb', text: 'tx', column_grid: 'cg', grid_row: 'gr' };
    
    const formattedLines = questions.map(q => {
        const shortType = typeMapping[q.type] || 'tx';
        const optsString = q.options?.length ? `[${q.options.join('/')}]` : '';
        return `${q.id}|${shortType}|${q.question}${optsString ? '|' + optsString : ''}`;
    }).join('\n');

    const systemPrompt = `Google Forms expert solver. Match language of questions.
Output: ONLY compact JSON array. No markdown. No explanation.
Schema: [{"i":0,"a":"..."}]
Types:
- r (radio): string, EXACT match from options
- cg (column grid): string, EXACT match from options
- gr (grid row): string, EXACT match from options
- cb (checkbox): array of strings, EXACT match from options
- tx (text): concise factual string
Rules:
- Answer EVERY id. Output must have exactly ${questions.length} objects.
- Use knowledge to pick correct answer logically.
- For true/false: reason carefully.
- NEVER leave answer empty or null.`;

    const userPrompt = `Answer all ${questions.length} questions.\nFormat: id|type|question|[options]\n\n${formattedLines}\n\nJSON:`;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.1,
            max_tokens: 4000
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Groq Error ${response.status}: ${errorText}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
};

const parseAIResponse = (rawResponse, expectedCount) => {
    let cleanResponse = rawResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
    
    const startIndex = cleanResponse.indexOf('[');
    const endIndex = cleanResponse.lastIndexOf(']');
    
    if (startIndex === -1 || endIndex === -1) {
        throw new Error('No JSON array found in response');
    }
    
    cleanResponse = cleanResponse.slice(startIndex, endIndex + 1);
    
    let parsedData;
    try {
        parsedData = JSON.parse(cleanResponse);
    } catch {
        const fallbackClean = cleanResponse
            .replace(/,(\s*[}\]])/g, '$1')
            .replace(/'/g, '"')
            .replace(/\s+/g, ' ');
        parsedData = JSON.parse(fallbackClean);
    }
    
    if (!Array.isArray(parsedData)) throw new Error('Response is not an array');
    
    parsedData = parsedData.map(item => ({
        id: item.id ?? item.i,
        answer: item.answer ?? item.a
    }));
    
    parsedData.forEach((item, index) => {
        if (item.id === undefined || item.answer === undefined) {
            throw new Error(`Invalid object structure at index ${index}`);
        }
    });
    
    return parsedData;
};

const executeAutoFill = (questions, answers) => {
    let fillCount = 0;
    const answerMap = Object.fromEntries(answers.map(a => [a.id, a.answer]));

    questions.forEach(question => {
        const targetAnswer = answerMap[question.id];
        if (targetAnswer === undefined || targetAnswer === null || targetAnswer === '') return;

        const targetContainer = question._container;
        if (!targetContainer) return;

        if (question.type === 'column_grid') {
            const validRadios = targetContainer.querySelectorAll('div[role="radio"]:not([aria-disabled])');
            for (const radio of validRadios) {
                if (normalizeText(radio.getAttribute('data-value')) === normalizeText(targetAnswer)) {
                    if (radio.getAttribute('aria-checked') !== 'true') {
                        if (dispatchSafeClick(radio)) fillCount++;
                    } else {
                        fillCount++;
                    }
                    break;
                }
            }
        }
        else if (question.type === 'text') {
            const inputField = targetContainer.querySelector('input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"]), textarea');
            if (inputField) {
                inputField.focus();
                inputField.value = targetAnswer;
                inputField.dispatchEvent(new Event('input', { bubbles: true }));
                inputField.dispatchEvent(new Event('change', { bubbles: true }));
                inputField.blur();
                fillCount++;
            }
        } 
        else if (question.type === 'radio' || question.type === 'grid_row') {
            const normalizedTarget = normalizeText(targetAnswer);
            for (const radio of targetContainer.querySelectorAll('div[role="radio"]')) {
                const dataVal = normalizeText(radio.getAttribute('data-value') || '');
                const ariaLabel = normalizeText(radio.getAttribute('aria-label') || '');
                
                if (dataVal === normalizedTarget || ariaLabel === normalizedTarget || ariaLabel.endsWith(normalizedTarget)) {
                    if (radio.getAttribute('aria-checked') !== 'true') {
                        if (dispatchSafeClick(radio)) fillCount++;
                    } else {
                        fillCount++;
                    }
                    break;
                }
            }
        } 
        else if (question.type === 'checkbox') {
            const answersArray = Array.isArray(targetAnswer) ? targetAnswer : [targetAnswer];
            let checkedCount = 0;
            
            answersArray.forEach(singleAnswer => {
                const normalizedAns = normalizeText(singleAnswer);
                for (const checkbox of targetContainer.querySelectorAll('div[role="checkbox"]')) {
                    const dataVal = normalizeText(checkbox.getAttribute('data-value') || '');
                    const ariaLabel = normalizeText(checkbox.getAttribute('aria-label') || '');
                    
                    if (dataVal === normalizedAns || ariaLabel === normalizedAns || ariaLabel.endsWith(normalizedAns)) {
                        if (checkbox.getAttribute('aria-checked') !== 'true') {
                            if (dispatchSafeClick(checkbox)) checkedCount++;
                        } else {
                            checkedCount++;
                        }
                        break;
                    }
                }
            });
            if (checkedCount > 0) fillCount++;
        }
    });

    return fillCount;
};

const showStatusMessage = (message, typeClass) => {
    const statusElement = document.getElementById('fp-st');
    statusElement.className = `fp-st on ${typeClass}`;
    statusElement.textContent = message;
    
    if (typeClass === 's') {
        setTimeout(() => {
            statusElement.className = 'fp-st';
            statusElement.textContent = '';
        }, 4000);
    }
};

let currentExtractedQuestions = [];

const initializeApp = () => {
    GM_addStyle(css);

    const wrapper = createElement('div', 'fp');
    
    const header = createElement('div', 'fp-h');
    const headerTitleWrapper = createElement('div', 'fp-ht');
    headerTitleWrapper.appendChild(createElement('div', 'fp-hi', '🤖'));
    headerTitleWrapper.appendChild(createElement('span', '', 'Formify Pro'));
    const closeButton = createElement('button', 'fp-x', '×');
    header.appendChild(headerTitleWrapper);
    header.appendChild(closeButton);

    const body = createElement('div', 'fp-b');

    const apiGroup = createElement('div', 'fp-g');
    apiGroup.appendChild(createElement('div', 'fp-sec', '🔑 API'));
    apiGroup.appendChild(createElement('label', 'fp-l', 'Groq API Key'));
    
    const apiKeyInput = createElement('input', 'fp-i');
    apiKeyInput.type = 'password';
    apiKeyInput.id = 'fp-key';
    apiKeyInput.placeholder = 'gsk_...';
    apiKeyInput.value = storageManager.get('apiKey') || '';
    apiGroup.appendChild(apiKeyInput);
    apiGroup.appendChild(createElement('br'));
    
    apiGroup.appendChild(createElement('label', 'fp-l', 'Model'));
    const modelSelect = createElement('select', 'fp-s');
    modelSelect.id = 'fp-model';
    
    const models = [
        { val: 'llama-3.3-70b-versatile', text: 'Llama 3.3 70B' },
        { val: 'llama-3.1-70b-versatile', text: 'Llama 3.1 70B' },
        { val: 'mixtral-8x7b-32768', text: 'Mixtral 8x7B' }
    ];
    
    models.forEach(model => {
        const option = createElement('option', '', model.text);
        option.value = model.val;
        modelSelect.appendChild(option);
    });
    modelSelect.value = storageManager.get('model') || 'llama-3.3-70b-versatile';
    apiGroup.appendChild(modelSelect);
    
    body.appendChild(apiGroup);
    body.appendChild(createElement('div', 'fp-div'));

    const questionsGroup = createElement('div', 'fp-g');
    questionsGroup.appendChild(createElement('div', 'fp-sec', '📋 Questions'));
    
    const badgeElement = createElement('div', 'fp-badge', 'Not extracted');
    badgeElement.id = 'fp-badge';
    questionsGroup.appendChild(badgeElement);
    
    const questionsTextArea = createElement('textarea', 'fp-ta');
    questionsTextArea.id = 'fp-q';
    questionsTextArea.placeholder = 'Click Extract...';
    questionsTextArea.readOnly = true;
    questionsGroup.appendChild(questionsTextArea);
    
    const extractButton = createElement('button', 'fp-btn fp-bp');
    extractButton.id = 'fp-extract';
    extractButton.textContent = '📤 Extract';
    questionsGroup.appendChild(extractButton);
    
    body.appendChild(questionsGroup);
    body.appendChild(createElement('div', 'fp-div'));

    const generateGroup = createElement('div', 'fp-g');
    generateGroup.appendChild(createElement('div', 'fp-sec', '🤖 Generate'));
    
    const statusDiv = createElement('div', 'fp-st');
    statusDiv.id = 'fp-st';
    generateGroup.appendChild(statusDiv);
    
    const generateButton = createElement('button', 'fp-btn fp-bp');
    generateButton.id = 'fp-gen';
    generateButton.textContent = '✨ Generate Answers';
    generateGroup.appendChild(generateButton);
    
    body.appendChild(generateGroup);
    body.appendChild(createElement('div', 'fp-div'));

    const fillGroup = createElement('div', 'fp-g');
    fillGroup.appendChild(createElement('div', 'fp-sec', '✅ Fill'));
    
    const answersTextArea = createElement('textarea', 'fp-ta');
    answersTextArea.id = 'fp-a';
    answersTextArea.placeholder = 'Answers JSON...';
    fillGroup.appendChild(answersTextArea);
    
    const fillButton = createElement('button', 'fp-btn fp-bg');
    fillButton.id = 'fp-fill';
    fillButton.textContent = '🚀 Fill Form';
    fillGroup.appendChild(fillButton);
    
    body.appendChild(fillGroup);

    wrapper.appendChild(header);
    wrapper.appendChild(body);
    document.body.appendChild(wrapper);

    apiKeyInput.addEventListener('input', (e) => storageManager.set('apiKey', e.target.value));
    modelSelect.addEventListener('change', (e) => storageManager.set('model', e.target.value));
    closeButton.addEventListener('click', () => wrapper.classList.remove('on'));

    extractButton.addEventListener('click', () => {
        try {
            currentExtractedQuestions = parseQuestions();
            document.getElementById('fp-badge').textContent = `${currentExtractedQuestions.length} questions found`;
            const displayData = currentExtractedQuestions.map(({ _aria, _container, ...rest }) => rest);
            document.getElementById('fp-q').value = JSON.stringify(displayData, null, 2);
            showStatusMessage(`✓ ${currentExtractedQuestions.length} extracted`, 's');
        } catch (error) {
            showStatusMessage('✗ ' + error.message, 'e');
        }
    });

    generateButton.addEventListener('click', async () => {
        if (!currentExtractedQuestions.length) return showStatusMessage('⚠ Extract first', 'w');
        if (!storageManager.get('apiKey')) return showStatusMessage('⚠ Enter API key', 'w');
        
        generateButton.disabled = true;
        
        generateButton.textContent = '';
        generateButton.appendChild(createElement('div', 'fp-spin'));
        generateButton.appendChild(document.createTextNode(' Generating...'));
        
        showStatusMessage('⏳ Thinking...', 'i');
        
        try {
            const rawResponse = await callGroqAPI(currentExtractedQuestions);
            const parsedAnswers = parseAIResponse(rawResponse, currentExtractedQuestions.length);
            document.getElementById('fp-a').value = JSON.stringify(parsedAnswers, null, 2);
            showStatusMessage(`✓ ${parsedAnswers.length} answers ready`, 's');
        } catch (error) {
            showStatusMessage('✗ ' + error.message, 'e');
        } finally {
            generateButton.disabled = false;
            generateButton.textContent = '✨ Generate Answers';
        }
    });

    fillButton.addEventListener('click', () => {
        const rawAnswers = document.getElementById('fp-a').value;
        if (!rawAnswers) return showStatusMessage('⚠ No answers', 'w');
        
        try {
            const answersObj = JSON.parse(rawAnswers);
            const fillCount = executeAutoFill(currentExtractedQuestions, answersObj);
            const missedCount = currentExtractedQuestions.length - fillCount;
            
            if (missedCount === 0) {
                showStatusMessage(`✓ All ${fillCount} filled`, 's');
            } else {
                showStatusMessage(`⚠ ${fillCount}/${currentExtractedQuestions.length} — ${missedCount} missed`, 'w');
            }
        } catch (error) {
            showStatusMessage('✗ ' + error.message, 'e');
        }
    });

    let isDragging = false;
    let offsetX, offsetY;
    
    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - wrapper.offsetLeft;
        offsetY = e.clientY - wrapper.offsetTop;
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const newX = Math.max(0, Math.min(e.clientX - offsetX, window.innerWidth - wrapper.offsetWidth));
        const newY = Math.max(0, Math.min(e.clientY - offsetY, window.innerHeight - wrapper.offsetHeight));
        wrapper.style.cssText += `;left:${newX}px;top:${newY}px;right:auto`;
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });

    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            wrapper.classList.toggle('on');
        }
        if (e.key === 'Escape' && wrapper.classList.contains('on')) {
            wrapper.classList.remove('on');
        }
    });

    setTimeout(() => {
        if (!storageManager.get('apiKey')) {
            wrapper.classList.add('on');
            showStatusMessage('👋 Enter your Groq API key', 'i');
        }
    }, 800);
};

initializeApp();
