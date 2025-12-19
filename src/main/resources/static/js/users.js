let currentChatId = null;

// Проверка авторизации и перенаправление на логин при необходимости
function checkAuth(response) {
    if (response.status === 401) {
        window.location.href = '/login.html';
        return false;
    }
    return true;
}

// Загрузить список пользователей
async function loadUsers() {
    try {
        const response = await fetch('/admin/users');
        if (!checkAuth(response)) return;
        if (!response.ok) throw new Error('HTTP ' + response.status);
        
        const users = await response.json();
        renderUsers(users);
    } catch (error) {
        console.error('Ошибка загрузки пользователей:', error);
        alert('Ошибка загрузки пользователей: ' + error.message);
    }
}

// Отобразить список пользователей
function renderUsers(users) {
    const tbody = document.getElementById('users-body');
    document.getElementById('user-count').textContent = users.length;
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Нет пользователей</td></tr>';
        return;
    }
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.chatId}</td>
            <td>${escapeHtml(user.firstName || '')} ${escapeHtml(user.lastName || '')}</td>
            <td>${user.nativeLanguage || '—'} → ${user.targetLanguage || '—'}</td>
            <td><span class="badge bg-info">${user.level || '—'}</span></td>
            <td>${user.lastActivityAt ? new Date(user.lastActivityAt).toLocaleString('ru-RU') : '—'}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="showUserDetails(${user.chatId}, '${escapeHtml(user.firstName || 'Пользователь')}')">
                    Просмотр
                </button>
            </td>
        </tr>
    `).join('');
}

// Показать детали пользователя
async function showUserDetails(chatId, userName) {
    currentChatId = chatId;
    
    document.getElementById('user-name').textContent = userName;
    document.getElementById('user-chat-id').textContent = chatId;
    
    document.getElementById('users-list-section').style.display = 'none';
    document.getElementById('user-details-section').style.display = 'block';
    
    await loadUserWords();
    await loadFavoriteWords();
}

// Вернуться к списку пользователей
function backToUsersList() {
    currentChatId = null;
    document.getElementById('users-list-section').style.display = 'block';
    document.getElementById('user-details-section').style.display = 'none';
}

// Загрузить слова пользователя
async function loadUserWords() {
    if (!currentChatId) return;
    
    try {
        const response = await fetch(`/admin/user-management/user-words/${currentChatId}`);
        if (!checkAuth(response)) return;
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Ошибка загрузки слов:', response.status, errorText);
            throw new Error('HTTP ' + response.status);
        }
        
        const words = await response.json();
        console.log('Загружено слов пользователя:', words.length);
        renderUserWords(words);
    } catch (error) {
        console.error('Ошибка загрузки слов:', error);
        document.getElementById('user-words-list').innerHTML = 
            '<div class="alert alert-danger">Ошибка загрузки слов: ' + error.message + '</div>';
    }
}

// Отобразить слова пользователя
function renderUserWords(words) {
    const container = document.getElementById('user-words-list');
    const countElement = document.getElementById('user-words-count');
    
    if (!container) {
        console.error('Элемент user-words-list не найден');
        return;
    }
    
    if (countElement) {
        countElement.textContent = words.length;
    }
    
    if (words.length === 0) {
        container.innerHTML = '<p class="text-muted">Нет слов</p>';
        return;
    }
    
    container.innerHTML = '<div class="row">' + words.map(w => `
        <div class="col-md-6 mb-3">
            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 class="card-title">${escapeHtml(w.word || '—')}</h5>
                            <p class="card-text">${escapeHtml(w.translation || '—')}</p>
                            <small class="text-muted">Добавлено: ${new Date(w.addedAt).toLocaleDateString('ru-RU')}</small>
                        </div>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteUserWord(${w.wordId})">Удалить</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('') + '</div>';
}

// Загрузить избранные слова
async function loadFavoriteWords() {
    if (!currentChatId) return;
    
    try {
        const response = await fetch(`/admin/user-management/favorite-words/${currentChatId}`);
        if (!checkAuth(response)) return;
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Ошибка загрузки избранного:', response.status, errorText);
            throw new Error('HTTP ' + response.status);
        }
        
        const words = await response.json();
        console.log('Загружено избранных слов:', words.length);
        renderFavoriteWords(words);
    } catch (error) {
        console.error('Ошибка загрузки избранного:', error);
        document.getElementById('favorite-words-list').innerHTML = 
            '<div class="alert alert-danger">Ошибка загрузки избранного: ' + error.message + '</div>';
    }
}

// Отобразить избранные слова
function renderFavoriteWords(words) {
    const container = document.getElementById('favorite-words-list');
    const countElement = document.getElementById('favorite-words-count');
    
    if (!container) {
        console.error('Элемент favorite-words-list не найден');
        return;
    }
    
    if (countElement) {
        countElement.textContent = words.length;
    }
    
    if (words.length === 0) {
        container.innerHTML = '<p class="text-muted">Нет избранных слов</p>';
        return;
    }
    
    container.innerHTML = '<div class="row">' + words.map(w => `
        <div class="col-md-6 mb-3">
            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 class="card-title">${escapeHtml(w.word || '—')}</h5>
                            <p class="card-text">${escapeHtml(w.translation || '—')}</p>
                            <small class="text-muted">Добавлено: ${new Date(w.addedAt).toLocaleDateString('ru-RU')}</small>
                        </div>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteFavoriteWord(${w.wordId})">
                            Удалить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('') + '</div>';
}

// Открыть модальное окно добавления слова
async function openAddWordModal(type) {
    document.getElementById('word-list-type').value = type;
    document.getElementById('addWordModalLabel').textContent = 
        type === 'user' ? 'Добавить слово "Не знаю"' : 'Добавить в избранное';
    
    try {
        const response = await fetch('/admin/words');
        if (!checkAuth(response)) return;
        if (!response.ok) throw new Error('HTTP ' + response.status);
        
        const words = await response.json();
        const select = document.getElementById('word-select');
        
        select.innerHTML = '<option value="">Выберите слово...</option>' +
            words.map(w => `<option value="${w.id}">${w.word} — ${w.translation}</option>`).join('');
        
        new bootstrap.Modal(document.getElementById('addWordModal')).show();
    } catch (error) {
        alert('Ошибка загрузки слов: ' + error.message);
    }
}

// Добавить слово пользователю
async function addWordToUser() {
    const wordId = document.getElementById('word-select').value;
    const type = document.getElementById('word-list-type').value;
    
    if (!wordId || !currentChatId) return;
    
    const endpoint = type === 'user' 
        ? `/admin/user-management/user-words/${currentChatId}/${wordId}`
        : `/admin/user-management/favorite-words/${currentChatId}/${wordId}`;
    
    try {
        const response = await fetch(endpoint, { method: 'POST' });
        if (!checkAuth(response)) return;
        
        if (!response.ok) {
            if (response.status === 400) {
                alert('Это слово уже добавлено');
                return;
            }
            throw new Error('HTTP ' + response.status);
        }
        
        bootstrap.Modal.getInstance(document.getElementById('addWordModal')).hide();
        
        if (type === 'user') {
            await loadUserWords();
        } else {
            await loadFavoriteWords();
        }
    } catch (error) {
        alert('Ошибка добавления слова: ' + error.message);
    }
}

// Удалить слово пользователя
async function deleteUserWord(wordId) {
    if (!confirm('Удалить это слово?')) return;
    
    try {
        const response = await fetch(`/admin/user-management/user-words/${currentChatId}/${wordId}`, {
            method: 'DELETE'
        });
        if (!checkAuth(response)) return;
        if (!response.ok) throw new Error('HTTP ' + response.status);
        
        await loadUserWords();
    } catch (error) {
        alert('Ошибка удаления: ' + error.message);
    }
}

// Удалить избранное слово
async function deleteFavoriteWord(wordId) {
    if (!confirm('Удалить это слово из избранного?')) return;
    
    try {
        const response = await fetch(`/admin/user-management/favorite-words/${currentChatId}/${wordId}`, {
            method: 'DELETE'
        });
        if (!checkAuth(response)) return;
        if (!response.ok) throw new Error('HTTP ' + response.status);
        
        await loadFavoriteWords();
    } catch (error) {
        alert('Ошибка удаления: ' + error.message);
    }
}

// Экранирование HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', loadUsers);