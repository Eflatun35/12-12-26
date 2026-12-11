(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const pad2 = (n) => String(n).padStart(2, "0");

  // ---------- Yüzen Yapraklar ----------
  function spawnPetals(count = 16, burst = false) {
    const layer = $("petals-layer");
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "petal";
      el.style.left = `${Math.random() * 100}%`;
      el.style.animationDuration = `${(burst ? 6 : 12) + Math.random() * 9}s`;
      el.style.animationDelay = `${burst ? Math.random() * 1.4 : Math.random() * 12}s`;
      el.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
      if (burst) el.style.animationIterationCount = "1";
      layer.appendChild(el);
      if (burst) {
        setTimeout(() => el.remove(), 17000);
      }
    }
  }

  // ---------- Okuma İlerleme Çubuğu & Kaydırma Efektleri ----------
  function initScrollExperience() {
    const progressEl = $("reading-progress");
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        progressEl.style.width = `${pct}%`;
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
  }

  // ---------- 1. ŞİFRE EKRANI ----------
  function initLockScreen(onUnlock) {
    const lockScreen = $("lock-screen");
    const lockCard = lockScreen.querySelector(".lock-card");
    const form = $("lock-form");
    const input = $("password-input");
    const errorEl = $("lock-error");
    const toggleBtn = $("toggle-visibility");

    $("lock-date").textContent = cfg.passwordEyebrow || "12 • 12 • 2026";
    $("lock-title").textContent = cfg.passwordTitle || cfg.herName;
    $("lock-prompt").textContent = cfg.passwordPrompt;
    $("lock-hint").textContent = cfg.passwordHint;

    toggleBtn.addEventListener("click", () => {
      input.type = input.type === "password" ? "text" : "password";
      input.focus();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = input.value.trim().toLocaleLowerCase("tr-TR");
      const expected = String(cfg.password).trim().toLocaleLowerCase("tr-TR");

      if (entered === expected) {
        errorEl.textContent = "";
        lockScreen.classList.add("unlocking");
        onUnlock();
        setTimeout(() => {
          lockScreen.classList.add("hidden");
        }, 900);
      } else {
        errorEl.textContent = "Şifre doğru değil, bir kez daha dene.";
        lockCard.classList.remove("shake");
        void lockCard.offsetWidth;
        lockCard.classList.add("shake");
        input.select();
      }
    });

    setTimeout(() => input.focus(), 140);
  }

  // ---------- 2. ARKA PLAN MÜZİĞİ ----------
  function initMusic() {
    const audio = $("bg-audio");
    const bar = document.querySelector(".music-bar");
    const btn = $("music-toggle");
    const status = $("music-status");
    const title = $("music-title");

    title.textContent = cfg.music.title;
    status.textContent = cfg.music.artist || "Çalmak için tıkla";
    audio.src = cfg.music.src;
    audio.volume = cfg.music.volume ?? 0.65;

    let isPlaying = false;
    let fileMissing = false;

    audio.addEventListener("error", () => {
      fileMissing = true;
      bar.classList.remove("playing");
      status.textContent = "MP3 dosyası bekleniyor";
    });

    async function playMusic() {
      if (fileMissing) return;
      try {
        await audio.play();
        isPlaying = true;
        bar.classList.add("playing");
        status.textContent = cfg.music.artist || "Çalıyor";
      } catch {
        isPlaying = false;
        bar.classList.remove("playing");
        status.textContent = "Çalmak için tıkla";
      }
    }

    function pauseMusic() {
      audio.pause();
      isPlaying = false;
      bar.classList.remove("playing");
      status.textContent = "Duraklatıldı";
    }

    btn.addEventListener("click", () => {
      if (fileMissing) {
        status.textContent = "assets/music/sarkimiz.mp3 ekleyin";
        return;
      }
      if (isPlaying) pauseMusic();
      else playMusic();
    });

    return { playMusic };
  }

  // ---------- 3. CANLI SAYAÇ (12 ARALIK 2026) ----------
  function initCounter() {
    const target = new Date(cfg.startDateISO).getTime();
    const heading = $("counter-heading");
    const footnote = $("counter-footnote");
    const dEl = $("c-days");
    const hEl = $("c-hours");
    const mEl = $("c-minutes");
    const sEl = $("c-seconds");

    $("counter-kicker").textContent = cfg.counterKicker || "12 Aralık 2026";

    function tick() {
      const diff = Date.now() - target;
      const isAfter = diff >= 0;
      const totalSeconds = Math.floor(Math.abs(diff) / 1000);

      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      heading.textContent = isAfter ? cfg.counterTitleAfter : cfg.counterTitleBefore;
      footnote.textContent = isAfter ? cfg.counterNoteAfter : cfg.counterNoteBefore;

      dEl.textContent = String(days);
      hEl.textContent = pad2(hours);
      mEl.textContent = pad2(minutes);
      sEl.textContent = pad2(seconds);
    }

    tick();
    setInterval(tick, 1000);
  }

  // ---------- 4. EDEBİ DÜZ YAZI BÖLÜMLERİ ----------
  function renderChapters() {
    const wrap = $("chapters-container");
    (cfg.chapters || []).forEach((ch) => {
      const section = document.createElement("section");
      section.className = "chapter-block reveal-on-scroll";

      const roman = document.createElement("span");
      roman.className = "chapter-roman";
      roman.textContent = ch.roman;

      const kicker = document.createElement("p");
      kicker.className = "section-kicker";
      kicker.textContent = ch.kicker;

      const card = document.createElement("article");
      card.className = "chapter-card";

      const title = document.createElement("h2");
      title.className = "chapter-title";
      title.textContent = ch.title;
      card.appendChild(title);

      (ch.paragraphs || []).forEach((txt) => {
        const p = document.createElement("p");
        p.textContent = txt;
        card.appendChild(p);
      });

      section.appendChild(roman);
      section.appendChild(kicker);
      section.appendChild(card);

      if (ch.whisper) {
        const whisper = document.createElement("p");
        whisper.className = "chapter-whisper";
        whisper.textContent = ch.whisper;
        section.appendChild(whisper);
      }

      wrap.appendChild(section);
    });
  }

  // ---------- 5. ÜÇ MÜHÜRLÜ MERAK NOTU ----------
  function renderSealedNotes() {
    $("sealed-notes-heading").textContent = cfg.sealedNotesHeading;
    $("sealed-notes-sub").textContent = cfg.sealedNotesSub;

    const grid = $("sealed-notes-grid");
    (cfg.sealedNotes || []).forEach((note) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "note-envelope";
      btn.setAttribute("aria-expanded", "false");

      btn.innerHTML = `
        <span class="note-badge">${note.badge}</span>
        <span class="note-prompt">${note.prompt}</span>
        <span class="note-tap-hint">Açmak için dokun</span>
        <span class="note-text">${note.text}</span>
      `;

      btn.addEventListener("click", () => {
        if (!btn.classList.contains("opened")) {
          btn.classList.add("opened");
          btn.setAttribute("aria-expanded", "true");
        }
      });

      grid.appendChild(btn);
    });
  }

  // ---------- 6. DÖRT FOTOĞRAFLI SLAYT GÖSTERİSİ ----------
  function initSlideshow() {
    $("gallery-kicker").textContent = cfg.galleryKicker;
    $("gallery-heading").textContent = cfg.galleryTitle;
    $("gallery-intro").textContent = cfg.galleryIntro;

    const stage = $("slides-stage");
    const dotsWrap = $("slide-dots");
    const captionEl = $("slide-caption");
    const dateEl = $("slide-date");
    const shell = $("slideshow-shell");
    const photos = cfg.photos || [];
    if (!photos.length) return;

    let current = 0;
    let timer = null;

    photos.forEach((photo, idx) => {
      const slide = document.createElement("figure");
      slide.className = "slide-item" + (idx === 0 ? " active" : "");

      const backdrop = document.createElement("img");
      backdrop.className = "slide-backdrop";
      backdrop.src = photo.src;
      backdrop.alt = "";
      backdrop.setAttribute("aria-hidden", "true");
      backdrop.loading = idx === 0 ? "eager" : "lazy";
      slide.appendChild(backdrop);

      const img = document.createElement("img");
      img.className = "slide-photo";
      img.src = photo.src;
      img.alt = photo.caption || `Fotoğraf ${idx + 1}`;
      img.loading = idx === 0 ? "eager" : "lazy";
      slide.appendChild(img);
      stage.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slide-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `${idx + 1}. fotoğraf`);
      dot.addEventListener("click", () => {
        goTo(idx);
        startTimer();
      });
      dotsWrap.appendChild(dot);
    });

    const slides = stage.querySelectorAll(".slide-item");
    const dots = dotsWrap.querySelectorAll(".slide-dot");

    function renderMeta(index) {
      dateEl.textContent = photos[index].date || "";
      captionEl.textContent = photos[index].caption || "";
    }

    function goTo(index) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (index + photos.length) % photos.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
      renderMeta(current);
    }

    function stopTimer() {
      if (timer) clearInterval(timer);
    }

    function startTimer() {
      stopTimer();
      timer = setInterval(() => goTo(current + 1), cfg.slideshowIntervalMs || 5200);
    }

    $("slide-prev").addEventListener("click", () => {
      goTo(current - 1);
      startTimer();
    });

    $("slide-next").addEventListener("click", () => {
      goTo(current + 1);
      startTimer();
    });

    shell.addEventListener("mouseenter", stopTimer);
    shell.addEventListener("mouseleave", startTimer);

    let touchStartX = 0;
    stage.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
          goTo(dx < 0 ? current + 1 : current - 1);
          startTimer();
        }
      },
      { passive: true }
    );

    renderMeta(0);
    startTimer();
  }

  // ---------- 6.5 ZEYNEP'E ÖZEL İNTERAKTİF MİNİ OYUN ----------
  function initMiniGame() {
    const g = cfg.game;
    if (!g) return;

    $("game-kicker").textContent = g.kicker;
    $("game-heading").textContent = g.title;
    $("game-subtitle").textContent = g.subtitle;
    $("game-reward-badge").textContent = g.rewardBadge;
    $("game-reward-title").textContent = g.rewardTitle;
    $("game-reward-text").textContent = g.rewardText;

    const rewardCard = $("game-reward-card");
    let rewardUnlocked = false;

    function unlockReward() {
      if (rewardUnlocked) return;
      rewardUnlocked = true;
      rewardCard.classList.remove("hidden");
      spawnPetals(18, true);
    }

    // Sekme geçişleri
    const tabs = document.querySelectorAll(".game-tab");
    const memoryPanel = $("game-panel-memory");
    const quizPanel = $("game-panel-quiz");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.gameTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        memoryPanel.classList.toggle("hidden", target !== "memory");
        quizPanel.classList.toggle("hidden", target !== "quiz");
      });
    });

    // --- 1. Kart Eşleştirme ---
    const grid = $("memory-grid");
    const matchesEl = $("memory-matches");
    const movesEl = $("memory-moves");
    const revealBox = $("memory-reveal-box");
    const pairs = g.memoryPairs || [];

    let flippedCards = [];
    let matchedCount = 0;
    let moves = 0;
    let lockBoard = false;

    function shuffle(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function buildMemoryBoard() {
      grid.innerHTML = "";
      flippedCards = [];
      matchedCount = 0;
      moves = 0;
      lockBoard = false;
      matchesEl.textContent = `0 / ${pairs.length} Eşleşme`;
      movesEl.textContent = "0 Hamle";
      revealBox.innerHTML =
        '<p class="memory-placeholder">Aynı iki kartı eşleştir, içindeki gizli satırı gör.</p>';

      const deck = shuffle([...pairs, ...pairs]);
      deck.forEach((item) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "mem-card";
        card.dataset.pairId = item.id;
        card.setAttribute("aria-label", "Kapalı anı kartı");
        card.innerHTML = `
          <div class="mem-face mem-front">
            <span>Z&H</span>
            <small>12.12</small>
          </div>
          <div class="mem-face mem-back">
            <span class="mem-icon" aria-hidden="true">${item.icon}</span>
            <span class="mem-label">${item.label}</span>
          </div>
        `;

        card.addEventListener("click", () => {
          if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) {
            return;
          }
          card.classList.add("flipped");
          flippedCards.push({ card, item });

          if (flippedCards.length === 2) {
            moves += 1;
            movesEl.textContent = `${moves} Hamle`;
            const [first, second] = flippedCards;

            if (first.item.id === second.item.id) {
              first.card.classList.add("matched");
              second.card.classList.add("matched");
              flippedCards = [];
              matchedCount += 1;
              matchesEl.textContent = `${matchedCount} / ${pairs.length} Eşleşme`;

              revealBox.innerHTML = `
                <div>
                  <p class="memory-reveal-title">${first.item.label}</p>
                  <p class="memory-reveal-text">${first.item.reveal}</p>
                </div>
              `;

              if (matchedCount === pairs.length) {
                setTimeout(unlockReward, 450);
              }
            } else {
              lockBoard = true;
              setTimeout(() => {
                first.card.classList.remove("flipped");
                second.card.classList.remove("flipped");
                flippedCards = [];
                lockBoard = false;
              }, 780);
            }
          }
        });

        grid.appendChild(card);
      });
    }

    $("memory-reset").addEventListener("click", buildMemoryBoard);
    buildMemoryBoard();

    // --- 2. Bizim Hikâyemiz Testi ---
    const questions = g.quizQuestions || [];
    const stepEl = $("quiz-step-label");
    const scoreEl = $("quiz-score-label");
    const qEl = $("quiz-question");
    const optsEl = $("quiz-options");
    const fbEl = $("quiz-feedback");
    const nextBtn = $("quiz-next-btn");

    let qIndex = 0;
    let score = 0;
    let answeredCurrent = false;

    function renderQuestion() {
      const q = questions[qIndex];
      if (!q) return;

      answeredCurrent = false;
      stepEl.textContent = `Soru ${qIndex + 1} / ${questions.length}`;
      scoreEl.textContent = `Doğru: ${score}`;
      qEl.textContent = q.question;
      fbEl.textContent = "";
      nextBtn.classList.add("hidden");
      optsEl.innerHTML = "";

      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = optText;

        btn.addEventListener("click", () => {
          if (idx === q.correctIndex) {
            if (!answeredCurrent) {
              score += 1;
              scoreEl.textContent = `Doğru: ${score}`;
            }
            answeredCurrent = true;
            optsEl.querySelectorAll(".quiz-option").forEach((b, i) => {
              b.disabled = true;
              if (i === q.correctIndex) b.classList.add("is-correct");
            });
            fbEl.textContent = q.correctFeedback;

            if (qIndex < questions.length - 1) {
              nextBtn.querySelector("span").textContent = "Sonraki Soru";
              nextBtn.classList.remove("hidden");
            } else {
              nextBtn.querySelector("span").textContent = "Baştan Oyna";
              nextBtn.classList.remove("hidden");
              setTimeout(unlockReward, 400);
            }
          } else {
            btn.classList.add("is-wrong");
            btn.disabled = true;
            fbEl.textContent = q.wrongFeedback;
          }
        });

        optsEl.appendChild(btn);
      });
    }

    nextBtn.addEventListener("click", () => {
      if (qIndex < questions.length - 1) {
        qIndex += 1;
      } else {
        qIndex = 0;
        score = 0;
      }
      renderQuestion();
    });

    renderQuestion();
  }

  // ---------- 7. ŞİİR VE KAPANIŞ DÜZ YAZISI ----------
  function renderPoetrySection() {
    $("poetry-kicker").textContent = cfg.poetryKicker;
    $("poetry-heading").textContent = cfg.poetryTitle;

    const stanzasWrap = $("poem-stanzas");
    (cfg.poemStanzas || []).forEach((lines) => {
      const p = document.createElement("p");
      p.className = "poem-stanza";
      p.innerHTML = lines.join("<br />");
      stanzasWrap.appendChild(p);
    });

    $("closing-prose-title").textContent = cfg.closingProseTitle;
    const proseBody = $("closing-prose-body");
    (cfg.closingProse || []).forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      proseBody.appendChild(p);
    });

    $("poem-sign-name").textContent = cfg.myName;
  }

  // ---------- 8. MÜHÜRLÜ SON ZARF (TEKLİF) ----------
  function initFinalStage() {
    $("final-seal-kicker").textContent = cfg.finalSealKicker;
    $("final-seal-prompt").textContent = cfg.finalSealPrompt;
    $("final-seal-btn-label").textContent = cfg.finalSealButton;

    $("final-proposal-eyebrow").textContent = cfg.finalProposalEyebrow;
    $("final-proposal-question").textContent = cfg.finalProposalQuestion;
    $("final-proposal-sub").textContent = cfg.finalProposalSub;
    $("final-accept-label").textContent = cfg.finalAcceptButton;
    $("final-accepted-title").textContent = cfg.finalAcceptedTitle;
    $("final-accepted-note").textContent = cfg.finalAcceptedNote;

    const sealedCard = $("final-sealed-card");
    const openedCard = $("final-opened-card");
    const acceptBtn = $("accept-proposal-btn");
    const keepsake = $("accepted-keepsake");

    $("open-final-seal").addEventListener("click", () => {
      sealedCard.classList.add("hidden");
      openedCard.classList.remove("hidden");
      openedCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    acceptBtn.addEventListener("click", () => {
      acceptBtn.classList.add("hidden");
      keepsake.classList.remove("hidden");
      spawnPetals(24, true);
    });
  }

  // ---------- BAŞLAT ----------
  function hydrateHeroAndFooter() {
    $("hero-eyebrow").textContent = cfg.heroEyebrow;
    $("hero-title").textContent = cfg.heroTitle;
    $("hero-subtitle").textContent = cfg.heroSubtitle;
    $("hero-scroll-cue").textContent = cfg.heroScrollCue;
    $("footer-note").textContent = cfg.footerNote;
  }

  spawnPetals(16, false);
  hydrateHeroAndFooter();
  const musicController = initMusic();
  initCounter();
  renderChapters();
  renderSealedNotes();
  initSlideshow();
  initMiniGame();
  renderPoetrySection();
  initFinalStage();

  initLockScreen(() => {
    const main = $("main-content");
    document.body.classList.remove("locked");
    main.classList.remove("hidden");
    main.setAttribute("aria-hidden", "false");
    initScrollExperience();
    musicController.playMusic();
  });
})();
