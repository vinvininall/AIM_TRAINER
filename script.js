// ========== STATE MANAGEMENT ==========
const appState = {
    currentMode: null,
    gameActive: false,
    score: 0,
    hits: 0,
    misses: 0,
    timeLeft: 60,
    targets: [],
    lastSpawnTime: 0
};

// ========== MODE CONFIGURATIONS ==========
const modeConfigs = {
    precision: {
        name: 'Precision Mode',
        targetSize: 50,
        maxTargets: 1,
        spawnDelay: 1000,
        targetLifetime: 2000,
        minDistance: 0
    },
    flick: {
        name: 'Flick Mode',
        targetSize: 60,
        maxTargets: 1,
        spawnDelay: 800,
        targetLifetime: 1500,
        minDistance: 400
    },
    multi: {
        name: 'Chaos Mode',
        targetSize: 55,
        maxTargets: 4,
        spawnDelay: 600,
        targetLifetime: 3000,
        minDistance: 150
    }
};

// ========== DOM ELEMENTS ==========
const elements = {
    homeScreen: document.getElementById('home-screen'),
    gameScreen: document.getElementById('game-screen'),
    endScreen: document.getElementById('end-screen'),
    playArea: document.getElementById('play-area'),
    crosshair: document.getElementById('crosshair'),
    timeValue: document.getElementById('time-value'),
    scoreValue: document.getElementById('score-value'),
    accuracyValue: document.getElementById('accuracy-value'),
    hitsValue: document.getElementById('hits-value'),
    backBtn: document.getElementById('back-btn'),
    retryBtn: document.getElementById('retry-btn'),
    homeBtn: document.getElementById('home-btn')
};

// ========== CURSOR TRACKING ==========
document.addEventListener('mousemove', (e) => {
    elements.crosshair.style.left = e.clientX - 10 + 'px';
    elements.crosshair.style.top = e.clientY - 10 + 'px';
});

// ========== MODE SELECTION ==========
document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
        startMode(card.dataset.mode);
    });
});

// ========== NAVIGATION ==========
elements.backBtn.addEventListener('click', returnToHome);
elements.homeBtn.addEventListener('click', returnToHome);
elements.retryBtn.addEventListener('click', () => {
    startMode(appState.currentMode);
});

// ========== GAME INITIALIZATION ==========
function startMode(mode) {
    appState.currentMode = mode;
    resetGameState();

    elements.homeScreen.classList.add('hidden');
    setTimeout(() => {
        elements.homeScreen.style.display = 'none';
        elements.gameScreen.classList.add('active');
        elements.crosshair.style.display = 'block';
        startCountdown();
    }, 500);
}

function resetGameState() {
    appState.score = 0;
    appState.hits = 0;
    appState.misses = 0;
    appState.timeLeft = 60;
    appState.gameActive = false;
    appState.targets = [];
    appState.lastSpawnTime = 0;
    elements.playArea.innerHTML = '';
    updateHUD();
}

// ========== COUNTDOWN ==========
function startCountdown() {
    let count = 3;
    const countdownEl = document.createElement('div');
    countdownEl.className = 'countdown';
    countdownEl.textContent = count;
    elements.playArea.appendChild(countdownEl);

    const interval = setInterval(() => {
        count--;
        if (count > 0) {
            countdownEl.textContent = count;
        } else {
            countdownEl.remove();
            clearInterval(interval);
            startGame();
        }
    }, 1000);
}

// ========== GAME LOOP ==========
function startGame() {
    appState.gameActive = true;
    const config = modeConfigs[appState.currentMode];

    const timerInterval = setInterval(() => {
        appState.timeLeft--;
        updateHUD();
        if (appState.timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);

    const spawnLoop = () => {
        if (!appState.gameActive) return;

        const now = Date.now();
        if (
            now - appState.lastSpawnTime > config.spawnDelay &&
            appState.targets.length < config.maxTargets
        ) {
            spawnTarget();
            appState.lastSpawnTime = now;
        }
        requestAnimationFrame(spawnLoop);
    };

    spawnLoop();
}

// ========== TARGET MANAGEMENT ==========
function spawnTarget() {
    const config = modeConfigs[appState.currentMode];
    const rect = elements.playArea.getBoundingClientRect();

    let x, y;
    let attempts = 0;

    do {
        x = Math.random() * (rect.width - config.targetSize);
        y = Math.random() * (rect.height - config.targetSize);
        attempts++;
    } while (!isValidPosition(x, y, config) && attempts < 50);

    const target = document.createElement('div');
    target.className = 'target';
    target.style.left = x + 'px';
    target.style.top = y + 'px';
    target.style.width = config.targetSize + 'px';
    target.style.height = config.targetSize + 'px';

    const data = { element: target, spawnTime: Date.now(), x, y };

    target.addEventListener('click', (e) => {
        e.stopPropagation();
        handleHit(data);
    });

    elements.playArea.appendChild(target);
    appState.targets.push(data);

    setTimeout(() => removeTarget(data), config.targetLifetime);
}

function isValidPosition(x, y, config) {
    if (config.minDistance === 0) return true;
    return appState.targets.every(t => {
        const dx = x - t.x;
        const dy = y - t.y;
        return Math.sqrt(dx * dx + dy * dy) >= config.minDistance;
    });
}

function removeTarget(data) {
    const i = appState.targets.indexOf(data);
    if (i > -1) {
        appState.targets.splice(i, 1);
        data.element.remove();
    }
}

// ========== HIT / MISS ==========
function handleHit(data) {
    const reaction = Date.now() - data.spawnTime;
    appState.score += 100 + (reaction < 500 ? 50 : 0);
    appState.hits++;
    showHitEffect(data.element);
    removeTarget(data);
    updateHUD();
}

elements.playArea.addEventListener('click', (e) => {
    if (appState.gameActive && e.target === elements.playArea) {
        appState.score = Math.max(0, appState.score - 50);
        appState.misses++;
        showMissEffect(e.clientX, e.clientY);
        updateHUD();
    }
});

// ========== EFFECTS ==========
function showHitEffect(el) {
    const r = el.getBoundingClientRect();
    const fx = document.createElement('div');
    fx.className = 'hit-effect';
    fx.style.left = r.left + r.width / 2 + 'px';
    fx.style.top = r.top + r.height / 2 + 'px';
    document.body.appendChild(fx);
    setTimeout(() => fx.remove(), 400);
}

function showMissEffect(x, y) {
    const fx = document.createElement('div');
    fx.className = 'miss-effect';
    fx.style.left = x + 'px';
    fx.style.top = y + 'px';
    document.body.appendChild(fx);
    setTimeout(() => fx.remove(), 500);
}

// ========== HUD ==========
function updateHUD() {
    elements.timeValue.textContent = appState.timeLeft;
    elements.scoreValue.textContent = appState.score;
    elements.hitsValue.textContent = appState.hits;
    const shots = appState.hits + appState.misses;
    elements.accuracyValue.textContent =
        shots ? Math.round((appState.hits / shots) * 100) + '%' : '0%';
}

// ========== END ==========
function endGame() {
    appState.gameActive = false;
    appState.targets.forEach(t => t.element.remove());
    appState.targets = [];

    const shots = appState.hits + appState.misses;
    const accuracy = shots ? Math.round((appState.hits / shots) * 100) : 0;

    document.getElementById('end-mode-name').textContent =
        modeConfigs[appState.currentMode].name;
    document.getElementById('final-score').textContent = appState.score;
    document.getElementById('final-accuracy').textContent = accuracy + '%';
    document.getElementById('final-hits').textContent = appState.hits;
    document.getElementById('final-misses').textContent = appState.misses;

    elements.endScreen.classList.add('active');
}

// ========== HOME ==========
function returnToHome() {
    appState.gameActive = false;
    appState.targets.forEach(t => t.element.remove());
    appState.targets = [];

    elements.gameScreen.classList.remove('active');
    elements.endScreen.classList.remove('active');
    elements.crosshair.style.display = 'none';
    elements.homeScreen.style.display = 'flex';

    setTimeout(() => {
        elements.homeScreen.classList.remove('hidden');
    }, 50);
}
