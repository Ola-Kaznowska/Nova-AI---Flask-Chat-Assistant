const form = document.getElementById('chatForm');
const promptBox = document.getElementById('prompt');
const messagesEl = document.getElementById('messages');
const welcome = document.getElementById('welcome');
const sendBtn = document.getElementById('sendBtn');
let history = [];
let busy = false;

function addMessage(role, content) {
  welcome.style.display = 'none';
  const row = document.createElement('div');
  row.className = `message ${role}`;
  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = role === 'user' ? 'U' : '✦';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = content;
  row.append(avatar, bubble);
  messagesEl.appendChild(row);
  messagesEl.scrollIntoView({ behavior: 'smooth', block: 'end' });
  return bubble;
}

async function sendMessage(text) {
  if (busy || !text.trim()) return;
  busy = true;
  sendBtn.disabled = true;
  promptBox.value = '';
  promptBox.style.height = 'auto';
  history.push({ role: 'user', content: text.trim() });
  addMessage('user', text.trim());
  const loading = addMessage('assistant', 'Myślę nad odpowiedzią…');
  loading.classList.add('typing');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Wystąpił nieznany błąd.');
    loading.classList.remove('typing');
    loading.textContent = data.reply;
    history.push({ role: 'assistant', content: data.reply });
  } catch (error) {
    loading.textContent = `Nie udało się uzyskać odpowiedzi: ${error.message}`;
    loading.classList.remove('typing');
  } finally {
    busy = false;
    sendBtn.disabled = false;
    promptBox.focus();
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  sendMessage(promptBox.value);
});
promptBox.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});
promptBox.addEventListener('input', () => {
  promptBox.style.height = 'auto';
  promptBox.style.height = `${Math.min(promptBox.scrollHeight, 150)}px`;
});
document.querySelectorAll('.suggestion').forEach(button => {
  button.addEventListener('click', () => sendMessage(button.dataset.prompt));
});
document.getElementById('newChat').addEventListener('click', () => {
  history = [];
  messagesEl.replaceChildren();
  welcome.style.display = '';
  promptBox.value = '';
  promptBox.focus();
});
