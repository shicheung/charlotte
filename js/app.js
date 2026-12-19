(() => {
  'use strict';

  const STORAGE_KEY = 'charlotte_treehouse_v1';

  const UI_STRINGS = {
    en: {
      pageTitle: "Charlotte's Treehouse · Whole-Person Learning Videos",
      brandTitle: "Charlotte's Treehouse",
      brandSub: 'Curious Mind · Kind Heart',
      navExplore: 'Explore',
      navChannels: 'Channels',
      navPassport: 'Passport',
      greetingMorning: 'Good morning, Charlotte!',
      greetingAfternoon: 'Good afternoon, Charlotte!',
      greetingEvening: 'Good evening, Charlotte!',
      heroTitle: 'What shall we discover today?',
      heroCopy: 'Hand-picked English & Chinese videos for curious minds, creative hands, happy hearts, and active bodies—free from distractions.',
      heroTodayBtn: (n) => (n ? `Today's New (${n})` : "Today's New Videos"),
      surpriseBtn: 'Surprise Me!',
      heroPassportBtn: 'Passport',
      todayBalance: "Today's balance:",
      todayNewHeading: "Today's New Videos",
      latestNewHeading: 'Latest New Videos',
      todayDateChip: (dateStr, n) => `${dateStr} · ${n} new`,
      todayNewSub: 'Fresh bilingual picks added across all 7 worlds for Charlotte to explore.',
      todayExpand: (n) => `Show all ${n} new videos ↓`,
      todayCollapse: 'Show fewer ↑',
      todayEmptyLang: 'No new videos in this language today—try "All" or explore the full library below!',
      newBadge: 'NEW',
      newOnly: 'New',
      langAllShort: 'All',
      langYueShort: '粵語',
      langCmnShort: '國語',
      pillarsHeading: 'Explore All Seven Worlds',
      pillarsNote: 'Try mixing different worlds each day to light up your Passport!',
      allWorlds: 'All Worlds',
      videosCount: (n) => `${n} ${n === 1 ? 'video' : 'videos'}`,
      showingCount: (n, total) => (n === total ? `Showing all ${total} curated videos` : `Showing ${n} of ${total} videos`),
      langAll: 'All Languages',
      langYue: 'Cantonese 粵語',
      langCmn: 'Mandarin 國語',
      langShort: { en: 'EN', yue: '粵語', cmn: '國語' },
      lenAll: 'Any Length',
      lenShort: '< 6 min',
      lenMed: '6–12 min',
      lenLong: '12+ min',
      favoritesOnly: 'Favorites',
      searchPlaceholder: 'Search videos or channels...',
      channelFilterPrefix: 'Channel:',
      watchedBadge: 'Explored',
      markWatched: 'I Watched This! (+Stamp)',
      markedWatched: 'Passport Stamped ✓',
      addFavorite: 'Star Favorite',
      isFavorite: 'Starred Favorite ★',
      nextSurprise: 'Another Surprise',
      openYoutube: 'Having trouble? Open on YouTube ↗',
      moreInWorld: 'More to explore in this world',
      emptyTitle: 'No videos match those filters yet',
      emptyDesc: 'Try clearing a filter or searching another word.',
      clearFilters: 'Show All Videos',
      channelsHeading: 'Trusted Learning Channels',
      channelsNote: 'Every channel here is chosen for warmth, accuracy, and joyful learning.',
      viewChannelVideos: (n) => `Watch ${n} curated ${n === 1 ? 'video' : 'videos'}`,
      passportHeading: "Charlotte's Explorer Passport",
      passportNote: "Watch videos from different worlds to collect today's whole-person stamps!",
      statToday: "Today's Stamps",
      statWatched: 'Videos Explored',
      statStarred: 'Starred Favorites',
      stampEarned: 'Stamped today!',
      stampWaiting: 'Ready to explore',
      balancedLockedTitle: 'Balanced Explorer Challenge',
      balancedLockedDesc: (left) => `Explore ${left} more ${left === 1 ? 'world' : 'worlds'} today to earn your Balanced Explorer ribbon!`,
      balancedUnlockedTitle: 'Balanced Explorer Unlocked!',
      balancedUnlockedDesc: 'Wonderful job exploring different parts of your mind, heart, and body today!',
      exploreNextWorld: 'Explore a New World',
      favShelfHeading: "Charlotte's Starred Favorites",
      favShelfEmpty: 'Tap the star on any video to save your favorites here.',
      recentShelfHeading: 'Recently Explored',
      recentShelfEmpty: 'Videos you watch will appear here so you can easily revisit them.',
      parentHeading: 'Parent Corner',
      parentNote: 'Saved locally on this iPad—no sign-in or tracking.',
      restTimerTitle: 'Gentle Eye-Rest Reminder',
      restTimerDesc: 'Counts active watching time and shows a friendly 20-second eye-rest & stretch break.',
      timerOff: 'Off',
      tryBreakTitle: 'Try the Eye-Rest Stretch Break',
      tryBreakDesc: 'Preview or trigger a 20-second 20-20-20 eye rest anytime.',
      startRestNow: 'Take a 20s Eye Break',
      resetTitle: 'Reset Explorer Progress',
      resetDesc: "Clears today's stamps, watched history, and favorites on this device.",
      resetBtn: 'Reset Progress',
      resetConfirm: 'Reset all starred favorites, watched history, and stamps on this device?',
      resetDone: 'Explorer progress has been reset.',
      footerLeft: 'Made with love for Charlotte · Safe, distraction-free learning',
      footerRight: 'Curated via data/catalog.json',
      restTitle: 'Time for an Eye-Rest Adventure!',
      restDesc: "You've been exploring for a little while. Look out the window at something far away for 20 seconds, blink slowly, and reach for the sky!",
      restTip1: 'Look far away (20s)',
      restTip2: 'Big sky stretch',
      restTip3: 'Sip some water',
      startCountdown: 'Start 20-Second Eye Rest',
      countdownRunning: 'Resting eyes… look far away!',
      countdownDone: 'Eyes refreshed! Great job!',
      finishRest: 'All Refreshed — Continue',
      toastStamped: (pillar) => `Stamp earned: ${pillar}!`,
      toastFavAdded: 'Added to Charlotte’s Favorites ★',
      toastFavRemoved: 'Removed from Favorites',
      toastRestOff: 'Eye-rest timer is off (change in Passport → Parent Corner)',
      timerOffShort: 'Off',
    },
    zh: {
      pageTitle: 'Charlotte 的小樹屋 · 全人成長精選影片',
      brandTitle: 'Charlotte 的小樹屋',
      brandSub: '好奇心 · 善良心 · 快樂成長',
      navExplore: '探索影片',
      navChannels: '精選頻道',
      navPassport: '探索護照',
      greetingMorning: '早安，Charlotte！',
      greetingAfternoon: '午安，Charlotte！',
      greetingEvening: '晚上好，Charlotte！',
      heroTitle: '今天想一起探索什麼新世界？',
      heroCopy: '精選中英文高質素教育影片，涵蓋科學、藝術、故事、品格、運動與思考，無廣告雜訊，安心探索。',
      heroTodayBtn: (n) => (n ? `今日新片 (${n})` : '今日最新精選'),
      surpriseBtn: '給我一個驚喜！',
      heroPassportBtn: '探索護照',
      todayBalance: '今日全人平衡：',
      todayNewHeading: '今日最新精選',
      latestNewHeading: '最新精選新片',
      todayDateChip: (dateStr, n) => `${dateStr} · ${n} 條新片`,
      todayNewSub: '每天為 Charlotte 精選橫跨七大世界的中英文優質新片。',
      todayExpand: (n) => `展開全部 ${n} 條新片 ↓`,
      todayCollapse: '收起部分新片 ↑',
      todayEmptyLang: '今天暫時沒有這個語言的新片，試試看「全部」或瀏覽下方完整影片庫！',
      newBadge: '新片',
      newOnly: '最新',
      langAllShort: '全部',
      langYueShort: '粵語',
      langCmnShort: '國語',
      pillarsHeading: '探索七大全人成長世界',
      pillarsNote: '每天探索不同領域，點亮你的專屬探索護照印章！',
      allWorlds: '全部世界',
      videosCount: (n) => `${n} 條影片`,
      showingCount: (n, total) => (n === total ? `共 ${total} 條精選影片` : `顯示 ${n} / ${total} 條影片`),
      langAll: '全部語言',
      langYue: '廣東話 粵語',
      langCmn: '普通話 國語',
      langShort: { en: '英文', yue: '粵語', cmn: '國語' },
      lenAll: '任何長度',
      lenShort: '6 分鐘內',
      lenMed: '6–12 分鐘',
      lenLong: '12 分鐘以上',
      favoritesOnly: '我的收藏',
      searchPlaceholder: '搜尋影片或頻道名稱...',
      channelFilterPrefix: '頻道：',
      watchedBadge: '已探索',
      markWatched: '我看完了！（蓋印章）',
      markedWatched: '已蓋探索印章 ✓',
      addFavorite: '加入收藏',
      isFavorite: '已收藏 ★',
      nextSurprise: '再來一個驚喜',
      openYoutube: '無法播放？前往 YouTube 開啟 ↗',
      moreInWorld: '同一個世界的更多好片',
      emptyTitle: '找不到符合條件的影片',
      emptyDesc: '試試清除篩選條件或換個關鍵字吧！',
      clearFilters: '顯示全部影片',
      channelsHeading: '精選優質學習頻道',
      channelsNote: '每個頻道都經過細心挑選，溫暖、有趣又富有啟發性。',
      viewChannelVideos: (n) => `觀看 ${n} 條精選影片`,
      passportHeading: 'Charlotte 的探索護照',
      passportNote: '探索不同領域的影片，收集今日的七大全人成長印章！',
      statToday: '今日印章',
      statWatched: '已探索影片',
      statStarred: '收藏最愛',
      stampEarned: '今日已點亮！',
      stampWaiting: '等待探索',
      balancedLockedTitle: '全人小探險家挑戰',
      balancedLockedDesc: (left) => `今天再探索 ${left} 個不同世界，就能解鎖「全人小探險家」徽章！`,
      balancedUnlockedTitle: '恭喜成為全人小探險家！',
      balancedUnlockedDesc: '太棒了！你今天均衡探索了好奇頭腦、創意雙手、溫暖心靈與活力身體！',
      exploreNextWorld: '探索一個新世界',
      favShelfHeading: 'Charlotte 的最愛收藏',
      favShelfEmpty: '點擊任何影片的星星，就能把它收藏在這裡隨時重溫。',
      recentShelfHeading: '最近探索紀錄',
      recentShelfEmpty: '看過的影片會自動記錄在這裡，方便隨時再看一次。',
      parentHeading: '家長小角落',
      parentNote: '所有進度只儲存在這部 iPad 本機，無需登入亦無任何追蹤。',
      restTimerTitle: '溫柔護眼小提醒',
      restTimerDesc: '累計觀看時間後，彈出友善的 20 秒望遠與伸展休息小遊戲。',
      timerOff: '關閉',
      tryBreakTitle: '立即體驗護眼伸展休息',
      tryBreakDesc: '隨時開始一個 20 秒「20-20-20」護眼小息。',
      startRestNow: '休息 20 秒護護眼',
      resetTitle: '重設探索紀錄',
      resetDesc: '清除這部裝置上的今日印章、觀看紀錄與收藏清單。',
      resetBtn: '重設進度',
      resetConfirm: '確定要重設這部裝置上的所有收藏、觀看紀錄和印章嗎？',
      resetDone: '已重設探索紀錄。',
      footerLeft: '為 Charlotte 用心打造 · 安全專注的雙語學習小天地',
      footerRight: '影片清單可於 data/catalog.json 輕鬆更新',
      restTitle: '眼睛休息小冒險時間到！',
      restDesc: '已經探索了一會兒囉！現在望向窗外遠處 20 秒，慢慢眨眨眼，再向天空大大伸個懶腰吧！',
      restTip1: '望遠處 20 秒',
      restTip2: '向天空伸懶腰',
      restTip3: '喝一口溫水',
      startCountdown: '開始 20 秒護眼倒數',
      countdownRunning: '正在護眼…輕輕望向遠處！',
      countdownDone: '眼睛充滿電了！做得真棒！',
      finishRest: '休息好了，繼續探索',
      toastStamped: (pillar) => `獲得探索印章：${pillar}！`,
      toastFavAdded: '已加入 Charlotte 的收藏 ★',
      toastFavRemoved: '已從收藏移除',
      toastRestOff: '護眼計時器目前為關閉（可於「探索護照 → 家長小角落」開啟）',
      timerOffShort: '關',
    },
  };

  const PILLAR_ICONS = {
    all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3.5 9h17M3.5 15h17"/></svg>',
    science: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.5 14h7"/></svg>',
    arts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20a8 8 0 1 1 8-8c0 1.8-1.2 3-3 3h-1.8a1.5 1.5 0 0 0-1.4 2c.4 1.3-.3 3-1.8 3z"/><circle cx="8.5" cy="10.5" r="1" fill="currentColor"/><circle cx="12" cy="8" r="1" fill="currentColor"/><circle cx="15.5" cy="10.5" r="1" fill="currentColor"/></svg>',
    stories: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5a2.5 2.5 0 0 1 2.5 2V5.5z"/></svg>',
    character: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.6L12 20l-7.5-7.4a5 5 0 0 1 7.1-7.1l.4.4.4-.4a5 5 0 0 1 7.1 7.1z"/></svg>',
    wellness: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M5 10l7 2 7-2"/><path d="M12 12v5"/><path d="M8 21l4-4 4 4"/></svg>',
    thinking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/></svg>',
    hymns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  };

  const STAR_FILLED_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
  const STAR_OUTLINE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
  const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

  const state = {
    catalog: null,
    pillarMap: new Map(),
    channelMap: new Map(),
    videoMap: new Map(),
    uiLang: 'en',
    view: 'explore',
    selectedPillar: 'all',
    selectedLang: 'all',
    selectedLen: 'all',
    newOnly: false,
    favOnly: false,
    selectedChannel: null,
    channelLangFilter: 'all',
    todayLang: 'all',
    todayExpanded: false,
    latestDate: null,
    newVideoIds: new Set(),
    search: '',
    currentVideoId: null,
    // Persisted user data
    favorites: [],
    watched: [],
    dailyStamps: {}, // { 'YYYY-MM-DD': ['science', ...] }
    restMinutes: 20,
    // Session eye-rest timer
    remainingSeconds: 20 * 60,
    restTicker: null,
    autoStampTimeout: null,
    restCountdownInterval: null,
    restCountdownLeft: 20,
    toastTimeout: null,
  };

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function t(key, ...args) {
    const dict = UI_STRINGS[state.uiLang] || UI_STRINGS.en;
    const val = dict[key];
    return typeof val === 'function' ? val(...args) : (val ?? key);
  }

  function loc(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.uiLang] || obj.en || obj.zh || '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.uiLang === 'en' || saved.uiLang === 'zh') state.uiLang = saved.uiLang;
      if (Array.isArray(saved.favorites)) state.favorites = saved.favorites;
      if (Array.isArray(saved.watched)) state.watched = saved.watched;
      if (saved.dailyStamps && typeof saved.dailyStamps === 'object') state.dailyStamps = saved.dailyStamps;
      if (typeof saved.restMinutes === 'number') state.restMinutes = saved.restMinutes;
    } catch {
      // Ignore storage read issues
    }
    state.remainingSeconds = state.restMinutes * 60;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        uiLang: state.uiLang,
        favorites: state.favorites,
        watched: state.watched,
        dailyStamps: state.dailyStamps,
        restMinutes: state.restMinutes,
      }));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getTodayStamps() {
    const key = todayKey();
    return Array.isArray(state.dailyStamps[key]) ? state.dailyStamps[key] : [];
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(state.toastTimeout);
    state.toastTimeout = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function formatTimer(secs) {
    if (state.restMinutes <= 0) return t('timerOffShort');
    const s = Math.max(0, secs);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    const pill = document.getElementById('timerPill');
    const label = document.getElementById('timerLabel');
    label.textContent = formatTimer(state.remainingSeconds);
    pill.classList.toggle('is-running', Boolean(state.currentVideoId && state.restMinutes > 0));
    pill.classList.toggle('is-paused', state.restMinutes <= 0);
  }

  function startSessionTicker() {
    if (state.restTicker) return;
    state.restTicker = setInterval(() => {
      if (state.restMinutes <= 0) return;
      // Count active viewing time while the video player is open and eye-rest modal is closed
      const restOpen = !document.getElementById('restModal').hidden;
      if (!state.currentVideoId || restOpen || document.hidden) return;

      state.remainingSeconds -= 1;
      updateTimerUI();

      if (state.remainingSeconds <= 0) {
        openRestModal();
      }
    }, 1000);
  }

  /* ============================================================
     RENDERING
     ============================================================ */
  function updateStaticTranslations() {
    document.documentElement.lang = state.uiLang === 'zh' ? 'zh-Hant' : 'en';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    const hour = new Date().getHours();
    const greetKey = hour < 12 ? 'greetingMorning' : hour < 18 ? 'greetingAfternoon' : 'greetingEvening';
    document.getElementById('heroGreeting').textContent = t(greetKey);

    document.getElementById('searchInput').placeholder = t('searchPlaceholder');

    document.getElementById('langEnBtn').classList.toggle('is-active', state.uiLang === 'en');
    document.getElementById('langZhBtn').classList.toggle('is-active', state.uiLang === 'zh');

    updateTimerUI();
  }

  function renderBalanceBar() {
    const stamps = getTodayStamps();
    const totalPillars = state.catalog.pillars.length;
    document.getElementById('navStampCount').textContent = `${stamps.length}/${totalPillars}`;
    document.getElementById('heroBalanceText').textContent = `${stamps.length} / ${totalPillars}`;

    const dotsWrap = document.getElementById('heroBalanceDots');
    dotsWrap.innerHTML = state.catalog.pillars.map((p) => {
      const earned = stamps.includes(p.id);
      return `<span class="balance-dot ${earned ? 'is-earned' : ''}" style="--dot-color:${p.color}" title="${escapeHtml(loc(p.name))}">${earned ? CHECK_SVG : PILLAR_ICONS[p.id]}</span>`;
    }).join('');
  }

  function renderPillars() {
    const grid = document.getElementById('pillarGrid');
    const stamps = getTodayStamps();
    const total = state.catalog.videos.length;

    const allCard = `
      <button type="button" class="pillar-btn ${state.selectedPillar === 'all' ? 'is-active' : ''}"
        role="tab" aria-selected="${state.selectedPillar === 'all'}"
        data-pillar="all" style="--p-color:#1D7F67;--p-tint:#E7F5F0">
        <span class="pillar-icon-wrap">${PILLAR_ICONS.all}</span>
        <span>
          <span class="pillar-name">${escapeHtml(t('allWorlds'))}</span>
          <span class="pillar-count">${escapeHtml(t('videosCount', total))}</span>
        </span>
      </button>`;

    const pillarCards = state.catalog.pillars.map((p) => {
      const count = state.catalog.videos.filter((v) => v.pillar === p.id).length;
      const isActive = state.selectedPillar === p.id;
      const earned = stamps.includes(p.id);
      return `
        <button type="button" class="pillar-btn ${isActive ? 'is-active' : ''}"
          role="tab" aria-selected="${isActive}"
          data-pillar="${p.id}" style="--p-color:${p.color};--p-tint:${p.tint}">
          ${earned ? `<span class="pillar-stamp-dot" title="${escapeHtml(t('stampEarned'))}">${CHECK_SVG}</span>` : ''}
          <span class="pillar-icon-wrap">${PILLAR_ICONS[p.id]}</span>
          <span>
            <span class="pillar-name">${escapeHtml(loc(p.name))}</span>
            <span class="pillar-count">${escapeHtml(t('videosCount', count))}</span>
          </span>
        </button>`;
    }).join('');

    grid.innerHTML = allCard + pillarCards;

    const banner = document.getElementById('pillarBanner');
    if (state.selectedPillar === 'all') {
      banner.hidden = true;
    } else {
      const p = state.pillarMap.get(state.selectedPillar);
      if (p) {
        banner.hidden = false;
        banner.style.setProperty('--p-color', p.color);
        banner.style.setProperty('--p-tint', p.tint);
        document.getElementById('pillarBannerTitle').textContent = loc(p.name);
        document.getElementById('pillarBannerDesc').textContent = loc(p.tagline);
      }
    }
  }

  function computeLatestBatch() {
    const videos = state.catalog.videos;
    let maxDate = '';
    videos.forEach((v) => {
      if (v.addedDate && v.addedDate > maxDate) maxDate = v.addedDate;
    });

    if (maxDate) {
      state.latestDate = maxDate;
      const ids = new Set();
      videos.forEach((v) => {
        if (v.addedDate === maxDate) ids.add(v.id);
      });
      // Also include any trailing videos appended manually without addedDate
      for (let i = videos.length - 1; i >= 0; i -= 1) {
        if (!videos[i].addedDate) ids.add(videos[i].id);
        else break;
      }
      state.newVideoIds = ids;
    } else {
      state.latestDate = state.catalog.meta?.updated || todayKey();
      state.newVideoIds = new Set(videos.slice(-12).map((v) => v.id));
    }
  }

  function formatBatchDate(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
    const [, m, d] = parts;
    if (state.uiLang === 'zh') return `${m}月${d}日`;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[m - 1] || m} ${d}`;
  }

  function interleaveByPillar(list) {
    const buckets = state.catalog.pillars.map((p, idx) => {
      const items = list.filter((v) => v.pillar === p.id);
      const preferEn = (idx % 2 === 0);
      const firstLang = items.filter((v) => (preferEn ? v.lang === 'en' : v.lang !== 'en'));
      const otherLang = items.filter((v) => (preferEn ? v.lang !== 'en' : v.lang === 'en'));
      const interleaved = [];
      const maxLen = Math.max(firstLang.length, otherLang.length);
      for (let j = 0; j < maxLen; j += 1) {
        if (j < firstLang.length) interleaved.push(firstLang[j]);
        if (j < otherLang.length) interleaved.push(otherLang[j]);
      }
      return interleaved;
    });
    const mixed = [];
    let more = true;
    for (let i = 0; more; i += 1) {
      more = false;
      for (const bucket of buckets) {
        if (i < bucket.length) {
          mixed.push(bucket[i]);
          more = true;
        }
      }
    }
    return mixed;
  }

  function renderTodayNew() {
    const section = document.getElementById('todayNewSection');
    const allNew = [...state.catalog.videos]
      .reverse()
      .filter((v) => state.newVideoIds.has(v.id));

    if (allNew.length === 0) {
      section.hidden = true;
      return;
    }
    section.hidden = false;

    const isToday = state.latestDate === todayKey();
    document.getElementById('todayNewHeading').textContent = isToday
      ? t('todayNewHeading')
      : t('latestNewHeading');

    const dateLabel = formatBatchDate(state.latestDate);
    document.getElementById('todayDateChip').textContent = t('todayDateChip', dateLabel, allNew.length);
    document.getElementById('todayNewSub').textContent = t('todayNewSub');
    document.getElementById('heroTodayBtnText').textContent = t('heroTodayBtn', allNew.length);

    const langFiltered = state.todayLang === 'all'
      ? allNew
      : allNew.filter((v) => v.lang === state.todayLang);
    const ordered = interleaveByPillar(langFiltered);

    const grid = document.getElementById('todayNewGrid');
    const footer = document.getElementById('todayFooter');
    const expandBtn = document.getElementById('todayExpandBtn');

    if (ordered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;padding:28px;">
          <p style="margin:0;">${escapeHtml(t('todayEmptyLang'))}</p>
        </div>`;
      footer.hidden = true;
      return;
    }

    const previewCount = 6;
    const visible = state.todayExpanded ? ordered : ordered.slice(0, previewCount);
    grid.innerHTML = visible.map((v) => createVideoCardHtml(v)).join('');

    if (ordered.length > previewCount) {
      footer.hidden = false;
      expandBtn.textContent = state.todayExpanded
        ? t('todayCollapse')
        : t('todayExpand', ordered.length);
    } else {
      footer.hidden = true;
    }
  }

  function getFilteredVideos() {
    const q = state.search.trim().toLowerCase();
    // Show newest curated videos first in every category
    const newestFirst = [...state.catalog.videos].reverse();
    const filtered = newestFirst.filter((v) => {
      if (state.selectedPillar !== 'all' && v.pillar !== state.selectedPillar) return false;
      if (state.selectedLang !== 'all' && v.lang !== state.selectedLang) return false;
      if (state.selectedChannel && v.channelId !== state.selectedChannel) return false;
      if (state.newOnly && !state.newVideoIds.has(v.id)) return false;
      if (state.favOnly && !state.favorites.includes(v.id)) return false;

      if (state.selectedLen === 'short' && v.minutes >= 6) return false;
      if (state.selectedLen === 'medium' && (v.minutes < 6 || v.minutes > 12)) return false;
      if (state.selectedLen === 'long' && v.minutes <= 12) return false;

      if (q) {
        const ch = state.channelMap.get(v.channelId);
        const hay = [
          v.title.en,
          v.title.zh,
          v.summary.en,
          v.summary.zh,
          ch ? ch.name : '',
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.selectedPillar === 'all' && !state.selectedChannel && !q) {
      return interleaveByPillar(filtered);
    }

    return filtered;
  }

  function createVideoCardHtml(v) {
    const p = state.pillarMap.get(v.pillar);
    const ch = state.channelMap.get(v.channelId);
    const isStarred = state.favorites.includes(v.id);
    const isWatched = state.watched.includes(v.id);
    const isNew = state.newVideoIds.has(v.id);
    const langText = UI_STRINGS[state.uiLang].langShort[v.lang] || v.lang;
    const thumb = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

    return `
      <article class="video-card" data-vid="${v.id}">
        <button type="button" class="thumb-btn" data-play="${v.id}" aria-label="${escapeHtml(loc(v.title))}">
          <img src="${thumb}" alt="" loading="lazy" decoding="async">
          <span class="thumb-scrim"></span>
          <span class="thumb-badges-top">
            <span class="lang-tag">${escapeHtml(langText)}</span>
            ${isWatched ? `<span class="watched-tag">${CHECK_SVG} ${escapeHtml(t('watchedBadge'))}</span>` : ''}
          </span>
          <span class="play-bubble">${PLAY_SVG}</span>
          <span class="duration-tag">${escapeHtml(v.duration)}</span>
        </button>
        <div class="card-body">
          <div class="card-pillar-row">
            <span class="card-pillar-pill" style="--p-color:${p.color};--p-tint:${p.tint}">${escapeHtml(loc(p.short))}</span>
            ${isNew ? `<span class="new-pill">${escapeHtml(t('newBadge'))}</span>` : ''}
          </div>
          <button type="button" class="card-title-btn" data-play="${v.id}">${escapeHtml(loc(v.title))}</button>
          <p class="card-summary">${escapeHtml(loc(v.summary))}</p>
          <div class="card-footer">
            <button type="button" class="card-channel-btn" data-channel="${v.channelId}" title="${escapeHtml(ch ? ch.name : '')}">
              ${escapeHtml(ch ? ch.name : '')}
            </button>
            <button type="button" class="star-btn ${isStarred ? 'is-starred' : ''}" data-star="${v.id}"
              aria-pressed="${isStarred}" aria-label="${escapeHtml(isStarred ? t('isFavorite') : t('addFavorite'))}">
              ${isStarred ? STAR_FILLED_SVG : STAR_OUTLINE_SVG}
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderVideos() {
    const videos = getFilteredVideos();
    const grid = document.getElementById('videoGrid');
    const countEl = document.getElementById('resultsCount');
    countEl.textContent = t('showingCount', videos.length, state.catalog.videos.length);

    const chWrap = document.getElementById('activeChannelWrap');
    if (state.selectedChannel) {
      const ch = state.channelMap.get(state.selectedChannel);
      chWrap.hidden = false;
      document.getElementById('activeChannelLabel').textContent = `${t('channelFilterPrefix')} ${ch ? ch.name : state.selectedChannel}`;
    } else {
      chWrap.hidden = true;
    }

    if (videos.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>${escapeHtml(t('emptyTitle'))}</h3>
          <p>${escapeHtml(t('emptyDesc'))}</p>
          <button type="button" class="btn-primary" id="emptyClearBtn">${escapeHtml(t('clearFilters'))}</button>
        </div>`;
      const btn = document.getElementById('emptyClearBtn');
      if (btn) btn.addEventListener('click', resetExploreFilters);
      return;
    }

    grid.innerHTML = videos.map(createVideoCardHtml).join('');
  }

  function renderChannels() {
    const grid = document.getElementById('channelsGrid');
    const list = state.catalog.channels.filter((ch) => (
      state.channelLangFilter === 'all' || ch.lang === state.channelLangFilter
    ));

    grid.innerHTML = list.map((ch) => {
      const p = state.pillarMap.get(ch.pillar);
      const count = state.catalog.videos.filter((v) => v.channelId === ch.id).length;
      const langText = UI_STRINGS[state.uiLang].langShort[ch.lang] || ch.lang;
      return `
        <article class="channel-card">
          <div class="channel-top">
            <h3 class="channel-name">${escapeHtml(ch.name)}</h3>
            <span class="lang-tag" style="box-shadow:none;border:1px solid var(--border);">${escapeHtml(langText)}</span>
          </div>
          <div>
            <span class="card-pillar-pill" style="--p-color:${p.color};--p-tint:${p.tint}">${escapeHtml(loc(p.name))}</span>
          </div>
          <p class="channel-desc">${escapeHtml(loc(ch.description))}</p>
          <div class="channel-actions">
            <button type="button" class="channel-watch-btn" data-open-channel="${ch.id}">
              ${escapeHtml(t('viewChannelVideos', count))}
            </button>
          </div>
        </article>`;
    }).join('');
  }

  function renderPassport() {
    const stamps = getTodayStamps();
    const totalPillars = state.catalog.pillars.length;
    document.getElementById('statTodayStamps').textContent = `${stamps.length}/${totalPillars}`;
    document.getElementById('statWatchedTotal').textContent = String(state.watched.length);
    document.getElementById('statFavTotal').textContent = String(state.favorites.length);

    const stampGrid = document.getElementById('stampGrid');
    stampGrid.innerHTML = state.catalog.pillars.map((p) => {
      const earned = stamps.includes(p.id);
      return `
        <button type="button" class="stamp-card ${earned ? 'is-earned' : ''}"
          data-jump-pillar="${p.id}" style="--p-color:${p.color};--p-tint:${p.tint}">
          <span class="stamp-medallion">${earned ? CHECK_SVG : PILLAR_ICONS[p.id]}</span>
          <span class="stamp-title">${escapeHtml(loc(p.name))}</span>
          <span class="stamp-status">${escapeHtml(earned ? t('stampEarned') : t('stampWaiting'))}</span>
        </button>`;
    }).join('');

    const banner = document.getElementById('balancedBanner');
    const unlocked = stamps.length >= 3;
    banner.classList.toggle('is-unlocked', unlocked);
    document.getElementById('balancedTitle').textContent = unlocked
      ? t('balancedUnlockedTitle')
      : t('balancedLockedTitle');
    document.getElementById('balancedDesc').textContent = unlocked
      ? t('balancedUnlockedDesc')
      : t('balancedLockedDesc', 3 - stamps.length);

    // Favorites shelf
    const favGrid = document.getElementById('favShelfGrid');
    const favVideos = state.favorites.map((id) => state.videoMap.get(id)).filter(Boolean);
    if (favVideos.length === 0) {
      favGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:28px;"><p style="margin:0;">${escapeHtml(t('favShelfEmpty'))}</p></div>`;
    } else {
      favGrid.innerHTML = favVideos.map(createVideoCardHtml).join('');
    }

    // Recent watched shelf
    const recentGrid = document.getElementById('recentShelfGrid');
    const recentVideos = [...state.watched].reverse().slice(0, 6).map((id) => state.videoMap.get(id)).filter(Boolean);
    if (recentVideos.length === 0) {
      recentGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:28px;"><p style="margin:0;">${escapeHtml(t('recentShelfEmpty'))}</p></div>`;
    } else {
      recentGrid.innerHTML = recentVideos.map(createVideoCardHtml).join('');
    }

    // Parent interval pills
    document.querySelectorAll('#restIntervalGroup .filter-pill').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.mins) === state.restMinutes);
    });
  }

  function renderAll() {
    updateStaticTranslations();
    renderBalanceBar();
    renderTodayNew();
    renderPillars();
    renderVideos();
    renderChannels();
    renderPassport();
    if (state.currentVideoId) renderTheaterMeta();
  }

  /* ============================================================
     NAVIGATION & FILTERS
     ============================================================ */
  function setView(viewName) {
    state.view = viewName;
    document.getElementById('viewExplore').hidden = viewName !== 'explore';
    document.getElementById('viewChannels').hidden = viewName !== 'channels';
    document.getElementById('viewPassport').hidden = viewName !== 'passport';

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === viewName);
    });

    if (viewName === 'passport') renderPassport();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetExploreFilters() {
    state.selectedPillar = 'all';
    state.selectedLang = 'all';
    state.selectedLen = 'all';
    state.newOnly = false;
    state.favOnly = false;
    state.selectedChannel = null;
    state.search = '';

    document.getElementById('searchInput').value = '';
    document.getElementById('searchClearBtn').hidden = true;
    document.querySelectorAll('#langFilterGroup .filter-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.vlang === 'all'));
    document.querySelectorAll('#lenFilterGroup .filter-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.vlen === 'all'));
    const newBtn = document.getElementById('newOnlyBtn');
    if (newBtn) {
      newBtn.classList.remove('is-active');
      newBtn.setAttribute('aria-pressed', 'false');
    }
    const favBtn = document.getElementById('favOnlyBtn');
    favBtn.classList.remove('is-active');
    favBtn.setAttribute('aria-pressed', 'false');

    renderPillars();
    renderVideos();
  }

  /* ============================================================
     EXPLORER PASSPORT LOGIC
     ============================================================ */
  function toggleFavorite(videoId) {
    const idx = state.favorites.indexOf(videoId);
    if (idx === -1) {
      state.favorites.push(videoId);
      showToast(t('toastFavAdded'));
    } else {
      state.favorites.splice(idx, 1);
      showToast(t('toastFavRemoved'));
    }
    saveProgress();
    renderTodayNew();
    renderVideos();
    renderPassport();
    if (state.currentVideoId === videoId) renderTheaterMeta();
  }

  function markVideoWatched(videoId, silent = false) {
    const v = state.videoMap.get(videoId);
    if (!v) return;

    // Move to end of watched history (most recent)
    const idx = state.watched.indexOf(videoId);
    if (idx !== -1) state.watched.splice(idx, 1);
    state.watched.push(videoId);

    // Stamp today's pillar
    const key = todayKey();
    if (!Array.isArray(state.dailyStamps[key])) state.dailyStamps[key] = [];
    const earnedNewStamp = !state.dailyStamps[key].includes(v.pillar);
    if (earnedNewStamp) {
      state.dailyStamps[key].push(v.pillar);
    }

    saveProgress();
    renderBalanceBar();
    renderTodayNew();
    renderPillars();
    renderVideos();
    renderPassport();
    if (state.currentVideoId === videoId) renderTheaterMeta();

    if (earnedNewStamp && !silent) {
      const p = state.pillarMap.get(v.pillar);
      showToast(t('toastStamped', loc(p.name)));
    }
  }

  function pickSurpriseVideo(preferUnexploredPillar = true) {
    let pool = state.catalog.videos.filter((v) => v.id !== state.currentVideoId);
    if (state.selectedLang !== 'all') {
      const langPool = pool.filter((v) => v.lang === state.selectedLang);
      if (langPool.length > 0) pool = langPool;
    }

    if (preferUnexploredPillar) {
      const stamps = getTodayStamps();
      const freshPillarPool = pool.filter((v) => !stamps.includes(v.pillar));
      if (freshPillarPool.length > 0) pool = freshPillarPool;
    }

    const unwatched = pool.filter((v) => !state.watched.includes(v.id));
    if (unwatched.length > 0) pool = unwatched;

    const chosen = pool[Math.floor(Math.random() * pool.length)] || state.catalog.videos[0];
    if (chosen) openVideoModal(chosen.id);
  }

  /* ============================================================
     THEATER VIDEO MODAL
     ============================================================ */
  function openVideoModal(videoId) {
    const v = state.videoMap.get(videoId);
    if (!v) return;
    state.currentVideoId = videoId;

    const modal = document.getElementById('theaterModal');
    const stage = document.getElementById('playerStage');
    const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0&modestbranding=1&playsinline=1&autoplay=1`;
    stage.innerHTML = `<iframe src="${embedUrl}" title="${escapeHtml(loc(v.title))}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;

    renderTheaterMeta();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    updateTimerUI();

    // Auto-stamp Explorer Passport after 20 seconds of watching
    clearTimeout(state.autoStampTimeout);
    state.autoStampTimeout = setTimeout(() => {
      if (state.currentVideoId === videoId) {
        markVideoWatched(videoId, false);
      }
    }, 20000);
  }

  function renderTheaterMeta() {
    const v = state.videoMap.get(state.currentVideoId);
    if (!v) return;
    const p = state.pillarMap.get(v.pillar);
    const ch = state.channelMap.get(v.channelId);
    const isStarred = state.favorites.includes(v.id);
    const isWatched = state.watched.includes(v.id);
    const langText = UI_STRINGS[state.uiLang].langShort[v.lang] || v.lang;

    document.getElementById('theaterPills').innerHTML = `
      <span class="card-pillar-pill" style="--p-color:${p.color};--p-tint:${p.tint}">${escapeHtml(loc(p.name))}</span>
      <span class="lang-tag" style="box-shadow:none;border:1px solid var(--border);">${escapeHtml(langText)} · ${escapeHtml(v.duration)}</span>
    `;

    document.getElementById('theaterTitle').textContent = loc(v.title);
    document.getElementById('theaterChannel').textContent = ch ? ch.name : '';
    document.getElementById('theaterSummary').textContent = loc(v.summary);
    document.getElementById('theaterYoutubeLink').href = `https://www.youtube.com/watch?v=${v.id}`;

    const watchedBtn = document.getElementById('theaterWatchedBtn');
    watchedBtn.classList.toggle('is-done', isWatched);
    watchedBtn.textContent = isWatched ? t('markedWatched') : t('markWatched');

    const favBtn = document.getElementById('theaterFavBtn');
    favBtn.textContent = isStarred ? t('isFavorite') : t('addFavorite');

    // Related curated videos from the same pillar
    const siblings = state.catalog.videos
      .filter((item) => item.pillar === v.pillar && item.id !== v.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);

    document.getElementById('theaterRelated').innerHTML = siblings.map((item) => {
      const sLang = UI_STRINGS[state.uiLang].langShort[item.lang] || item.lang;
      return `
        <button type="button" class="related-card" data-play="${item.id}">
          <img class="related-thumb" src="https://i.ytimg.com/vi/${item.id}/mqdefault.jpg" alt="" loading="lazy">
          <span>
            <span class="related-title">${escapeHtml(loc(item.title))}</span>
            <span class="related-meta">${escapeHtml(sLang)} · ${escapeHtml(item.duration)}</span>
          </span>
        </button>`;
    }).join('');
  }

  function closeVideoModal() {
    clearTimeout(state.autoStampTimeout);
    state.currentVideoId = null;
    document.getElementById('playerStage').innerHTML = '';
    document.getElementById('theaterModal').hidden = true;
    if (document.getElementById('restModal').hidden) {
      document.body.style.overflow = '';
    }
    updateTimerUI();
  }

  /* ============================================================
     GENTLE 20-MINUTE EYE-REST MODAL
     ============================================================ */
  function openRestModal() {
    // Pause any active video cleanly so Charlotte rests her eyes
    if (state.currentVideoId) {
      closeVideoModal();
    }

    stopRestCountdown();
    state.restCountdownLeft = 20;
    updateRestRing();

    const startBtn = document.getElementById('startCountdownBtn');
    startBtn.disabled = false;
    startBtn.textContent = t('startCountdown');

    document.getElementById('restModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function updateRestRing() {
    const circ = 326.73;
    const progress = (20 - state.restCountdownLeft) / 20;
    document.getElementById('restRingFg').style.strokeDashoffset = String(circ * progress);
    document.getElementById('restSeconds').textContent = `${state.restCountdownLeft}s`;
  }

  function startRestCountdown() {
    stopRestCountdown();
    state.restCountdownLeft = 20;
    updateRestRing();

    const startBtn = document.getElementById('startCountdownBtn');
    startBtn.disabled = true;
    startBtn.textContent = t('countdownRunning');

    state.restCountdownInterval = setInterval(() => {
      state.restCountdownLeft -= 1;
      updateRestRing();
      if (state.restCountdownLeft <= 0) {
        stopRestCountdown();
        startBtn.textContent = t('countdownDone');
      }
    }, 1000);
  }

  function stopRestCountdown() {
    if (state.restCountdownInterval) {
      clearInterval(state.restCountdownInterval);
      state.restCountdownInterval = null;
    }
  }

  function closeRestModal() {
    stopRestCountdown();
    document.getElementById('restModal').hidden = true;
    document.body.style.overflow = '';
    state.remainingSeconds = state.restMinutes * 60;
    updateTimerUI();
  }

  /* ============================================================
     EVENT WIRING
     ============================================================ */
  function bindEvents() {
    document.getElementById('brandHomeBtn').addEventListener('click', () => {
      setView('explore');
      resetExploreFilters();
    });

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    document.querySelectorAll('.lang-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.uiLang = btn.dataset.uiLang;
        saveProgress();
        renderAll();
      });
    });

    document.getElementById('heroTodayBtn').addEventListener('click', () => {
      document.getElementById('todayNewSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('surpriseBtn').addEventListener('click', () => pickSurpriseVideo(true));
    const heroPassportBtn = document.getElementById('heroPassportBtn');
    if (heroPassportBtn) heroPassportBtn.addEventListener('click', () => setView('passport'));
    document.getElementById('heroBalance').addEventListener('click', () => setView('passport'));
    document.getElementById('heroBalance').style.cursor = 'pointer';
    document.getElementById('passportSurpriseBtn').addEventListener('click', () => pickSurpriseVideo(true));

    document.getElementById('todayLangGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tlang]');
      if (!btn) return;
      state.todayLang = btn.dataset.tlang;
      document.querySelectorAll('#todayLangGroup .filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderTodayNew();
    });

    document.getElementById('todayExpandBtn').addEventListener('click', () => {
      state.todayExpanded = !state.todayExpanded;
      renderTodayNew();
    });

    document.getElementById('timerPill').addEventListener('click', () => {
      if (state.restMinutes <= 0) {
        showToast(t('toastRestOff'));
        setView('passport');
      } else {
        openRestModal();
      }
    });

    document.getElementById('pillarGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pillar]');
      if (!btn) return;
      state.selectedPillar = btn.dataset.pillar;
      state.selectedChannel = null;
      renderPillars();
      renderVideos();
    });

    document.getElementById('langFilterGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vlang]');
      if (!btn) return;
      state.selectedLang = btn.dataset.vlang;
      document.querySelectorAll('#langFilterGroup .filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderVideos();
    });

    document.getElementById('lenFilterGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vlen]');
      if (!btn) return;
      state.selectedLen = btn.dataset.vlen;
      document.querySelectorAll('#lenFilterGroup .filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderVideos();
    });

    document.getElementById('newOnlyBtn').addEventListener('click', () => {
      state.newOnly = !state.newOnly;
      const btn = document.getElementById('newOnlyBtn');
      btn.classList.toggle('is-active', state.newOnly);
      btn.setAttribute('aria-pressed', String(state.newOnly));
      renderVideos();
    });

    document.getElementById('favOnlyBtn').addEventListener('click', () => {
      state.favOnly = !state.favOnly;
      const btn = document.getElementById('favOnlyBtn');
      btn.classList.toggle('is-active', state.favOnly);
      btn.setAttribute('aria-pressed', String(state.favOnly));
      renderVideos();
    });

    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClearBtn');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      searchClear.hidden = !state.search;
      renderVideos();
    });
    searchClear.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      searchClear.hidden = true;
      renderVideos();
      searchInput.focus();
    });

    document.getElementById('clearChannelBtn').addEventListener('click', () => {
      state.selectedChannel = null;
      renderVideos();
    });

    document.getElementById('channelLangGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clang]');
      if (!btn) return;
      state.channelLangFilter = btn.dataset.clang;
      document.querySelectorAll('#channelLangGroup .filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderChannels();
    });

    // Delegated clicks for cards, channels, passport stamps, theater related
    document.addEventListener('click', (e) => {
      const playEl = e.target.closest('[data-play]');
      if (playEl) {
        openVideoModal(playEl.dataset.play);
        return;
      }

      const starEl = e.target.closest('[data-star]');
      if (starEl) {
        toggleFavorite(starEl.dataset.star);
        return;
      }

      const chEl = e.target.closest('[data-channel], [data-open-channel]');
      if (chEl) {
        const chId = chEl.dataset.channel || chEl.dataset.openChannel;
        state.selectedPillar = 'all';
        state.selectedChannel = chId;
        setView('explore');
        renderPillars();
        renderVideos();
        return;
      }

      const jumpEl = e.target.closest('[data-jump-pillar]');
      if (jumpEl) {
        state.selectedPillar = jumpEl.dataset.jumpPillar;
        state.selectedChannel = null;
        setView('explore');
        renderPillars();
        renderVideos();
      }
    });

    // Theater controls
    document.getElementById('theaterCloseBtn').addEventListener('click', closeVideoModal);
    document.getElementById('theaterModal').addEventListener('click', (e) => {
      if (e.target.id === 'theaterModal') closeVideoModal();
    });
    document.getElementById('theaterWatchedBtn').addEventListener('click', () => {
      if (state.currentVideoId) markVideoWatched(state.currentVideoId, false);
    });
    document.getElementById('theaterFavBtn').addEventListener('click', () => {
      if (state.currentVideoId) toggleFavorite(state.currentVideoId);
    });
    document.getElementById('theaterSurpriseBtn').addEventListener('click', () => pickSurpriseVideo(false));

    // Eye-rest modal controls
    document.getElementById('startCountdownBtn').addEventListener('click', startRestCountdown);
    document.getElementById('finishRestBtn').addEventListener('click', closeRestModal);
    document.getElementById('triggerRestBtn').addEventListener('click', openRestModal);

    document.getElementById('restIntervalGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mins]');
      if (!btn) return;
      state.restMinutes = Number(btn.dataset.mins);
      state.remainingSeconds = state.restMinutes * 60;
      saveProgress();
      renderPassport();
      updateTimerUI();
    });

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (!window.confirm(t('resetConfirm'))) return;
      state.favorites = [];
      state.watched = [];
      state.dailyStamps = {};
      saveProgress();
      renderAll();
      showToast(t('resetDone'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('theaterModal').hidden) closeVideoModal();
        else if (!document.getElementById('restModal').hidden) closeRestModal();
      }
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  async function init() {
    loadProgress();
    bindEvents();

    try {
      const res = await fetch('data/catalog.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.catalog = data;
      data.pillars.forEach((p) => state.pillarMap.set(p.id, p));
      data.channels.forEach((c) => state.channelMap.set(c.id, c));
      data.videos.forEach((v) => state.videoMap.set(v.id, v));
      computeLatestBatch();

      renderAll();
      startSessionTicker();
    } catch (err) {
      console.error('Failed to load catalog.json:', err);
      document.getElementById('videoGrid').innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>Could not load video catalog</h3>
          <p>Please open this page through GitHub Pages or a local web server.</p>
        </div>`;
    }
  }

  init();
})();
