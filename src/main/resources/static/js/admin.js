const API_BASE = '/admin';

// Проверка авторизации и перенаправление на логин при необходимости
function checkAuth(response) {
    if (response.status === 401) {
        window.location.href = '/login.html';
        return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    loadWords();

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            document.querySelectorAll('.tab-pane').forEach(tab => {
                tab.classList.remove('show', 'active');
            });

            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.classList.add('show', 'active');

                if (targetId === '#words') {
                    loadWords();
                } else if (targetId === '#sentences') {
                    loadSentences();
                } else if (targetId === '#users') {
                    refreshUsers();
                }
            }
        });
    });
});

// Загрузить все слова
async function loadWords() {
    try {
        const res = await fetch('/admin/words');
        if (!checkAuth(res)) return;
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const words = await res.json();
        renderWords(words);
    } catch (e) {
        console.error('Ошибка загрузки слов:', e);
        document.getElementById('words-grid').innerHTML = 
            '<div class="col-12"><div class="alert alert-danger">Ошибка загрузки: ' + e.message + '</div></div>';
    }
}

// Отобразить слова
function renderWords(words) {
    const grid = document.getElementById('words-grid');
    grid.innerHTML = words.length === 0 
        ? '<div class="col-12"><p class="text-muted">Нет слов</p></div>' 
        : words.map(w => `
            <div class="col-md-6 col-lg-4 mb-3">
                <div class="card h-100">
                    <div class="card-body d-flex flex-column">
                        <div class="fs-4 fw-bold">${escapeHtml(w.word || '—')}</div>
                        <div class="fs-5 text-primary mb-2">${escapeHtml(w.translation || '—')}</div>
                        <div class="text-muted small mb-3">${escapeHtml(w.lang || '—')}</div>
                        <div class="mt-auto">
                            <button class="btn btn-sm btn-outline-primary" onclick="editWord(${w.id})">Изменить</button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteWord(${w.id})">Удалить</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    document.getElementById('word-count').textContent = words.length;
}

// Открыть модальное окно для слова
function openWordModal(id = null) {
    const modal = new bootstrap.Modal(document.getElementById('wordModal'));
    document.getElementById('word-id').value = '';
    document.getElementById('word-input').value = '';
    document.getElementById('translation-input').value = '';
    document.getElementById('lang-input').value = 'ru';
    document.getElementById('wordModalLabel').textContent = 'Добавить слово';
    
    if (id) {
        fetch(`/admin/words/${id}`)
        .then(r => {
            if (!checkAuth(r)) return;
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        })
        .then(w => {
            if (w) {
                document.getElementById('word-id').value = w.id;
                document.getElementById('word-input').value = w.word || '';
                document.getElementById('translation-input').value = w.translation || '';
                document.getElementById('lang-input').value = w.lang || 'ru';
                document.getElementById('wordModalLabel').textContent = 'Редактировать слово';
                modal.show();
            }
        })
        .catch(e => alert('Ошибка загрузки: ' + e.message));
    } else {
        modal.show();
    }
}

// Редактировать слово
function editWord(id) {
    openWordModal(id);
}

// Сохранить слово
async function saveWord() {
    const id = document.getElementById('word-id').value;
    const data = {
        word: document.getElementById('word-input').value.trim(),
        translation: document.getElementById('translation-input').value.trim(),
        lang: document.getElementById('lang-input').value.trim()
    };
    
    if (!data.word || !data.translation) {
        alert('Заполните слово и перевод');
        return;
    }
    
    try {
        const url = id ? `/admin/words/${id}` : '/admin/words';
        const method = id ? 'PUT' : 'POST';
        
        const res = await fetch(url, {
            method: method,
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (!checkAuth(res)) return;
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error('HTTP ' + res.status + ': ' + errorText);
        }
        
        await loadWords();
        bootstrap.Modal.getInstance(document.getElementById('wordModal')).hide();
    } catch (e) {
        alert('Ошибка сохранения: ' + e.message);
        console.error(e);
    }
}

// Удалить слово
async function deleteWord(id) {
    if (!confirm('Удалить это слово?')) return;
    
    try {
        const res = await fetch(`/admin/words/${id}`, { method: 'DELETE' });
        if (!checkAuth(res)) return;
        if (!res.ok) throw new Error('HTTP ' + res.status);
        await loadWords();
    } catch (e) {
        alert('Ошибка удаления: ' + e.message);
    }
}

// Загрузить все предложения
async function loadSentences() {
    try {
        const res = await fetch('/admin/sentence');
        if (!checkAuth(res)) return;
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const sents = await res.json();
        renderSentences(sents);
    } catch (e) {
        console.error('Ошибка загрузки предложений:', e);
        document.getElementById('sentences-list').innerHTML = 
            '<div class="alert alert-danger">Ошибка загрузки: ' + e.message + '</div>';
    }
}

// Отобразить предложения
function renderSentences(sents) {
    const container = document.getElementById('sentences-list');
    container.innerHTML = sents.length === 0
        ? '<p class="text-muted">Нет предложений</p>'
        : sents.map(s => `
            <div class="card mb-3">
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6">
                            <h6 class="text-muted">Слова</h6>
                            <p class="fs-5">${escapeHtml(s.words || '—')}</p>
                        </div>
                        <div class="col-md-6">
                            <h6 class="text-muted">Правильное предложение</h6>
                            <p class="fs-5 text-primary">${escapeHtml(s.correctSentence || '—')}</p>
                        </div>
                    </div>
                    <div class="mb-2">
                        <span class="badge bg-info">${escapeHtml(s.language || '—')}</span>
                        <span class="badge bg-success ms-1">${escapeHtml(s.level || '—')}</span>
                    </div>
                    <div class="mt-2">
                        <button class="btn btn-sm btn-outline-primary" onclick="editSentence(${s.id})">Изменить</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteSentence(${s.id})">Удалить</button>
                    </div>
                </div>
            </div>
        `).join('');
    document.getElementById('sentence-count').textContent = sents.length;
}

// Открыть модальное окно для предложения
function openSentenceModal(id = null) {
    const modal = new bootstrap.Modal(document.getElementById('sentenceModal'));
    document.getElementById('sentence-id').value = '';
    document.getElementById('sentence-words-input').value = '';
    document.getElementById('sentence-correct-input').value = '';
    document.getElementById('sentence-level-input').value = 'A1';
    document.getElementById('sentence-language-input').value = 'ru';
    document.getElementById('sentenceModalLabel').textContent = 'Добавить предложение';
    
    if (id) {
        fetch(`/admin/sentence/${id}`)
        .then(r => {
            if (!checkAuth(r)) return;
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        })
        .then(s => {
            if (s) {
                document.getElementById('sentence-id').value = s.id;
                document.getElementById('sentence-words-input').value = s.words || '';
                document.getElementById('sentence-correct-input').value = s.correctSentence || '';
                document.getElementById('sentence-level-input').value = s.level || 'A1';
                document.getElementById('sentence-language-input').value = s.language || 'ru';
                document.getElementById('sentenceModalLabel').textContent = 'Редактировать предложение';
                modal.show();
            }
        })
        .catch(e => alert('Ошибка загрузки: ' + e.message));
    } else {
        modal.show();
    }
}

// Редактировать предложение
function editSentence(id) {
    openSentenceModal(id);
}

// Сохранить предложение
async function saveSentence() {
    const id = document.getElementById('sentence-id').value;
    const data = {
        words: document.getElementById('sentence-words-input').value.trim(),
        correctSentence: document.getElementById('sentence-correct-input').value.trim(),
        level: document.getElementById('sentence-level-input').value.trim(),
        language: document.getElementById('sentence-language-input').value.trim()
    };
    
    if (!data.words || !data.correctSentence) {
        alert('Заполните слова и правильное предложение');
        return;
    }
    
    try {
        const url = id ? `/admin/sentence/${id}` : '/admin/sentence';
        const method = id ? 'PUT' : 'POST';
        
        const res = await fetch(url, {
            method: method,
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (!checkAuth(res)) return;
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error('HTTP ' + res.status + ': ' + errorText);
        }
        
        await loadSentences();
        bootstrap.Modal.getInstance(document.getElementById('sentenceModal')).hide();
    } catch (e) {
        alert('Ошибка сохранения: ' + e.message);
        console.error(e);
    }
}

// Удалить предложение
async function deleteSentence(id) {
    if (!confirm('Удалить это предложение?')) return;
    
    try {
        const res = await fetch(`/admin/sentence/${id}`, { method: 'DELETE' });
        if (!checkAuth(res)) return;
        if (!res.ok) throw new Error('HTTP ' + res.status);
        await loadSentences();
    } catch (e) {
        alert('Ошибка удаления: ' + e.message);
    }
}

// Обновить список пользователей
async function refreshUsers() {
    try {
        const res = await fetch(`${API_BASE}/users`);
        if (!checkAuth(res)) return;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const users = await res.json();
        renderUsers(users);
    } catch (err) {
        console.error('Ошибка загрузки пользователей:', err);
        document.getElementById('users-body').innerHTML = 
            '<tr><td colspan="5" class="text-danger">Ошибка загрузки: ' + err.message + '</td></tr>';
    }
}

// Отобразить пользователей
function renderUsers(users) {
    const tbody = document.getElementById('users-body');
    tbody.innerHTML = users.length === 0
        ? '<tr><td colspan="5" class="text-muted">Нет пользователей</td></tr>'
        : users.map(u => `
            <tr>
                <td>${u.chatId}</td>
                <td>${escapeHtml(u.firstName || '—')} ${escapeHtml(u.lastName || '')}</td>
                <td>${escapeHtml(u.nativeLanguage || '—')} → ${escapeHtml(u.targetLanguage || '—')}</td>
                <td>${escapeHtml(u.level || '—')}</td>
                <td>${u.lastActivityAt ? new Date(u.lastActivityAt).toLocaleString('ru-RU') : '—'}</td>
            </tr>
        `).join('');
    document.getElementById('user-count').textContent = users.length;
}

// Экранирование HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, m => map[m]);
}