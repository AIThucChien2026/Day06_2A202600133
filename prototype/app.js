// ===== DOM ELEMENTS =====
const $ = id => document.getElementById(id);
const chatArea = $('chatArea');
const scenarioSelection = $('scenarioSelection');
const quickActions = $('quickActions');
const userInput = $('userInput');
const sendBtn = $('sendBtn');
const hintBar = $('hintBar');
const hintLabel = $('hintLabel');

let currentHint = 0;
let currentOptions = null;
let isTyping = false;

// ===== SCENARIO CARD CLICKS =====
document.querySelectorAll('.scenario-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.scenario;
    document.querySelectorAll('.scenario-card').forEach(c => {
      c.classList.remove('active', 'active-happy', 'active-low', 'active-fail');
    });
    const classMap = { happy: 'active-happy', guardrails: 'active', lowconf: 'active-low', failure: 'active-fail' };
    card.classList.add(classMap[key] || 'active');
    loadScenario(key);
  });
});

// ===== LOAD SCENARIO =====
function loadScenario(key) {
  const sc = SCENARIOS[key];
  if (!sc) return;

  // Reset chat
  chatArea.innerHTML = '';
  currentHint = 0;
  currentOptions = null;
  updateHintDots(0, sc.hintMax);

  // Show/hide hint bar
  if (sc.hintMax > 0) {
    hintBar.classList.remove('hidden');
  } else {
    hintBar.classList.add('hidden');
  }

  // Add initial user greeting
  addMessage('user', 'Chào AI, mình gửi bài tập nhé');

  // Play initial steps then show options
  playSteps(sc.steps, () => {
    if (sc.options && sc.options.length > 0) {
      currentOptions = sc.options;
      showQuickActions(sc.options);
    }
  });
}

// ===== PLAY STEPS WITH TYPING ANIMATION =====
function playSteps(steps, onComplete) {
  if (!steps || steps.length === 0) {
    if (onComplete) onComplete();
    return;
  }
  let i = 0;
  function next() {
    if (i >= steps.length) {
      if (onComplete) onComplete();
      return;
    }
    const step = steps[i];
    i++;
    if (step.type === 'user') {
      addMessage('user', step.text);
      setTimeout(next, 400);
    } else if (step.type === 'system') {
      addSystemMsg(step.pill, step.text);
      setTimeout(next, 300);
    } else if (step.type === 'ai') {
      if (step.hint > 0) {
        currentHint = step.hint;
        updateHintDots(currentHint, 5);
      }
      showTypingThenMessage(step.text, next);
    }
  }
  next();
}

// ===== TYPING INDICATOR =====
function showTypingThenMessage(text, cb) {
  isTyping = true;
  disableInput();
  const typingEl = document.createElement('div');
  typingEl.className = 'typing-indicator';
  typingEl.innerHTML = `
    <div class="avatar">🎓</div>
    <div class="typing-dots"><span></span><span></span><span></span></div>
  `;
  chatArea.appendChild(typingEl);
  scrollToBottom();
  const delay = 800 + Math.random() * 800;
  setTimeout(() => {
    typingEl.remove();
    addMessage('ai', text);
    isTyping = false;
    if (cb) cb();
  }, delay);
}

// ===== ADD MESSAGE =====
function addMessage(role, html) {
  const div = document.createElement('div');
  div.className = `message ${role}`;
  const avatarText = role === 'ai' ? '🎓' : '👤';
  const now = new Date();
  const time = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
  div.innerHTML = `
    <div class="avatar">${avatarText}</div>
    <div class="bubble">${html}<span class="timestamp">${time}</span></div>
  `;
  chatArea.appendChild(div);
  scrollToBottom();
}

function addSystemMsg(pill, text) {
  const div = document.createElement('div');
  div.className = 'system-msg';
  div.innerHTML = `<div class="pill ${pill}">${text}</div>`;
  chatArea.appendChild(div);
  scrollToBottom();
}

// ===== QUICK ACTIONS =====
function showQuickActions(options) {
  quickActions.innerHTML = '';
  userInput.disabled = true;
  sendBtn.disabled = true;
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quick-btn';
    btn.textContent = opt.label;
    btn.addEventListener('click', () => selectOption(opt));
    quickActions.appendChild(btn);
  });
}

function clearQuickActions() {
  quickActions.innerHTML = '';
}

function selectOption(opt) {
  clearQuickActions();
  playSteps(opt.steps, () => {
    if (opt.next && opt.next.length > 0) {
      currentOptions = opt.next;
      showQuickActions(opt.next);
    } else {
      currentOptions = null;
      userInput.disabled = false;
      userInput.placeholder = "Kịch bản đã kết thúc. Chọn kịch bản khác phía trên.";
    }
  });
}

// ===== HINT DOTS =====
function updateHintDots(used, max) {
  for (let i = 1; i <= 5; i++) {
    const dot = $(`dot${i}`);
    if (!dot) continue;
    if (i <= used) { dot.classList.add('used'); }
    else { dot.classList.remove('used'); }
  }
  if (hintLabel) hintLabel.textContent = `${used}/${max}`;
}

// ===== INPUT HANDLING =====
function disableInput() {
  userInput.disabled = true;
  sendBtn.disabled = true;
}

userInput.addEventListener('input', () => {
  sendBtn.disabled = userInput.value.trim() === '';
});
userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!sendBtn.disabled) handleSend();
  }
});
sendBtn.addEventListener('click', handleSend);

function handleSend() {
  const text = userInput.value.trim();
  if (!text || isTyping) return;
  addMessage('user', escapeHtml(text));
  userInput.value = '';
  sendBtn.disabled = true;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatArea.scrollTop = chatArea.scrollHeight;
  });
}
