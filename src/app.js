// Data
const museums = [
    { id: 1, name: "Курский областной краеведческий музей", description: "Узнайте историю Курского края от древнейших времен до наших дней", address: "ул. Луначарского, 6", latitude: 51.7368, longitude: 36.1997, type: "museum", rating: 4.1, icon: "🏛️", offer: "Скидка 15% для участников проекта" },
    { id: 2, name: "Музей 'Курский соловей'", description: "Символ Курского края - легендарный соловей через века и эпохи", address: "ул. Садовая, 21", latitude: 51.7451, longitude: 36.2003, type: "museum", rating: 4.5, icon: "🐦", offer: "Бесплатный буклет об истории соловья" },
    { id: 3, name: "Музей археологии", description: "Сокровища древних времен - первый в России региональный музей археологии", address: "ул. Пионеров, 6", latitude: 51.7520, longitude: 36.2047, type: "museum", rating: 4.6, icon: "🏺", offer: "Welcome drink в кафе музея" },
    { id: 4, name: "Картинная галерея им. Дейнеки", description: "Шедевры мировой живописи - работы европейских художников 16-21 веков", address: "ул. Красной Армии, 32", latitude: 51.7387, longitude: 36.1878, type: "museum", rating: 4.3, icon: "🎨", offer: "Посещение выставки + скидка 10%" },
    { id: 5, name: "Литературный музей", description: "Голоса курских писателей - история литературной жизни региона", address: "ул. Садовая, 21", latitude: 51.7451, longitude: 36.2003, type: "museum", rating: 4.2, icon: "📚", offer: "Бесплатная книга о Курске" },
    { id: 6, name: "Планетарий Курской области", description: "Путешествие в космос - звезды, планеты и великие космонавты", address: "ул. Международная, 1", latitude: 51.7476, longitude: 36.1623, type: "museum", rating: 4.4, icon: "🌌", offer: "Посещение шоу + кофе в буфете" }
];

const restaurants = [
    { id: 101, name: "Seasons Restaurant", description: "Авторская кухня в зеленом оазисе - экодизайн и фантазийные салаты", address: "ул. Красной Армии, 12", latitude: 51.7387, longitude: 36.1878, type: "restaurant", cuisine: "авторская кухня", rating: 4.6, icon: "🌿", offer: "Скидка 15% на основные блюда" },
    { id: 102, name: "Bloom Coffee", description: "Кофе и цветы - единственное заведение города с цветочным баром", address: "ул. Димитрова, 66", latitude: 51.7455, longitude: 36.1658, type: "cafe", cuisine: "кафе, завтраки", rating: 4.5, icon: "☕", offer: "Букетик свежих цветов в подарок" },
    { id: 103, name: "Ресторан SAVA", description: "Европейская кухня и панорамный вид - одна из крупнейших карт стейков", address: "ул. Ленина, 12", latitude: 51.7409, longitude: 36.2089, type: "restaurant", cuisine: "стейки, европейская", rating: 4.4, icon: "🥩", offer: "Welcome drink + скидка 20% на стейки" },
    { id: 104, name: "Кальян-бар Botanica", description: "Зелень и атмосфера - два пространства для релакса и вечеринок", address: "ул. Мирная, 41", latitude: 51.7331, longitude: 36.1989, type: "bar", cuisine: "кальян-бар, молодежное", rating: 4.3, icon: "🌱", offer: "Первая порция леденцов бесплатно" },
    { id: 105, name: "Гастро-Бар Гуарана", description: "Авторская кухня в экодизайне - сочетание желтых и синих цветов с растениями", address: "ул. Александра Невского, 8В", latitude: 51.7298, longitude: 36.1856, type: "gastro_bar", cuisine: "авторская кухня", rating: 4.5, icon: "🍽️", offer: "Скидка 25% на авторские блюда" },
    { id: 106, name: "Кафе Introvert", description: "Стильный интерьер для фотосессий - завтраки весь день", address: "ул. Магистральная, 2", latitude: 51.7553, longitude: 36.2047, type: "cafe", cuisine: "кафе, завтраки", rating: 4.4, icon: "📸", offer: "Десерт в подарок при чеке от 500р" },
    { id: 107, name: "Ресторан 'Диканька'", description: "Европейская и русская кухня - традиционное меню для всей семьи", address: "ул. Ленина, 50", latitude: 51.7424, longitude: 36.2156, type: "restaurant", cuisine: "русская, европейская", rating: 4.5, icon: "🍖", offer: "Скидка 15% на все напитки" },
    { id: 108, name: "Ресторан Быковский", description: "Итальянская и японская кухня - меню от бренд-шефа", address: "ул. Кирова, 15", latitude: 51.7395, longitude: 36.1667, type: "restaurant", cuisine: "итальянская, японская", rating: 4.6, icon: "🍜", offer: "Бесплатная закуска к основному блюду" },
    { id: 109, name: "Ресторан 'Морской конёк'", description: "Первый рыбный ресторан Черноземья - средиземноморская и азиатская кухни", address: "ул. Сомова, 25", latitude: 51.7368, longitude: 36.1748, type: "restaurant", cuisine: "морепродукты, средиземноморская", rating: 4.5, icon: "🦞", offer: "Специальная карта лояльности" },
    { id: 110, name: "'Испанский' - сыроварня", description: "Сыры собственного производства - моцарелла, страчателла, буррата", address: "ул. Азовская, 8", latitude: 51.7442, longitude: 36.2231, type: "restaurant", cuisine: "сыроварня, гастрономия", rating: 4.7, icon: "🧀", offer: "Дегустация сыров 30% дешевле" }
];

const achievements = [
    { id: 1, name: "Первый шаг", description: "Посетить 1 место", type: "exploration", requirement: 1, reward: 5, icon: "👣" },
    { id: 2, name: "Исследователь", description: "Посетить 5 мест", type: "exploration", requirement: 5, reward: 10, icon: "🗺️" },
    { id: 3, name: "Знаток истории", description: "Посетить все 6 музеев", type: "museum_lover", requirement: 6, requirementType: "museums", reward: 25, icon: "🏛️" },
    { id: 4, name: "Гастроман", description: "Посетить 5 гастроточек", type: "gastro_lover", requirement: 5, requirementType: "restaurants", reward: 25, icon: "🍽️" },
    { id: 5, name: "Конкистадор вкуса", description: "Посетить 10 гастроточек", type: "gastro_master", requirement: 10, requirementType: "restaurants", reward: 50, icon: "👨‍🍳" },
    { id: 6, name: "Путешественник", description: "Посетить 10 мест", type: "traveler", requirement: 10, reward: 30, icon: "✈️" },
    { id: 7, name: "Элита Курска", description: "Посетить 15 мест", type: "elite", requirement: 15, reward: 75, icon: "👑" },
    { id: 8, name: "Легенда города", description: "Посетить все 16 мест", type: "legend", requirement: 16, requirementType: "all", reward: 100, icon: "🌟" }
];

const allPlaces = [...museums, ...restaurants];

// Map instance
let map = null;
let markers = [];

// App State
const appState = {
    user: {
        name: '',
        avatar: '',
        level: 1,
        experience: 0,
        visits: [],
        unlockedAchievements: []
    },
    currentView: 'welcomeView',
    currentFilter: 'all',
    selectedPlace: null
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initWelcomeScreen();
    initNavigation();
    initTabs();
    initModal();
});

// Welcome Screen
function initWelcomeScreen() {
    const userNameInput = document.getElementById('userName');
    const startButton = document.getElementById('startButton');
    const avatarOptions = document.querySelectorAll('.avatar-option');
    
    let selectedAvatar = '';
    
    avatarOptions.forEach(option => {
        option.addEventListener('click', () => {
            avatarOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedAvatar = option.dataset.avatar;
            checkStartButton();
        });
    });
    
    userNameInput.addEventListener('input', checkStartButton);
    
    function checkStartButton() {
        const name = userNameInput.value.trim();
        startButton.disabled = !(name && selectedAvatar);
    }
    
    startButton.addEventListener('click', () => {
        appState.user.name = userNameInput.value.trim();
        appState.user.avatar = selectedAvatar;
        startApp();
    });
}

function startApp() {
    document.getElementById('bottomNav').style.display = 'flex';
    updateAllUI();
    initMap();
    renderAchievements();
    renderOffers();
    navigateTo('mapView');
}

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const view = item.dataset.view;
            navigateTo(view);
            
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function navigateTo(viewId) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    appState.currentView = viewId;
    
    if (viewId === 'passportView') {
        renderStamps();
    }
    
    // Invalidate map size when switching to map view
    if (viewId === 'mapView' && map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    }
}

// Tabs
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            appState.currentFilter = tab.dataset.filter;
            filterMapMarkers();
        });
    });
}

// Initialize Map
function initMap() {
    if (map) {
        map.remove();
    }
    
    // Create map centered on Kursk
    map = L.map('mapContainer').setView([51.7381, 36.1927], 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
    
    // Add markers for all places
    addMapMarkers();
}

// Add markers to map
function addMapMarkers() {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    const filter = appState.currentFilter;
    let placesToShow = allPlaces;
    
    if (filter === 'museum') {
        placesToShow = museums;
    } else if (filter === 'restaurant') {
        placesToShow = restaurants;
    }
    
    placesToShow.forEach((place, index) => {
        const isVisited = appState.user.visits.some(v => v.id === place.id);
        
        // Create custom icon
        const iconHtml = isVisited ? 
            `<div class="custom-marker" style="filter: hue-rotate(90deg);">${place.icon}</div>` : 
            `<div class="custom-marker">${place.icon}</div>`;
        
        const customIcon = L.divIcon({
            html: iconHtml,
            className: '',
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            popupAnchor: [0, -20]
        });
        
        // Create marker
        const marker = L.marker([place.latitude, place.longitude], {
            icon: customIcon
        }).addTo(map);
        
        // Create popup content
        const popupContent = createPopupContent(place, isVisited);
        
        // Bind popup
        marker.bindPopup(popupContent, {
            maxWidth: 300,
            className: 'custom-popup'
        });
        
        // Add click handler for visit button
        marker.on('popupopen', () => {
            const visitBtn = document.getElementById(`visit-btn-${place.id}`);
            if (visitBtn) {
                visitBtn.addEventListener('click', () => {
                    visitPlace(place);
                    marker.closePopup();
                    // Update markers
                    addMapMarkers();
                });
            }
        });
        
        markers.push(marker);
    });
}

// Create popup content HTML
function createPopupContent(place, isVisited) {
    const statusHtml = isVisited ? 
        '<div class="map-popup-status visited">✓ Посещено</div>' : 
        '<div class="map-popup-status not-visited">Не посещено</div>';
    
    const buttonHtml = isVisited ? 
        '<button class="map-popup-button" disabled>Уже посещено</button>' : 
        `<button class="map-popup-button" id="visit-btn-${place.id}">Отметить посещение</button>`;
    
    return `
        <div class="map-popup">
            <div class="map-popup-header">
                <div class="map-popup-icon">${place.icon}</div>
                <div class="map-popup-title">
                    <div class="map-popup-name">${place.name}</div>
                    <div class="map-popup-address">📍 ${place.address}</div>
                </div>
            </div>
            <div class="map-popup-description">${place.description}</div>
            <div class="map-popup-offer">🎁 ${place.offer}</div>
            ${statusHtml}
            ${buttonHtml}
        </div>
    `;
}

// Filter map markers
function filterMapMarkers() {
    addMapMarkers();
}

// Modal
function initModal() {
    const modal = document.getElementById('placeModal');
    const closeButton = document.getElementById('modalClose');
    const visitButton = document.getElementById('modalVisit');
    
    closeButton.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    visitButton.addEventListener('click', () => {
        if (appState.selectedPlace) {
            visitPlace(appState.selectedPlace);
            modal.classList.remove('active');
        }
    });
}

function showPlaceModal(placeId) {
    const place = allPlaces.find(p => p.id === placeId);
    if (!place) return;
    
    appState.selectedPlace = place;
    
    document.getElementById('modalIcon').textContent = place.icon;
    document.getElementById('modalName').textContent = place.name;
    document.getElementById('modalAddress').textContent = '📍 ' + place.address;
    document.getElementById('modalDescription').textContent = place.description;
    document.getElementById('modalOffer').textContent = place.offer;
    
    const visitButton = document.getElementById('modalVisit');
    const isVisited = appState.user.visits.some(v => v.id === place.id);
    
    if (isVisited) {
        visitButton.textContent = 'Уже посещено ✅';
        visitButton.disabled = true;
    } else {
        visitButton.textContent = 'Отметить посещение';
        visitButton.disabled = false;
    }
    
    document.getElementById('placeModal').classList.add('active');
}

// Visit Place
function visitPlace(place) {
    const isAlreadyVisited = appState.user.visits.some(v => v.id === place.id);
    if (isAlreadyVisited) return;
    
    const visit = {
        id: place.id,
        name: place.name,
        icon: place.icon,
        type: place.type,
        date: new Date().toLocaleDateString('ru-RU')
    };
    
    appState.user.visits.push(visit);
    
    // Check achievements
    const newAchievements = checkAchievements();
    
    // Update UI
    updateAllUI();
    addMapMarkers();
    renderAchievements();
    
    // Show notification
    let message = `🎉 Посещение отмечено! +5 опыта`;
    if (newAchievements.length > 0) {
        const achievementNames = newAchievements.map(a => a.name).join(', ');
        message += `\n🏆 Достижение разблокировано: ${achievementNames}!`;
    }
    showNotification(message);
}

// Check Achievements
function checkAchievements() {
    const newAchievements = [];
    const totalVisits = appState.user.visits.length;
    const museumVisits = appState.user.visits.filter(v => v.type === 'museum').length;
    const restaurantVisits = appState.user.visits.filter(v => v.type !== 'museum').length;
    
    achievements.forEach(achievement => {
        const isUnlocked = appState.user.unlockedAchievements.includes(achievement.id);
        if (isUnlocked) return;
        
        let shouldUnlock = false;
        
        if (achievement.requirementType === 'museums') {
            shouldUnlock = museumVisits >= achievement.requirement;
        } else if (achievement.requirementType === 'restaurants') {
            shouldUnlock = restaurantVisits >= achievement.requirement;
        } else if (achievement.requirementType === 'all') {
            shouldUnlock = totalVisits >= achievement.requirement;
        } else {
            shouldUnlock = totalVisits >= achievement.requirement;
        }
        
        if (shouldUnlock) {
            appState.user.unlockedAchievements.push(achievement.id);
            appState.user.experience += achievement.reward;
            newAchievements.push(achievement);
        }
    });
    
    // Add base experience for visit
    appState.user.experience += 5;
    
    // Update level
    updateLevel();
    
    return newAchievements;
}

// Update Level
function updateLevel() {
    let requiredXP = 50;
    let newLevel = 1;
    let totalXP = appState.user.experience;
    
    while (totalXP >= requiredXP) {
        totalXP -= requiredXP;
        newLevel++;
        
        if (newLevel <= 3) {
            requiredXP = 50;
        } else if (newLevel <= 6) {
            requiredXP = 100;
        } else {
            requiredXP = 150;
        }
    }
    
    appState.user.level = Math.min(newLevel, 10);
}

// Update UI
function updateAllUI() {
    const { name, avatar, level, experience } = appState.user;
    
    // Calculate progress
    let requiredXP = 50;
    if (level > 3 && level <= 6) requiredXP = 100;
    else if (level > 6) requiredXP = 150;
    
    let currentLevelXP = experience;
    let totalXPForPreviousLevels = 0;
    
    for (let i = 1; i < level; i++) {
        if (i <= 3) totalXPForPreviousLevels += 50;
        else if (i <= 6) totalXPForPreviousLevels += 100;
        else totalXPForPreviousLevels += 150;
    }
    
    currentLevelXP = experience - totalXPForPreviousLevels;
    const progress = Math.min((currentLevelXP / requiredXP) * 100, 100);
    
    // Header
    document.getElementById('headerAvatar').textContent = avatar;
    document.getElementById('headerName').textContent = name;
    document.getElementById('headerLevel').textContent = `Уровень ${level}`;
    document.getElementById('headerProgress').style.width = `${progress}%`;
    
    // Passport
    document.getElementById('passportAvatar').textContent = avatar;
    document.getElementById('passportName').textContent = name;
    document.getElementById('passportLevel').textContent = `Уровень ${level} • ${currentLevelXP}/${requiredXP} опыта`;
    document.getElementById('passportProgress').style.width = `${progress}%`;
    document.getElementById('totalVisits').textContent = appState.user.visits.length;
    
    // Profile
    document.getElementById('profileAvatar').textContent = avatar;
    document.getElementById('profileName').textContent = name;
    document.getElementById('profileLevel').textContent = `Уровень ${level}`;
    document.getElementById('profileVisits').textContent = appState.user.visits.length;
    document.getElementById('profileLevel2').textContent = level;
    document.getElementById('profileAchievements').textContent = appState.user.unlockedAchievements.length;
}

// Render Stamps
function renderStamps() {
    const stampsList = document.getElementById('stampsList');
    
    if (appState.user.visits.length === 0) {
        stampsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🗺️</div>
                <p>Вы еще не посетили ни одного места.<br>Начните свое путешествие!</p>
            </div>
        `;
        return;
    }
    
    stampsList.innerHTML = appState.user.visits.map(visit => `
        <div class="stamp-card">
            <div class="stamp-icon">${visit.icon}</div>
            <div class="stamp-info">
                <div class="stamp-name">${visit.name}</div>
                <div class="stamp-date">📅 ${visit.date}</div>
            </div>
        </div>
    `).join('');
}

// Render Achievements
function renderAchievements() {
    const achievementsList = document.getElementById('achievementsList');
    const totalVisits = appState.user.visits.length;
    const museumVisits = appState.user.visits.filter(v => v.type === 'museum').length;
    const restaurantVisits = appState.user.visits.filter(v => v.type !== 'museum').length;
    
    achievementsList.innerHTML = achievements.map(achievement => {
        const isUnlocked = appState.user.unlockedAchievements.includes(achievement.id);
        
        let currentProgress = totalVisits;
        if (achievement.requirementType === 'museums') {
            currentProgress = museumVisits;
        } else if (achievement.requirementType === 'restaurants') {
            currentProgress = restaurantVisits;
        }
        
        const progressText = `${Math.min(currentProgress, achievement.requirement)}/${achievement.requirement}`;
        
        return `
            <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
                <span class="achievement-icon">${achievement.icon}</span>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
                <div class="achievement-progress">${progressText}</div>
                <div class="achievement-reward">⭐ +${achievement.reward} опыта</div>
            </div>
        `;
    }).join('');
}

// Render Offers
function renderOffers() {
    const offersList = document.getElementById('offersList');
    
    offersList.innerHTML = restaurants.map(restaurant => `
        <div class="offer-card">
            <div class="offer-header">
                <div>
                    <div class="offer-name">${restaurant.name}</div>
                </div>
                <div class="qr-icon">📱</div>
            </div>
            <div class="offer-text">🎁 ${restaurant.offer}</div>
            <div class="offer-code">CODE: ${restaurant.name.substring(0, 3).toUpperCase()}${restaurant.id}</div>
        </div>
    `).join('');
}

// Notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Reset Profile
document.getElementById('resetButton').addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите начать заново? Весь прогресс будет потерян.')) {
        appState.user = {
            name: appState.user.name,
            avatar: appState.user.avatar,
            level: 1,
            experience: 0,
            visits: [],
            unlockedAchievements: []
        };
        
        updateAllUI();
        renderPlaces();
        renderStamps();
        renderAchievements();
        showNotification('Прогресс сброшен. Начните путешествие заново!');
    }
});