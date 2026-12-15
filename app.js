(function () {
  "use strict";

  const DATA = window.STUDY_DATA;
  const ITEMS = DATA.items;
  const ITEM_MAP = Object.fromEntries(ITEMS.map((it) => [it.id, it]));
  const SECTION_MAP = Object.fromEntries(DATA.sections.map((s) => [s.id, s]));

  // ================= STATE =================
  const STORAGE_KEY = (DATA.meta && DATA.meta.storageKey) || "hanlin4_voice_study_v1";
  const saved = loadStorage();

  const state = {
    mode: "cards", // cards | coach | worksheet | listening | passages
    section: "all",
    statusFilter: "all", // all | unmastered | starred | fill | meaning
    search: "",
    hideAnswers: false,
    revealedIds: new Set(),

    mastered: new Set(saved.mastered || []),
    starred: new Set(saved.starred || []),
    theme: saved.theme || "light",

    // Speech / TTS
    voices: [],
    selectedVoiceURI: saved.voiceURI || "",
    rate: Number(saved.rate || 0.92),
    playlistRunning: false,
    playlistIndex: 0,
    playlistRepeat: 1,
    playlistBilingual: true,
    playlistIncludeSentence: false,
    speakingItemId: null,

    // Coach (Speech Recognition)
    coachItemId: ITEMS[0].id,
    coachTarget: "phrase", // phrase | sentence
    isRecording: false,
    coachTranscript: "",
    coachResult: null,

    // Worksheet Quiz
    wsAnswers: {}, // id -> { blanks: [], choice: number }
    wsChecked: {}, // id -> boolean (true=correct, false=wrong)
    wsWrongOnly: false,

    // Listening Quiz
    listenSubMode: "choice", // choice | dictation
    listenQueue: [],
    listenIdx: 0,
    listenScore: 0,
    listenAnswered: false,
    listenFeedback: null,
    listenChoices: [],

    // Passages
    activePassageId: DATA.passages[0].id,
    showPassageZh: true,
    readingPassage: false,
    activeSentenceIdx: -1
  };

  let recognition = null;
  let playlistTimer = null;

  // ================= STORAGE =================
  function loadStorage() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mastered: Array.from(state.mastered),
          starred: Array.from(state.starred),
          theme: state.theme,
          voiceURI: state.selectedVoiceURI,
          rate: state.rate
        })
      );
    } catch {
      // ignore quota errors
    }
  }

  // ================= SPEECH ENGINE (TTS) =================
  const synth = window.speechSynthesis;

  function loadVoices() {
    if (!synth) return;
    const raw = synth.getVoices();
    if (!raw.length) return;

    const enVoices = raw.filter((v) => /^en[-_]/i.test(v.lang));
    // Prefer natural voices
    enVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
    state.voices = enVoices.length ? enVoices : raw;

    const select = document.getElementById("voiceSelect");
    if (!select) return;
    select.innerHTML = "";
    state.voices.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      const cleanName = v.name
        .replace(/Microsoft |Google |Online \(Natural\) /g, "")
        .slice(0, 24);
      opt.textContent = `${cleanName} (${v.lang})`;
      select.appendChild(opt);
    });

    if (
      state.selectedVoiceURI &&
      state.voices.some((v) => v.voiceURI === state.selectedVoiceURI)
    ) {
      select.value = state.selectedVoiceURI;
    } else if (state.voices[0]) {
      state.selectedVoiceURI = state.voices[0].voiceURI;
      select.value = state.selectedVoiceURI;
    }
  }

  function scoreVoice(v) {
    let s = 0;
    const n = v.name.toLowerCase();
    if (v.lang === "en-US") s += 30;
    else if (v.lang === "en-GB") s += 20;
    if (n.includes("natural") || n.includes("aria") || n.includes("jenny")) s += 40;
    if (n.includes("google us")) s += 35;
    if (n.includes("samantha") || n.includes("zira") || n.includes("guy")) s += 15;
    return s;
  }

  function getSelectedVoice(langPrefix) {
    if (!synth) return null;
    const all = synth.getVoices();
    if (langPrefix === "zh") {
      return (
        all.find((v) => /zh[-_]TW/i.test(v.lang)) ||
        all.find((v) => /^zh/i.test(v.lang)) ||
        null
      );
    }
    return (
      all.find((v) => v.voiceURI === state.selectedVoiceURI) ||
      state.voices[0] ||
      null
    );
  }

  function stopSpeaking(keepPlaylist = false) {
    if (playlistTimer) {
      clearTimeout(playlistTimer);
      playlistTimer = null;
    }
    if (synth) synth.cancel();
    state.speakingItemId = null;
    if (!keepPlaylist) {
      state.playlistRunning = false;
      state.readingPassage = false;
      state.activeSentenceIdx = -1;
    }
    updateSpeakingHighlight();
    updatePlaylistUI();
  }

  function speakText(text, { lang = "en", rate = state.rate, itemId = null, onEnd = null } = {}) {
    if (!synth) {
      alert("您的瀏覽器不支援語音朗讀功能（Web Speech API）。建議使用 Chrome 或 Edge。");
      if (onEnd) onEnd();
      return;
    }
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = getSelectedVoice(lang);
    if (voice) utter.voice = voice;
    utter.lang = lang === "zh" ? "zh-TW" : (voice ? voice.lang : "en-US");
    utter.rate = lang === "zh" ? Math.min(1.15, rate + 0.08) : rate;

    state.speakingItemId = itemId;
    updateSpeakingHighlight();

    utter.onend = () => {
      if (!state.playlistRunning && !state.readingPassage) {
        state.speakingItemId = null;
        updateSpeakingHighlight();
      }
      if (onEnd) onEnd();
    };
    utter.onerror = () => {
      if (!state.playlistRunning && !state.readingPassage) {
        state.speakingItemId = null;
        updateSpeakingHighlight();
      }
      if (onEnd) onEnd();
    };
    synth.speak(utter);
  }

  function updateSpeakingHighlight() {
    document.querySelectorAll(".study-card.speaking").forEach((el) => el.classList.remove("speaking"));
    if (state.speakingItemId) {
      const card = document.querySelector(`.study-card[data-id="${CSS.escape(state.speakingItemId)}"]`);
      if (card) card.classList.add("speaking");
    }
    document.querySelectorAll(".p-sentence.active-reading").forEach((el) => el.classList.remove("active-reading"));
    if (state.activeSentenceIdx >= 0) {
      const sEl = document.querySelector(`.p-sentence[data-sidx="${state.activeSentenceIdx}"]`);
      if (sEl) {
        sEl.classList.add("active-reading");
        sEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  // ================= PLAYLIST AUTOPLAY =================
  function togglePlaylist() {
    if (state.playlistRunning) {
      stopSpeaking(false);
      return;
    }
    const list = getFilteredItems();
    if (!list.length) return;
    state.playlistRunning = true;
    state.playlistIndex = 0;
    updatePlaylistUI();
    playPlaylistItem(list, 0, 0);
  }

  function playPlaylistItem(list, idx, rep) {
    if (!state.playlistRunning) return;
    if (idx >= list.length) {
      stopSpeaking(false);
      return;
    }
    state.playlistIndex = idx;
    const item = list[idx];
    updatePlaylistUI(item);

    const card = document.querySelector(`.study-card[data-id="${CSS.escape(item.id)}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });

    speakText(item.speakText, {
      lang: "en",
      itemId: item.id,
      onEnd: () => {
        if (!state.playlistRunning) return;
        const nextRep = rep + 1;
        if (nextRep < state.playlistRepeat) {
          playlistTimer = setTimeout(() => playPlaylistItem(list, idx, nextRep), 450);
          return;
        }
        const afterChinese = () => {
          if (!state.playlistRunning) return;
          if (state.playlistIncludeSentence && item.sentence) {
            playlistTimer = setTimeout(() => {
              speakText(item.sentence, {
                lang: "en",
                itemId: item.id,
                onEnd: () => {
                  if (!state.playlistRunning) return;
                  playlistTimer = setTimeout(() => playPlaylistItem(list, idx + 1, 0), 750);
                }
              });
            }, 350);
          } else {
            playlistTimer = setTimeout(() => playPlaylistItem(list, idx + 1, 0), 750);
          }
        };

        if (state.playlistBilingual) {
          const cleanZh = item.zh.replace(/\([a-z.]+\)/gi, "").replace(/；/g, "，");
          playlistTimer = setTimeout(() => {
            speakText(cleanZh, { lang: "zh", itemId: item.id, onEnd: afterChinese });
          }, 260);
        } else {
          afterChinese();
        }
      }
    });
  }

  function updatePlaylistUI(currentItem = null) {
    const btn = document.getElementById("playlistToggleBtn");
    const status = document.getElementById("playlistStatus");
    if (btn) {
      btn.innerHTML = state.playlistRunning
        ? "⏹ 停止連播"
        : "▶ 自動語音連播";
      btn.classList.toggle("primary", !state.playlistRunning);
    }
    if (status) {
      if (state.playlistRunning && currentItem) {
        status.innerHTML = `
          <span class="wave-bars"><span></span><span></span><span></span><span></span></span>
          正在朗讀 #${escapeHtml(currentItem.id)}：${escapeHtml(currentItem.fullPhrase)}
        `;
      } else {
        status.textContent = "點擊單字卡即可發音，或開啟連續播音背單字";
      }
    }
  }

  // ================= FILTERING =================
  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return ITEMS.filter((it) => {
      if (state.section !== "all" && it.section !== state.section) return false;
      if (state.statusFilter === "unmastered" && state.mastered.has(it.id)) return false;
      if (state.statusFilter === "starred" && !state.starred.has(it.id)) return false;
      if (state.statusFilter === "fill" && it.type === "meaning") return false;
      if (state.statusFilter === "meaning" && it.type === "fill") return false;
      if (q) {
        const hay = `${it.id} ${it.fullPhrase} ${it.zh} ${it.sentence} ${it.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // ================= STATS =================
  function updateStats() {
    const total = ITEMS.length;
    const masteredCount = state.mastered.size;
    const starredCount = state.starred.size;
    const pct = Math.round((masteredCount / total) * 100);

    document.getElementById("statMastered").textContent = masteredCount;
    document.getElementById("statStarred").textContent = starredCount;
    document.getElementById("statTotal").textContent = total;
    document.getElementById("progressNumbers").textContent = `${masteredCount} / ${total} 題精熟 (${pct}%)`;
    document.getElementById("progressFill").style.width = `${pct}%`;
  }

  // ================= RENDER HELPERS =================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPhraseHtml(item, hidden) {
    if (item.type === "meaning") {
      if (hidden) {
        return item.promptHiddenDisplay || item.promptDisplay;
      }
      return item.fullPhrase;
    }
    return item.promptParts
      .map((part) => {
        if (!part.blank) return escapeHtml(part.text);
        const fullWord = part.fullWord || (part.answer + (part.suffix || ""));
        if (hidden) {
          return `<span class="blank-hidden">${escapeHtml(part.prefix)}_______${escapeHtml(part.suffix || "")}</span>`;
        }
        return `<span class="blank-ans">${escapeHtml(fullWord)}</span>`;
      })
      .join("");
  }

  // ================= MODE 1: STUDY CARDS =================
  function renderCardsView() {
    const container = document.getElementById("viewContainer");
    const list = getFilteredItems();

    const playlistHtml = `
      <div class="playlist-bar">
        <div class="playlist-left">
          <button id="playlistToggleBtn" class="icon-btn primary">▶ 自動語音連播</button>
          <span id="playlistStatus" class="playlist-status">點擊單字卡即可發音，或開啟連續播音背單字</span>
        </div>
        <div class="playlist-right">
          <label>
            重複次數
            <select id="repeatSelect" style="border:1px solid var(--border);border-radius:6px;padding:2px 6px;background:var(--bg-elevated);">
              <option value="1" ${state.playlistRepeat === 1 ? "selected" : ""}>1 次</option>
              <option value="2" ${state.playlistRepeat === 2 ? "selected" : ""}>2 次</option>
              <option value="3" ${state.playlistRepeat === 3 ? "selected" : ""}>3 次</option>
            </select>
          </label>
          <label>
            <input type="checkbox" id="bilingualToggle" ${state.playlistBilingual ? "checked" : ""}>
            加唸中文
          </label>
          <label>
            <input type="checkbox" id="sentenceToggle" ${state.playlistIncludeSentence ? "checked" : ""}>
            加唸例句
          </label>
          <button id="hideAnswersBtn" class="icon-btn">
            ${state.hideAnswers ? "👁 顯示全部答案" : "🙈 遮蔽答案自測"}
          </button>
        </div>
      </div>
    `;

    if (!list.length) {
      container.innerHTML = playlistHtml + `<div class="empty-state">找不到符合條件的題目，請調整篩選或搜尋關鍵字。</div>`;
      bindPlaylistEvents();
      return;
    }

    const cardsHtml = list
      .map((item) => {
        const isMastered = state.mastered.has(item.id);
        const isStarred = state.starred.has(item.id);
        const hidden = state.hideAnswers && !state.revealedIds.has(item.id);
        const sec = SECTION_MAP[item.section];

        let meaningBlock = "";
        if (item.type === "meaning") {
          meaningBlock = hidden
            ? `<div class="card-meaning-hidden">💡 點擊此區顯示中文釋義</div>`
            : `<div class="card-meaning-reveal">📌 中文：${escapeHtml(item.zh)}</div>`;
        } else if (item.type === "hybrid") {
          meaningBlock = hidden
            ? `<div class="card-meaning-hidden">💡 點擊顯示填空與 tone 釋義</div>`
            : `<div class="card-meaning-reveal">📌 ${escapeHtml(item.zh)}</div>`;
        }

        return `
          <article class="study-card ${isMastered ? "is-mastered" : ""} ${state.speakingItemId === item.id ? "speaking" : ""}" data-id="${escapeHtml(item.id)}">
            <div class="card-top">
              <div class="card-badges">
                <span class="num-badge">#${escapeHtml(item.id)}</span>
                <span class="sec-tag" data-sec="${escapeHtml(item.section)}">${escapeHtml(sec ? sec.short : "")}</span>
                ${item.type === "meaning" ? '<span class="sec-tag" style="background:var(--bg-subtle);color:var(--text-muted);">英翻中</span>' : ""}
              </div>
              <div class="card-actions-top">
                <button class="mini-toggle js-star ${isStarred ? "active-star" : ""}" data-id="${escapeHtml(item.id)}" title="標記待加強">
                  ${isStarred ? "★" : "☆"}
                </button>
                <button class="mini-toggle js-master ${isMastered ? "active-check" : ""}" data-id="${escapeHtml(item.id)}" title="標記已精熟">
                  ${isMastered ? "✔" : "○"}
                </button>
              </div>
            </div>

            ${item.type !== "meaning" ? `<div class="card-zh">${escapeHtml(item.zh)}</div>` : ""}

            <div class="card-phrase-box js-phrase-box" data-id="${escapeHtml(item.id)}" title="點擊朗讀（遮蔽模式時點擊顯示答案）">
              <div class="card-phrase-main">${renderPhraseHtml(item, hidden)}</div>
              <div class="card-ipa">${escapeHtml(item.ipa)}</div>
              ${meaningBlock}
            </div>

            <div class="card-sentence">
              <div>${escapeHtml(item.sentence)}</div>
              <div class="card-sentence-zh">${escapeHtml(item.sentenceZh)}</div>
            </div>

            <div class="card-note">💡 ${escapeHtml(item.note)}</div>

            <div class="card-audio-row">
              <button class="audio-btn js-speak-phrase" data-id="${escapeHtml(item.id)}">🔊 唸片語</button>
              <button class="audio-btn secondary js-speak-sentence" data-id="${escapeHtml(item.id)}">📖 唸例句</button>
              <button class="audio-btn secondary js-speak-slow" data-id="${escapeHtml(item.id)}">🐢 慢速</button>
              <button class="audio-btn mic-quick js-go-coach" data-id="${escapeHtml(item.id)}">🎤 跟讀</button>
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = playlistHtml + `<div class="cards-grid">${cardsHtml}</div>`;
    bindPlaylistEvents();
    updatePlaylistUI();

    container.querySelectorAll(".js-speak-phrase").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        const it = ITEM_MAP[btn.dataset.id];
        speakText(it.speakText, { itemId: it.id });
      });
    });

    container.querySelectorAll(".js-speak-sentence").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        const it = ITEM_MAP[btn.dataset.id];
        speakText(it.sentence, { itemId: it.id });
      });
    });

    container.querySelectorAll(".js-speak-slow").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        const it = ITEM_MAP[btn.dataset.id];
        speakText(it.speakText, { rate: 0.65, itemId: it.id });
      });
    });

    container.querySelectorAll(".js-phrase-box").forEach((box) => {
      box.addEventListener("click", () => {
        const id = box.dataset.id;
        const it = ITEM_MAP[id];
        if (state.hideAnswers && !state.revealedIds.has(id)) {
          state.revealedIds.add(id);
          renderView();
        }
        stopSpeaking(false);
        speakText(it.speakText, { itemId: it.id });
      });
    });

    container.querySelectorAll(".js-star").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.starred.has(id)) state.starred.delete(id);
        else state.starred.add(id);
        saveStorage();
        updateStats();
        renderView();
      });
    });

    container.querySelectorAll(".js-master").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.mastered.has(id)) state.mastered.delete(id);
        else state.mastered.add(id);
        saveStorage();
        updateStats();
        renderView();
      });
    });

    container.querySelectorAll(".js-go-coach").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        state.coachItemId = btn.dataset.id;
        state.coachTranscript = "";
        state.coachResult = null;
        switchMode("coach");
      });
    });
  }

  function bindPlaylistEvents() {
    const toggleBtn = document.getElementById("playlistToggleBtn");
    if (toggleBtn) toggleBtn.addEventListener("click", togglePlaylist);

    const repSel = document.getElementById("repeatSelect");
    if (repSel) {
      repSel.addEventListener("change", (e) => {
        state.playlistRepeat = Number(e.target.value);
      });
    }
    const biChk = document.getElementById("bilingualToggle");
    if (biChk) {
      biChk.addEventListener("change", (e) => {
        state.playlistBilingual = e.target.checked;
      });
    }
    const senChk = document.getElementById("sentenceToggle");
    if (senChk) {
      senChk.addEventListener("change", (e) => {
        state.playlistIncludeSentence = e.target.checked;
      });
    }
    const hideBtn = document.getElementById("hideAnswersBtn");
    if (hideBtn) {
      hideBtn.addEventListener("click", () => {
        state.hideAnswers = !state.hideAnswers;
        state.revealedIds.clear();
        renderView();
      });
    }
  }

  // ================= MODE 2: VOICE SHADOWING COACH =================
  function getSpeechRecognitionCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function renderCoachView() {
    const container = document.getElementById("viewContainer");
    const list = getFilteredItems();
    if (!list.length) {
      container.innerHTML = `<div class="empty-state">目前篩選範圍內沒有題目，請切換「全部題目」。</div>`;
      return;
    }

    let curIdx = list.findIndex((x) => x.id === state.coachItemId);
    if (curIdx < 0) {
      curIdx = 0;
      state.coachItemId = list[0].id;
    }
    const item = list[curIdx];
    const targetText = state.coachTarget === "phrase" ? item.speakText : item.sentence;
    const SR = getSpeechRecognitionCtor();
    const isMastered = state.mastered.has(item.id);

    let resultHtml = "";
    if (state.coachResult) {
      const r = state.coachResult;
      const cls = r.score >= 85 ? "great" : r.score >= 60 ? "good" : "retry";
      const msg =
        r.score >= 85
          ? "🎉 發音非常清晰準確！太棒了！"
          : r.score >= 60
          ? "👍 很接近了！注意紅色標記的字再唸一次。"
          : "💪 再聽一次示範，放慢速度跟著唸看看！";

      resultHtml = `
        <div class="coach-result-box">
          <div class="score-ring-row">
            <div>
              <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">辨識到的語音</div>
              <div style="font-size:1.02rem;font-weight:700;margin-top:2px;">"${escapeHtml(r.heard)}"</div>
            </div>
            <span class="score-pill ${cls}">${r.score}% 準確度</span>
          </div>
          <div style="font-size:0.88rem;font-weight:700;margin-bottom:8px;">${msg}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);">逐字比對：</div>
          <div class="word-diff-list">
            ${r.words
              .map(
                (w) =>
                  `<span class="word-chip ${w.matched ? "ok" : "miss"}">${escapeHtml(w.word)}</span>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (state.isRecording) {
      resultHtml = `
        <div class="coach-result-box" style="text-align:center;">
          <div class="playlist-status" style="justify-content:center;">
            <span class="wave-bars"><span></span><span></span><span></span><span></span></span>
            正在聆聽中… 請大聲唸出英文！
          </div>
          ${state.coachTranscript ? `<div style="margin-top:8px;font-weight:700;">"${escapeHtml(state.coachTranscript)}"</div>` : ""}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="coach-container">
        <div class="coach-card">
          <div class="coach-nav-row">
            <button id="coachPrevBtn" class="icon-btn">← 上一題</button>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;">
              <span class="num-badge">#${escapeHtml(item.id)}</span>
              <span style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">第 ${curIdx + 1} / ${list.length} 題</span>
              <button id="coachMasterBtn" class="icon-btn" style="${isMastered ? "border-color:var(--emerald);color:var(--emerald);" : ""}">
                ${isMastered ? "✔ 已精熟" : "○ 標記精熟"}
              </button>
            </div>
            <button id="coachNextBtn" class="icon-btn">下一題 →</button>
          </div>

          <div class="coach-target-toggle">
            <button class="coach-target-btn ${state.coachTarget === "phrase" ? "active" : ""}" data-target="phrase">
              練習單字／片語
            </button>
            <button class="coach-target-btn ${state.coachTarget === "sentence" ? "active" : ""}" data-target="sentence">
              練習完整考卷例句
            </button>
          </div>

          <div class="coach-phrase">${escapeHtml(item.fullPhrase)}</div>
          <div class="coach-ipa">${escapeHtml(item.ipa)}</div>
          <div class="coach-zh">${escapeHtml(item.zh)}</div>

          <div class="coach-sentence-box">
            <div style="font-size:0.78rem;color:var(--text-muted);font-weight:700;margin-bottom:4px;">
              ${state.coachTarget === "phrase" ? "考卷原文例句（參考）" : "🎯 本次跟讀目標句子"}
            </div>
            <div style="font-size:0.98rem;font-weight:600;">${escapeHtml(item.sentence)}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(item.sentenceZh)}</div>
          </div>

          <div class="coach-controls">
            <button id="coachDemoBtn" class="icon-btn">🔊 正常示範</button>
            <button id="coachSlowBtn" class="icon-btn">🐢 慢速示範 (0.7x)</button>
            <button id="coachMicBtn" class="mic-btn ${state.isRecording ? "recording" : ""}" title="按下開始語音跟讀">
              ${state.isRecording ? "⏹" : "🎤"}
            </button>
          </div>
          <div style="font-size:0.82rem;color:var(--text-muted);">
            ${state.isRecording ? "點擊紅色按鈕結束錄音" : "先聽示範發音，再按麥克風大聲跟讀！"}
          </div>

          ${resultHtml}

          ${
            !SR
              ? `<div class="browser-notice">⚠️ 目前瀏覽器未開啟語音辨識（SpeechRecognition）。請使用桌面版 Google Chrome 或 Microsoft Edge 開啟此頁，即可啟用麥克風即時發音評分；語音示範朗讀功能則可正常使用！</div>`
              : ""
          }
        </div>
      </div>
    `;

    document.getElementById("coachPrevBtn").addEventListener("click", () => {
      stopRecording();
      const prev = (curIdx - 1 + list.length) % list.length;
      state.coachItemId = list[prev].id;
      state.coachResult = null;
      state.coachTranscript = "";
      renderView();
    });

    document.getElementById("coachNextBtn").addEventListener("click", () => {
      stopRecording();
      const next = (curIdx + 1) % list.length;
      state.coachItemId = list[next].id;
      state.coachResult = null;
      state.coachTranscript = "";
      renderView();
    });

    document.getElementById("coachMasterBtn").addEventListener("click", () => {
      if (state.mastered.has(item.id)) state.mastered.delete(item.id);
      else state.mastered.add(item.id);
      saveStorage();
      updateStats();
      renderView();
    });

    container.querySelectorAll(".coach-target-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopRecording();
        state.coachTarget = btn.dataset.target;
        state.coachResult = null;
        renderView();
      });
    });

    document.getElementById("coachDemoBtn").addEventListener("click", () => {
      stopRecording();
      speakText(targetText, { rate: state.rate });
    });

    document.getElementById("coachSlowBtn").addEventListener("click", () => {
      stopRecording();
      speakText(targetText, { rate: 0.68 });
    });

    document.getElementById("coachMicBtn").addEventListener("click", () => {
      if (!SR) {
        alert("此瀏覽器不支援麥克風語音辨識（SpeechRecognition），建議使用 Chrome 或 Edge 瀏覽器開啟。");
        return;
      }
      if (state.isRecording) {
        stopRecording();
        return;
      }
      startRecording(targetText, item);
    });
  }

  function startRecording(targetText, item) {
    stopSpeaking(false);
    const SR = getSpeechRecognitionCtor();
    if (!SR) return;
    recognition = new SR();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.continuous = false;

    state.isRecording = true;
    state.coachTranscript = "";
    state.coachResult = null;
    renderView();

    recognition.onresult = (event) => {
      let bestText = "";
      let isFinal = false;
      for (let i = 0; i < event.results.length; i++) {
        bestText += event.results[i][0].transcript + " ";
        if (event.results[i].isFinal) isFinal = true;
      }
      state.coachTranscript = bestText.trim();

      if (isFinal) {
        // Check all alternatives for the best match
        const alts = [];
        for (let a = 0; a < event.results[0].length; a++) {
          alts.push(event.results[0][a].transcript);
        }
        let bestEval = evaluateSpeech(targetText, state.coachTranscript);
        alts.forEach((alt) => {
          const ev = evaluateSpeech(targetText, alt);
          if (ev.score > bestEval.score) bestEval = ev;
        });
        state.coachResult = bestEval;
        state.isRecording = false;
        if (bestEval.score >= 85 && !state.mastered.has(item.id)) {
          state.mastered.add(item.id);
          saveStorage();
          updateStats();
        }
      }
      renderView();
    };

    recognition.onerror = (e) => {
      state.isRecording = false;
      if (e.error === "not-allowed") {
        alert("麥克風權限被拒絕，請在瀏覽器網址列允許麥克風權限後再試一次。");
      } else if (e.error === "no-speech") {
        state.coachResult = {
          heard: "（沒有偵測到聲音，請靠近麥克風再試一次）",
          score: 0,
          words: normalizeWords(targetText).map((w) => ({ word: w, matched: false }))
        };
      }
      renderView();
    };

    recognition.onend = () => {
      if (state.isRecording) {
        state.isRecording = false;
        if (state.coachTranscript && !state.coachResult) {
          state.coachResult = evaluateSpeech(targetText, state.coachTranscript);
        }
        renderView();
      }
    };

    try {
      recognition.start();
    } catch {
      state.isRecording = false;
      renderView();
    }
  }

  function stopRecording() {
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
      recognition = null;
    }
    state.isRecording = false;
  }

  function normalizeWords(str) {
    return str
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/-/g, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  function evaluateSpeech(expected, heard) {
    const expWords = normalizeWords(expected);
    const heardWords = normalizeWords(heard);
    const heardBag = [...heardWords];

    let matchedCount = 0;
    const words = expWords.map((w) => {
      const exactIdx = heardBag.indexOf(w);
      if (exactIdx !== -1) {
        heardBag.splice(exactIdx, 1);
        matchedCount++;
        return { word: w, matched: true };
      }
      // Fuzzy match (edit distance <= 1 for words >= 4 chars)
      const fuzzyIdx = heardBag.findIndex((hw) => w.length >= 4 && levenshtein(w, hw) <= 1);
      if (fuzzyIdx !== -1) {
        heardBag.splice(fuzzyIdx, 1);
        matchedCount++;
        return { word: w, matched: true };
      }
      return { word: w, matched: false };
    });

    const score = expWords.length ? Math.round((matchedCount / expWords.length) * 100) : 0;
    return { heard, score, words };
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[m][n];
  }

  // ================= MODE 3: INTERACTIVE WORKSHEET QUIZ =================
  function checkBlankMatch(userVal, part) {
    const clean = userVal.trim().toLowerCase().replace(/\s+/g, " ");
    if (!clean) return false;
    const prefix = (part.prefix || "").toLowerCase();
    const suffix = (part.suffix || "").toLowerCase();
    const ans = part.answer.toLowerCase();
    const fullWord = (part.fullWord || ans + suffix).toLowerCase();

    const accepted = new Set([ans, fullWord]);
    // Also accept if user omits the pre-printed prefix letter!
    if (prefix && ans.startsWith(prefix)) {
      accepted.add(ans.slice(prefix.length));
    }
    if (prefix && fullWord.startsWith(prefix)) {
      accepted.add(fullWord.slice(prefix.length));
    }
    if (part.alts) {
      part.alts.forEach((alt) => {
        const a = alt.toLowerCase();
        accepted.add(a);
        if (prefix && a.startsWith(prefix)) accepted.add(a.slice(prefix.length));
      });
    }
    return accepted.has(clean);
  }

  function gradeWorksheetItem(item) {
    const ansObj = state.wsAnswers[item.id] || { blanks: [], choice: null };
    let ok = true;

    if (item.type === "fill" || item.type === "hybrid") {
      const blanks = item.promptParts.filter((p) => p.blank);
      blanks.forEach((b, idx) => {
        if (!checkBlankMatch(ansObj.blanks[idx] || "", b)) {
          ok = false;
        }
      });
    }
    if (item.type === "meaning" || item.type === "hybrid") {
      if (ansObj.choice !== 0) ok = false;
    }

    state.wsChecked[item.id] = ok;
    if (ok) {
      state.mastered.add(item.id);
      saveStorage();
      updateStats();
    }
    return ok;
  }

  function renderWorksheetView() {
    const container = document.getElementById("viewContainer");
    let list = getFilteredItems();
    if (state.wsWrongOnly) {
      list = list.filter((it) => state.wsChecked[it.id] === false);
    }

    const allInScope = getFilteredItems();
    const checkedCount = allInScope.filter((it) => it.id in state.wsChecked).length;
    const correctCount = allInScope.filter((it) => state.wsChecked[it.id] === true).length;
    const wrongCount = allInScope.filter((it) => state.wsChecked[it.id] === false).length;

    const toolbar = `
      <div class="quiz-toolbar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <strong>📝 原卷模擬測驗（${allInScope.length} 題）</strong>
          <span style="font-size:0.84rem;color:var(--text-secondary);">
            已批改 ${checkedCount} 題 ｜ <span style="color:var(--emerald);font-weight:700;">對 ${correctCount}</span> ｜ <span style="color:var(--rose);font-weight:700;">錯 ${wrongCount}</span>
          </span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="wsWrongOnlyBtn" class="icon-btn ${state.wsWrongOnly ? "primary" : ""}">
            🎯 只看錯題 (${wrongCount})
          </button>
          <button id="wsCheckAllBtn" class="icon-btn primary">✔ 全部批改</button>
          <button id="wsResetBtn" class="icon-btn">↺ 清除重寫</button>
        </div>
      </div>
    `;

    if (!list.length) {
      container.innerHTML =
        toolbar +
        `<div class="empty-state">${state.wsWrongOnly ? "🎉 目前沒有錯題！點擊「只看錯題」返回全部題目。" : "目前範圍沒有題目。"}</div>`;
      bindWorksheetToolbar(allInScope);
      return;
    }

    const itemsHtml = list
      .map((item) => {
        const savedAns = state.wsAnswers[item.id] || { blanks: [], choice: null };
        const status = state.wsChecked[item.id]; // undefined | true | false
        const statusCls = status === true ? "correct" : status === false ? "wrong" : "";

        let blankHtml = "";
        if (item.type === "fill" || item.type === "hybrid") {
          let bIdx = 0;
          const line = item.promptParts
            .map((p) => {
              if (!p.blank) return `<span>${escapeHtml(p.text)}</span>`;
              const i = bIdx++;
              const val = savedAns.blanks[i] || "";
              const hintLen = Math.max(8, (p.answer.length + 1) * 9);
              return `
                <span class="blank-input-wrap">
                  ${p.prefix ? `<span class="blank-prefix">${escapeHtml(p.prefix)}</span>` : ""}
                  <input
                    type="text"
                    class="blank-input js-ws-input"
                    data-id="${escapeHtml(item.id)}"
                    data-bidx="${i}"
                    value="${escapeHtml(val)}"
                    placeholder="${p.prefix ? "..." : "填入英文"}"
                    autocomplete="off"
                    spellcheck="false"
                    style="width:${Math.min(180, Math.max(82, hintLen))}px"
                  />
                  ${p.suffix ? `<span class="blank-suffix">${escapeHtml(p.suffix)}</span>` : ""}
                </span>
              `;
            })
            .join("");
          blankHtml = `<div class="quiz-blank-line">${line}</div>`;
        }

        let choiceHtml = "";
        if (item.type === "meaning" || item.type === "hybrid") {
          const order = getStableShuffleOrder(item.id, item.meaningChoices.length);
          const promptLine =
            item.type === "meaning"
              ? `<div style="font-size:1.02rem;font-weight:700;margin-bottom:4px;">${item.promptHiddenDisplay || item.promptDisplay}</div>`
              : `<div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);margin-top:4px;">選出 <b>${escapeHtml(item.meaningTarget)}</b> 的正確中文意思：</div>`;

          choiceHtml = `
            ${promptLine}
            <div class="choice-grid">
              ${order
                .map((origIdx) => {
                  const isSel = savedAns.choice === origIdx;
                  let cls = "";
                  if (status !== undefined) {
                    if (origIdx === 0) cls = "correct-ans";
                    else if (isSel && origIdx !== 0) cls = "wrong-ans";
                  } else if (isSel) {
                    cls = "selected";
                  }
                  return `
                    <button class="choice-btn js-ws-choice ${cls}" data-id="${escapeHtml(item.id)}" data-orig="${origIdx}">
                      ${escapeHtml(item.meaningChoices[origIdx])}
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;
        }

        let feedbackHtml = "";
        if (status === true) {
          feedbackHtml = `<div class="quiz-feedback ok">✔ 答對了！完整解答：${escapeHtml(item.fullPhrase)}（${escapeHtml(item.zh)}）</div>`;
        } else if (status === false) {
          feedbackHtml = `<div class="quiz-feedback err">✘ 再確認一下！正確解答：<strong>${escapeHtml(item.fullPhrase)}</strong>（${escapeHtml(item.zh)}）</div>`;
        }

        return `
          <div class="quiz-item ${statusCls}" data-id="${escapeHtml(item.id)}">
            <div class="card-top">
              <div class="card-badges">
                <span class="num-badge">#${escapeHtml(item.id)}</span>
                ${item.type !== "meaning" ? `<span style="font-weight:700;font-size:0.9rem;">${escapeHtml(item.zh)}</span>` : '<span style="font-weight:700;font-size:0.88rem;color:var(--text-muted);">英翻中詞義題</span>'}
              </div>
              <button class="audio-btn js-ws-audio" data-id="${escapeHtml(item.id)}" title="聽發音提示">🔊 聽音</button>
            </div>
            ${blankHtml}
            ${choiceHtml}
            <div style="display:flex;gap:8px;align-items:center;margin-top:2px;">
              <button class="icon-btn js-ws-check" data-id="${escapeHtml(item.id)}" style="height:32px;font-size:0.8rem;">檢查此題</button>
              <button class="icon-btn js-ws-hint" data-id="${escapeHtml(item.id)}" style="height:32px;font-size:0.8rem;">💡 提示答案</button>
            </div>
            ${feedbackHtml}
          </div>
        `;
      })
      .join("");

    container.innerHTML = toolbar + `<div class="quiz-card-list">${itemsHtml}</div>`;
    bindWorksheetToolbar(allInScope);

    container.querySelectorAll(".js-ws-input").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const id = inp.dataset.id;
        const bidx = Number(inp.dataset.bidx);
        if (!state.wsAnswers[id]) state.wsAnswers[id] = { blanks: [], choice: null };
        state.wsAnswers[id].blanks[bidx] = e.target.value;
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const item = ITEM_MAP[inp.dataset.id];
          const ok = gradeWorksheetItem(item);
          speakText(item.speakText);
          renderView();
          if (ok) {
            const nextCard = document.querySelector(`.quiz-item[data-id="${CSS.escape(item.id)}"]`)?.nextElementSibling;
            nextCard?.querySelector("input")?.focus();
          }
        }
      });
    });

    container.querySelectorAll(".js-ws-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const orig = Number(btn.dataset.orig);
        if (!state.wsAnswers[id]) state.wsAnswers[id] = { blanks: [], choice: null };
        state.wsAnswers[id].choice = orig;
        delete state.wsChecked[id];
        renderView();
      });
    });

    container.querySelectorAll(".js-ws-check").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = ITEM_MAP[btn.dataset.id];
        gradeWorksheetItem(item);
        speakText(item.speakText);
        renderView();
      });
    });

    container.querySelectorAll(".js-ws-hint").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = ITEM_MAP[btn.dataset.id];
        if (!state.wsAnswers[item.id]) state.wsAnswers[item.id] = { blanks: [], choice: null };
        if (item.promptParts) {
          const blanks = item.promptParts.filter((p) => p.blank);
          state.wsAnswers[item.id].blanks = blanks.map((b) => {
            const p = b.prefix || "";
            return b.answer.toLowerCase().startsWith(p.toLowerCase())
              ? b.answer.slice(p.length)
              : b.answer;
          });
        }
        if (item.meaningChoices) {
          state.wsAnswers[item.id].choice = 0;
        }
        speakText(item.speakText);
        renderView();
      });
    });

    container.querySelectorAll(".js-ws-audio").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = ITEM_MAP[btn.dataset.id];
        speakText(item.speakText);
      });
    });
  }

  function bindWorksheetToolbar(allInScope) {
    document.getElementById("wsWrongOnlyBtn")?.addEventListener("click", () => {
      state.wsWrongOnly = !state.wsWrongOnly;
      renderView();
    });
    document.getElementById("wsCheckAllBtn")?.addEventListener("click", () => {
      allInScope.forEach((it) => gradeWorksheetItem(it));
      renderView();
    });
    document.getElementById("wsResetBtn")?.addEventListener("click", () => {
      state.wsAnswers = {};
      state.wsChecked = {};
      state.wsWrongOnly = false;
      renderView();
    });
  }

  function getStableShuffleOrder(seedStr, len) {
    const arr = Array.from({ length: len }, (_, i) => i);
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ================= MODE 4: LISTENING & DICTATION QUIZ =================
  function initListeningQueue() {
    const pool = getFilteredItems();
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    state.listenQueue = shuffled.slice(0, Math.min(15, shuffled.length));
    state.listenIdx = 0;
    state.listenScore = 0;
    state.listenAnswered = false;
    state.listenFeedback = null;
    prepareListeningChoices();
  }

  function prepareListeningChoices() {
    const cur = state.listenQueue[state.listenIdx];
    if (!cur) {
      state.listenChoices = [];
      return;
    }
    const distractors = ITEMS.filter((x) => x.id !== cur.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    state.listenChoices = [cur, ...distractors].sort(() => Math.random() - 0.5);
  }

  function renderListeningView() {
    const container = document.getElementById("viewContainer");
    const pool = getFilteredItems();
    if (!pool.length) {
      container.innerHTML = `<div class="empty-state">目前範圍沒有題目，請切換篩選條件。</div>`;
      return;
    }
    if (!state.listenQueue.length) {
      initListeningQueue();
    }

    const done = state.listenIdx >= state.listenQueue.length;
    const total = state.listenQueue.length;

    if (done) {
      const pct = Math.round((state.listenScore / total) * 100);
      container.innerHTML = `
        <div class="listen-stage">
          <div style="font-size:2.6rem;">🏆</div>
          <h2 style="margin:8px 0;">聽力測驗完成！</h2>
          <p style="font-size:1.15rem;font-weight:800;color:var(--primary);margin-bottom:14px;">
            答對 ${state.listenScore} / ${total} 題（${pct}%）
          </p>
          <p style="color:var(--text-secondary);margin-bottom:22px;">
            ${pct >= 80 ? "太厲害了！你的英文聽力反應非常敏銳！" : "繼續保持每天聽幾回，聽力會進步飛快！"}
          </p>
          <button id="listenRestartBtn" class="icon-btn primary">🔄 再測驗一輪（隨機抽題）</button>
        </div>
      `;
      document.getElementById("listenRestartBtn").addEventListener("click", () => {
        initListeningQueue();
        renderView();
        if (state.listenQueue[0]) speakText(state.listenQueue[0].speakText);
      });
      return;
    }

    const cur = state.listenQueue[state.listenIdx];

    let interactiveHtml = "";
    if (state.listenSubMode === "choice") {
      interactiveHtml = `
        <div class="choice-grid" style="max-width:520px;margin:16px auto 0;text-align:left;">
          ${state.listenChoices
            .map((ch) => {
              let cls = "";
              if (state.listenAnswered) {
                if (ch.id === cur.id) cls = "correct-ans";
                else if (state.listenFeedback && state.listenFeedback.pickedId === ch.id) cls = "wrong-ans";
              }
              return `
                <button class="choice-btn js-listen-choice ${cls}" data-cid="${escapeHtml(ch.id)}" ${state.listenAnswered ? "disabled" : ""}>
                  ${escapeHtml(ch.zh)}
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    } else {
      interactiveHtml = `
        <div style="margin-top:10px;">
          <div style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:6px;">
            中文提示：<strong>${escapeHtml(cur.zh)}</strong>
          </div>
          <input
            type="text"
            id="listenDictInput"
            class="listen-dictation-input"
            placeholder="輸入聽到的英文單字或片語..."
            autocomplete="off"
            spellcheck="false"
            ${state.listenAnswered ? "disabled" : ""}
          />
          ${
            !state.listenAnswered
              ? `<button id="listenDictSubmit" class="icon-btn primary" style="margin-top:6px;">✔ 提交拼字</button>`
              : ""
          }
        </div>
      `;
    }

    let fbHtml = "";
    if (state.listenAnswered && state.listenFeedback) {
      const ok = state.listenFeedback.ok;
      fbHtml = `
        <div class="quiz-feedback ${ok ? "ok" : "err"}" style="margin-top:16px;text-align:left;">
          <div>${ok ? "✔ 答對了！" : "✘ 答錯了！"}</div>
          <div style="font-size:1.05rem;margin-top:4px;color:var(--text);">
            <strong>#${escapeHtml(cur.id)} ${escapeHtml(cur.fullPhrase)}</strong>
            <span style="font-family:var(--font-mono);font-size:0.82rem;color:var(--text-muted);margin-left:6px;">${escapeHtml(cur.ipa)}</span>
          </div>
          <div style="font-size:0.86rem;color:var(--text-secondary);margin-top:3px;">${escapeHtml(cur.zh)}</div>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(cur.sentence)}</div>
        </div>
        <button id="listenNextBtn" class="icon-btn primary" style="margin-top:14px;">下一題 →</button>
      `;
    }

    container.innerHTML = `
      <div class="listen-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <div class="coach-target-toggle" style="margin-bottom:0;">
            <button class="coach-target-btn ${state.listenSubMode === "choice" ? "active" : ""}" data-lmode="choice">🎧 聽音選中文</button>
            <button class="coach-target-btn ${state.listenSubMode === "dictation" ? "active" : ""}" data-lmode="dictation">⌨️ 聽音拼字</button>
          </div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);">
            第 ${state.listenIdx + 1} / ${total} 題 ｜ 得分：${state.listenScore}
          </div>
        </div>

        <div style="font-size:0.9rem;color:var(--text-muted);">點擊下方大按鈕聆聽發音</div>
        <button id="listenPlayBtn" class="listen-big-play" title="播放語音">🔊</button>
        <div style="display:flex;justify-content:center;gap:8px;margin-bottom:8px;">
          <button id="listenSlowBtn" class="icon-btn" style="height:32px;font-size:0.8rem;">🐢 慢速播放</button>
          <button id="listenSentBtn" class="icon-btn" style="height:32px;font-size:0.8rem;">📖 聽例句提示</button>
          <button id="listenNewSetBtn" class="icon-btn" style="height:32px;font-size:0.8rem;">🔀 重新抽題</button>
        </div>

        ${interactiveHtml}
        ${fbHtml}
      </div>
    `;

    container.querySelectorAll("[data-lmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.listenSubMode = btn.dataset.lmode;
        initListeningQueue();
        renderView();
        if (state.listenQueue[0]) speakText(state.listenQueue[0].speakText);
      });
    });

    document.getElementById("listenPlayBtn").addEventListener("click", () => {
      speakText(cur.speakText, { rate: state.rate });
    });
    document.getElementById("listenSlowBtn").addEventListener("click", () => {
      speakText(cur.speakText, { rate: 0.66 });
    });
    document.getElementById("listenSentBtn").addEventListener("click", () => {
      speakText(cur.sentence, { rate: state.rate });
    });
    document.getElementById("listenNewSetBtn").addEventListener("click", () => {
      initListeningQueue();
      renderView();
      if (state.listenQueue[0]) speakText(state.listenQueue[0].speakText);
    });

    container.querySelectorAll(".js-listen-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pickedId = btn.dataset.cid;
        const ok = pickedId === cur.id;
        state.listenAnswered = true;
        if (ok) state.listenScore++;
        state.listenFeedback = { ok, pickedId };
        renderView();
      });
    });

    const dictInp = document.getElementById("listenDictInput");
    const submitDict = () => {
      if (!dictInp) return;
      const typed = normalizeWords(dictInp.value).join(" ");
      const target1 = normalizeWords(cur.speakText).join(" ");
      const target2 = normalizeWords(cur.fullPhrase).join(" ");
      const ok = typed.length > 0 && (typed === target1 || typed === target2);
      state.listenAnswered = true;
      if (ok) state.listenScore++;
      state.listenFeedback = { ok };
      renderView();
    };

    document.getElementById("listenDictSubmit")?.addEventListener("click", submitDict);
    dictInp?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitDict();
    });

    document.getElementById("listenNextBtn")?.addEventListener("click", () => {
      state.listenIdx++;
      state.listenAnswered = false;
      state.listenFeedback = null;
      prepareListeningChoices();
      renderView();
      if (state.listenQueue[state.listenIdx]) {
        speakText(state.listenQueue[state.listenIdx].speakText);
      }
    });
  }

  // ================= MODE 5: PASSAGES WITH SYNC AUDIO =================
  function renderPassagesView() {
    const container = document.getElementById("viewContainer");
    const passage = DATA.passages.find((p) => p.id === state.activePassageId) || DATA.passages[0];

    const tabsHtml = DATA.passages
      .map(
        (p) => `
          <button class="section-pill ${p.id === passage.id ? "active" : ""}" data-pid="${escapeHtml(p.id)}">
            ${escapeHtml(p.badge)}：${escapeHtml(p.subtitle)}
          </button>
        `
      )
      .join("");

    const sentencesHtml = passage.sentences
      .map((s, idx) => {
        let html = escapeHtml(s.en);
        // Highlight key worksheet phrases (longest first)
        const sorted = [...s.highlights].sort((a, b) => b.text.length - a.text.length);
        sorted.forEach((hl) => {
          const escaped = escapeHtml(hl.text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const re = new RegExp(`(${escaped})`, "i");
          html = html.replace(
            re,
            `<span class="phrase-hl js-hl-phrase" data-itemid="${escapeHtml(hl.itemId)}" title="點擊查看詳解並發音">$1</span>`
          );
        });

        return `
          <div class="p-sentence ${state.activeSentenceIdx === idx ? "active-reading" : ""}" data-sidx="${idx}">
            <div class="p-sentence-top">
              <button class="p-play-btn js-p-play" data-sidx="${idx}" title="朗讀這一句">▶</button>
              <div class="p-en">${html}</div>
            </div>
            ${state.showPassageZh ? `<div class="p-zh">${escapeHtml(s.zh)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="passage-tabs">${tabsHtml}</div>
      <div class="passage-card">
        <div class="passage-header">
          <div>
            <span class="sec-tag" data-sec="${escapeHtml(passage.id)}">${escapeHtml(passage.badge)}</span>
            <h2 class="passage-title" style="margin-top:6px;">${escapeHtml(passage.title)}</h2>
            <div class="passage-subtitle">${escapeHtml(passage.subtitle)} — 點擊藍色重點片語即可聽發音與看考點詳解</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="readAllPassageBtn" class="icon-btn ${state.readingPassage ? "" : "primary"}">
              ${state.readingPassage ? "⏹ 停止朗讀" : "🔊 整篇語音同步朗讀"}
            </button>
            <button id="togglePassageZhBtn" class="icon-btn">
              ${state.showPassageZh ? "🙈 隱藏中譯" : "👁 顯示中譯"}
            </button>
          </div>
        </div>
        <div class="passage-sentences">${sentencesHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-pid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        state.activePassageId = btn.dataset.pid;
        renderView();
      });
    });

    document.getElementById("togglePassageZhBtn").addEventListener("click", () => {
      state.showPassageZh = !state.showPassageZh;
      renderView();
    });

    document.getElementById("readAllPassageBtn").addEventListener("click", () => {
      if (state.readingPassage) {
        stopSpeaking(false);
        renderView();
        return;
      }
      state.readingPassage = true;
      renderView();
      readPassageSentence(passage, 0);
    });

    container.querySelectorAll(".js-p-play").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        const sidx = Number(btn.dataset.sidx);
        state.activeSentenceIdx = sidx;
        updateSpeakingHighlight();
        speakText(passage.sentences[sidx].en, {
          onEnd: () => {
            state.activeSentenceIdx = -1;
            updateSpeakingHighlight();
          }
        });
      });
    });

    container.querySelectorAll(".js-hl-phrase").forEach((span) => {
      span.addEventListener("click", () => {
        const it = ITEM_MAP[span.dataset.itemid];
        if (!it) return;
        stopSpeaking(false);
        speakText(it.speakText);
        openPhrasePopover(it);
      });
    });
  }

  function readPassageSentence(passage, idx) {
    if (!state.readingPassage) return;
    if (idx >= passage.sentences.length) {
      stopSpeaking(false);
      renderView();
      return;
    }
    state.activeSentenceIdx = idx;
    updateSpeakingHighlight();
    speakText(passage.sentences[idx].en, {
      onEnd: () => {
        if (!state.readingPassage) return;
        playlistTimer = setTimeout(() => readPassageSentence(passage, idx + 1), 450);
      }
    });
  }

  // ================= POPOVER FOR PASSAGE PHRASE =================
  function openPhrasePopover(item) {
    const pop = document.getElementById("phrasePopover");
    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span class="num-badge">題目 #${escapeHtml(item.id)}</span>
        <button id="closePopoverBtn" style="font-size:1.1rem;color:var(--text-muted);padding:2px 6px;">✕</button>
      </div>
      <div style="font-size:1.1rem;font-weight:800;color:var(--primary);">${escapeHtml(item.fullPhrase)}</div>
      <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);margin:2px 0 6px;">${escapeHtml(item.ipa)}</div>
      <div style="font-size:0.95rem;font-weight:700;margin-bottom:6px;">${escapeHtml(item.zh)}</div>
      <div style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:10px;">💡 ${escapeHtml(item.note)}</div>
      <div style="display:flex;gap:8px;">
        <button id="popSpeakBtn" class="audio-btn">🔊 再唸一次</button>
        <button id="popSlowBtn" class="audio-btn secondary">🐢 慢速</button>
      </div>
    `;
    pop.classList.add("open");
    document.getElementById("closePopoverBtn").addEventListener("click", () => pop.classList.remove("open"));
    document.getElementById("popSpeakBtn").addEventListener("click", () => speakText(item.speakText));
    document.getElementById("popSlowBtn").addEventListener("click", () => speakText(item.speakText, { rate: 0.65 }));
  }

  // ================= ANSWER SHEET MODAL =================
  function openAnswerModal() {
    const body = document.getElementById("answerModalBody");
    const rows = ITEMS.map((it) => {
      const sec = SECTION_MAP[it.section];
      return `
        <tr>
          <td style="font-family:var(--font-mono);font-weight:700;white-space:nowrap;">${escapeHtml(it.id)}</td>
          <td style="white-space:nowrap;"><span class="sec-tag" data-sec="${escapeHtml(it.section)}">${escapeHtml(sec.short)}</span></td>
          <td><strong>${escapeHtml(it.fullPhrase)}</strong><div style="font-size:0.76rem;color:var(--text-muted);font-family:var(--font-mono);">${escapeHtml(it.ipa)}</div></td>
          <td>${escapeHtml(it.zh)}</td>
          <td class="no-print"><button class="audio-btn js-modal-speak" data-id="${escapeHtml(it.id)}" style="padding:4px 8px;">🔊</button></td>
        </tr>
      `;
    }).join("");

    body.innerHTML = `
      <table class="ans-table">
        <thead>
          <tr>
            <th>題號</th>
            <th>單元</th>
            <th>完整英文解答</th>
            <th>中文意思</th>
            <th class="no-print">發音</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    body.querySelectorAll(".js-modal-speak").forEach((btn) => {
      btn.addEventListener("click", () => {
        speakText(ITEM_MAP[btn.dataset.id].speakText);
      });
    });

    document.getElementById("answerModal").classList.add("open");
  }

  function copyAllAnswers() {
    const lines = ITEMS.map((it) => `${it.id}. ${it.fullPhrase} — ${it.zh}`);
    navigator.clipboard?.writeText(lines.join("\n")).then(() => {
      const btn = document.getElementById("copyAnswersBtn");
      const orig = btn.textContent;
      btn.textContent = `✔ 已複製 ${ITEMS.length} 題解答！`;
      setTimeout(() => (btn.textContent = orig), 2000);
    });
  }

  // ================= MAIN NAVIGATION & RENDER =================
  function switchMode(mode) {
    stopSpeaking(false);
    stopRecording();
    document.getElementById("phrasePopover")?.classList.remove("open");
    state.mode = mode;

    document.querySelectorAll(".mode-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.mode === mode);
    });

    const filterBar = document.getElementById("filterBar");
    filterBar.style.display = mode === "passages" ? "none" : "flex";

    if (mode === "listening") {
      initListeningQueue();
    }
    renderView();
  }

  function renderView() {
    if (state.mode === "cards") renderCardsView();
    else if (state.mode === "coach") renderCoachView();
    else if (state.mode === "worksheet") renderWorksheetView();
    else if (state.mode === "listening") renderListeningView();
    else if (state.mode === "passages") renderPassagesView();
  }

  function renderSectionPills() {
    const wrap = document.getElementById("sectionPills");
    wrap.innerHTML = DATA.sections
      .map(
        (s) => `
          <button class="section-pill ${state.section === s.id ? "active" : ""}" data-sec="${escapeHtml(s.id)}">
            ${escapeHtml(s.short)} <span style="opacity:0.7;font-size:0.75rem;">(${escapeHtml(s.range)})</span>
          </button>
        `
      )
      .join("");

    wrap.querySelectorAll(".section-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeaking(false);
        state.section = btn.dataset.sec;
        renderSectionPills();
        if (state.mode === "listening") initListeningQueue();
        renderView();
      });
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️ 淺色" : "🌙 深色";
  }

  // ================= BOOT =================
  function init() {
    applyTheme();
    renderSectionPills();
    updateStats();

    if (synth) {
      loadVoices();
      if (typeof synth.onvoiceschanged !== "undefined") {
        synth.onvoiceschanged = loadVoices;
      }
    }

    document.getElementById("voiceSelect").addEventListener("change", (e) => {
      state.selectedVoiceURI = e.target.value;
      saveStorage();
      speakText("Hello! Ready to practice English.");
    });

    const speedSel = document.getElementById("speedSelect");
    speedSel.value = String(state.rate);
    speedSel.addEventListener("change", (e) => {
      state.rate = Number(e.target.value);
      saveStorage();
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveStorage();
    });

    document.getElementById("answerSheetBtn").addEventListener("click", openAnswerModal);
    document.getElementById("closeAnswerModal").addEventListener("click", () => {
      document.getElementById("answerModal").classList.remove("open");
    });
    document.getElementById("answerModal").addEventListener("click", (e) => {
      if (e.target.id === "answerModal") e.target.classList.remove("open");
    });
    document.getElementById("printAnswersBtn").addEventListener("click", () => window.print());
    document.getElementById("copyAnswersBtn").addEventListener("click", copyAllAnswers);

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMode(tab.dataset.mode));
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderView();
    });

    document.getElementById("statusFilterSelect").addEventListener("change", (e) => {
      state.statusFilter = e.target.value;
      if (state.mode === "listening") initListeningQueue();
      renderView();
    });

    renderView();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
