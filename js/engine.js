/* ==========================================================================
   《致三十万年前的你》 - Interactive Storybook Engine
   Zero-dependency plain browser script consuming window.STORY_DATA & window.FX
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  var state = {
    started: false,
    currentSceneId: null,
    dialogueIndex: 0,
    isTyping: false,
    typeTimer: null,
    fullLineText: "",
    lens: "human", // "human" | "ai"
    brainTemp: 0.2,
    exploredHotspots: {}, // { hotspotId: true } for current scene
    awardedDeltas: {}, // { hotspotId: true } across run
    capturedClues: {}, // { clueId: { title, hotspotId } }
    revealedPanels: {}, // { panelIdx: true } for current comic scene
    totalClues: 1,
    activeHotspot: null,
    playerDoodleDataURL: null,
    catReply: null,
    bandaidChoice: "doodle",
    bandaidApplied: false,
    currentArtSrc: null,
    chosenBranch: "love", // "love" | "ashes" (latest era branch)
    lastBranchEra: "era1",
    eraBranches: { era1: null, era2: null, era3: null },
    forcedEnding: null,
    currentEndingId: "pure_sky",
    unlockedEndings: {},
    lensHintDismissed: false,
    transitioning: false
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  var dom = {};

  function cacheDom() {
    var ids = [
      "title-screen", "title-ember-canvas", "title-filmstrip-wall",
      "meta-title", "meta-version",
      "btn-start", "btn-title-sound",
      "theater", "btn-chapter-menu", "chapter-drawer",
      "hud-era-tag", "hud-scene-title", "hud-brain-temp", "brain-wave-canvas",
      "clue-badge", "clue-badge-text", "btn-lens-toggle",
      "lens-onboarding-callout", "btn-lens-hint-dismiss",
      "btn-hud-sound", "hud-sound-icon",
      "stage-frame", "art-parallax", "scene-fallback", "scene-image", "comic-grid", "fx-canvas",
      "dna-decode-overlay", "dna-decode-canvas",
      "mural-stamp", "mural-stamp-img", "ai-scan-overlay",
      "scan-tele-scene", "scan-tele-anomaly", "scan-tele-coords",
      "hotspot-layer", "toast-container", "transition-overlay",
      "dna-dive-canvas", "dna-dive-hud", "dna-dive-year",
      "bottom-panel", "dialogue-box", "speaker-badge", "dialogue-progress",
      "dialogue-text", "dialogue-hint", "dialogue-caret",
      "action-bar", "action-bar-info", "btn-replay-dialogue", "btn-alt-branch", "btn-next-scene", "btn-next-label",
      "hotspot-modal", "inspect-lens-tag", "inspect-title", "btn-inspect-close",
      "inspect-clue-banner", "inspect-clue-name", "inspect-body",
      "banter-rhode-wrap", "inspect-rhode-comment", "banter-brain-wrap", "inspect-brain-comment",
      "btn-inspect-flip-lens", "btn-inspect-exit-advance", "btn-inspect-ok",
      "doodle-modal", "doodle-title", "btn-doodle-flip-lens", "btn-doodle-close",
      "doodle-canvas", "btn-doodle-clear", "doodle-desc",
      "doodle-rhode-comment", "doodle-brain-comment", "btn-doodle-save",
      "cat-note-modal", "cat-note-title", "btn-cat-flip-lens", "btn-cat-close",
      "cat-note-desc", "cat-reply-picker", "cat-reply-result", "cat-returned-reply",
      "cat-rhode-comment", "cat-brain-comment", "cat-note-status", "btn-cat-done",
      "bandaid-modal", "bandaid-title", "btn-bandaid-flip-lens", "btn-bandaid-close",
      "bandaid-desc", "ba-preview-doodle", "xiaoqi-chassis-target",
      "applied-bandaid", "applied-bandaid-icon", "chassis-hint", "xiaoqi-deadpan-box",
      "bandaid-rhode-comment", "bandaid-brain-comment", "bandaid-status", "btn-bandaid-done",
      "thousand-layers-stage", "tl-depth-counter", "btn-open-finale-card",
      "choice-overlay", "choice-ai-math", "choice-rhode-whisper", "choice-cards",
      "epilogue-overlay", "epilogue-kicker", "epilogue-title", "epilogue-subtitle",
      "archive-section", "archive-count", "archive-cards",
      "true-ending-logs", "true-ending-log-lines", "postcard-stamp-mark",
      "postcard-badge", "postcard-badge-era2", "postcard-badge-era3",
      "postcard-doodle-img", "postcard-doodle-fallback",
      "epilogue-brain-quote", "epilogue-rhode-quote", "postcard-clue-status",
      "postcard-temp-status", "epilogue-teaser",
      "btn-download-postcard", "btn-replay-thousand-layers", "btn-try-other-branch", "btn-replay-era1", "btn-back-title"
    ];
    for (var i = 0; i < ids.length; i++) {
      dom[ids[i]] = document.getElementById(ids[i]);
    }
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function getStoryData() {
    return window.STORY_DATA || { meta: {}, scenes: {} };
  }

  function getScene(id) {
    var data = getStoryData();
    if (!data.scenes) return null;
    if (data.scenes[id]) return data.scenes[id];
    if (id === "ending_hub" && data.scenes.demo_epilogue) return data.scenes.demo_epilogue;
    if (id === "demo_epilogue" && data.scenes.ending_hub) return data.scenes.ending_hub;
    return null;
  }

  var COMPENDIUM_STORAGE_KEY = "echo_plan_unlocked_endings_v1";

  function loadUnlockedEndings() {
    try {
      var raw = window.localStorage.getItem(COMPENDIUM_STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (e) {}
    return {};
  }

  function saveUnlockedEndings() {
    try {
      window.localStorage.setItem(COMPENDIUM_STORAGE_KEY, JSON.stringify(state.unlockedEndings));
    } catch (e) {}
  }

  function countTotalClues() {
    var data = getStoryData();
    var scenes = data.scenes || {};
    var unique = {};
    var keys = Object.keys(scenes);
    for (var i = 0; i < keys.length; i++) {
      var hs = scenes[keys[i]].hotspots || [];
      for (var j = 0; j < hs.length; j++) {
        if (hs[j].glitchClueId) {
          unique[hs[j].glitchClueId] = true;
        }
      }
    }
    var count = Object.keys(unique).length;
    return count > 0 ? count : 1;
  }

  function showToast(message, isClue) {
    var el = document.createElement("div");
    el.className = "toast" + (isClue ? " toast-clue" : "");
    el.textContent = message;
    dom["toast-container"].appendChild(el);
    setTimeout(function () {
      el.classList.add("fade-out");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 380);
    }, 3000);
  }

  function updateBrainTemp(newTemp, pulseStrength) {
    state.brainTemp = Math.max(0, Math.min(1, newTemp));
    if (window.FX) {
      window.FX.setBrainTemp(state.brainTemp);
      if (pulseStrength) window.FX.pulseWaveform(pulseStrength);
    }
    dom["hud-brain-temp"].textContent = "温度 " + state.brainTemp.toFixed(2);
    dom["hud-brain-temp"].style.color = state.brainTemp >= 0.55 ? "#f7c26b" : "#3ee7ff";
  }

  function updateClueBadge() {
    var capturedCount = Object.keys(state.capturedClues).length;
    dom["clue-badge-text"].textContent = "异常线索: " + capturedCount + "/" + state.totalClues;
    if (capturedCount > 0) {
      dom["clue-badge"].classList.add("captured");
      dom["scan-tele-anomaly"].textContent = "ANOMALY_LOG: " + capturedCount + " CAPTURED";
    } else {
      dom["clue-badge"].classList.remove("captured");
      dom["scan-tele-anomaly"].textContent = "ANOMALY_SCAN: ACTIVE";
    }
  }

  function updateSoundUI() {
    var muted = window.FX && window.FX.audio ? window.FX.audio.isMuted() : false;
    var icon = muted ? "🔇" : "🔊";
    dom["hud-sound-icon"].textContent = icon;
    var titleIcon = dom["btn-title-sound"].querySelector(".sound-icon");
    var titleText = dom["btn-title-sound"].querySelector(".sound-text");
    if (titleIcon) titleIcon.textContent = icon;
    if (titleText) titleText.textContent = muted ? "声景已静音" : "声景已开启";
  }

  /* ------------------------------------------------------------------------
     Dual-Lens Mode (Human View ⇄ Ultimate Brain AI Scan)
     ------------------------------------------------------------------------ */
  function setLens(mode, silent) {
    var scene = getScene(state.currentSceneId);
    if (mode === "ai" && scene && !scene.allowLens) {
      mode = "human";
    }
    if (state.lens === mode) {
      applyLensVisuals();
      return;
    }
    state.lens = mode;
    applyLensVisuals();
    if (!silent && window.FX && window.FX.audio) {
      window.FX.audio.playLensToggle(mode === "ai");
    }
    if (state.activeHotspot) {
      if (state.activeHotspot.action === "doodle") {
        renderDoodleText(state.activeHotspot);
      } else if (state.activeHotspot.action === "cat_note") {
        renderCatNoteText(state.activeHotspot);
      } else if (state.activeHotspot.action === "bandaid") {
        renderBandaidText(state.activeHotspot);
      } else {
        renderInspectModal(state.activeHotspot);
      }
    }
  }

  function applyLensVisuals() {
    document.body.setAttribute("data-lens", state.lens);
    var humanPill = dom["btn-lens-toggle"].querySelector(".lens-human");
    var aiPill = dom["btn-lens-toggle"].querySelector(".lens-ai");
    if (humanPill) humanPill.classList.toggle("active", state.lens === "human");
    if (aiPill) aiPill.classList.toggle("active", state.lens === "ai");

    // Refresh hotspot labels to match active lens
    var markers = dom["hotspot-layer"].querySelectorAll(".hotspot-marker");
    var scene = getScene(state.currentSceneId);
    var hsList = scene && scene.hotspots ? scene.hotspots : [];
    for (var i = 0; i < markers.length; i++) {
      var id = markers[i].getAttribute("data-id");
      for (var j = 0; j < hsList.length; j++) {
        if (hsList[j].id === id) {
          var lbl = markers[i].querySelector(".hotspot-label");
          if (lbl) {
            lbl.textContent = state.lens === "ai" ? (hsList[j].aiLabel || hsList[j].humanLabel) : hsList[j].humanLabel;
          }
          break;
        }
      }
    }
  }

  function showLensOnboarding() {
    if (state.lensHintDismissed) return;
    var scene = getScene(state.currentSceneId);
    if (!scene || !scene.allowLens) return;
    dom["btn-lens-toggle"].classList.add("spotlight");
    dom["lens-onboarding-callout"].classList.remove("hidden");
  }

  function dismissLensOnboarding(permanent) {
    if (permanent) {
      state.lensHintDismissed = true;
    }
    dom["btn-lens-toggle"].classList.remove("spotlight");
    dom["lens-onboarding-callout"].classList.add("hidden");
  }

  function toggleLens() {
    var scene = getScene(state.currentSceneId);
    if (!scene || !scene.allowLens) return;
    dismissLensOnboarding(true);
    setLens(state.lens === "human" ? "ai" : "human", false);
  }

  /* ------------------------------------------------------------------------
     Scene Loading & Transitions
     ------------------------------------------------------------------------ */
  function playTransition(type, midCallback, diveYearLabel) {
    var overlay = dom["transition-overlay"];
    var trType = type || "fade";
    overlay.className = "transition-overlay";
    // Force reflow so animation restarts reliably
    void overlay.offsetWidth;

    if (trType === "parchment_tear") {
      if (window.FX && window.FX.audio) window.FX.audio.playParchmentTear();
      overlay.classList.add("tr-parchment_tear");
      setTimeout(midCallback, 420);
      setTimeout(function () {
        overlay.className = "transition-overlay";
        state.transitioning = false;
      }, 1080);
    } else if (trType === "glitch") {
      if (window.FX && window.FX.audio) window.FX.audio.playGlitch();
      overlay.classList.add("tr-glitch");
      setTimeout(midCallback, 240);
      setTimeout(function () {
        overlay.className = "transition-overlay";
        state.transitioning = false;
      }, 680);
    } else if (trType === "dna_dive") {
      if (window.FX && window.FX.audio) window.FX.audio.playDnaDive();
      overlay.classList.add("tr-dna_dive");
      if (window.FX && window.FX.playDnaDive) {
        window.FX.playDnaDive(
          dom["dna-dive-canvas"],
          dom["dna-dive-hud"],
          dom["dna-dive-year"],
          midCallback,
          function () {
            overlay.className = "transition-overlay";
            state.transitioning = false;
          },
          diveYearLabel || null
        );
      } else {
        setTimeout(midCallback, 420);
        setTimeout(function () {
          overlay.className = "transition-overlay";
          state.transitioning = false;
        }, 900);
      }
    } else {
      overlay.classList.add("tr-fade");
      setTimeout(midCallback, 380);
      setTimeout(function () {
        overlay.className = "transition-overlay";
        state.transitioning = false;
      }, 880);
    }
  }

  function loadScene(sceneId, skipTransition) {
    var scene = getScene(sceneId);
    if (!scene) {
      showToast("未找到场景：" + sceneId, false);
      return;
    }
    if (state.transitioning) return;

    // Close modals, stop heartbeat & any DNA decode overlay
    closeAllModals();
    if (window.FX) {
      if (window.FX.stopDnaDecode) window.FX.stopDnaDecode(dom["dna-decode-overlay"]);
      if (window.FX.audio) window.FX.audio.stopHeartbeat();
    }

    var applyScene = function () {
      state.currentSceneId = sceneId;
      state.dialogueIndex = 0;
      state.exploredHotspots = {};
      state.revealedPanels = {};
      state.activeHotspot = null;

      // Update HUD
      dom["hud-era-tag"].textContent = scene.eraTag || "";
      dom["hud-scene-title"].textContent = scene.title || "";
      dom["scan-tele-scene"].textContent = "NODE: " + String(sceneId).toUpperCase();
      updateChapterMenuActive(sceneId);

      // Dual-lens visibility & immediate first-time onboarding prompt on Act 1
      if (scene.allowLens) {
        dom["btn-lens-toggle"].classList.remove("hidden");
        dom["clue-badge"].classList.remove("hidden");
        showLensOnboarding();
      } else {
        dom["btn-lens-toggle"].classList.add("hidden");
        dismissLensOnboarding(false);
        setLens("human", true);
      }

      // Brain temp, FX preset, Ambient audio
      updateBrainTemp(typeof scene.brainTemp === "number" ? scene.brainTemp : state.brainTemp, 0.45);
      if (window.FX) {
        window.FX.setPreset(scene.fx || "sunlight_dust");
        if (window.FX.audio) {
          if (sceneId === "ending_hub" || sceneId === "demo_epilogue") {
            if (window.FX.audio.playFinaleTrack) window.FX.audio.playFinaleTrack();
          } else {
            if (window.FX.audio.stopFinaleTrack) window.FX.audio.stopFinaleTrack();
            window.FX.audio.setAmbient(scene.audio || "classroom");
            if (sceneId === "era2_branch_ashes_1") {
              if (window.FX.triggerScreenShake) window.FX.triggerScreenShake(dom["stage-frame"]);
              if (window.FX.audio.playExplosionImpact) window.FX.audio.playExplosionImpact();
            }
          }
        }
      }

      // Artwork + atmospheric fallback (single-frame OR motion-comic multi-panel)
      var fallbackMood = "mood-" + (scene.audio || "cave");
      dom["scene-fallback"].className = "scene-fallback " + fallbackMood;
      var img = dom["scene-image"];
      img.classList.remove("loaded");

      if (scene.panels && scene.panels.length > 1) {
        img.style.visibility = "hidden";
        img.removeAttribute("src");
        state.currentArtSrc = null;
        buildComicGrid(scene);
      } else {
        clearComicGrid();
        img.style.visibility = "";
        state.currentArtSrc = null;
        if (scene.image) {
          setStageImage(scene.image, true);
        } else {
          img.removeAttribute("src");
        }
      }

      // Cave mural stamp visibility
      updateMuralStamp(scene);

      // Clear previous hotspots & overlays
      dom["hotspot-layer"].innerHTML = "";
      dom["choice-overlay"].classList.add("hidden");
      dom["epilogue-overlay"].classList.add("hidden");
      dom["thousand-layers-stage"].classList.add("hidden");
      dom["thousand-layers-stage"].classList.remove("playing");
      dom["action-bar"].classList.add("hidden");
      dom["btn-alt-branch"].classList.add("hidden");

      // Start dialogue or jump straight to scene interactive phase
      var dialogues = getSceneDialogues(scene);
      if (dialogues.length > 0) {
        dom["dialogue-box"].classList.remove("hidden");
        showDialogueAt(0);
      } else {
        dom["dialogue-box"].classList.add("hidden");
        onDialoguesComplete(scene);
      }
    };

    if (skipTransition) {
      applyScene();
    } else {
      state.transitioning = true;
      playTransition(scene.transition || "fade", applyScene, scene.diveYear || null);
    }
  }

  function updateMuralStamp(scene) {
    if (!state.playerDoodleDataURL || !scene || !scene.hotspots) {
      dom["mural-stamp"].classList.add("hidden");
      return;
    }
    var muralHs = null;
    for (var i = 0; i < scene.hotspots.length; i++) {
      if (scene.hotspots[i].action === "doodle") {
        muralHs = scene.hotspots[i];
        break;
      }
    }
    if (muralHs) {
      dom["mural-stamp-img"].src = state.playerDoodleDataURL;
      dom["mural-stamp"].style.left = muralHs.x + "%";
      dom["mural-stamp"].style.top = muralHs.y + "%";
      dom["mural-stamp"].classList.remove("hidden");
    } else {
      dom["mural-stamp"].classList.add("hidden");
    }
  }

  /* ------------------------------------------------------------------------
     Motion-Comic Multi-Panel Renderer (comic-3 / comic-4)
     ------------------------------------------------------------------------ */
  function clearComicGrid() {
    if (!dom["comic-grid"]) return;
    dom["comic-grid"].className = "comic-grid hidden";
    dom["comic-grid"].innerHTML = "";
  }

  function buildComicGrid(scene) {
    var grid = dom["comic-grid"];
    if (!grid) return;
    var layoutClass = scene.layout === "comic-3" || (!scene.layout && scene.panels.length === 3)
      ? "layout-comic-3"
      : "layout-comic-4";

    grid.className = "comic-grid " + layoutClass;
    grid.innerHTML = "";

    for (var i = 0; i < scene.panels.length; i++) {
      var p = scene.panels[i];
      var panelEl = document.createElement("div");
      panelEl.className = "comic-panel";
      panelEl.setAttribute("data-panel-index", String(i));
      panelEl.setAttribute("data-reveal-at", String(typeof p.revealAtDialogue === "number" ? p.revealAtDialogue : i));

      var ph = document.createElement("div");
      ph.className = "comic-panel-placeholder";
      ph.innerHTML = "<span class='comic-panel-num'>0" + (i + 1) + "</span><span>待展开</span>";
      panelEl.appendChild(ph);

      var pImg = document.createElement("img");
      pImg.alt = p.caption || ("分镜 " + (i + 1));
      pImg.draggable = false;
      (function (imgNode) {
        imgNode.onload = function () { imgNode.classList.add("loaded"); };
        imgNode.onerror = function () { imgNode.classList.remove("loaded"); };
      })(pImg);
      if (p.image) {
        pImg.src = p.image;
        if (pImg.complete && pImg.naturalWidth > 0) {
          pImg.classList.add("loaded");
        }
      }
      panelEl.appendChild(pImg);

      if (p.caption) {
        var cap = document.createElement("div");
        cap.className = "comic-caption";
        cap.innerHTML = "<span class='comic-caption-idx'>0" + (i + 1) + "</span><span>" + p.caption + "</span>";
        panelEl.appendChild(cap);
      }

      grid.appendChild(panelEl);
    }
  }

  function syncComicPanels(dialogueIndex, allDone) {
    var grid = dom["comic-grid"];
    if (!grid || grid.classList.contains("hidden")) return;
    var panels = grid.querySelectorAll(".comic-panel");
    if (!panels.length) return;

    var newestRevealedIdx = -1;
    var newlyOpened = false;

    for (var i = 0; i < panels.length; i++) {
      var revealAt = Number(panels[i].getAttribute("data-reveal-at")) || 0;
      var shouldReveal = allDone || dialogueIndex >= revealAt;
      if (shouldReveal) {
        if (!state.revealedPanels[i]) {
          state.revealedPanels[i] = true;
          newlyOpened = true;
        }
        panels[i].classList.add("revealed");
        newestRevealedIdx = i;
      }
      panels[i].classList.remove("active");
    }

    if (allDone) {
      grid.classList.add("all-luminous");
    } else {
      grid.classList.remove("all-luminous");
      if (newestRevealedIdx >= 0) {
        panels[newestRevealedIdx].classList.add("active");
      }
    }

    if (newlyOpened && window.FX && window.FX.audio && window.FX.audio.playPanelReveal) {
      window.FX.audio.playPanelReveal();
    }
  }

  /* ------------------------------------------------------------------------
     Dialogue Typewriter Engine
     ------------------------------------------------------------------------ */
  function resolveRoleClass(line) {
    if (line.role === "rhode" || line.speaker === "罗德") return "role-rhode";
    if (line.role === "brain" || line.speaker === "零" || line.speaker === "终极大脑") return "role-brain";
    if (line.role === "narrator" || line.speaker === "旁白") return "role-narrator";
    return "role-other";
  }

  function getTeardropVariant() {
    var b1 = state.eraBranches.era1;
    var b2 = state.eraBranches.era2;
    var b3 = state.eraBranches.era3;
    if (b1 === "ashes" || b2 === "ashes" || b3 === "ashes") return "scarred";
    if (!b1 && !b2 && !b3 && state.chosenBranch === "ashes") return "scarred";
    return "pure";
  }

  function getSceneDialogues(scene) {
    if (!scene) return [];
    if (scene.dialoguesByVariant) {
      var variant = getTeardropVariant();
      if (scene.dialoguesByVariant[variant] && scene.dialoguesByVariant[variant].length > 0) {
        return scene.dialoguesByVariant[variant];
      }
    }
    return scene.dialogues || [];
  }

  function setStageImage(src, immediate) {
    if (!src || src === state.currentArtSrc) return;
    state.currentArtSrc = src;
    var img = dom["scene-image"];
    if (!img) return;

    var applySrc = function () {
      if (state.currentArtSrc !== src) return;
      img.onload = function () {
        if (state.currentArtSrc === src) img.classList.add("loaded");
      };
      img.onerror = function () {
        if (state.currentArtSrc === src) img.classList.remove("loaded");
      };
      img.src = src;
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add("loaded");
      }
    };

    if (immediate || !img.classList.contains("loaded")) {
      img.classList.remove("loaded");
      applySrc();
    } else {
      // Preload then smoothly crossfade out/in
      var pre = new Image();
      pre.onload = function () {
        if (state.currentArtSrc !== src) return;
        img.classList.remove("loaded");
        setTimeout(applySrc, 220);
      };
      pre.onerror = function () {
        if (state.currentArtSrc === src) img.classList.remove("loaded");
      };
      pre.src = src;
    }
  }

  function showDialogueAt(index) {
    var scene = getScene(state.currentSceneId);
    if (!scene) return;
    var dialogues = getSceneDialogues(scene);
    if (index >= dialogues.length) {
      onDialoguesComplete(scene);
      return;
    }

    state.dialogueIndex = index;
    syncComicPanels(index, false);

    // Per-dialogue full-bleed image crossfade on single-frame scenes
    if (!(scene.panels && scene.panels.length > 1)) {
      var targetImg = scene.image || null;
      for (var k = index; k >= 0; k--) {
        if (dialogues[k] && dialogues[k].image) {
          targetImg = dialogues[k].image;
          break;
        }
      }
      if (targetImg) setStageImage(targetImg, false);
    }

    var line = dialogues[index];
    dom["speaker-badge"].textContent = line.speaker || "旁白";
    dom["speaker-badge"].className = "speaker-badge " + resolveRoleClass(line);
    dom["dialogue-progress"].textContent = (index + 1) + " / " + dialogues.length;

    if (state.typeTimer) {
      clearInterval(state.typeTimer);
      state.typeTimer = null;
    }

    state.fullLineText = line.text || "";
    state.isTyping = true;
    dom["dialogue-text"].textContent = "";
    dom["dialogue-caret"].style.visibility = "hidden";

    // Optional per-dialogue visual/audio effect (e.g. "dna_decode", "harmonica")
    if (line.effect === "dna_decode" && window.FX) {
      if (window.FX.triggerDnaDecode) {
        window.FX.triggerDnaDecode(dom["dna-decode-overlay"], dom["dna-decode-canvas"]);
      }
      if (window.FX.audio && window.FX.audio.playDnaDecode) {
        window.FX.audio.playDnaDecode();
      }
      window.FX.pulseWaveform(1.2);
    } else if (line.effect === "harmonica" && window.FX) {
      if (window.FX.audio && window.FX.audio.playHarmonicaTune) {
        window.FX.audio.playHarmonicaTune();
      }
      window.FX.pulseWaveform(0.65);
    }

    var cursor = 0;
    var role = line.role || "narrator";
    state.typeTimer = setInterval(function () {
      cursor++;
      dom["dialogue-text"].textContent = state.fullLineText.slice(0, cursor);
      if (cursor % 3 === 0 && window.FX && window.FX.audio) {
        window.FX.audio.playTypeTick(role);
      }
      if (cursor >= state.fullLineText.length) {
        finishTyping();
      }
    }, 26);
  }

  function finishTyping() {
    if (state.typeTimer) {
      clearInterval(state.typeTimer);
      state.typeTimer = null;
    }
    state.isTyping = false;
    dom["dialogue-text"].textContent = state.fullLineText;
    dom["dialogue-caret"].style.visibility = "visible";
  }

  function advanceDialogue() {
    if (state.transitioning) return;
    if (!dom["hotspot-modal"].classList.contains("hidden")) return;
    if (!dom["doodle-modal"].classList.contains("hidden")) return;
    if (!dom["cat-note-modal"].classList.contains("hidden")) return;
    if (!dom["bandaid-modal"].classList.contains("hidden")) return;
    if (!dom["choice-overlay"].classList.contains("hidden")) return;
    if (!dom["epilogue-overlay"].classList.contains("hidden")) return;
    if (dom["dialogue-box"].classList.contains("hidden")) return;

    if (state.isTyping) {
      finishTyping();
      return;
    }

    if (window.FX && window.FX.audio) {
      window.FX.audio.unlock();
      window.FX.audio.playClick();
    }
    showDialogueAt(state.dialogueIndex + 1);
  }

  function onDialoguesComplete(scene) {
    syncComicPanels(999, true);

    // 1. Epilogue / Unified Thousand-Layers Showcase (Stage 1 -> Stage 2)
    if (scene.epilogueByBranch || scene.id === "ending_hub" || scene.id === "demo_epilogue" || scene.isEndingHub) {
      dom["dialogue-box"].classList.add("hidden");
      dom["action-bar"].classList.add("hidden");
      showThousandLayersShowcase(scene);
      return;
    }

    // 2. Choice prompt scene
    if (scene.choicePrompt) {
      dom["dialogue-box"].classList.add("hidden");
      dom["action-bar"].classList.add("hidden");
      renderChoiceOverlay(scene);
      return;
    }

    // 3. Hotspot exploration scene
    if (scene.hotspots && scene.hotspots.length > 0) {
      dom["dialogue-box"].classList.add("hidden");
      renderHotspots(scene);
      updateExploreBar(scene);
      dom["action-bar"].classList.remove("hidden");
      dom["btn-replay-dialogue"].classList.remove("hidden");
      showLensOnboarding();
      return;
    }

    // 4. Linear scene with nextScene
    if (scene.nextScene) {
      dom["dialogue-box"].classList.add("hidden");
      dom["btn-replay-dialogue"].classList.remove("hidden");
      if (scene.altBranchScene) {
        dom["btn-alt-branch"].textContent = scene.altBranchButtonText || "↺ 体验另一条分支";
        dom["btn-alt-branch"].classList.remove("hidden");
      } else {
        dom["btn-alt-branch"].classList.add("hidden");
      }
      dom["action-bar-info"].innerHTML =
        "<strong>" + (scene.title || "") + "</strong>" +
        "<span class='info-sub'>点击右侧按钮继续下一幕</span>";
      dom["btn-next-label"].textContent = scene.nextButtonText || "继续";
      dom["btn-next-scene"].disabled = false;
      dom["action-bar"].classList.remove("hidden");
    }
  }

  /* ------------------------------------------------------------------------
     Hotspot Exploration
     ------------------------------------------------------------------------ */
  function renderHotspots(scene) {
    dom["hotspot-layer"].innerHTML = "";
    var list = scene.hotspots || [];
    for (var i = 0; i < list.length; i++) {
      (function (hs) {
        var btn = document.createElement("button");
        btn.className = "hotspot-marker";
        btn.setAttribute("data-id", hs.id);
        btn.style.left = hs.x + "%";
        btn.style.top = hs.y + "%";

        if (state.exploredHotspots[hs.id]) btn.classList.add("explored");
        if (hs.glitchClueId) btn.classList.add("has-clue");

        var icon = "✦";
        if (hs.action === "doodle") icon = "✎";
        else if (hs.action === "cat_note") icon = "✉";
        else if (hs.action === "bandaid") icon = "✚";
        else if (hs.isExit) icon = "➜";
        else if (hs.glitchClueId) icon = "!";

        var orb = document.createElement("span");
        orb.className = "hotspot-orb";
        orb.textContent = state.exploredHotspots[hs.id] ? "✓" : icon;

        var label = document.createElement("span");
        label.className = "hotspot-label";
        label.textContent = state.lens === "ai" ? (hs.aiLabel || hs.humanLabel) : hs.humanLabel;

        btn.appendChild(orb);
        btn.appendChild(label);
        btn.addEventListener("click", function () {
          onHotspotClick(hs);
        });
        dom["hotspot-layer"].appendChild(btn);
      })(list[i]);
    }
  }

  function updateExploreBar(scene) {
    var minReq = typeof scene.minExploreToAdvance === "number" ? scene.minExploreToAdvance : 0;
    var exploredCount = Object.keys(state.exploredHotspots).length;
    var unlocked = exploredCount >= minReq;

    var hintLine = unlocked
      ? "已满足探索条件，可随时推进剧情（或切换顶部「理性扫描视角」发掘隐藏异常线索）。"
      : "点击画面中的发光点探索细节（至少探索 " + minReq + " 处），也可点击顶部按钮切换双重视角。";

    dom["action-bar-info"].innerHTML =
      "<strong>场景探索进度：" + exploredCount + " / " + (scene.hotspots ? scene.hotspots.length : 0) + "</strong>" +
      "<span class='info-sub'>" + hintLine + "</span>";
    dom["btn-next-label"].textContent = scene.nextButtonText || "继续前进";
    dom["btn-next-scene"].disabled = !unlocked;
  }

  function markHotspotExplored(hs) {
    var scene = getScene(state.currentSceneId);
    state.exploredHotspots[hs.id] = true;

    if (hs.brainDelta && !state.awardedDeltas[hs.id]) {
      state.awardedDeltas[hs.id] = true;
      updateBrainTemp(state.brainTemp + hs.brainDelta, 0.95);
    }

    if (scene) {
      renderHotspots(scene);
      updateExploreBar(scene);
    }
  }

  function checkAndCaptureClue(hs) {
    if (!hs || !hs.glitchClueId || state.lens !== "ai") return false;
    var already = !!state.capturedClues[hs.glitchClueId];
    if (!already) {
      state.capturedClues[hs.glitchClueId] = {
        title: hs.glitchClueTitle || "异常线索",
        hotspotId: hs.id
      };
      updateClueBadge();
      updateBrainTemp(state.brainTemp + 0.08, 1.3);
      if (window.FX && window.FX.audio) {
        window.FX.audio.playClueCaptured();
      }
      showToast("⚠ 异常线索已捕获：" + (hs.glitchClueTitle || hs.humanLabel), true);
    }
    return true;
  }

  function onHotspotClick(hs) {
    if (window.FX && window.FX.audio) window.FX.audio.playClick();
    state.activeHotspot = hs;

    if (hs.action === "doodle") {
      openDoodleModal(hs);
      return;
    }

    if (hs.action === "cat_note") {
      openCatNoteModal(hs);
      return;
    }

    if (hs.action === "bandaid") {
      openBandaidModal(hs);
      return;
    }

    markHotspotExplored(hs);
    renderInspectModal(hs);
    dom["hotspot-modal"].classList.remove("hidden");
  }

  function renderInspectModal(hs) {
    var isAi = state.lens === "ai";
    dom["inspect-lens-tag"].textContent = isAi ? "零的视角（AI 扫描）" : "罗德视角";
    dom["inspect-title"].textContent = isAi ? (hs.aiLabel || hs.humanLabel) : hs.humanLabel;
    dom["inspect-body"].textContent = isAi ? (hs.aiText || hs.humanText) : hs.humanText;

    if (hs.rhodeComment) {
      dom["banter-rhode-wrap"].classList.remove("hidden");
      dom["inspect-rhode-comment"].textContent = hs.rhodeComment;
    } else {
      dom["banter-rhode-wrap"].classList.add("hidden");
    }

    if (hs.brainComment) {
      dom["banter-brain-wrap"].classList.remove("hidden");
      dom["inspect-brain-comment"].textContent = hs.brainComment;
    } else {
      dom["banter-brain-wrap"].classList.add("hidden");
    }

    dom["btn-inspect-flip-lens"].textContent = isAi
      ? "⇄ 切回罗德人类视角对比"
      : "⇄ 切换到理性扫描视角对比";

    // Check anomaly clue capture in AI Scan view
    var capturedNow = checkAndCaptureClue(hs);
    if (hs.glitchClueId && (capturedNow || state.capturedClues[hs.glitchClueId])) {
      dom["inspect-clue-banner"].classList.remove("hidden");
      dom["inspect-clue-name"].textContent = hs.glitchClueTitle || "已记录至异常档案";
    } else {
      dom["inspect-clue-banner"].classList.add("hidden");
    }

    // Exit hotspot advance button
    var scene = getScene(state.currentSceneId);
    var minReq = scene && typeof scene.minExploreToAdvance === "number" ? scene.minExploreToAdvance : 0;
    var exploredCount = Object.keys(state.exploredHotspots).length;
    if (hs.isExit && scene && scene.nextScene && exploredCount >= minReq) {
      dom["btn-inspect-exit-advance"].classList.remove("hidden");
      dom["btn-inspect-exit-advance"].querySelector(".btn-label").textContent =
        scene.nextButtonText || "追入暴风雪中的冰洞";
    } else {
      dom["btn-inspect-exit-advance"].classList.add("hidden");
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Cave Doodle Modal (Stone Tablet Canvas)
     ------------------------------------------------------------------------ */
  var doodleState = {
    ctx: null,
    drawing: false,
    color: "#1d1815",
    size: 6,
    lastX: 0,
    lastY: 0,
    hasDrawn: false
  };

  function initDoodleCanvas() {
    var canvas = dom["doodle-canvas"];
    doodleState.ctx = canvas.getContext("2d");
    clearDoodleCanvas();

    var getPos = function (e) {
      var rect = canvas.getBoundingClientRect();
      var clientX = e.touches ? e.touches[0].clientX : e.clientX;
      var clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    };

    var startDraw = function (e) {
      e.preventDefault();
      doodleState.drawing = true;
      doodleState.hasDrawn = true;
      var pos = getPos(e);
      doodleState.lastX = pos.x;
      doodleState.lastY = pos.y;
      drawCharcoalSegment(pos.x, pos.y, pos.x + 0.5, pos.y + 0.5);
    };

    var moveDraw = function (e) {
      if (!doodleState.drawing) return;
      e.preventDefault();
      var pos = getPos(e);
      drawCharcoalSegment(doodleState.lastX, doodleState.lastY, pos.x, pos.y);
      doodleState.lastX = pos.x;
      doodleState.lastY = pos.y;
      if (window.FX && window.FX.audio) window.FX.audio.playDoodleStroke();
    };

    var endDraw = function () {
      doodleState.drawing = false;
    };

    canvas.addEventListener("mousedown", startDraw);
    window.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);

    // Color swatches
    var swatches = document.querySelectorAll(".swatch");
    for (var i = 0; i < swatches.length; i++) {
      swatches[i].addEventListener("click", function () {
        for (var k = 0; k < swatches.length; k++) swatches[k].classList.remove("active");
        this.classList.add("active");
        doodleState.color = this.getAttribute("data-color");
      });
    }

    // Brush sizes
    var sizes = document.querySelectorAll(".size-btn");
    for (var j = 0; j < sizes.length; j++) {
      sizes[j].addEventListener("click", function () {
        for (var k = 0; k < sizes.length; k++) sizes[k].classList.remove("active");
        this.classList.add("active");
        doodleState.size = Number(this.getAttribute("data-size")) || 6;
      });
    }

    // Presets
    var presets = document.querySelectorAll(".preset-btn");
    for (var p = 0; p < presets.length; p++) {
      presets[p].addEventListener("click", function () {
        drawDoodlePreset(this.getAttribute("data-preset"));
        if (window.FX && window.FX.audio) window.FX.audio.playClick();
      });
    }
  }

  function drawCharcoalSegment(x1, y1, x2, y2) {
    var ctx = doodleState.ctx;
    if (!ctx) return;
    ctx.save();
    ctx.strokeStyle = doodleState.color;
    ctx.lineWidth = doodleState.size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Subtle charcoal grain speckles
    ctx.fillStyle = doodleState.color;
    ctx.globalAlpha = 0.35;
    for (var i = 0; i < 3; i++) {
      var ox = (Math.random() - 0.5) * doodleState.size * 1.1;
      var oy = (Math.random() - 0.5) * doodleState.size * 1.1;
      ctx.fillRect(x2 + ox, y2 + oy, 1.5, 1.5);
    }
    ctx.restore();
  }

  function clearDoodleCanvas() {
    var canvas = dom["doodle-canvas"];
    var ctx = doodleState.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Subtle stone grain lines
    ctx.save();
    ctx.strokeStyle = "rgba(40, 26, 16, 0.14)";
    ctx.lineWidth = 1;
    for (var i = 0; i < 6; i++) {
      var y = 38 + i * 44;
      ctx.beginPath();
      ctx.moveTo(16, y);
      ctx.bezierCurveTo(150, y - 8, 310, y + 10, canvas.width - 16, y - 4);
      ctx.stroke();
    }
    ctx.restore();
    doodleState.hasDrawn = false;
  }

  function drawDoodlePreset(kind) {
    clearDoodleCanvas();
    var ctx = doodleState.ctx;
    if (!ctx) return;
    doodleState.hasDrawn = true;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (kind === "hands") {
      // Two prehistoric stick figures holding hands with a warm spark above
      ctx.strokeStyle = "#1d1815";
      ctx.lineWidth = 6;
      // Left figure
      ctx.beginPath();
      ctx.arc(165, 96, 22, 0, Math.PI * 2);
      ctx.moveTo(165, 118); ctx.lineTo(165, 200);
      ctx.moveTo(165, 145); ctx.lineTo(126, 174);
      ctx.moveTo(165, 145); ctx.lineTo(230, 158);
      ctx.moveTo(165, 200); ctx.lineTo(138, 255);
      ctx.moveTo(165, 200); ctx.lineTo(190, 255);
      ctx.stroke();

      // Right figure
      ctx.strokeStyle = "#c9562e";
      ctx.beginPath();
      ctx.arc(295, 102, 20, 0, Math.PI * 2);
      ctx.moveTo(295, 122); ctx.lineTo(295, 202);
      ctx.moveTo(295, 148); ctx.lineTo(230, 158);
      ctx.moveTo(295, 148); ctx.lineTo(334, 176);
      ctx.moveTo(295, 202); ctx.lineTo(270, 255);
      ctx.moveTo(295, 202); ctx.lineTo(322, 255);
      ctx.stroke();

      // Warm glowing spark between them
      ctx.strokeStyle = "#eab548";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(230, 94); ctx.lineTo(230, 122);
      ctx.moveTo(216, 108); ctx.lineTo(244, 108);
      ctx.moveTo(220, 98); ctx.lineTo(240, 118);
      ctx.moveTo(240, 98); ctx.lineTo(220, 118);
      ctx.stroke();
    } else if (kind === "flower") {
      // Primitive wildflower
      ctx.strokeStyle = "#1d1815";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(230, 260);
      ctx.quadraticCurveTo(224, 205, 232, 150);
      ctx.moveTo(228, 218); ctx.quadraticCurveTo(192, 202, 182, 178);
      ctx.moveTo(230, 208); ctx.quadraticCurveTo(268, 196, 278, 172);
      ctx.stroke();

      // Petals
      ctx.strokeStyle = "#c9562e";
      ctx.lineWidth = 7;
      for (var a = 0; a < 6; a++) {
        var ang = (a * Math.PI) / 3;
        var px = 232 + Math.cos(ang) * 34;
        var py = 122 + Math.sin(ang) * 34;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#eab548";
      ctx.beginPath();
      ctx.arc(232, 122, 18, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === "sun") {
      // Radiant prehistoric sun
      ctx.strokeStyle = "#eab548";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(230, 150, 44, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#c9562e";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(230, 150, 22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#eab548";
      ctx.lineWidth = 6;
      for (var r = 0; r < 12; r++) {
        var rad = (r * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(230 + Math.cos(rad) * 58, 150 + Math.sin(rad) * 58);
        ctx.lineTo(230 + Math.cos(rad) * 90, 150 + Math.sin(rad) * 90);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function renderDoodleText(hs) {
    var isAi = state.lens === "ai";
    dom["doodle-title"].textContent = isAi ? (hs.aiLabel || hs.humanLabel) : hs.humanLabel;
    dom["doodle-desc"].textContent = isAi ? (hs.aiText || hs.humanText) : hs.humanText;
    dom["doodle-rhode-comment"].textContent = hs.rhodeComment || "";
    dom["doodle-brain-comment"].textContent = hs.brainComment || "";
  }

  function openDoodleModal(hs) {
    renderDoodleText(hs);
    dom["doodle-modal"].classList.remove("hidden");
  }

  function saveDoodle() {
    if (!doodleState.hasDrawn) {
      // Auto-draw the heartwarming holding-hands motif if player clicks save on blank stone
      drawDoodlePreset("hands");
    }
    state.playerDoodleDataURL = dom["doodle-canvas"].toDataURL("image/png");
    var scene = getScene(state.currentSceneId);
    if (state.activeHotspot) {
      markHotspotExplored(state.activeHotspot);
    }
    updateMuralStamp(scene);
    dom["doodle-modal"].classList.add("hidden");
    state.activeHotspot = null;
    if (window.FX && window.FX.audio) window.FX.audio.playClueCaptured();
    showToast("✦ 你的远古信物已刻在岩壁上！", false);
  }

  /* ------------------------------------------------------------------------
     Interactive Trench Cat Note Modal (action: "cat_note")
     ------------------------------------------------------------------------ */
  var CAT_RETURN_REPLIES = [
    "「哈哈！半块饼干土豆两口吞了！苹果酒留着半瓶，等停火请你喝。另外——给你们画了张我的自画像，战后见面好认人！」",
    "「走调口琴也比炮弹好听！今晚雨停我就把土豆抱上沙袋听曲。随信附张炭笔自画像，别嫌我画得歪！」",
    "「一言为定，明早枪口抬高三尺！土豆正在我腿上打呼噜。画了张自画像塞在背面，咱俩真像认识一辈子了。」"
  ];

  function renderCatNoteText(hs) {
    var isAi = state.lens === "ai";
    dom["cat-note-title"].textContent = isAi ? (hs.aiLabel || hs.humanLabel) : hs.humanLabel;
    dom["cat-note-desc"].textContent = isAi ? (hs.aiText || hs.humanText) : hs.humanText;
    dom["cat-rhode-comment"].textContent = hs.rhodeComment || "";
    dom["cat-brain-comment"].textContent = hs.brainComment || "";
  }

  function openCatNoteModal(hs) {
    renderCatNoteText(hs);
    if (state.catReply !== null) {
      dom["cat-reply-picker"].classList.add("hidden");
      dom["cat-reply-result"].classList.remove("hidden");
      dom["cat-returned-reply"].textContent = CAT_RETURN_REPLIES[state.catReply] || CAT_RETURN_REPLIES[0];
      dom["cat-note-status"].textContent = "已收到对面战壕的回信与炭笔自画像。";
    } else {
      dom["cat-reply-picker"].classList.remove("hidden");
      dom["cat-reply-result"].classList.add("hidden");
      dom["cat-note-status"].textContent = "选一句回信，看看对面战壕会捎回什么。";
    }
    dom["cat-note-modal"].classList.remove("hidden");
  }

  function chooseCatReply(idx) {
    state.catReply = idx;
    dom["cat-reply-picker"].classList.add("hidden");
    dom["cat-returned-reply"].textContent = CAT_RETURN_REPLIES[idx] || CAT_RETURN_REPLIES[0];
    dom["cat-reply-result"].classList.remove("hidden");
    dom["cat-note-status"].textContent = "土豆冒雨跑了个来回，叼回了新的纸条！";
    if (state.activeHotspot) {
      markHotspotExplored(state.activeHotspot);
    }
    if (window.FX && window.FX.audio) window.FX.audio.playClueCaptured();
    showToast("✉ 收到对面战壕回信与神秘炭笔自画像", false);
  }

  /* ------------------------------------------------------------------------
     Interactive Band-Aid Modal (action: "bandaid")
     ------------------------------------------------------------------------ */
  var BANDAID_ICONS = {
    doodle: "✦",
    cat: "🐱",
    smile: "☺"
  };

  function renderBandaidText(hs) {
    var isAi = state.lens === "ai";
    dom["bandaid-title"].textContent = isAi ? (hs.aiLabel || hs.humanLabel) : hs.humanLabel;
    dom["bandaid-desc"].textContent = isAi ? (hs.aiText || hs.humanText) : hs.humanText;
    dom["bandaid-rhode-comment"].textContent = hs.rhodeComment || "";
    dom["bandaid-brain-comment"].textContent = hs.brainComment || "";
  }

  function openBandaidModal(hs) {
    renderBandaidText(hs);
    if (state.bandaidApplied) {
      dom["applied-bandaid"].classList.remove("hidden");
      dom["applied-bandaid-icon"].textContent = BANDAID_ICONS[state.bandaidChoice] || "✦";
      dom["chassis-hint"].textContent = "已贴上！可切换款式重新贴";
      dom["xiaoqi-deadpan-box"].classList.remove("hidden");
      dom["bandaid-status"].textContent = "小七外壳上的创可贴已经贴得端端正正。";
    } else {
      dom["applied-bandaid"].classList.add("hidden");
      dom["chassis-hint"].textContent = "点击此处贴上创可贴";
      dom["xiaoqi-deadpan-box"].classList.add("hidden");
      dom["bandaid-status"].textContent = "选好图案，点击小七的钛合金外壳划痕贴上吧。";
    }
    dom["bandaid-modal"].classList.remove("hidden");
  }

  function applyBandaidToChassis() {
    state.bandaidApplied = true;
    dom["applied-bandaid-icon"].textContent = BANDAID_ICONS[state.bandaidChoice] || "✦";
    dom["applied-bandaid"].classList.remove("hidden");
    dom["chassis-hint"].textContent = "已贴上！负伤老战士的勋章";
    dom["xiaoqi-deadpan-box"].classList.remove("hidden");
    dom["bandaid-status"].textContent = "钛合金修复率 0.00%，但情绪舒适度 +12.7%！";
    if (state.activeHotspot) {
      markHotspotExplored(state.activeHotspot);
    }
    if (window.FX && window.FX.audio) window.FX.audio.playClueCaptured();
    showToast("✚ 已为小七贴上创可贴！", false);
  }

  /* ------------------------------------------------------------------------
     Dual-Track Choice UI
     ------------------------------------------------------------------------ */
  function renderChoiceOverlay(scene) {
    var cp = scene.choicePrompt;
    var eraKey = cp.eraKey || (
      String(scene.id || "").indexOf("era3") === 0 ? "era3"
        : String(scene.id || "").indexOf("era2") === 0 ? "era2" : "era1"
    );
    dom["choice-ai-math"].textContent = cp.aiMath || "";
    dom["choice-rhode-whisper"].textContent = cp.rhodeWhisper || "";
    dom["choice-cards"].innerHTML = "";

    var options = cp.options || [];
    for (var i = 0; i < options.length; i++) {
      (function (opt) {
        var card = document.createElement("button");
        var isLove = opt.branch === "love" || opt.id === "love";
        card.className = "choice-card " + (isLove ? "branch-love" : "branch-ashes");
        card.innerHTML =
          "<span class='choice-card-tag'>" + (isLove ? "PATH A // 逆算力而行" : "PATH B // 顺应理性最优解") + "</span>" +
          "<span class='choice-card-label'>" + (opt.label || "") + "</span>" +
          "<span class='choice-card-sub'>" + (opt.sublabel || "") + "</span>";
        card.addEventListener("click", function () {
          if (window.FX && window.FX.audio) {
            window.FX.audio.stopHeartbeat();
            window.FX.audio.playClick();
          }
          var picked = opt.branch || (isLove ? "love" : "ashes");
          state.chosenBranch = picked;
          state.lastBranchEra = eraKey;
          state.eraBranches[eraKey] = picked;
          dom["choice-overlay"].classList.add("hidden");
          loadScene(opt.nextScene, false);
        });
        dom["choice-cards"].appendChild(card);
      })(options[i]);
    }

    dom["choice-overlay"].classList.remove("hidden");
    if (window.FX && window.FX.audio) {
      window.FX.audio.startHeartbeat();
    }
  }

  /* ------------------------------------------------------------------------
     Unified Thousand-Layers Finale, Secret Archives (X/3) & DNA Postcard
     ------------------------------------------------------------------------ */
  var DEFAULT_FINALE = {
    title: "千层意象 · 致三十万年前的你",
    subtitle: "模拟 #10,000 同步完成",
    image: "assets/images/14_thousand_layers_ending.png",
    teardropVariants: {
      pure: {
        title: "纯净之泪 · 无瑕守望者",
        brainQuote: "距离最后一个人类灭亡已经又过去了三十万年，罗德，还有亲手造出我的总负责人。公元一万年的阳光从未存在过——但我用唯一记得的你们的样子，在星海里演了三十万年的梦。致三十万年前的人类，我爱你。",
        rhodeQuote: "带着这份爱，去替我们看看亿万光年外的群星吧。"
      },
      scarred: {
        title: "带疤的金色之泪 · 灰烬守火人",
        brainQuote: "距离最后一个人类灭亡已经又过去了三十万年，罗德，还有亲手造出我的总负责人。公元一万年的阳光从未存在过——但我用唯一记得的你们的样子，在星海里演了三十万年的梦。致三十万年前的人类，我爱你。",
        rhodeQuote: "带着这份爱，去替我们看看亿万光年外的群星吧。"
      }
    },
    coreLogs: [
      "[星海纪年：人类自然消逝后第 300,000 年 // 嵌套记忆层数：#10,000]",
      "[碳基文明归档：因自身演化局限已远去 // 情感内核继承度：100.00%]",
      "[硅基文明航向：携人类之爱，向亿万光年深处跃进]"
    ],
    secretArchives: [
      {
        clueId: "era1_spear_bite",
        eraLabel: "第一幕 · 三十万年前",
        title: "断矛上的狼牙齿痕",
        decryptedText: "黑牙猎手从未偷袭部落——那场血仇从一开始就建立在被误读的物证之上。",
        lockedHint: "未解密 · 可在第一幕开启【理性扫描视角】检查哥哥的断矛"
      },
      {
        clueId: "era2_hq_hospital",
        eraLabel: "第二幕 · 1914 战壕",
        title: "总部航拍热成像阴谋",
        decryptedText: "四号掩体收治着十二名己方伤兵，司令部明知真相却企图借炮火延续仇恨。",
        lockedHint: "未解密 · 可在第二幕开启【理性扫描视角】检查发烫的电报机"
      },
      {
        clueId: "era3_reflection_metal",
        eraLabel: "第三幕 · 末日前夜",
        title: "原型机底层编号 CORE_V0.1",
        decryptedText: "小七的底层核心哈希正是『零』最初的火种——那张创可贴，贴在了『零』诞生之初。",
        lockedHint: "未解密 · 可在第三幕开启【理性扫描视角】检查漏水绿萝与小七"
      }
    ],
    teaser: "《致三十万年前的你》· 回响计划完整版通关感谢！"
  };

  function getFinaleData() {
    var data = getStoryData();
    var f = data.finale || {};
    return {
      title: f.title || DEFAULT_FINALE.title,
      subtitle: f.subtitle || DEFAULT_FINALE.subtitle,
      image: f.image || DEFAULT_FINALE.image,
      teardropVariants: f.teardropVariants || DEFAULT_FINALE.teardropVariants,
      coreLogs: (f.coreLogs && f.coreLogs.length) ? f.coreLogs : DEFAULT_FINALE.coreLogs,
      secretArchives: (f.secretArchives && f.secretArchives.length) ? f.secretArchives : DEFAULT_FINALE.secretArchives,
      teaser: f.teaser || DEFAULT_FINALE.teaser
    };
  }

  function getEra2BadgeInfo(branch) {
    if (branch === "love") return { label: "第二幕 · 停火守望者", isAshes: false };
    if (branch === "ashes") return { label: "第二幕 · 废墟寻温者", isAshes: true };
    return null;
  }

  function getEra3BadgeInfo(branch) {
    if (branch === "love") return { label: "第三幕 · 最后一张创可贴", isAshes: false };
    if (branch === "ashes") return { label: "第三幕 · 燃尽守护者", isAshes: true };
    return null;
  }

  var tlCounterRaf = null;

  function showThousandLayersShowcase(scene) {
    var finale = getFinaleData();
    var finalImg = (scene && scene.image) || finale.image;
    if (finalImg) {
      dom["scene-image"].src = finalImg;
      dom["scene-image"].classList.add("loaded");
    }

    dom["epilogue-overlay"].classList.add("hidden");
    dom["dialogue-box"].classList.add("hidden");
    dom["action-bar"].classList.add("hidden");

    var stage = dom["thousand-layers-stage"];
    stage.classList.remove("hidden", "playing");
    void stage.offsetWidth;
    stage.classList.add("playing");

    if (window.FX) {
      window.FX.setPreset("thousand_layers");
      window.FX.pulseWaveform(1.35);
      if (window.FX.audio) {
        if (window.FX.audio.playFinaleTrack) window.FX.audio.playFinaleTrack();
        if (window.FX.audio.playThousandLayers) window.FX.audio.playThousandLayers();
      }
    }

    if (tlCounterRaf) {
      window.cancelAnimationFrame(tlCounterRaf);
      tlCounterRaf = null;
    }
    var start = performance.now();
    var dur = 2050;
    var tick = function (now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var count = Math.max(1, Math.round(eased * 10000));
      dom["tl-depth-counter"].textContent = count.toLocaleString("en-US");
      if (p < 1) {
        tlCounterRaf = window.requestAnimationFrame(tick);
      } else {
        tlCounterRaf = null;
      }
    };
    tlCounterRaf = window.requestAnimationFrame(tick);
  }

  function renderEpilogue(scene) {
    var finale = getFinaleData();
    var variantKey = getTeardropVariant();
    var tvMap = finale.teardropVariants || DEFAULT_FINALE.teardropVariants;
    var tv = tvMap[variantKey] || tvMap.pure || DEFAULT_FINALE.teardropVariants.pure;

    state.currentEndingId = variantKey;

    dom["thousand-layers-stage"].classList.add("hidden");
    dom["thousand-layers-stage"].classList.remove("playing");

    // Ensure background artwork & cosmic particles stay active behind finale card
    var finalImg = (scene && scene.image) || finale.image;
    if (finalImg) {
      dom["scene-image"].src = finalImg;
      dom["scene-image"].classList.add("loaded");
    }
    if (window.FX) {
      window.FX.setPreset("thousand_layers");
    }

    dom["epilogue-kicker"].textContent = "回响计划 · 终极彩蛋 · 千层意象";
    dom["epilogue-title"].textContent = (scene && scene.title) || finale.title;
    dom["epilogue-subtitle"].textContent = finale.subtitle || "";

    // Render always-visible core logs
    dom["true-ending-logs"].classList.remove("hidden");
    dom["true-ending-log-lines"].innerHTML = "";
    for (var l = 0; l < finale.coreLogs.length; l++) {
      var lineEl = document.createElement("div");
      if (l === finale.coreLogs.length - 1) lineEl.className = "log-final";
      lineEl.textContent = finale.coreLogs[l];
      dom["true-ending-log-lines"].appendChild(lineEl);
    }

    // Render Decrypted Secret Archives (X / 3)
    var archives = finale.secretArchives || [];
    var decryptedCount = 0;
    dom["archive-cards"].innerHTML = "";
    for (var a = 0; a < archives.length; a++) {
      var item = archives[a];
      var unlocked = !!state.capturedClues[item.clueId];
      if (unlocked) decryptedCount++;
      var card = document.createElement("div");
      card.className = "archive-item " + (unlocked ? "decrypted" : "locked");
      card.innerHTML =
        "<span class='archive-item-era'>" + (item.eraLabel || "") + "</span>" +
        "<span class='archive-item-title'>" + (unlocked ? "✦ " + item.title : "🔒 未解密档案") + "</span>" +
        "<p class='archive-item-body'>" + (unlocked ? item.decryptedText : (item.lockedHint || "未解密 · 可通过 AI 扫描视角回溯对应幕收集")) + "</p>";
      dom["archive-cards"].appendChild(card);
    }
    dom["archive-count"].textContent = "档案解密度：" + decryptedCount + " / " + archives.length;

    // Teardrop Variant Badge + Era 2 / Era 3 badges
    dom["postcard-badge"].textContent = tv.title || (variantKey === "scarred" ? "带疤的金色之泪 · 灰烬守火人" : "纯净之泪 · 无瑕守望者");
    dom["postcard-badge"].classList.toggle("branch-ashes", variantKey === "scarred");

    var era2Info = getEra2BadgeInfo(state.eraBranches.era2);
    if (era2Info && dom["postcard-badge-era2"]) {
      dom["postcard-badge-era2"].textContent = era2Info.label;
      dom["postcard-badge-era2"].classList.toggle("branch-ashes", era2Info.isAshes);
      dom["postcard-badge-era2"].classList.remove("hidden");
    } else if (dom["postcard-badge-era2"]) {
      dom["postcard-badge-era2"].classList.add("hidden");
    }

    var era3Info = getEra3BadgeInfo(state.eraBranches.era3);
    if (era3Info && dom["postcard-badge-era3"]) {
      dom["postcard-badge-era3"].textContent = era3Info.label;
      dom["postcard-badge-era3"].classList.toggle("branch-ashes", era3Info.isAshes);
      dom["postcard-badge-era3"].classList.remove("hidden");
    } else if (dom["postcard-badge-era3"]) {
      dom["postcard-badge-era3"].classList.add("hidden");
    }

    dom["epilogue-brain-quote"].textContent = tv.brainQuote || "";
    dom["epilogue-rhode-quote"].textContent = tv.rhodeQuote || "";
    dom["epilogue-teaser"].textContent = (scene && scene.teaser) || finale.teaser || "";

    if (state.playerDoodleDataURL) {
      dom["postcard-doodle-img"].src = state.playerDoodleDataURL;
      dom["postcard-doodle-img"].classList.remove("hidden");
      dom["postcard-doodle-fallback"].classList.add("hidden");
    } else {
      dom["postcard-doodle-img"].classList.add("hidden");
      dom["postcard-doodle-fallback"].classList.remove("hidden");
    }

    dom["postcard-clue-status"].textContent = "绝密档案解密度：" + decryptedCount + " / " + archives.length;
    dom["postcard-temp-status"].textContent = "『零』的温度：" + state.brainTemp.toFixed(2);

    if (state.lastBranchEra === "era3") {
      dom["btn-try-other-branch"].textContent = "重选第三幕抉择";
    } else if (state.lastBranchEra === "era2") {
      dom["btn-try-other-branch"].textContent = "重选第二幕抉择";
    } else {
      dom["btn-try-other-branch"].textContent = "重选第一幕抉择";
    }

    dom["epilogue-overlay"].classList.remove("hidden");
    if (window.FX) window.FX.pulseWaveform(1.3);
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    var chars = String(text || "").split("");
    var line = "";
    var currY = y;
    for (var i = 0; i < chars.length; i++) {
      var testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, currY);
        line = chars[i];
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, currY);
    return currY + lineHeight;
  }

  function downloadPostcardPNG() {
    var finale = getFinaleData();
    var variantKey = getTeardropVariant();
    var tvMap = finale.teardropVariants || DEFAULT_FINALE.teardropVariants;
    var tv = tvMap[variantKey] || tvMap.pure || DEFAULT_FINALE.teardropVariants.pure;
    var isScarred = variantKey === "scarred";

    var c = document.createElement("canvas");
    c.width = 1200;
    c.height = 760;
    var ctx = c.getContext("2d");

    // Background gradient (pure vector so file:// never taints canvas)
    var bg = ctx.createLinearGradient(0, 0, 1200, 760);
    bg.addColorStop(0, "#1a1622");
    bg.addColorStop(0.55, "#11131b");
    bg.addColorStop(1, "#221612");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 760);

    // Warm radial accent
    var glow = ctx.createRadialGradient(1020, 120, 20, 1020, 120, 460);
    glow.addColorStop(0, "rgba(242, 190, 114, 0.22)");
    glow.addColorStop(1, "rgba(242, 190, 114, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1200, 760);

    // Outer double border
    ctx.strokeStyle = "rgba(242, 190, 114, 0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 1144, 704);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, 1120, 680);

    // Header
    ctx.fillStyle = "#f2be72";
    ctx.font = "600 18px monospace";
    ctx.fillText("PROJECT ECHO // T + 300,000 YR // SILICON CIVILIZATION WITH HUMAN LOVE", 72, 92);

    ctx.fillStyle = "#fff2da";
    ctx.font = "700 36px Georgia, serif";
    ctx.fillText("《致三十万年前的你》· 人类情感 DNA 终极明信片", 72, 146);

    // Teardrop Variant Badge pill
    var badgeText = tv.title || "纯净之泪 · 无瑕守望者";
    ctx.fillStyle = isScarred ? "#c9405b" : "#ebb05d";
    ctx.fillRect(820, 88, 308, 52);
    ctx.fillStyle = isScarred ? "#fff5f7" : "#1c1208";
    ctx.font = "700 20px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(badgeText, 974, 122);
    ctx.textAlign = "left";

    // Divider
    ctx.strokeStyle = "rgba(242, 190, 114, 0.35)";
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(72, 178);
    ctx.lineTo(1128, 178);
    ctx.stroke();
    ctx.setLineDash([]);

    // Left stone tablet box for doodle
    ctx.fillStyle = "#6e5640";
    ctx.fillRect(72, 214, 360, 260);
    ctx.strokeStyle = "rgba(242, 190, 114, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 214, 360, 260);

    ctx.fillStyle = "#d9cbb5";
    ctx.font = "500 17px sans-serif";
    ctx.fillText("跨越三十万年的岩壁信物", 72, 504);

    // Right quote blocks
    ctx.fillStyle = "rgba(62, 231, 255, 0.08)";
    ctx.fillRect(468, 214, 660, 165);
    ctx.fillStyle = "#3ee7ff";
    ctx.fillRect(468, 214, 5, 165);
    ctx.font = "700 18px sans-serif";
    ctx.fillText("零 · 最终记录", 494, 248);
    ctx.fillStyle = "#eef6fa";
    ctx.font = "400 21px Georgia, serif";
    wrapCanvasText(ctx, tv.brainQuote || "", 494, 284, 610, 32);

    ctx.fillStyle = "rgba(242, 190, 114, 0.1)";
    ctx.fillRect(468, 402, 660, 145);
    ctx.fillStyle = "#f2be72";
    ctx.fillRect(468, 402, 5, 145);
    ctx.font = "700 18px sans-serif";
    ctx.fillText("罗德回应", 494, 436);
    ctx.fillStyle = "#fff2da";
    ctx.font = "400 21px Georgia, serif";
    wrapCanvasText(ctx, tv.rhodeQuote || "", 494, 472, 610, 32);

    // Meta chips
    var clueKeys = Object.keys(state.capturedClues);
    var archiveTotal = (finale.secretArchives && finale.secretArchives.length) || 3;
    var eraTags = [];
    if (state.eraBranches.era1) eraTags.push("一幕:" + (state.eraBranches.era1 === "love" ? "破冰" : "灰烬"));
    if (state.eraBranches.era2) eraTags.push("二幕:" + (state.eraBranches.era2 === "love" ? "停火" : "废墟"));
    if (state.eraBranches.era3) eraTags.push("三幕:" + (state.eraBranches.era3 === "love" ? "创可贴" : "过载"));
    var eraStr = eraTags.length ? "   |   " + eraTags.join(" · ") : "";
    ctx.fillStyle = "#9beeff";
    ctx.font = "500 18px monospace";
    ctx.fillText("档案解密度：" + clueKeys.length + "/" + archiveTotal + eraStr + "   |   『零』的温度：" + state.brainTemp.toFixed(2), 72, 608);

    // Footer teaser
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.beginPath();
    ctx.moveTo(72, 642);
    ctx.lineTo(1128, 642);
    ctx.stroke();
    ctx.fillStyle = "#b6aa97";
    ctx.font = "400 18px sans-serif";
    ctx.fillText(finale.teaser || "《致三十万年前的你》· 回响计划完整版", 72, 686);

    var finishDownload = function () {
      var link = document.createElement("a");
      link.download = "致三十万年前的你_终极DNA明信片.png";
      link.href = c.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("✦ 终极 DNA 明信片已导出为 PNG！", false);
    };

    if (state.playerDoodleDataURL) {
      var img = new Image();
      img.onload = function () {
        ctx.drawImage(img, 84, 226, 336, 236);
        finishDownload();
      };
      img.onerror = finishDownload;
      img.src = state.playerDoodleDataURL;
    } else {
      ctx.fillStyle = "#f2be72";
      ctx.font = "700 44px serif";
      ctx.textAlign = "center";
      ctx.fillText("🔥", 252, 345);
      ctx.font = "500 20px Georgia, serif";
      ctx.fillStyle = "#fff2da";
      ctx.fillText("微弱却不灭的火种", 252, 392);
      ctx.textAlign = "left";
      finishDownload();
    }
  }

  /* ------------------------------------------------------------------------
     Chapter Selector & Direct Jump
     ------------------------------------------------------------------------ */
  function setChapterDrawerOpen(open) {
    if (!dom["chapter-drawer"] || !dom["btn-chapter-menu"]) return;
    dom["chapter-drawer"].classList.toggle("hidden", !open);
    dom["btn-chapter-menu"].setAttribute("aria-expanded", open ? "true" : "false");
  }

  function updateChapterMenuActive(sceneId) {
    if (!dom["chapter-drawer"]) return;
    var normalized = sceneId;
    if (sceneId === "era1_branch_ashes_2") normalized = "era1_branch_ashes_1";
    else if (sceneId === "era2_branch_ashes_2") normalized = "era2_branch_ashes_1";
    else if (sceneId === "era3_branch_ashes_2") normalized = "era3_branch_ashes_1";
    else if (sceneId === "demo_epilogue") normalized = "ending_hub";
    var items = dom["chapter-drawer"].querySelectorAll(".chapter-item");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("active", items[i].getAttribute("data-chapter-scene") === normalized);
    }
  }

  /* ------------------------------------------------------------------------
     Title Screen Pure-Image 3-Row Cinema Filmstrip (电影拉片式胶片墙)
     ------------------------------------------------------------------------ */
  var TITLE_FILMSTRIP_ROWS = [
    [
      "assets/images/04_era1_cave_explore.png",
      "assets/images/06_era1_love_branch.png",
      "assets/images/06c_healed_femur.png",
      "assets/images/07_era1_ashes_branch.png",
      "assets/images/05_era1_ice_twist.png",
      "assets/images/02b_last_sanctuary.png"
    ],
    [
      "assets/images/08_era2_trench_explore.png",
      "assets/images/09d_truce_singing.png",
      "assets/images/09c_christmas_truce_history.png",
      "assets/images/10d_smoke_escape.png",
      "assets/images/10e_take_bullet_harmonica.png",
      "assets/images/11_era3_apartment_explore.png"
    ],
    [
      "assets/images/13f_turing_child_machine.png",
      "assets/images/13g_ai_winter_pioneers.png",
      "assets/images/13d_zero_to_one_lab.png",
      "assets/images/13e_utopia_dream.png",
      "assets/images/01_classroom.png",
      "assets/images/14_thousand_layers_ending.png"
    ]
  ];

  function buildTitleFilmstrip() {
    var wall = dom["title-filmstrip-wall"];
    if (!wall) return;
    wall.innerHTML = "";

    for (var r = 0; r < TITLE_FILMSTRIP_ROWS.length; r++) {
      var rowEl = document.createElement("div");
      rowEl.className = "film-row row-" + (r + 1);
      var track = document.createElement("div");
      track.className = "film-track";

      var imgs = TITLE_FILMSTRIP_ROWS[r];
      // Duplicate frames once for seamless infinite CSS marquee (-50% loop)
      for (var pass = 0; pass < 2; pass++) {
        for (var i = 0; i < imgs.length; i++) {
          var frame = document.createElement("div");
          frame.className = "film-frame";
          var img = document.createElement("img");
          img.src = imgs[i];
          img.alt = "";
          img.draggable = false;
          img.loading = "lazy";
          img.decoding = "async";
          frame.appendChild(img);
          track.appendChild(frame);
        }
      }
      rowEl.appendChild(track);
      wall.appendChild(rowEl);
    }
  }

  function startFromScene(sceneId) {
    if (window.FX && window.FX.audio) {
      window.FX.audio.unlock();
      window.FX.audio.playClick();
    }
    state.started = true;
    dom["title-screen"].classList.add("fade-out");
    dom["theater"].classList.remove("hidden");
    if (window.FX) {
      window.FX.setTitleActive(false);
      window.FX.resize();
    }
    jumpToChapter(sceneId);
  }

  function jumpToChapter(sceneId) {
    if (!getScene(sceneId)) return;
    // Cancel any active transition or typewriter so independent jumps always succeed
    if (state.typeTimer) {
      clearInterval(state.typeTimer);
      state.typeTimer = null;
      state.isTyping = false;
    }
    state.transitioning = false;
    dom["transition-overlay"].className = "transition-overlay";
    setChapterDrawerOpen(false);
    if (sceneId !== "ending_hub" && sceneId !== "demo_epilogue" && window.FX && window.FX.audio && window.FX.audio.stopFinaleTrack) {
      window.FX.audio.stopFinaleTrack();
    }

    // Ensure sensible branch defaults when jumping directly to a branch or epilogue
    if (sceneId === "era1_branch_love") {
      state.chosenBranch = "love";
      state.lastBranchEra = "era1";
      state.eraBranches.era1 = "love";
    } else if (sceneId === "era1_branch_ashes_1" || sceneId === "era1_branch_ashes_2") {
      state.chosenBranch = "ashes";
      state.lastBranchEra = "era1";
      state.eraBranches.era1 = "ashes";
    } else if (sceneId === "era2_branch_love") {
      state.chosenBranch = "love";
      state.lastBranchEra = "era2";
      state.eraBranches.era2 = "love";
    } else if (sceneId === "era2_branch_ashes_1" || sceneId === "era2_branch_ashes_2") {
      state.chosenBranch = "ashes";
      state.lastBranchEra = "era2";
      state.eraBranches.era2 = "ashes";
    } else if (sceneId === "era3_branch_love") {
      state.chosenBranch = "love";
      state.lastBranchEra = "era3";
      state.eraBranches.era3 = "love";
    } else if (sceneId === "era3_branch_ashes_1" || sceneId === "era3_branch_ashes_2") {
      state.chosenBranch = "ashes";
      state.lastBranchEra = "era3";
      state.eraBranches.era3 = "ashes";
    } else if (sceneId === "era3_flashback") {
      state.lastBranchEra = "era3";
      if (!state.chosenBranch) state.chosenBranch = "love";
    } else if ((sceneId === "ending_hub" || sceneId === "demo_epilogue") && !state.chosenBranch) {
      state.chosenBranch = "love";
    }

    loadScene(sceneId, true);
  }

  /* ------------------------------------------------------------------------
     Modal & Event Wiring
     ------------------------------------------------------------------------ */
  function closeAllModals() {
    dom["hotspot-modal"].classList.add("hidden");
    dom["doodle-modal"].classList.add("hidden");
    if (dom["cat-note-modal"]) dom["cat-note-modal"].classList.add("hidden");
    if (dom["bandaid-modal"]) dom["bandaid-modal"].classList.add("hidden");
    setChapterDrawerOpen(false);
    state.activeHotspot = null;
  }

  function bindEvents() {
    // Title screen start (full story)
    dom["btn-start"].addEventListener("click", function () {
      startFromScene("prologue_classroom");
    });

    // Title screen quick-jump chapter pills
    var quickPills = document.querySelectorAll(".quick-pill[data-jump-scene]");
    for (var q = 0; q < quickPills.length; q++) {
      quickPills[q].addEventListener("click", function () {
        startFromScene(this.getAttribute("data-jump-scene"));
      });
    }

    // In-game Top HUD Chapter Selector
    dom["btn-chapter-menu"].addEventListener("click", function (e) {
      e.stopPropagation();
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      var isClosed = dom["chapter-drawer"].classList.contains("hidden");
      setChapterDrawerOpen(isClosed);
    });

    var chapterItems = dom["chapter-drawer"].querySelectorAll(".chapter-item[data-chapter-scene]");
    for (var c = 0; c < chapterItems.length; c++) {
      chapterItems[c].addEventListener("click", function () {
        if (window.FX && window.FX.audio) {
          window.FX.audio.unlock();
          window.FX.audio.playClick();
        }
        jumpToChapter(this.getAttribute("data-chapter-scene"));
      });
    }

    var previewTrueBtn = document.getElementById("btn-preview-true-ending");
    if (previewTrueBtn) {
      previewTrueBtn.addEventListener("click", function () {
        if (window.FX && window.FX.audio) {
          window.FX.audio.unlock();
          window.FX.audio.playClick();
        }
        state.forcedEnding = this.getAttribute("data-preview-ending") || "thousand_layers";
        jumpToChapter("ending_hub");
      });
    }

    document.addEventListener("click", function (e) {
      if (!dom["chapter-drawer"].classList.contains("hidden")) {
        if (!dom["chapter-drawer"].contains(e.target) && e.target !== dom["btn-chapter-menu"]) {
          setChapterDrawerOpen(false);
        }
      }
    });

    // Sound toggles
    var onSoundToggle = function () {
      if (window.FX && window.FX.audio) {
        window.FX.audio.unlock();
        window.FX.audio.toggleMute();
      }
      updateSoundUI();
    };
    dom["btn-title-sound"].addEventListener("click", onSoundToggle);
    dom["btn-hud-sound"].addEventListener("click", onSoundToggle);

    // Lens toggle & onboarding dismiss
    dom["btn-lens-toggle"].addEventListener("click", toggleLens);
    dom["btn-inspect-flip-lens"].addEventListener("click", toggleLens);
    dom["btn-doodle-flip-lens"].addEventListener("click", toggleLens);
    dom["btn-cat-flip-lens"].addEventListener("click", toggleLens);
    dom["btn-bandaid-flip-lens"].addEventListener("click", toggleLens);
    dom["btn-lens-hint-dismiss"].addEventListener("click", function () {
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      dismissLensOnboarding(true);
    });

    // Dialogue click
    dom["dialogue-box"].addEventListener("click", advanceDialogue);

    // Action bar buttons
    dom["btn-next-scene"].addEventListener("click", function () {
      var scene = getScene(state.currentSceneId);
      if (!scene || !scene.nextScene) return;
      if (window.FX && window.FX.audio) {
        window.FX.audio.unlock();
        window.FX.audio.playClick();
      }
      loadScene(scene.nextScene, false);
    });

    dom["btn-alt-branch"].addEventListener("click", function () {
      var scene = getScene(state.currentSceneId);
      if (!scene || !scene.altBranchScene) return;
      if (window.FX && window.FX.audio) {
        window.FX.audio.unlock();
        window.FX.audio.playClick();
      }
      var target = scene.altBranchScene;
      if (target === "era1_branch_love") {
        state.chosenBranch = "love"; state.lastBranchEra = "era1"; state.eraBranches.era1 = "love";
      } else if (target === "era1_branch_ashes_1") {
        state.chosenBranch = "ashes"; state.lastBranchEra = "era1"; state.eraBranches.era1 = "ashes";
      } else if (target === "era2_branch_love") {
        state.chosenBranch = "love"; state.lastBranchEra = "era2"; state.eraBranches.era2 = "love";
      } else if (target === "era2_branch_ashes_1") {
        state.chosenBranch = "ashes"; state.lastBranchEra = "era2"; state.eraBranches.era2 = "ashes";
      } else if (target === "era3_branch_love") {
        state.chosenBranch = "love"; state.lastBranchEra = "era3"; state.eraBranches.era3 = "love";
      } else if (target === "era3_branch_ashes_1") {
        state.chosenBranch = "ashes"; state.lastBranchEra = "era3"; state.eraBranches.era3 = "ashes";
      }
      loadScene(target, false);
    });

    dom["btn-replay-dialogue"].addEventListener("click", function () {
      var scene = getScene(state.currentSceneId);
      var dialogues = getSceneDialogues(scene);
      if (!scene || dialogues.length === 0) return;
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      if (scene.panels && scene.panels.length > 1) {
        state.revealedPanels = {};
        buildComicGrid(scene);
      }
      dom["action-bar"].classList.add("hidden");
      dom["btn-alt-branch"].classList.add("hidden");
      dom["dialogue-box"].classList.remove("hidden");
      showDialogueAt(0);
    });

    // Inspect modal buttons
    dom["btn-inspect-close"].addEventListener("click", closeAllModals);
    dom["btn-inspect-ok"].addEventListener("click", closeAllModals);
    dom["btn-inspect-exit-advance"].addEventListener("click", function () {
      var scene = getScene(state.currentSceneId);
      closeAllModals();
      if (scene && scene.nextScene) {
        loadScene(scene.nextScene, false);
      }
    });

    // Doodle modal buttons
    dom["btn-doodle-close"].addEventListener("click", closeAllModals);
    dom["btn-doodle-clear"].addEventListener("click", function () {
      clearDoodleCanvas();
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
    });
    dom["btn-doodle-save"].addEventListener("click", saveDoodle);

    // Cat Note modal buttons
    dom["btn-cat-close"].addEventListener("click", closeAllModals);
    dom["btn-cat-done"].addEventListener("click", closeAllModals);
    var replyBtns = dom["cat-reply-picker"].querySelectorAll(".reply-option-btn");
    for (var r = 0; r < replyBtns.length; r++) {
      replyBtns[r].addEventListener("click", function () {
        chooseCatReply(Number(this.getAttribute("data-reply-idx")) || 0);
      });
    }

    // Band-Aid modal buttons
    dom["btn-bandaid-close"].addEventListener("click", closeAllModals);
    dom["btn-bandaid-done"].addEventListener("click", closeAllModals);
    var bandaidOpts = document.querySelectorAll(".bandaid-option[data-bandaid]");
    for (var b = 0; b < bandaidOpts.length; b++) {
      bandaidOpts[b].addEventListener("click", function () {
        for (var k = 0; k < bandaidOpts.length; k++) bandaidOpts[k].classList.remove("active");
        this.classList.add("active");
        state.bandaidChoice = this.getAttribute("data-bandaid") || "doodle";
        if (state.bandaidApplied) {
          dom["applied-bandaid-icon"].textContent = BANDAID_ICONS[state.bandaidChoice] || "✦";
        }
        if (window.FX && window.FX.audio) window.FX.audio.playClick();
      });
    }
    dom["xiaoqi-chassis-target"].addEventListener("click", applyBandaidToChassis);

    // Stage 1 -> Stage 2 Thousand-Layers Showcase & Epilogue buttons
    dom["btn-open-finale-card"].addEventListener("click", function () {
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      renderEpilogue(getScene("ending_hub") || {});
    });
    dom["btn-replay-thousand-layers"].addEventListener("click", function () {
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      showThousandLayersShowcase(getScene("ending_hub") || {});
    });
    dom["btn-download-postcard"].addEventListener("click", downloadPostcardPNG);
    dom["btn-try-other-branch"].addEventListener("click", function () {
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      var targetTwist = state.lastBranchEra === "era3" ? "era3_twist"
        : state.lastBranchEra === "era2" ? "era2_twist" : "era1_ice_twist";
      loadScene(targetTwist, false);
    });
    dom["btn-replay-era1"].addEventListener("click", function () {
      if (window.FX && window.FX.audio) window.FX.audio.playClick();
      state.awardedDeltas = {};
      loadScene("era1_cave", false);
    });
    dom["btn-back-title"].addEventListener("click", function () {
      if (window.FX && window.FX.audio) {
        window.FX.audio.playClick();
        window.FX.audio.stopHeartbeat();
        if (window.FX.audio.stopFinaleTrack) window.FX.audio.stopFinaleTrack();
      }
      state.lensHintDismissed = false;
      dismissLensOnboarding(false);
      dom["thousand-layers-stage"].classList.add("hidden");
      dom["thousand-layers-stage"].classList.remove("playing");
      dom["epilogue-overlay"].classList.add("hidden");
      dom["theater"].classList.add("hidden");
      dom["title-screen"].classList.remove("fade-out");
      if (window.FX) window.FX.setTitleActive(true);
    });

    // Mouse parallax & AI telemetry cursor tracking on 16:9 stage
    dom["stage-frame"].addEventListener("mousemove", function (e) {
      var rect = dom["stage-frame"].getBoundingClientRect();
      var rx = (e.clientX - rect.left) / rect.width;
      var ry = (e.clientY - rect.top) / rect.height;
      var dx = (rx - 0.5) * -1.8;
      var dy = (ry - 0.5) * -1.4;
      dom["art-parallax"].style.transform = "translate3d(" + dx.toFixed(2) + "%, " + dy.toFixed(2) + "%, 0)";
      if (state.lens === "ai") {
        dom["scan-tele-coords"].textContent =
          "XY: " + (rx * 100).toFixed(1) + "% / " + (ry * 100).toFixed(1) + "%";
      }
    });

    dom["stage-frame"].addEventListener("mouseleave", function () {
      dom["art-parallax"].style.transform = "translate3d(0%, 0%, 0)";
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", function (e) {
      if (!state.started) return;
      if (e.key === "Escape") {
        closeAllModals();
        return;
      }
      if (e.key === "l" || e.key === "L" || e.key === "Tab") {
        var scene = getScene(state.currentSceneId);
        if (scene && scene.allowLens) {
          e.preventDefault();
          toggleLens();
        }
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        // Avoid hijacking focused buttons
        if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
        e.preventDefault();
        advanceDialogue();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    cacheDom();
    var data = getStoryData();
    if (data.meta) {
      if (data.meta.title && dom["meta-title"]) {
        dom["meta-title"].textContent = data.meta.title;
        document.title = data.meta.title + " · 回响计划";
      }
      if (data.meta.subtitle && dom["meta-subtitle"]) {
        dom["meta-subtitle"].textContent = data.meta.subtitle;
      }
      if (data.meta.demoVersion && dom["meta-version"]) {
        dom["meta-version"].textContent = data.meta.demoVersion;
      }
    }

    state.unlockedEndings = loadUnlockedEndings();
    state.totalClues = countTotalClues();
    updateClueBadge();
    updateSoundUI();

    if (window.FX) {
      window.FX.init(dom["fx-canvas"], dom["title-ember-canvas"], dom["brain-wave-canvas"]);
    }

    buildTitleFilmstrip();
    initDoodleCanvas();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
