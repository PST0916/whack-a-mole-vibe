/*
 * Vibe Coding ⛳️
 * 想像一下：我們要做一個 3x3 的草原，有 9 個洞。
 * 任務：把「地鼠」隨機從某個洞冒出來，玩家點到就 +1 分。
 * 30 秒倒數，時間到就結算。Let's vibe & build 🧱
 */

// === 0) 先收集畫面上的元素 (把需要互動的東西都抓好) ===
const board = document.querySelector(".board");
const holes = [...document.querySelectorAll(".hole")];
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const difficultySel = document.getElementById("difficulty");

// === 1) 遊戲狀態 (state) — 我們把會改變的值集中管理 ===
let score = 0;
let timeLeft = 30;
let gameActive = false;        // 有沒有在玩
let popLoopId = null;          // 控制「地鼠持續冒出」的迴圈
let currentUpIndex = -1;       // 現在哪個洞有地鼠在上面
let hideTimer = null;          // 控制「地鼠多久後消失」

// 難度：控制「地鼠停留多久」與「間隔多久再冒下一隻」(毫秒)
const DIFFICULTY = {
  easy:   { upFor: 900, gap: 650 },
  normal: { upFor: 750, gap: 550 },
  hard:   { upFor: 600, gap: 450 }
};

// === 2) 輔助函式：隨機挑一個洞，但不要連續重複同一個 ===
function pickRandomHole(lastIndex){
  let idx;
  do {
    idx = Math.floor(Math.random() * holes.length);
  } while (idx === lastIndex);
  return idx;
}

// === 3) 讓某個洞「冒出地鼠」 ===
function popOnce(){
  // 如果遊戲沒開始，就不要再冒了
  if (!gameActive) return;

  const { upFor, gap } = DIFFICULTY[difficultySel.value];

  // 先把上一個洞關掉
  if (currentUpIndex >= 0) {
    holes[currentUpIndex].classList.remove("up");
    holes[currentUpIndex].dataset.up = "false";
  }

  // 選一個新的洞冒出來
  currentUpIndex = pickRandomHole(currentUpIndex);
  const hole = holes[currentUpIndex];
  hole.classList.add("up");
  hole.dataset.up = "true";

  // 幫這隻地鼠放上「表情」(文字/emoji)，讓畫面更可愛
  renderFace(hole, "🐹");

  // 在 upFor 毫秒後讓牠下去 (除非已經被打到了)
  clearTimeout(hideTimer);
  hideTimer = setTimeout(()=>{
    hideMole(hole);
  }, upFor);

  // 安排下一隻 (gap 毫秒後再來)
  clearTimeout(popLoopId);
  popLoopId = setTimeout(popOnce, upFor + gap);
}

// === 4) 把地鼠藏起來 ===
function hideMole(hole){
  if (!hole) return;
  hole.classList.remove("up");
  hole.dataset.up = "false";
  // 保留表情節點，等下次再替換
}

// === 5) 點擊/打到地鼠 ===
function bonk(event){
  const hole = event.currentTarget;
  // 只有在「遊戲進行中」且「該洞真的有地鼠」時才算分
  if (!gameActive || hole.dataset.up !== "true") return;
  // 加分 & 視覺回饋
  score += 1;
  scoreEl.textContent = String(score);
  hole.classList.add("bonk");
  setTimeout(()=> hole.classList.remove("bonk"), 220);
  // 立刻把這隻收回去，避免連點刷分
  hideMole(hole);
}

// 讓鍵盤也能打到地鼠 (Space/Enter)
function onKeyDown(e){
  if (!gameActive) return;
  if (e.code === "Space" || e.code === "Enter"){
    if (currentUpIndex >= 0){
      const hole = holes[currentUpIndex];
      // 模擬點擊
      hole.click();
    }
  }
}

// === 6) 開始與結束遊戲 ===
function startGame(){
  if (gameActive) return;
  gameActive = true;
  score = 0;
  timeLeft = 30;
  scoreEl.textContent = "0";
  timeEl.textContent = String(timeLeft);
  startBtn.disabled = true;
  difficultySel.disabled = true;

  // 安全清理任何舊的計時
  clearTimeout(popLoopId);
  clearTimeout(hideTimer);

  // 啟動地鼠循環 & 倒數
  popOnce();
  tick();
}

function endGame(){
  gameActive = false;
  clearTimeout(popLoopId);
  clearTimeout(hideTimer);
  // 收起任何殘留地鼠
  if (currentUpIndex >= 0){
    hideMole(holes[currentUpIndex]);
    currentUpIndex = -1;
  }

  startBtn.disabled = false;
  difficultySel.disabled = false;

  // 小小提示
  alert(`時間到！你的分數是 ${score} 分 🏆`);
}

// 每秒遞減時間
function tick(){
  if (!gameActive) return;
  timeLeft -= 1;
  timeEl.textContent = String(timeLeft);
  if (timeLeft <= 0){
    endGame();
    return;
  }
  setTimeout(tick, 1000);
}

// === 7) 畫出表情 (如果 face 節點不存在就建立一個) ===
function renderFace(hole, emoji){
  let face = hole.querySelector(".face");
  if (!face){
    face = document.createElement("div");
    face.className = "face";
    hole.appendChild(face);
  }
  face.textContent = emoji;
}

// === 8) 綁定事件 ===
holes.forEach(hole => {
  hole.addEventListener("click", bonk);
});
document.addEventListener("keydown", onKeyDown);
startBtn.addEventListener("click", startGame);

// 收尾：一開始先把臉繪製好 (但不冒出)，讓畫面更豐富
holes.forEach(h => renderFace(h, "🐹"));