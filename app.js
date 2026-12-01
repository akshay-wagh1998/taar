/* Taar — the telegram, rewired. Vanilla JS, no dependencies, runs offline. */
'use strict';

const STOPWORDS = new Set(('the a an is are was were be been being to of in on at for with and or but ' +
  'i you we my your our his her its it this that these those as by from will would shall should ' +
  'can could have has had do does did am not no very just so if then than there here what which who whom ' +
  'please kindly kindly do the').split(' '));

const PHRASES = [
  [/\bplease reply as soon as possible\b/gi, 'RUSH REPLY'],
  [/\bas soon as possible\b/gi, 'RUSH'],
  [/\bi am sorry to inform you that\b/gi, 'REGRET INFORM'],
  [/\bthank you very much\b/gi, 'THANKS'],
  [/\breach(ed)? (home|destination) safely\b/gi, 'ARRIVED SAFE'],
  [/\bin good health\b/gi, 'ALL WELL'],
  [/\bi will reach\b/gi, 'REACH'],
  [/\bplease confirm\b/gi, 'CONFIRM'],
  [/\bhappy birthday\b/gi, 'BIRTH GREETINGS'],
];

const MORSE = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....',
  '7': '--...', '8': '---..', '9': '----.', '.': '.-.-.-',
  ',': '--..--', '?': '..--..', '/': '-..-.'
};

const ANNA_PER_WORD = 1; // the counter's rate, one anna a word
let compressed = '';
let cardCounter = Number(localStorage.getItem('taar_counter') || '0');

const $ = (id) => document.getElementById(id);

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function compressToTelegraphese(text) {
  let out = text;
  for (const [pattern, replacement] of PHRASES) out = out.replace(pattern, replacement);
  const sentences = out
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence
      .replace(/[.,;:!?"'()]/g, ' ')
      .split(/\s+/)
      .filter((word) => word && !STOPWORDS.has(word.toLowerCase()))
      .join(' ')
      .trim())
    .filter(Boolean);
  return sentences.join(' STOP ').toUpperCase();
}

function renderMeter(before, after) {
  $('before').textContent = before;
  $('after').textContent = after;
  const savedWords = Math.max(before - after, 0);
  $('saved').textContent = savedWords + ' anna' + (savedWords === 1 ? '' : 's');
}

function renderCard(entry) {
  $('cardNo').textContent = 'No. ' + String(entry.no).padStart(4, '0');
  $('cardDate').textContent = entry.date;
  $('cardTime').textContent = entry.time + ' IST';
  $('cardFrom').textContent = entry.from;
  $('cardTo').textContent = entry.to;
  $('cardBody').textContent = entry.text;
  $('card').classList.remove('hidden');
}

function pushLog(entry) {
  const li = document.createElement('li');
  const meta = document.createElement('span');
  meta.className = 'meta';
  meta.textContent = 'no. ' + String(entry.no).padStart(4, '0') + ' · ' + entry.date +
    ' ' + entry.time + ' · ' + entry.from + ' → ' + entry.to + ' · ' + entry.words + ' words';
  li.appendChild(meta);
  li.appendChild(document.createTextNode(entry.text));
  $('log').prepend(li);
}

function loadLog() {
  const log = JSON.parse(localStorage.getItem('taar_log') || '[]');
  if (log.length) {
    $('logEmpty').style.display = 'none';
    log.forEach(pushLog);
  }
}

function saveLog(entry) {
  const log = JSON.parse(localStorage.getItem('taar_log') || '[]');
  log.unshift(entry);
  localStorage.setItem('taar_log', JSON.stringify(log.slice(0, 20)));
  localStorage.setItem('taar_counter', String(cardCounter));
}

let audioCtx = null;
let playTimer = null;

function playMorse(text) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const ctx = audioCtx;
  if (ctx.state === 'suspended') ctx.resume();
  if (playTimer) { clearTimeout(playTimer); playTimer = null; }

  const dot = 0.08;              // 15 words per minute
  const freq = 600;
  const sequence = [];
  for (const ch of text.toUpperCase()) {
    if (ch === ' ') { sequence.push({ gap: dot * 7 }); continue; }
    const code = MORSE[ch];
    if (!code) continue;
    for (const symbol of code) {
      sequence.push(symbol === '.' ? { on: dot } : { on: dot * 3 });
      sequence.push({ gap: dot });            // intra-character gap
    }
    sequence.pop();                           // drop the last gap; word gap handles spacing
    sequence.push({ gap: dot * 3 });          // inter-character gap
  }

  let t = ctx.currentTime + 0.15;
  for (const step of sequence) {
    if (step.on) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.setValueAtTime(0.18, t + step.on);
      gain.gain.linearRampToValueAtTime(0, t + step.on + 0.01);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t); osc.stop(t + step.on + 0.02);
      t += step.on + 0.01;
    } else {
      t += step.gap;
    }
  }
}

$('compress').addEventListener('click', () => {
  const raw = $('message').value.trim();
  if (!raw) return;
  compressed = compressToTelegraphese(raw);
  const before = countWords(raw);
  const after = countWords(compressed.replace(/\bSTOP\b/g, ''));
  renderMeter(before, after);
  $('send').disabled = false;
});

$('send').addEventListener('click', () => {
  if (!compressed) return;
  cardCounter += 1;
  const now = new Date();
  const entry = {
    no: cardCounter,
    date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false }),
    from: $('from').value.trim() || 'UNKNOWN',
    to: $('to').value.trim() || 'UNKNOWN',
    words: countWords(compressed.replace(/\bSTOP\b/g, '')),
    text: compressed,
  };
  renderCard(entry);
  saveLog(entry);
  pushLog(entry);
  $('logEmpty').style.display = 'none';
  playMorse(compressed);
  $('send').disabled = true;
  compressed = '';
});

$('play').addEventListener('click', () => {
  const body = $('cardBody').textContent;
  if (body) playMorse(body);
});

$('copy').addEventListener('click', () => {
  const body = $('cardBody').textContent;
  if (body && navigator.clipboard) navigator.clipboard.writeText(body);
});

loadLog();
