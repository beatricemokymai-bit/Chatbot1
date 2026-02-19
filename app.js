const chatBody = document.querySelector('.chat-body');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearChat');
const darkModeBtn = document.getElementById('darkModeBtn');

let sessionId = 'chat_' + Date.now();
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Initialize dark mode
if (isDarkMode) {
  document.body.classList.add('dark-mode');
}

// Simple markdown parser
function parseMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/```([\s\S]+?)```/g, '<pre><code>$1</code></pre>')
    .replace(/\n/g, '<br>');
}

function getTime() {
  return new Date().toLocaleTimeString('lt-LT', { hour: '2-digit', minute: '2-digit' });
}

function addMessage(text, isUser, messageId = null) {
  const msg = document.createElement('div');
  msg.className = `message ${isUser ? 'user' : 'bot'}`;
  if (messageId) msg.dataset.id = messageId;
  
  const msgId = messageId || `msg_${Date.now()}_${Math.random()}`;
  msg.dataset.id = msgId;
  
  const parsedText = isUser ? escapeHtml(text) : parseMarkdown(escapeHtml(text));
  
  msg.innerHTML = `
    <div class="text">${parsedText}</div>
    <span class="time">${getTime()}</span>
    ${!isUser ? `<button class="copy-btn" onclick="copyMessage('${msgId}')" title="Kopijuoti">
      <i class="fas fa-copy"></i>
    </button>` : ''}
  `;
  
  chatBody.appendChild(msg);
  scrollToBottom();
  saveToLocalStorage();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function copyMessage(msgId) {
  const msg = document.querySelector(`[data-id="${msgId}"]`);
  if (!msg) return;
  
  const text = msg.querySelector('.text').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = msg.querySelector('.copy-btn');
    if (btn) {
      const icon = btn.querySelector('i');
      icon.className = 'fas fa-check';
      setTimeout(() => {
        icon.className = 'fas fa-copy';
      }, 2000);
    }
  });
}

window.copyMessage = copyMessage;

function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'message bot typing';
  typing.id = 'typingIndicator';
  typing.innerHTML = '<div class="dots"><span></span><span></span><span></span></div>';
  chatBody.appendChild(typing);
  scrollToBottom();
}

function hideTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

function scrollToBottom() {
  chatBody.scrollTo({
    top: chatBody.scrollHeight,
    behavior: 'smooth'
  });
}

function saveToLocalStorage() {
  const messages = Array.from(chatBody.querySelectorAll('.message')).map(msg => ({
    text: msg.querySelector('.text').textContent,
    isUser: msg.classList.contains('user'),
    time: msg.querySelector('.time').textContent
  }));
  localStorage.setItem(`chat_${sessionId}`, JSON.stringify(messages));
}

function loadFromLocalStorage() {
  const saved = localStorage.getItem(`chat_${sessionId}`);
  if (saved) {
    try {
      const messages = JSON.parse(saved);
      chatBody.innerHTML = '';
      if (messages.length > 0) {
        messages.forEach(msg => {
          addMessage(msg.text, msg.isUser);
        });
      } else {
        addMessage('Labas! 👋 Kaip galiu tau padėti šiandien?', false);
      }
    } catch (e) {
      console.error('Failed to load chat history:', e);
      addMessage('Labas! 👋 Kaip galiu tau padėti šiandien?', false);
    }
  } else {
    addMessage('Labas! 👋 Kaip galiu tau padėti šiandien?', false);
  }
}

async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;
  
  if (text.length > 4000) {
    alert('Žinutė per ilga! Maksimalus ilgis: 4000 simbolių');
    return;
  }

  messageInput.value = '';
  addMessage(text, true);
  sendBtn.disabled = true;
  messageInput.disabled = true;

  showTyping();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, sessionId })
    });

    hideTyping();

    const data = await res.json();

    if (!res.ok) {
      addMessage('❌ Klaida: ' + (data.error || 'Įvyko klaida.'), false);
    } else {
      addMessage(data.message, false);
    }
  } catch (err) {
    hideTyping();
    addMessage('❌ Klaida: Nepavyko susisiekti su serveriu. Patikrinkite ar paleistas `npm run web`.', false);
  }

  sendBtn.disabled = false;
  messageInput.disabled = false;
  messageInput.focus();
}

async function clearChat() {
  if (!confirm('Išvalyti pokalbį?')) return;

  chatBody.innerHTML = '';
  localStorage.removeItem(`chat_${sessionId}`);
  
  try {
    await fetch('/api/clear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    });
  } catch (_) {}

  sessionId = 'chat_' + Date.now();
  addMessage('Labas! 👋 Kaip galiu tau padėti šiandien?', false);
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('dark-mode', isDarkMode);
  localStorage.setItem('darkMode', isDarkMode);
  
  if (darkModeBtn) {
    const icon = darkModeBtn.querySelector('i');
    icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

clearBtn.addEventListener('click', clearChat);

if (darkModeBtn) {
  darkModeBtn.addEventListener('click', toggleDarkMode);
  const icon = darkModeBtn.querySelector('i');
  if (icon) {
    icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// Load chat history on page load
loadFromLocalStorage();

// Focus input on load
messageInput.focus();
