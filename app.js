const ingredientIcons = {
    '牛肉': '食材图标/牛肉.png',
    '羊肉': '食材图标/羊肉.png',
    '猪肉': '食材图标/猪肉.png',
    '鸡肉': '食材图标/鸡肉.png',
    '鸭肉': '食材图标/鸭肉.png',
    '鹅肉': '食材图标/鹅肉.png',
    '虾滑': '食材图标/虾滑.png',
    '牛肉丸': '食材图标/牛肉丸.png',
    '乌鸡卷': '食材图标/乌鸡卷.png',
    '午餐肉': '食材图标/午餐肉.png',
    '小郡肝': '食材图标/小郡肝.png',
    '虾': '食材图标/虾.png',
    '蟹': '食材图标/螃蟹.png',
    '鱼丸': '食材图标/鱼丸.png',
    '鱿鱼': '食材图标/鱿鱼.png',
    '蛤蜊': '食材图标/蛤蜊.png',
    '扇贝': '食材图标/扇贝.png',
    '鱼片': '食材图标/鱼片.png',
    '虾饺': '食材图标/虾饺.png',
    '蟹味棒': '食材图标/蟹味棒.png',
    '毛肚': '食材图标/毛肚.png',
    '鸭肠': '食材图标/鸭肠.png',
    '黄喉': '食材图标/黄喉.png',
    '脑花': '食材图标/脑花.png',
    '血旺': '食材图标/血旺.png',
    '牛百叶': '食材图标/牛百叶.png',
    '白菜': '食材图标/白菜.png',
    '菠菜': '食材图标/菠菜.png',
    '生菜': '食材图标/生菜.png',
    '金针菇': '食材图标/金针菇.png',
    '香菇': '食材图标/香菇.png',
    '藕片': '食材图标/藕片.png',
    '土豆': '食材图标/土豆.png',
    '萝卜': '食材图标/萝卜.png',
    '海带': '食材图标/海带.png',
    '海带芽': '食材图标/海带芽.png',
    '海带苗': '食材图标/海带苗.png',
    '娃娃菜': '食材图标/娃娃菜.png',
    '油麦菜': '食材图标/油麦菜.png',
    '茼蒿': '食材图标/茼蒿.png',
    '竹笋': '食材图标/竹笋.png',
    '西兰花': '食材图标/西兰花.png',
    '豆腐': '食材图标/豆腐.png',
    '腐竹': '食材图标/腐竹.png',
    '豆芽': '食材图标/豆芽.png',
    '魔芋': '食材图标/魔芋.png',
    '鱼豆腐': '食材图标/鱼豆腐.png',
    '鱼籽福袋': '食材图标/鱼籽福袋.png',
    '面条': '食材图标/面条.png',
    '粉丝': '食材图标/粉丝.png',
    '年糕': '食材图标/年糕.png',
    '饺子': '食材图标/饺子.png',
    '汤圆': '食材图标/汤圆.png',
    '宽粉': '食材图标/宽粉.png',
    '方便面': '食材图标/方便面.png'
};

const defaultIngredients = {
    '肉类': [
        { name: '牛肉', icon: ingredientIcons['牛肉'], time: 10 },
        { name: '羊肉', icon: ingredientIcons['羊肉'], time: 12 },
        { name: '猪肉', icon: ingredientIcons['猪肉'], time: 15 },
        { name: '鸡肉', icon: ingredientIcons['鸡肉'], time: 10 },
        { name: '鸭肉', icon: ingredientIcons['鸭肉'], time: 12 },
        { name: '鹅肉', icon: ingredientIcons['鹅肉'], time: 15 },
        { name: '虾滑', icon: ingredientIcons['虾滑'], time: 10 },
        { name: '牛肉丸', icon: ingredientIcons['牛肉丸'], time: 15 },
        { name: '乌鸡卷', icon: ingredientIcons['乌鸡卷'], time: 12 },
        { name: '午餐肉', icon: ingredientIcons['午餐肉'], time: 120 },
        { name: '小郡肝', icon: ingredientIcons['小郡肝'], time: 180 }
    ],
    '海鲜': [
        { name: '虾', icon: ingredientIcons['虾'], time: 8 },
        { name: '蟹', icon: ingredientIcons['蟹'], time: 600 },
        { name: '鱼丸', icon: ingredientIcons['鱼丸'], time: 8 },
        { name: '鱿鱼', icon: ingredientIcons['鱿鱼'], time: 8 },
        { name: '扇贝', icon: ingredientIcons['扇贝'], time: 8 },
        { name: '鱼片', icon: ingredientIcons['鱼片'], time: 8 },
        { name: '虾饺', icon: ingredientIcons['虾饺'], time: 8 },
        { name: '蟹味棒', icon: ingredientIcons['蟹味棒'], time: 120 }
    ],
    '内脏': [
        { name: '毛肚', icon: ingredientIcons['毛肚'], time: 15 },
        { name: '鸭肠', icon: ingredientIcons['鸭肠'], time: 30 },
        { name: '黄喉', icon: ingredientIcons['黄喉'], time: 25 },
        { name: '脑花', icon: ingredientIcons['脑花'], time: 600 },
        { name: '血旺', icon: ingredientIcons['血旺'], time: 600 },
        { name: '牛百叶', icon: ingredientIcons['牛百叶'], time: 15 }
    ],
    '蔬菜': [
        { name: '白菜', icon: ingredientIcons['白菜'], time: 180 },
        { name: '菠菜', icon: ingredientIcons['菠菜'], time: 120 },
        { name: '生菜', icon: ingredientIcons['生菜'], time: 120 },
        { name: '金针菇', icon: ingredientIcons['金针菇'], time: 300 },
        { name: '香菇', icon: ingredientIcons['香菇'], time: 360 },
        { name: '藕片', icon: ingredientIcons['藕片'], time: 180 },
        { name: '土豆', icon: ingredientIcons['土豆'], time: 300 },
        { name: '萝卜', icon: ingredientIcons['萝卜'], time: 300 },
        { name: '海带', icon: ingredientIcons['海带'], time: 180 },
        { name: '海带苗', icon: ingredientIcons['海带苗'], time: 60 },
        { name: '油麦菜', icon: ingredientIcons['油麦菜'], time: 120 },
        { name: '茼蒿', icon: ingredientIcons['茼蒿'], time: 120 },
        { name: '竹笋', icon: ingredientIcons['竹笋'], time: 180 },
        { name: '西兰花', icon: ingredientIcons['西兰花'], time: 120 }
    ],
    '豆制品': [
        { name: '豆腐', icon: ingredientIcons['豆腐'], time: 480 },
        { name: '腐竹', icon: ingredientIcons['腐竹'], time: 360 },
        { name: '魔芋', icon: ingredientIcons['魔芋'], time: 300 },
        { name: '鱼豆腐', icon: ingredientIcons['鱼豆腐'], time: 120 },
        { name: '鱼籽福袋', icon: ingredientIcons['鱼籽福袋'], time: 180 }
    ],
    '主食': [
        { name: '面条', icon: ingredientIcons['面条'], time: 240 },
        { name: '粉丝', icon: ingredientIcons['粉丝'], time: 180 },
        { name: '年糕', icon: ingredientIcons['年糕'], time: 300 },
        { name: '饺子', icon: ingredientIcons['饺子'], time: 360 },
        { name: '汤圆', icon: ingredientIcons['汤圆'], time: 300 },
        { name: '方便面', icon: ingredientIcons['方便面'], time: 180 }
    ]
};

const defaultPresetAlarms = [3, 5, 10, 15];

class HotpotCompanion {
    constructor() {
        this.selectedIngredients = [];
        this.cookingItems = [];
        this.alarms = [];
        this.customIngredients = {};
        this.presetAlarms = [];
        this.sectionOrder = ['section-ingredientGrid', 'section-alarmSection', 'section-cookingList', 'section-alarmList'];
        this.modifiedIngredientTimes = {};
        this.currentEditingItem = null;
        this.synth = window.speechSynthesis;
        this.loadFromStorage();
        this.init();
    }

    init() {
        this.renderIngredientGrid();
        this.renderPresetAlarms();
        this.renderIngredientLibrary();
        this.setupEventListeners();
        this.setupSwipeGestures();
        this.setupDragAndDrop();
    }

    loadFromStorage() {
        const storedSelected = localStorage.getItem('selectedIngredients');
        const storedCustom = localStorage.getItem('customIngredients');
        const storedPresets = localStorage.getItem('presetAlarms');
        const storedSectionOrder = localStorage.getItem('sectionOrder');
        const storedModifiedTimes = localStorage.getItem('modifiedIngredientTimes');
        const hasInitialized = localStorage.getItem('appInitialized');

        if (storedSelected) {
            this.selectedIngredients = JSON.parse(storedSelected);
        } else if (hasInitialized) {
            // 如果已经初始化过，但没有选中食材，则保持为空数组
            this.selectedIngredients = [];
        } else {
            // 首次使用，设置默认食材
            this.selectedIngredients = this.getDefaultSelectedIngredients();
            localStorage.setItem('appInitialized', 'true');
        }

        if (storedCustom) {
            this.customIngredients = JSON.parse(storedCustom);
        }

        if (storedPresets) {
            this.presetAlarms = JSON.parse(storedPresets);
        } else {
            this.presetAlarms = [...defaultPresetAlarms];
        }

        if (storedSectionOrder) {
            this.sectionOrder = JSON.parse(storedSectionOrder);
        }

        if (storedModifiedTimes) {
            this.modifiedIngredientTimes = JSON.parse(storedModifiedTimes);
        }
    }

    saveToStorage() {
        localStorage.setItem('selectedIngredients', JSON.stringify(this.selectedIngredients));
        localStorage.setItem('customIngredients', JSON.stringify(this.customIngredients));
        localStorage.setItem('presetAlarms', JSON.stringify(this.presetAlarms));
        localStorage.setItem('sectionOrder', JSON.stringify(this.sectionOrder));
        localStorage.setItem('modifiedIngredientTimes', JSON.stringify(this.modifiedIngredientTimes));
    }

    getDefaultSelectedIngredients() {
        const allIngredients = this.getAllIngredients();
        const defaults = [];
        
        if (allIngredients['肉类']) {
            const beef = allIngredients['肉类'].find(item => item.name === '牛肉');
            if (beef) defaults.push({ ...beef, category: '肉类' });
        }
        
        if (allIngredients['内脏']) {
            const brain = allIngredients['内脏'].find(item => item.name === '脑花');
            if (brain) defaults.push({ ...brain, category: '内脏' });
        }
        
        if (allIngredients['蔬菜']) {
            const potato = allIngredients['蔬菜'].find(item => item.name === '土豆');
            const broccoli = allIngredients['蔬菜'].find(item => item.name === '西兰花');
            if (potato) defaults.push({ ...potato, category: '蔬菜' });
            if (broccoli) defaults.push({ ...broccoli, category: '蔬菜' });
        }
        
        return defaults;
    }

    getAllIngredients() {
        const all = {};
        
        Object.keys(this.customIngredients).forEach(category => {
            if (!all[category]) {
                all[category] = [];
            }
            all[category].push(...this.customIngredients[category]);
        });
        
        Object.keys(defaultIngredients).forEach(category => {
            if (!all[category]) {
                all[category] = [];
            }
            all[category].push(...defaultIngredients[category]);
        });
        
        return all;
    }

    renderIngredientGrid() {
        const grid = document.getElementById('ingredientGrid');
        grid.innerHTML = '';

        this.selectedIngredients.forEach(ingredient => {
            const card = this.createIngredientCard(ingredient);
            grid.appendChild(card);
        });
    }

    createIngredientCard(ingredient) {
        const card = document.createElement('div');
        card.className = 'ingredient-card';
        
        const key = `${ingredient.category}-${ingredient.name}`;
        const displayTime = this.modifiedIngredientTimes[key] || ingredient.time;
        
        const isImage = ingredient.icon.endsWith('.png');
        const iconHtml = isImage 
            ? `<img src="${ingredient.icon}" alt="${ingredient.name}">` 
            : ingredient.icon;
        
        card.innerHTML = `
            <div class="ingredient-icon">${iconHtml}</div>
            <div class="ingredient-name">${ingredient.name}</div>
            <div class="ingredient-time">${displayTime}秒</div>
        `;
        card.addEventListener('click', () => this.startCooking(ingredient, displayTime));
        return card;
    }

    startCooking(ingredient, time = null) {
        const cookingTime = time || ingredient.time;
        const cookingItem = {
            id: Date.now(),
            ...ingredient,
            remainingTime: cookingTime,
            totalTime: cookingTime,
            interval: null
        };

        this.cookingItems.push(cookingItem);
        this.renderCookingItems();
        this.startTimer(cookingItem);
    }

    startTimer(cookingItem) {
        cookingItem.interval = setInterval(() => {
            cookingItem.remainingTime--;
            this.updateCookingItemDisplay(cookingItem);

            if (cookingItem.remainingTime <= 0) {
                this.stopCooking(cookingItem.id, true);
            }
        }, 1000);
    }

    updateCookingItemDisplay(cookingItem) {
        const itemElement = document.querySelector(`[data-id="${cookingItem.id}"]`);
        if (itemElement) {
            const timerElement = itemElement.querySelector('.item-timer');
            timerElement.textContent = `${cookingItem.remainingTime}秒`;
        }
    }

    stopCooking(id, completed = false) {
        const index = this.cookingItems.findIndex(item => item.id === id);
        if (index !== -1) {
            const item = this.cookingItems[index];
            if (item.interval) {
                clearInterval(item.interval);
            }

            if (completed) {
                item.remainingTime = 0;
                this.renderCookingItems();
                this.playVoiceNotification();
                this.markAsDone(id);
            } else {
                this.cookingItems.splice(index, 1);
                this.renderCookingItems();
            }
        }
    }

    markAsDone(id) {
        const itemElement = document.querySelector(`[data-id="${id}"]`);
        if (itemElement) {
            itemElement.classList.add('done');
            setTimeout(() => {
                const index = this.cookingItems.findIndex(item => item.id === id);
                if (index !== -1) {
                    this.cookingItems.splice(index, 1);
                    this.renderCookingItems();
                }
            }, 5000);
        }
    }

    renderCookingItems() {
        const container = document.getElementById('cookingItems');
        container.innerHTML = '';

        this.cookingItems.forEach(item => {
            const element = document.createElement('div');
            element.className = 'cooking-item';
            element.setAttribute('data-id', item.id);
            
            const isImage = item.icon.endsWith('.png');
            const iconHtml = isImage 
                ? `<img src="${item.icon}" alt="${item.name}">` 
                : item.icon;
            
            element.innerHTML = `
                <div class="item-info">
                    <span class="item-icon">${iconHtml}</span>
                    <span class="item-name">${item.name}</span>
                    <span class="item-timer">${item.remainingTime}秒</span>
                </div>
                <div class="item-actions">
                    <button class="action-btn delete">停止</button>
                </div>
            `;
            
            const stopBtn = element.querySelector('.action-btn.delete');
            stopBtn.addEventListener('click', () => this.stopCooking(item.id));
            container.appendChild(element);
        });
    }

    renderPresetAlarms() {
        const container = document.getElementById('presetAlarms');
        container.innerHTML = '';

        this.presetAlarms.forEach(time => {
            const btn = document.createElement('button');
            btn.className = 'preset-alarm-btn';
            btn.textContent = `${time}分钟`;
            btn.addEventListener('click', () => this.startAlarm(time * 60));
            container.appendChild(btn);
        });

        const settingsBtn = document.createElement('button');
        settingsBtn.className = 'settings-btn';
        settingsBtn.id = 'settingsBtn';
        settingsBtn.textContent = '⚙️';
        settingsBtn.addEventListener('click', () => this.openSettingsModal());
        container.appendChild(settingsBtn);
    }

    startAlarm(seconds) {
        const alarm = {
            id: Date.now(),
            remainingTime: seconds,
            totalTime: seconds,
            interval: null
        };

        this.alarms.push(alarm);
        this.renderAlarms();
        this.startAlarmTimer(alarm);
    }

    startAlarmTimer(alarm) {
        alarm.interval = setInterval(() => {
            alarm.remainingTime--;
            this.updateAlarmDisplay(alarm);

            if (alarm.remainingTime <= 0) {
                this.stopAlarm(alarm.id, true);
            }
        }, 1000);
    }

    updateAlarmDisplay(alarm) {
        const itemElement = document.querySelector(`[data-alarm-id="${alarm.id}"]`);
        if (itemElement) {
            const timerElement = itemElement.querySelector('.item-timer');
            const minutes = Math.floor(alarm.remainingTime / 60);
            const secs = alarm.remainingTime % 60;
            timerElement.textContent = `${minutes}:${secs.toString().padStart(2, '0')}`;
        }
    }

    stopAlarm(id, completed = false) {
        const index = this.alarms.findIndex(alarm => alarm.id === id);
        if (index !== -1) {
            const alarm = this.alarms[index];
            if (alarm.interval) {
                clearInterval(alarm.interval);
            }

            if (completed) {
                alarm.remainingTime = 0;
                this.renderAlarms();
                this.playVoiceNotification();
                this.markAlarmAsDone(id);
            } else {
                this.alarms.splice(index, 1);
                this.renderAlarms();
            }
        }
    }

    markAlarmAsDone(id) {
        const itemElement = document.querySelector(`[data-alarm-id="${id}"]`);
        if (itemElement) {
            itemElement.classList.add('done');
            setTimeout(() => {
                const index = this.alarms.findIndex(alarm => alarm.id === id);
                if (index !== -1) {
                    this.alarms.splice(index, 1);
                    this.renderAlarms();
                }
            }, 5000);
        }
    }

    renderAlarms() {
        const container = document.getElementById('alarmItems');
        container.innerHTML = '';

        this.alarms.forEach(alarm => {
            const element = document.createElement('div');
            element.className = 'alarm-item';
            element.setAttribute('data-alarm-id', alarm.id);
            const minutes = Math.floor(alarm.remainingTime / 60);
            const secs = alarm.remainingTime % 60;
            element.innerHTML = `
                <div class="item-info">
                    <span class="item-icon">⏰</span>
                    <span class="item-name">闹钟</span>
                    <span class="item-timer">${minutes}:${secs.toString().padStart(2, '0')}</span>
                </div>
                <div class="item-actions">
                    <button class="action-btn delete">停止</button>
                </div>
            `;
            
            const stopBtn = element.querySelector('.action-btn.delete');
            stopBtn.addEventListener('click', () => this.stopAlarm(alarm.id));
            
            container.appendChild(element);
        });
    }

    renderIngredientLibrary() {
        const container = document.getElementById('ingredientCategories');
        container.innerHTML = '';

        const allIngredients = this.getAllIngredients();

        Object.entries(allIngredients).forEach(([category, items]) => {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'category';

            const title = document.createElement('div');
            title.className = 'category-title';
            title.textContent = category;
            categoryDiv.appendChild(title);

            const itemsDiv = document.createElement('div');
            itemsDiv.className = 'category-items';

            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'library-ingredient-card';
                const isSelected = this.selectedIngredients.some(
                    selected => selected.name === item.name && selected.category === category
                );
                if (isSelected) {
                    card.classList.add('selected');
                }

                const key = `${category}-${item.name}`;
                const displayTime = this.modifiedIngredientTimes[key] || item.time;

                const isImage = item.icon.endsWith('.png');
                const iconHtml = isImage 
                    ? `<img src="${item.icon}" alt="${item.name}">` 
                    : item.icon;

                card.innerHTML = `
                    <div class="library-ingredient-icon">${iconHtml}</div>
                    <div class="library-ingredient-name">${item.name}</div>
                    <div class="library-ingredient-time">
                        <span class="time-display">${displayTime}秒</span>
                        <button class="edit-time-btn" data-category="${category}" data-name="${item.name}" data-time="${item.time}">⚙️</button>
                    </div>
                `;

                card.addEventListener('click', (e) => {
                    if (!e.target.classList.contains('edit-time-btn')) {
                        this.toggleIngredientSelection(item, category, card);
                    }
                });

                const editBtn = card.querySelector('.edit-time-btn');
                editBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.openEditTimeModal(item, category);
                });

                itemsDiv.appendChild(card);
            });

            categoryDiv.appendChild(itemsDiv);
            container.appendChild(categoryDiv);
        });
    }

    openEditTimeModal(item, category) {
        const key = `${category}-${item.name}`;
        const currentTime = this.modifiedIngredientTimes[key] || item.time;
        
        document.getElementById('editTimeModalTitle').textContent = `编辑${item.name}的烹饪时间`;
        document.getElementById('editTimeInput').value = currentTime;
        document.getElementById('editTimeModal').classList.add('show');
        
        this.currentEditingItem = { item, category, key };
    }

    closeEditTimeModal() {
        document.getElementById('editTimeModal').classList.remove('show');
        this.currentEditingItem = null;
    }

    saveEditedTime() {
        if (!this.currentEditingItem) return;
        
        const input = document.getElementById('editTimeInput');
        const time = parseInt(input.value);
        
        if (!isNaN(time) && time >= 1 && time <= 600) {
            this.modifiedIngredientTimes[this.currentEditingItem.key] = time;
            this.saveToStorage();
            this.renderIngredientLibrary();
            this.renderIngredientGrid();
            this.closeEditTimeModal();
        } else {
            alert('请输入1-600秒之间的有效时间');
        }
    }

    adjustTime(delta) {
        const input = document.getElementById('editTimeInput');
        let time = parseInt(input.value) || 0;
        time += delta;
        
        if (time < 1) time = 1;
        if (time > 600) time = 600;
        
        input.value = time;
    }

    toggleIngredientSelection(item, category, cardElement) {
        const existingIndex = this.selectedIngredients.findIndex(
            selected => selected.name === item.name && selected.category === category
        );

        if (existingIndex !== -1) {
            this.selectedIngredients.splice(existingIndex, 1);
            cardElement.classList.remove('selected');
        } else {
            this.selectedIngredients.push({ ...item, category });
            cardElement.classList.add('selected');
        }

        this.saveToStorage();
        this.renderIngredientGrid();
    }

    addCustomIngredient() {
        const name = document.getElementById('customIngredientName').value.trim();
        const icon = document.getElementById('customIngredientIcon').value.trim() || '🍽️';
        const time = parseInt(document.getElementById('customIngredientTime').value);

        if (!name || !time || time < 1 || time > 600) {
            alert('请填写完整的食材信息，烹饪时间必须在1-600秒之间');
            return;
        }

        const category = '自定义';
        if (!this.customIngredients[category]) {
            this.customIngredients[category] = [];
        }

        this.customIngredients[category].push({ name, icon, time });
        this.saveToStorage();
        this.renderIngredientLibrary();

        document.getElementById('customIngredientName').value = '';
        document.getElementById('customIngredientIcon').value = '';
        document.getElementById('customIngredientTime').value = '';
    }

    addCustomAlarm() {
        const input = document.getElementById('customTime');
        const time = parseInt(input.value);

        if (!time || time < 1 || time > 60) {
            alert('请输入1-60分钟之间的时间');
            return;
        }

        input.value = '';
        this.startAlarm(time * 60);
    }

    playVoiceNotification() {
        if (this.synth) {
            const utterance = new SpeechSynthesisUtterance('熟了熟了快吃吧，熟了熟了快吃吧');
            utterance.lang = 'zh-CN';
            utterance.rate = 1.2;
            utterance.pitch = 1.3;
            this.synth.speak(utterance);
        }
    }

    openLibrary() {
        document.getElementById('ingredientLibrary').classList.add('open');
        document.getElementById('overlay').classList.add('show');
        document.getElementById('fridgeIcon').classList.add('open');
        document.getElementById('fridgeImage').src = 'images/食材库打开状态.png';
    }

    closeLibrary() {
        document.getElementById('ingredientLibrary').classList.remove('open');
        document.getElementById('overlay').classList.remove('show');
        document.getElementById('fridgeIcon').classList.remove('open');
        document.getElementById('fridgeImage').src = 'images/食材库关闭状态.png';
    }

    openSettingsModal() {
        document.getElementById('settingsModal').classList.add('show');
        this.renderPresetList();
    }

    closeSettingsModal() {
        document.getElementById('settingsModal').classList.remove('show');
    }

    renderPresetList() {
        const container = document.getElementById('presetList');
        container.innerHTML = '';

        this.presetAlarms.forEach(time => {
            const item = document.createElement('div');
            item.className = 'preset-item';
            item.innerHTML = `
                <span>${time}分钟</span>
                <button class="delete-preset" data-time="${time}">删除</button>
            `;

            const deleteBtn = item.querySelector('.delete-preset');
            deleteBtn.addEventListener('click', () => this.deletePreset(time));

            container.appendChild(item);
        });
    }

    deletePreset(time) {
        const index = this.presetAlarms.indexOf(time);
        if (index !== -1) {
            this.presetAlarms.splice(index, 1);
            this.saveToStorage();
            this.renderPresetList();
            this.renderPresetAlarms();
        }
    }

    addPreset() {
        const input = document.getElementById('newPresetTime');
        const time = parseInt(input.value);

        if (!time || time < 1 || time > 60) {
            alert('请输入1-60分钟之间的时间');
            return;
        }

        if (!this.presetAlarms.includes(time)) {
            this.presetAlarms.push(time);
            this.presetAlarms.sort((a, b) => a - b);
            this.saveToStorage();
            this.renderPresetList();
            this.renderPresetAlarms();
        }

        input.value = '';
    }

    setupEventListeners() {
        document.getElementById('fridgeIcon').addEventListener('click', () => this.openLibrary());
        document.getElementById('closeLibrary').addEventListener('click', () => this.closeLibrary());
        document.getElementById('overlay').addEventListener('click', () => this.closeLibrary());
        document.getElementById('addCustomIngredient').addEventListener('click', () => this.addCustomIngredient());
        document.getElementById('addCustomAlarm').addEventListener('click', () => this.addCustomAlarm());
        document.getElementById('closeSettingsModal').addEventListener('click', () => this.closeSettingsModal());
        document.getElementById('addPresetBtn').addEventListener('click', () => this.addPreset());
        document.getElementById('closeEditTimeModal').addEventListener('click', () => this.closeEditTimeModal());
        document.getElementById('saveTimeBtn').addEventListener('click', () => this.saveEditedTime());
        document.getElementById('decreaseTime').addEventListener('click', () => this.adjustTime(-1));
        document.getElementById('increaseTime').addEventListener('click', () => this.adjustTime(1));

        document.getElementById('customTime').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addCustomAlarm();
            }
        });

        document.getElementById('newPresetTime').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addPreset();
            }
        });

        document.getElementById('editTimeInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveEditedTime();
            }
        });
    }

    setupSwipeGestures() {
        let touchStartX = 0;
        let touchEndX = 0;
        const swipeThreshold = 50;

        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, false);

        let mouseStartX = 0;
        let mouseEndX = 0;
        let isDragging = false;

        document.addEventListener('mousedown', (e) => {
            mouseStartX = e.clientX;
            isDragging = true;
        }, false);

        document.addEventListener('mouseup', (e) => {
            if (isDragging) {
                mouseEndX = e.clientX;
                handleMouseSwipe();
                isDragging = false;
            }
        }, false);

        const handleSwipe = () => {
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.openLibrary();
                } else {
                    this.closeLibrary();
                }
            }
        };

        const handleMouseSwipe = () => {
            const diff = mouseStartX - mouseEndX;
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.openLibrary();
                } else {
                    this.closeLibrary();
                }
            }
        };
    }

    setupDragAndDrop() {
        const main = document.querySelector('main');
        let draggedItem = null;
        let placeholder = null;
        let longPressTimer = null;
        const longPressDelay = 500;
        let isDragging = false;
        let startY = 0;
        let currentY = 0;

        const sections = document.querySelectorAll('.draggable-section');

        sections.forEach(section => {
            const header = section.querySelector('.section-header');
            
            const handleStart = (e) => {
                const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
                startY = clientY;
                longPressTimer = setTimeout(() => {
                    isDragging = true;
                    draggedItem = section;
                    section.classList.add('dragging');
                    
                    placeholder = document.createElement('div');
                    placeholder.className = 'drag-placeholder';
                    placeholder.style.height = section.offsetHeight + 'px';
                    placeholder.style.width = section.offsetWidth + 'px';
                    
                    document.addEventListener('mousemove', handleMove);
                    document.addEventListener('touchmove', handleMove, { passive: false });
                    document.addEventListener('mouseup', handleEnd);
                    document.addEventListener('touchend', handleEnd);
                }, longPressDelay);
            };

            const handleMove = (e) => {
                if (!isDragging || !draggedItem) return;
                e.preventDefault();
                
                const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
                currentY = clientY;
                
                const afterElement = getDragAfterElement(main, currentY);
                if (afterElement == null) {
                    main.appendChild(placeholder);
                } else {
                    main.insertBefore(placeholder, afterElement);
                }
            };

            const handleEnd = (e) => {
                clearTimeout(longPressTimer);
                
                if (isDragging && draggedItem) {
                    draggedItem.classList.remove('dragging');
                    
                    if (placeholder && placeholder.parentNode) {
                        const afterElement = getDragAfterElement(main, currentY);
                        if (afterElement == null) {
                            main.appendChild(draggedItem);
                        } else {
                            main.insertBefore(draggedItem, afterElement);
                        }
                        
                        if (placeholder.parentNode) {
                            placeholder.parentNode.removeChild(placeholder);
                        }
                        
                        this.updateSectionOrder();
                    }
                    
                    draggedItem = null;
                    placeholder = null;
                    isDragging = false;
                }
                
                document.removeEventListener('mousemove', handleMove);
                document.removeEventListener('touchmove', handleMove);
                document.removeEventListener('mouseup', handleEnd);
                document.removeEventListener('touchend', handleEnd);
            };

            header.addEventListener('mousedown', handleStart);
            header.addEventListener('touchstart', handleStart, { passive: true });
        });

        function getDragAfterElement(container, y) {
            const draggableElements = [...container.querySelectorAll('.draggable-section:not(.dragging)')];
            
            return draggableElements.reduce((closest, child) => {
                const box = child.getBoundingClientRect();
                const offset = y - box.top - box.height / 2;
                if (offset < 0 && offset > closest.offset) {
                    return { offset: offset, element: child };
                } else {
                    return closest;
                }
            }, { offset: Number.NEGATIVE_INFINITY }).element;
        }
    }

    updateSectionOrder() {
        const sections = document.querySelectorAll('.draggable-section');
        this.sectionOrder = Array.from(sections).map(section => section.id);
        this.saveToStorage();
    }
}

const app = new HotpotCompanion();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then((registration) => {
                console.log('ServiceWorker registration successful');
            })
            .catch((error) => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}