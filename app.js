// Multilingual Voice Calculator
// Uses the Web Speech API (SpeechRecognition + SpeechSynthesis).
// Numbers spoken as digits ("five plus three") are parsed directly; number
// words are also decomposed via each language's ones/tens/hundred tables as
// a fallback for browsers that transcribe them as words instead of digits.

const LANGUAGES = {
  'en-US': {
    label: 'English (US)',
    ones: { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 },
    tens: { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 },
    hundred: ['hundred'],
    conjunctions: ['and'],
    operators: { plus: '+', add: '+', minus: '-', subtract: '-', times: '*', multiplied: '*', multiply: '*', into: '*', divided: '/', divide: '/', over: '/' },
    decimalWords: ['point'],
    clearWords: ['clear', 'reset'],
    resultPhrase: r => `The result is ${r}`,
    clearPhrase: 'Calculator cleared',
    errorPhrase: "Sorry, I didn't understand that calculation",
    examplePhrase: 'Try: "twelve plus seven" or "100 divided by 4"'
  },
  'es-ES': {
    label: 'Español',
    ones: { cero: 0, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciséis: 16, dieciseis: 16, diecisiete: 17, dieciocho: 18, diecinueve: 19 },
    tens: { veinte: 20, treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90 },
    hundred: ['cien', 'cientos'],
    conjunctions: ['y'],
    operators: { más: '+', mas: '+', menos: '-', por: '*', entre: '/', dividido: '/' },
    decimalWords: ['punto', 'coma'],
    clearWords: ['borrar', 'limpiar', 'reiniciar'],
    resultPhrase: r => `El resultado es ${r}`,
    clearPhrase: 'Calculadora borrada',
    errorPhrase: 'Lo siento, no entendí esa operación',
    examplePhrase: 'Prueba: "doce más siete" o "100 dividido entre 4"'
  },
  'fr-FR': {
    label: 'Français',
    ones: { zéro: 0, zero: 0, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, 'dix-sept': 17, 'dix-huit': 18, 'dix-neuf': 19 },
    tens: { vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, 'soixante-dix': 70, 'quatre-vingts': 80, 'quatre-vingt': 80, 'quatre-vingt-dix': 90 },
    hundred: ['cent', 'cents'],
    conjunctions: ['et'],
    operators: { plus: '+', moins: '-', fois: '*', divisé: '/', divise: '/' },
    decimalWords: ['virgule'],
    clearWords: ['effacer', 'réinitialiser', 'reinitialiser'],
    resultPhrase: r => `Le résultat est ${r}`,
    clearPhrase: 'Calculatrice effacée',
    errorPhrase: "Désolé, je n'ai pas compris ce calcul",
    examplePhrase: 'Essayez : "douze plus sept" ou "100 divisé par 4"'
  },
  'de-DE': {
    label: 'Deutsch',
    ones: { null: 0, eins: 1, ein: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, funf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwölf: 12, zwolf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15, funfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19 },
    tens: { zwanzig: 20, dreißig: 30, dreissig: 30, vierzig: 40, fünfzig: 50, funfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 },
    hundred: ['hundert'],
    conjunctions: ['und'],
    operators: { plus: '+', minus: '-', mal: '*', geteilt: '/' },
    decimalWords: ['komma'],
    clearWords: ['löschen', 'loeschen', 'zurücksetzen', 'zurucksetzen'],
    resultPhrase: r => `Das Ergebnis ist ${r}`,
    clearPhrase: 'Rechner gelöscht',
    errorPhrase: 'Entschuldigung, das habe ich nicht verstanden',
    examplePhrase: 'Versuche: "zwölf plus sieben" oder "100 geteilt durch 4"'
  },
  'hi-IN': {
    label: 'हिन्दी',
    ones: { 'शून्य': 0, 'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'छह': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10, 'ग्यारह': 11, 'बारह': 12, 'तेरह': 13, 'चौदह': 14, 'पंद्रह': 15, 'सोलह': 16, 'सत्रह': 17, 'अठारह': 18, 'उन्नीस': 19 },
    tens: { 'बीस': 20, 'तीस': 30, 'चालीस': 40, 'पचास': 50, 'साठ': 60, 'सत्तर': 70, 'अस्सी': 80, 'नब्बे': 90 },
    hundred: ['सौ'],
    conjunctions: [],
    operators: { 'जमा': '+', plus: '+', 'घटा': '-', 'गुणा': '*', 'भाग': '/' },
    decimalWords: ['दशमलव'],
    clearWords: ['साफ', 'रीसेट', 'मिटाओ'],
    resultPhrase: r => `परिणाम है ${r}`,
    clearPhrase: 'कैलकुलेटर साफ़ हो गया',
    errorPhrase: 'माफ़ कीजिए, मुझे समझ नहीं आया',
    examplePhrase: 'कोशिश करें: "बारह जमा सात" या "100 भाग 4"'
  }
};

const els = {
  langSelect: document.getElementById('langSelect'),
  micBtn: document.getElementById('micBtn'),
  micLabel: document.getElementById('micLabel'),
  clearBtn: document.getElementById('clearBtn'),
  keypad: document.getElementById('keypad'),
  transcript: document.getElementById('transcript'),
  expression: document.getElementById('expression'),
  result: document.getElementById('result'),
  hint: document.getElementById('hint'),
  historyList: document.getElementById('historyList')
};

const state = { tokens: [], currentNumber: '' };
let currentLang = 'en-US';

function populateLanguages() {
  Object.entries(LANGUAGES).forEach(([code, cfg]) => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = cfg.label;
    els.langSelect.appendChild(opt);
  });
  els.langSelect.value = currentLang;
}

function formatNumber(n) {
  const rounded = Math.round(n * 1e9) / 1e9;
  return String(rounded);
}

// Evaluates a flat token list like ['12','+','3.5','*','2'] respecting
// * / precedence over + -, without using eval().
function evaluate(tokens) {
  if (tokens.length === 0 || tokens.length % 2 === 0) throw new Error('invalid expression');
  for (let i = 0; i < tokens.length; i++) {
    const expectNumber = i % 2 === 0;
    if (expectNumber && !/^-?\d+(\.\d+)?$/.test(tokens[i])) throw new Error('invalid number');
    if (!expectNumber && !['+', '-', '*', '/'].includes(tokens[i])) throw new Error('invalid operator');
  }
  const pass1 = [Number(tokens[0])];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const num = Number(tokens[i + 1]);
    if (op === '*') pass1[pass1.length - 1] *= num;
    else if (op === '/') {
      if (num === 0) throw new Error('division by zero');
      pass1[pass1.length - 1] /= num;
    } else {
      pass1.push(op, num);
    }
  }
  let result = pass1[0];
  for (let i = 1; i < pass1.length; i += 2) {
    if (pass1[i] === '+') result += pass1[i + 1];
    else result -= pass1[i + 1];
  }
  return result;
}

function processTranscript(transcript, langCode) {
  const cfg = LANGUAGES[langCode];
  const rawTokens = transcript.toLowerCase().replace(/[¿?¡!.,;:]/g, '').split(/\s+/).filter(Boolean);

  let outTokens = [];
  let current = 0, total = 0, hasNumber = false, isClear = false;

  const flush = () => {
    if (hasNumber) {
      outTokens.push(String(total + current));
      total = 0; current = 0; hasNumber = false;
    }
  };

  for (const tok of rawTokens) {
    if (cfg.clearWords.includes(tok)) { flush(); isClear = true; continue; }
    if (cfg.conjunctions.includes(tok)) continue;
    if (Object.prototype.hasOwnProperty.call(cfg.ones, tok)) { current += cfg.ones[tok]; hasNumber = true; continue; }
    if (Object.prototype.hasOwnProperty.call(cfg.tens, tok)) { current += cfg.tens[tok]; hasNumber = true; continue; }
    if (cfg.hundred.includes(tok)) { current = (current || 1) * 100; total += current; current = 0; hasNumber = true; continue; }
    if (/^\d+(\.\d+)?$/.test(tok)) { flush(); outTokens.push(tok); continue; }
    if (cfg.decimalWords.includes(tok)) { flush(); outTokens.push('.'); continue; }
    if (Object.prototype.hasOwnProperty.call(cfg.operators, tok)) {
      flush();
      const sym = cfg.operators[tok];
      // Some languages express one operator as two words (e.g. Spanish
      // "dividido entre" = "divided by"). Don't double-insert the operator.
      if (outTokens.length && outTokens[outTokens.length - 1] === sym) continue;
      outTokens.push(sym);
      continue;
    }
    // unrecognized filler word (e.g. "is", "what", "equals") - ignore
  }
  flush();

  if (isClear && outTokens.length === 0) return { isClear: true };

  // Merge decimal markers: <int> '.' <int> -> "<int>.<int>"
  const merged = [];
  for (let i = 0; i < outTokens.length; i++) {
    const next = outTokens[i + 1];
    if (outTokens[i] === '.' && merged.length && /^\d+$/.test(merged[merged.length - 1]) && next && /^\d+$/.test(next)) {
      merged[merged.length - 1] = `${merged[merged.length - 1]}.${next}`;
      i++;
    } else {
      merged.push(outTokens[i]);
    }
  }

  return { isClear: false, tokens: merged };
}

function speak(text, langCode) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langCode;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function addHistory(transcript, exprLabel, resultLabel, langLabel) {
  const li = document.createElement('li');
  li.innerHTML = `<span class="h-expr">"${transcript}" → ${exprLabel} = <strong>${resultLabel}</strong></span><span class="h-lang">${langLabel}</span>`;
  els.historyList.prepend(li);
  while (els.historyList.children.length > 10) {
    els.historyList.removeChild(els.historyList.lastChild);
  }
}

function renderDisplay() {
  const exprStr = [...state.tokens, state.currentNumber].filter(t => t !== '').join(' ')
    .replace(/\*/g, '×').replace(/\//g, '÷');
  els.expression.textContent = exprStr;
}

function clearCalculator() {
  state.tokens = [];
  state.currentNumber = '';
  els.expression.textContent = '';
  els.result.textContent = '0';
  els.transcript.textContent = '';
  els.hint.textContent = LANGUAGES[currentLang].examplePhrase;
}

function handleVoiceResult(transcript) {
  const cfg = LANGUAGES[currentLang];
  els.transcript.textContent = `"${transcript}"`;

  const parsed = processTranscript(transcript, currentLang);

  if (parsed.isClear) {
    clearCalculator();
    addHistory(transcript, '—', 'cleared', cfg.label);
    speak(cfg.clearPhrase, currentLang);
    return;
  }

  try {
    if (!parsed.tokens.length) throw new Error('empty');
    const result = evaluate(parsed.tokens);
    const resultStr = formatNumber(result);
    const exprLabel = parsed.tokens.join(' ').replace(/\*/g, '×').replace(/\//g, '÷');

    state.tokens = [];
    state.currentNumber = resultStr;
    els.expression.textContent = exprLabel;
    els.result.textContent = resultStr;
    els.hint.textContent = '';

    addHistory(transcript, exprLabel, resultStr, cfg.label);
    speak(cfg.resultPhrase(resultStr), currentLang);
  } catch (err) {
    els.hint.textContent = cfg.errorPhrase;
    speak(cfg.errorPhrase, currentLang);
  }
}

// --- Speech recognition wiring ---
const SpeechRecognitionImpl = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let listening = false;

function setupRecognition() {
  if (!SpeechRecognitionImpl) {
    els.micBtn.disabled = true;
    els.hint.textContent = 'Voice recognition is not supported in this browser. Try Chrome or Edge.';
    return;
  }
  recognition = new SpeechRecognitionImpl();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.lang = currentLang;

  recognition.onstart = () => {
    listening = true;
    els.micBtn.classList.add('listening');
    els.micLabel.textContent = 'Listening…';
  };

  recognition.onresult = (event) => {
    let interim = '';
    let final = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const text = event.results[i][0].transcript;
      if (event.results[i].isFinal) final += text;
      else interim += text;
    }
    if (interim) els.transcript.textContent = `"${interim}"`;
    if (final) handleVoiceResult(final.trim());
  };

  recognition.onerror = (event) => {
    els.hint.textContent = `Voice error: ${event.error}`;
  };

  recognition.onend = () => {
    listening = false;
    els.micBtn.classList.remove('listening');
    els.micLabel.textContent = 'Speak';
  };
}

els.micBtn.addEventListener('click', () => {
  if (!recognition) return;
  if (listening) {
    recognition.stop();
  } else {
    els.transcript.textContent = '';
    els.hint.textContent = '';
    try {
      recognition.lang = currentLang;
      recognition.start();
    } catch (err) {
      // already-started errors are harmless; ignore
    }
  }
});

els.langSelect.addEventListener('change', () => {
  currentLang = els.langSelect.value;
  els.hint.textContent = LANGUAGES[currentLang].examplePhrase;
  if (recognition) recognition.lang = currentLang;
});

els.clearBtn.addEventListener('click', clearCalculator);

// --- Keypad wiring ---
els.keypad.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-key]');
  if (!btn) return;
  const key = btn.dataset.key;

  if (key === '=') {
    if (state.currentNumber !== '') state.tokens.push(state.currentNumber);
    try {
      const result = evaluate(state.tokens);
      const resultStr = formatNumber(result);
      els.result.textContent = resultStr;
      state.tokens = [];
      state.currentNumber = resultStr;
      renderDisplay();
    } catch (err) {
      els.result.textContent = 'Error';
      state.tokens = [];
      state.currentNumber = '';
    }
    return;
  }

  if (['+', '-', '*', '/'].includes(key)) {
    if (state.currentNumber === '' && state.tokens.length === 0 && key === '-') {
      state.currentNumber = '-';
      renderDisplay();
      return;
    }
    if (state.currentNumber === '') return;
    state.tokens.push(state.currentNumber, key);
    state.currentNumber = '';
    renderDisplay();
    return;
  }

  if (key === '.') {
    if (state.currentNumber.includes('.')) return;
    state.currentNumber += state.currentNumber === '' ? '0.' : '.';
    renderDisplay();
    return;
  }

  // digit
  state.currentNumber += key;
  els.result.textContent = state.currentNumber;
  renderDisplay();
});

populateLanguages();
setupRecognition();
clearCalculator();
