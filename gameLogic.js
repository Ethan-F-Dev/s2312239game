// ============================================================
// gameLogic.js
// 戰鬥核心模組。負責：戰鬥規則、CD、Canvas 繪製、Bot 決策執行點。
// 不負責：DOM 操作、頁面切換、按鈕 CSS、AI 決策本身。
// ============================================================

// ============================================================
// PART 0: 對外 hooks（由 main.js 注入）
// ============================================================
// gameLogic 不直接呼叫 uiRenderer，所有對外副作用都走 hooks。
let hooks = {
  onHud:         () => {},   // 每幀呼叫：(p1Hud, p2Hud) => void
  onAchievement: () => {},   // 成就觸發：(text, rgb, color) => void
  onGameOver:    () => {},   // 遊戲結束：(winnerText) => void
  onSound:       () => {},   // 音效：(name) => void
};

// ============================================================
// PART 1: 私有狀態（全部不 export）
// ============================================================

// ── 1.1 渲染上下文 ────────────────────────────────────────
let canvas, ctx, width, height;

// ── 1.2 戰鬥物件 ──────────────────────────────────────────
let p1, p2;

// ── 1.3 戰鬥實體 ──────────────────────────────────────────
let particles   = [];
let floatTexts  = [];
let projectiles = [];

// ── 1.4 戰鬥狀態 ──────────────────────────────────────────
let gameOver    = false;
let deathFocus  = null;
let timeScale   = 1.0;
let shakeAmount = 0;
let gameRunning = false;

// ── 1.5 定時器資源 ────────────────────────────────────────
let gameIntervals = [];
let gameTimeouts  = [];

// ── 1.6 輸入暫存（由 setMoveInput 寫入）──────────────────
const p1Touch = { joyX: 0, joyY: 0 };
const p2Touch = { joyX: 0, joyY: 0 };

// ── 1.7 Bot 決策回呼（由 setBotController 注入）──────────
// 簽名：(me, enemy) => { moveX, moveY, skill } | null
let botController = null;

// ============================================================
// PART 2: 核心資料
// ============================================================

// [PASTE] 把原 Index.html 裡的
//   const CHAR_DATA = Object.freeze([ ... ]);
// 整段貼進來（內容一字不改）。
// [NEW] 在前面加 export，因為 botAI.js 和 uiRenderer.js 要用。
export const CHAR_DATA = Object.freeze([
    // page 1
    { name: "駭爪",   hp: 2300, atk: 95,  speed: 3.35, color: "#9b59b6", s1Cd: 6000,  s2Cd: 11000, s3Cd: 55000, atkInt: 1000 },
    { name: "泰",     hp: 3400, atk: 100, speed: 3.0,  color: "#e67e22", s1Cd: 9000,  s2Cd: 10000, s3Cd: 35000, atkInt: 600  },
    { name: "聖昭者", hp: 3050, atk: 94,  speed: 3.1,  color: "#f1c40f", s1Cd: 5000,  s2Cd: 11000, s3Cd: 28000, atkInt: 900  },
    { name: "柳銅逸", hp: 3700, atk: 145, speed: 2.25, color: "#c0392b", s1Cd: 7000,  s2Cd: 10500, s3Cd: 35000, atkInt: 900  },
    { name: "劍客",   hp: 2200, atk: 9,   speed: 3.68, color: "#00bfff", s1Cd: 5500,  s2Cd: 12000, s3Cd: 40000, atkInt: 500  },
    { name: "急鳴",   hp: 2650, atk: 66,  speed: 4.3,  color: "#FFFF00", s1Cd: 6000,  s2Cd: 8500,  s3Cd: 55000, atkInt: 800  },
    // page 2
    { name: "統帥",   hp: 3900, atk: 300, speed: 3.2,  color: "#4b0082", s1Cd: 4000,  s2Cd: 6000,  s3Cd: 40000, atkInt: 800  },
    { name: "麥卡",   hp: 3650, atk: 170, speed: 2.5,  color: "#ffd700", s1Cd: 8000,  s2Cd: 12000, s3Cd: 35000, atkInt: 1000  },
    { name: "噬靂",   hp: 2400, atk: 150, speed: 3.0,  color: "#8b0000", s1Cd: 7000,  s2Cd: 12000, s3Cd: 25000, atkInt: 500  },
    { name: "博克",   hp: 3250, atk: 85,  speed: 3.5,  color: "#808080", s1Cd: 5000,  s2Cd: 10000, s3Cd: 35000, atkInt: 670  },
    { name: "悍涵",   hp: 3400, atk: 150, speed: 1.8,  color: "#ff69b4", s1Cd: 3000,  s2Cd: 8000,  s3Cd: 40000, atkInt: 2000 },
    { name: "火星",   hp: 2700, atk: 78,  speed: 2.0,  color: "#ff4500", s1Cd: 6000,  s2Cd: 10000, s3Cd: 40000, atkInt: 1100 },
    // page 3
    { name: "尼古拉斯", hp: 3100, atk: 150, speed: 2.2, color: "#a0a0a0", s1Cd: 8000, s2Cd: 9000,  s3Cd: 30000, atkInt: 1200 },
    { name: "境查",   hp: 2550, atk: 130, speed: 3.1,  color: "#113388", s1Cd: 7000,  s2Cd: 15000, s3Cd: 35000, atkInt: 1300 },
    { name: "卡爾森", hp: 2550, atk: 20,  speed: 3.7,  color: "#90EE90", s1Cd: 6500,  s2Cd: 7500,  s3Cd: 18000, atkInt: 400  },
    { name: "磐石",   hp: 2400, atk: 135, speed: 2.0,  color: "#4D4D4D", s1Cd: 5000,  s2Cd: 9000,  s3Cd: 15000, atkInt: 650  },
    { name: "特維",   hp: 3278, atk: 150, speed: 3.0,  color: "#025E00", s1Cd: 7000,  s2Cd: 6000,  s3Cd: 30000, atkInt: 920  },
    { name: "婭",     hp: 3600, atk: 90,  speed: 3.0,  color: "#ffcccc", s1Cd: 9000,  s2Cd: 16000, s3Cd: 35000, atkInt: 800  },
    // page 4
    { name: "寒朔",   hp: 2600, atk: 150, speed: 3.5,  color: "#e6e6e6", s1Cd: 10000, s2Cd: 12000, s3Cd: 50000, atkInt: 800  },
    { name: "離奧",   hp: 3500, atk: 199, speed: 2.5,  color: "#613D00", s1Cd: 10000, s2Cd: 15000, s3Cd: 35000, atkInt: 1000 },
    { name: "杰牢",   hp: 3200, atk: 160, speed: 3.7,  color: "#2750F5", s1Cd: 6500,  s2Cd: 7000,  s3Cd: 25000, atkInt: 1400 },
    { name: "帝衛祢", hp: 2600, atk: 100, speed: 3.6,  color: "#000080", s1Cd: 6000,  s2Cd: 12500, s3Cd: 25000, atkInt: 400  },
    { name: "深柏",   hp: 2600, atk: 230, speed: 3.5,  color: "#66356E", s1Cd: 6000,  s2Cd: 10000, s3Cd: 25000, atkInt: 500  },
    { name: "宇",     hp: 3300, atk: 550, speed: 3.5,  color: "#708BFF", s1Cd: 6000,  s2Cd: 12000, s3Cd: 35000, atkInt: 1500 },
    // page 5
    { name: "仁見狼", hp: 2100, atk: 50,  speed: 3.1,  color: "#941C04", s1Cd: 6000,  s2Cd: 8000,  s3Cd: 50000, atkInt: 860  },
    { name: "靜神",   hp: 2700, atk: 100, speed: 3.0,  color: "#8A2BE2", s1Cd: 7000,  s2Cd: 8000,  s3Cd: 45000, atkInt: 750  },
    { name: "玉杉",   hp: 3200, atk: 140, speed: 3.2,  color: "#228B22", s1Cd: 7000,  s2Cd: 14000, s3Cd: 35000, atkInt: 1000 },
    { name: "康絲特斯", hp: 2400, atk: 165, speed: 3.0, color: "#FF69B4", s1Cd: 7500, s2Cd: 12000, s3Cd: 35000, atkInt: 500  },
    { name: "玟亢",   hp: 2750, atk: 190, speed: 3.0,  color: "#D4AF37", s1Cd: 5000,  s2Cd: 10000, s3Cd: 20000, atkInt: 1100 },
    { name: "翼峰",   hp: 2300, atk: 69,  speed: 3.6,  color: "#D3D3D3", s1Cd: 8000,  s2Cd: 16000, s3Cd: 27000, atkInt: 600  },
    // page 6
    { name: "鎖鏈",   hp: 3650, atk: 150, speed: 3.0,  color: "#808080", s1Cd: 3500,  s2Cd: 10000, s3Cd: 30000, atkInt: 1000 },
    { name: "雨昊",   hp: 3200, atk: 105, speed: 3.4,  color: "#A9A9A9", s1Cd: 5000,  s2Cd: 8000,  s3Cd: 35000, atkInt: 500  },
    { name: "深海",   hp: 2610, atk: 95,  speed: 3.1,  color: "#1E90FF", s1Cd: 7500,  s2Cd: 8000,  s3Cd: 30000, atkInt: 450  },
    { name: "模仿者", hp: 2300, atk: 200, speed: 3.8,  color: "#E6E6FA", s1Cd: 8000,  s2Cd: 12000, s3Cd: 30000, atkInt: 1000 },
    { name: "七星蓮堂", hp: 3000, atk: 105, speed: 3.3, color: "#3cb371", s1Cd: 5000, s2Cd: 6000,  s3Cd: 20000, atkInt: 700  },
    { name: "溝比斯", hp: 2600, atk: 125, speed: 3.0,  color: "#32CD32", s1Cd: 8000,  s2Cd: 11000, s3Cd: 45000, atkInt: 1000 },
    // page 7
    { name: "零盤",   hp: 3200, atk: 145, speed: 2.6,  color: "#556b2f", s1Cd: 6000,  s2Cd: 15000, s3Cd: 35000, atkInt: 800  },
    { name: "陀羅",   hp: 3500, atk: 60,  speed: 3.5,  color: "#a9a9a9", s1Cd: 6000,  s2Cd: 8000,  s3Cd: 20000, atkInt: 500  },
    { name: "醫師",   hp: 3500, atk: 110, speed: 2.5,  color: "#1E3A8A", s1Cd: 5000,  s2Cd: 5000,  s3Cd: 30000, atkInt: 450  },
    { name: "元能宗師", hp: 3300, atk: 91, speed: 3.0, color: "#ffa500", s1Cd: 8500,  s2Cd: 12000, s3Cd: 40000, atkInt: 500  },
    { name: "智者",   hp: 2350, atk: 195, speed: 3.6,  color: "#87CEFA", s1Cd: 8000,  s2Cd: 12000, s3Cd: 35000, atkInt: 1400 },
    { name: "暗夜獵手", hp: 3000, atk: 1.0, speed: 3.1, color: "#2E2E2E", s1Cd: 5000, s2Cd: 8000,  s3Cd: 22000, atkInt: 1950 },
    // page 8
    { name: "史萊姆", hp: 2780, atk: 135, speed: 2.5,  color: "#32CD32", s1Cd: 2500,  s2Cd: 5000,  s3Cd: 25000, atkInt: 1500 },
    { name: "刀俠",   hp: 2670, atk: 145, speed: 3.3,  color: "#8B0000", s1Cd: 4000,  s2Cd: 9500,  s3Cd: 45000, atkInt: 800  },
    { name: "凌汐",   hp: 1000, atk: 22,  speed: 3.4,  color: "#27C5F5", s1Cd: 3000,  s2Cd: 8000,  s3Cd: 35000, atkInt: 300  },
    { name: "鹿冠",   hp: 2800, atk: 91,  speed: 3.2,  color: "#8B4513", s1Cd: 4000,  s2Cd: 7800,  s3Cd: 25000, atkInt: 600  },
    { name: "戮",     hp: 3000, atk: 50,  speed: 3.5,  color: "#FF2A00", s1Cd: 5000,  s2Cd: 9000,  s3Cd: 35000, atkInt: 1000 },
    { name: "韵淇",   hp: 2100, atk: 80,  speed: 3.2,  color: "#E48FFF", s1Cd: 5000,  s2Cd: 7000,  s3Cd: 40000, atkInt: 800  },
    // page 9
    { name: "茵",     hp: 3100, atk: 20,  speed: 3.4,  color: "#E37332", s1Cd: 5000,  s2Cd: 12000, s3Cd: 33000, atkInt: 100  },
    { name: "瑞艾斯", hp: 2450, atk: 160, speed: 3.6,  color: "#DEDEDE", s1Cd: 5000,  s2Cd: 8000,  s3Cd: 30000, atkInt: 400  },
    { name: "武爾杳杳", hp: 2150, atk: 110, speed: 2.8, color: "#FCDF6F", s1Cd: 500,  s2Cd: 500,   s3Cd: 500,   atkInt: 950  },
    { name: "麥克大師", hp: 2600, atk: 110, speed: 2.6, color: "#B09B9B", s1Cd: 5000, s2Cd: 15000, s3Cd: 45000, atkInt: 1100 },
    { name: "怒斧",   hp: 3000, atk: 100, speed: 3.0,  color: "#470024", s1Cd: 6500,  s2Cd: 9500,  s3Cd: 33000, atkInt: 1100 },
    { name: "芒果菠蘿", hp: 2300, atk: 130, speed: 2.3, color: "#EB7344", s1Cd: 5000,  s2Cd: 6000,  s3Cd: 30000, atkInt: 550  },
    // page 10
    { name: "菍",     hp: 2550, atk: 50,  speed: 3.3,  color: "#27D6F5", s1Cd: 5000,  s2Cd: 5000,  s3Cd: 30000, atkInt: 1000 },
    { name: "堅",     hp: 3600, atk: 50,  speed: 3.0,  color: "#6705F0", s1Cd: 10000, s2Cd: 13000, s3Cd: 45000, atkInt: 1500 }
]);

// ============================================================
// PART 3: 私有工具函式
// ============================================================

// [PASTE] 原 `function dist(a, b) { ... }`
function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// [PASTE+MODIFY] 原 `function resize() { ... }`
// 改動：把 `canvas` / `width` / `height` 改成模組私有變數（已在 PART 1.1 宣告）。
// 其餘一字不改。
function resize() {
  width  = window.innerWidth;
  height = window.innerHeight;
  canvas.width  = width;
  canvas.height = height;
}

// [PASTE] 原 `function setGameInterval(cb, d) { ... }`
function setGameInterval(cb, d) {
  const id = setInterval(cb, d);
  gameIntervals.push(id);
  return id;
}

// [PASTE] 原 `function setGameTimeout(cb, d) { ... }`
function setGameTimeout(cb, d) {
  const id = setTimeout(cb, d);
  gameTimeouts.push(id);
  return id;
}

// [PASTE] 原 `function clearGameTimers() { ... }`
function clearGameTimers() {
  gameIntervals.forEach(clearInterval);
  gameTimeouts.forEach(clearTimeout);
  gameIntervals = [];
  gameTimeouts  = [];
}

// ============================================================
// PART 4: 類別（原樣搬入，不需要改）
// ============================================================

// [PASTE] 原 `class Particle { ... }` 整段
class Particle {
  constructor(x, y, color, type = 'normal', emoji = '', alpha = 1.0, scale = 1.0, speed = null, angle = null) {
    // ... 原樣 ...
  }
  update() { /* ... 原樣 ... */ }
  draw()   { /* ... 原樣 ... */ }
}

// [PASTE] 原 `class Projectile { ... }` 整段
class Projectile {
  constructor(...) { /* ... 原樣 ... */ }
  update() { /* ... 原樣 ... */ }
  draw()   { /* ... 原樣 ... */ }
}

// [PASTE] 原 `class FloatText { ... }` 整段
class FloatText {
  constructor(x, y, text, color, size = 24) { /* ... 原樣 ... */ }
  update() { /* ... 原樣 ... */ }
}

// [PASTE] 原 `class Player { ... }` 整段
// ⚠️ 這個類別極長（含所有角色 flag）。整段貼進來，一字不改。
// ⚠️ Player 內部若呼叫 castAtk / castS1 / dist 等，JS function hoisting 會處理，
//    不需要調整順序。
class Player {
  constructor(id, charIdx, x, y) {
    // ... 原樣（含所有角色 flag 初始化）...
  }
  update(dt) {
    // ... 原樣 ...
  }
  // ... 你原本的其他方法 ...
  heal(amount)         { /* ... 原樣 ... */ }
  takeDamage(dmg, src) { /* ... 原樣 ... */ }
  applyStatus(type, ms){ /* ... 原樣 ... */ }
}

// ============================================================
// PART 5: 技能施放函式（原樣搬入）
// ============================================================

// [PASTE] 原 `function castAtk(p) { ... }` 整段
function castAtk(p) {
  // ... 原樣 ...
}

// [PASTE] 原 `function castS1(p) { ... }` 整段
function castS1(p) {
  // ... 原樣 ...
}

// [PASTE] 原 `function castS2(p) { ... }` 整段
function castS2(p) {
  // ... 原樣 ...
}

// [PASTE] 原 `function castS3(p) { ... }` 整段
function castS3(p) {
  // ... 原樣 ...
}

// [PASTE] 原 `function castRecover(p) { ... }` 整段
function castRecover(p) {
  // ... 原樣 ...
}

// [PASTE] 原 `function castEx(p) { ... }` 整段
function castEx(p) {
  // ... 原樣 ...
}

// [PASTE+MODIFY] 原 `function playSkillSound(...) { ... }`（如果有）
// 改動：函式內若直接播聲音（Audio/DOM），改成呼叫 hooks.onSound(name)。
// 若原本就沒有這個函式，整段略過。
function playSkillSound(name) {
  hooks.onSound(name);
}

// ============================================================
// PART 6: 成就觸發（原 showAchievement 的呼叫點改造）
// ============================================================
// [DELETE] 原 `function showAchievement(text, bannerRGB, textColor) { ... }`
// → 整段搬到 uiRenderer.js。
//
// [NEW] 在 gameLogic.js 內，所有原本呼叫 showAchievement(...) 的地方，
//       改成呼叫 hooks.onAchievement(...)。
//
// ⚠️ 搜尋原檔中所有 `showAchievement(` 出現的位置，例如：
//    - gameLoop 內火星大招的「天外來星」
//    - 其他成就觸發點
//    每一處都改成：
//      hooks.onAchievement("天外來星", "255, 69, 0", "#ffffff");
//
// 這個 PART 不需要新增函式，只是提醒你改呼叫點。

// ============================================================
// PART 7: HUD 規則（原 updateButtonCD 拆分後的規則部分）
// ============================================================

// [PASTE+MODIFY] 原 `function updateButtonCD(p, prefix) { ... }`
// 改動：
//   1. 刪掉所有 DOM 操作（classList / innerText / style.opacity）
//   2. 保留所有 if 判斷（規則）
//   3. 回傳純資料物件
function collectHud(p) {
  const out = {};
  for (const k of ['s1', 's2', 's3', 'recover', 'atk', 'ex']) {
    // [PASTE] 原本 updateButtonCD 裡這一段的 disabled 判斷：
    let disabled =
      p.status.stunned > 0 || p.status.taunted > 0 || p.status.frozen > 0 ||
      p.status.bound > 0 ||
      (p.status.disarmed > 0 && k !== 'recover' && k !== 'atk' && k !== 'ex') ||
      (p.status.losegrip > 0 && k !== 'recover' && k !== 's1' && k !== 's2' && k !== 's3');

    if (p.isCasting) {
      if (p.charIdx === 1 && p.taiS1Active && k === 'atk') disabled = false;
      else disabled = true;
    }
    if (p.charIdx === 3  && k === 's3' && (p.status.stunned > 0 || p.isLock)) disabled = true;
    if (p.charIdx === 11 && k === 's3' && p.energy < 500)  disabled = true;
    if (p.charIdx === 17 && k === 's3' && p.cd.s1 < 1 && p.cd.s2 < 1 && p.hp > 1440) disabled = true;
    if (p.charIdx === 27 && k === 'atk' && p.hp < 1000) disabled = true;

    // [PASTE] 原本 updateButtonCD 裡這一段的 text 判斷：
    let text;
    if (p.charIdx === 11 && k === 's3' && p.energy < 500) text = '❌';
    else if (p.charIdx === 17 && k === 's3' && p.cd.s1 < 1 && p.cd.s2 < 1 && p.hp > 1440) text = '❌';
    else if (p.cd[k] > 0) text = String(Math.ceil(p.cd[k] / 1000));
    else text = k === 'recover' ? '復'
              : k === 's3'      ? '終'
              : k === 'atk'     ? '攻'
              : k === 'ex'      ? '嘲'
              : k.slice(1);

    out[k] = { disabled, cdMs: p.cd[k], text, dimmed: p.cd[k] > 0 };
  }
  return out;
}

// ============================================================
// PART 8: 主迴圈與繪製
// ============================================================

// [PASTE+MODIFY] 原 `function gameLoop() { ... }`
// 改動點（共 3 處）：
//   A. `p1.update(dt); p2.update(dt);` 之後，加入 Bot 決策執行
//   B. 原本的 `updateButtonCD(p1, "p1"); updateButtonCD(p2, "p2");`
//      改成 `hooks.onHud(collectHud(p1), collectHud(p2));`
//   C. 原本的 `showAchievement(...)` 呼叫（若有）改成 `hooks.onAchievement(...)`
function gameLoop() {
  if (!gameRunning) return;

  const dt = 16.6;
  p1.update(dt);
  p2.update(dt);

  // ★ [NEW] A: Bot 決策執行
  // botController 由 main.js 注入，只回傳「想做什麼」，這裡負責套用。
  if (botController) {
    const action = botController(p2, p1);
    if (action) {
      if (typeof action.moveX === 'number') p2Touch.joyX = action.moveX;
      if (typeof action.moveY === 'number') p2Touch.joyY = action.moveY;
      if (action.skill) {
        // 走 handleInput 的規則檢查，避免 Bot 無視 isCasting 限制
        handleInput(2, action.skill);
      }
    }
  }

  // [PASTE] 原 gameLoop 中 `[p1, p2].forEach(p => { ... })` 整段
  // （含 joystick 移動、taunt / suction、Mars 飛行、邊界 clamp）
  // 注意：原碼 `const t = p.id === 1 ? p1Touch : p2Touch;` 保持不變，
  //       因為 p1Touch / p2Touch 現在是模組私有變數，行為一致。
  [p1, p2].forEach(p => {
    const t = p.id === 1 ? p1Touch : p2Touch;
    if (!p.isLock && !p.isDying) {
      p.x += t.joyX * p.speed * p.buffs.speed;
      p.y += t.joyY * p.speed * p.buffs.speed;
    }

    // ... 原樣：forced movements ...

    // ... 原樣：Mars S3 飛行 ...

    // ... 原樣：其他角色特殊位移 ...

    // ... 原樣：邊界 clamp ...
  });

  // [PASTE] 原 `projectiles.forEach(p => p.update()); projectiles = ...;` 等三行
  projectiles.forEach(p => p.update());
  projectiles = projectiles.filter(p => p.life > 0);
  particles.forEach(p => p.update());
  particles = particles.filter(p => p.life > 0);
  floatTexts.forEach(t => t.update());
  floatTexts = floatTexts.filter(t => t.life > 0);
  if (shakeAmount > 0) shakeAmount *= 0.85;

  draw();

  // ★ [NEW] B: 原本 updateButtonCD 兩行改成這樣
  hooks.onHud(collectHud(p1), collectHud(p2));

  requestAnimationFrame(gameLoop);
}

// [PASTE] 原 `function draw() { ... }` 整段，一字不改。
// ⚠️ 整段 draw 極長（含所有角色 VFX）。原樣貼入，不需要拆。
// ⚠️ 若 draw 內有 showAchievement(...) 呼叫點，改成 hooks.onAchievement(...)。
function draw() {
  // ... 原樣 ...
}

// ============================================================
// PART 9: 對外介面（export）
// ============================================================

// [NEW] 初始化：由 main.js 呼叫一次
export function init(canvasEl, injectedHooks) {
  canvas = canvasEl;
  ctx    = canvas.getContext('2d');
  if (injectedHooks) hooks = { ...hooks, ...injectedHooks };
  resize();
  window.addEventListener('resize', resize);
}

// [NEW] 開始一局：由 main.js 的 startPvP / startPractice 呼叫
export function startMatch(charIdx1, charIdx2) {
  clearGameTimers();
  p1 = new Player(1, charIdx1, width  * 0.25, height / 2);
  p2 = new Player(2, charIdx2, width  * 0.75, height / 2);
  p1.target = p2;
  p2.target = p1;
  gameOver    = false;
  gameRunning = true;
  requestAnimationFrame(gameLoop);
}

// [NEW] 停止當前對局：由 main.js 的 goHome / 重新開始前呼叫
export function stopMatch() {
  gameRunning = false;
  clearGameTimers();
}

// [NEW] 按鈕輸入：由 main.js 的 bindInput 呼叫
// [PASTE+MODIFY] 這裡的規則檢查，是從原 bindButtons 的 setupBtn 內搬過來。
export function handleInput(pid, type) {
  const p = pid === 1 ? p1 : p2;
  if (!p) return;
  // ★ 原本 setupBtn 內的這行規則檢查搬到這裡：
  if (p.isCasting && !(p.charIdx === 1 && p.taiS1Active && type === 'atk')) return;

  // ★ 原本 setupBtn 內的動作派發搬到這裡：
  if (type === 'atk')          castAtk(p);
  else if (type === 's1')      castS1(p);
  else if (type === 's2')      castS2(p);
  else if (type === 's3')      castS3(p);
  else if (type === 'recover') castRecover(p);
  else if (type === 'ex')      castEx(p);
}

// [NEW] 搖桿輸入：由 main.js 的 bindJoystick 呼叫
export function setMoveInput(pid, x, y) {
  if (pid === 1) { p1Touch.joyX = x; p1Touch.joyY = y; }
  else           { p2Touch.joyX = x; p2Touch.joyY = y; }
}

// [NEW] 每幀讀 HUD：由 main.js 的 tickHud 呼叫（也可改成 gameLoop 內直接 hooks.onHud）
export function getHudState(pid) {
  return collectHud(pid === 1 ? p1 : p2);
}

// [NEW] 注入 Bot 決策：由 main.js 的 startPractice 呼叫
// fn 簽名：(me, enemy) => { moveX, moveY, skill } | null
export function setBotController(fn) {
  botController = fn;
}

// [NEW] 停止 Bot（回 PvP 或回首頁時呼叫）
export function clearBotController() {
  botController = null;
}
