/* ==========================================================================
   《致三十万年前的你》 - Visual FX, Waveform & Pure Web Audio Soundscape
   Zero-dependency plain browser script exposing window.FX
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Procedural Web Audio API Soundscape
     ------------------------------------------------------------------------ */
  var audioState = {
    ctx: null,
    masterGain: null,
    ambientGain: null,
    ambientNodes: [],
    currentAmbient: null,
    muted: false,
    unlocked: false,
    heartbeatTimer: null,
    heartbeatRateMs: 920,
    clockTimer: null,
    artilleryTimer: null,
    trenchPadTimer: null,
    motifTimer: null,
    finaleAudioEl: null,
    finaleFadeTimer: null,
    finaleSynthTimer: null,
    finaleSynthNodes: [],
    finalePlaying: false,
    lastStrokeTime: 0
  };

  function ensureAudioContext() {
    if (!audioState.ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioState.ctx = new AudioCtx();
      audioState.masterGain = audioState.ctx.createGain();
      audioState.masterGain.gain.value = audioState.muted ? 0 : 0.72;
      audioState.masterGain.connect(audioState.ctx.destination);
    }
    if (audioState.ctx.state === "suspended") {
      audioState.ctx.resume().catch(function () {});
    }
    audioState.unlocked = true;
    return audioState.ctx;
  }

  function createNoiseBuffer(ctx, seconds) {
    var length = Math.floor(ctx.sampleRate * seconds);
    var buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var lastOut = 0;
    for (var i = 0; i < length; i++) {
      var white = Math.random() * 2 - 1;
      // Soft pink/brownish noise for natural wind & hearth
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    return buffer;
  }

  function stopAmbientNodes() {
    if (audioState.clockTimer) {
      clearInterval(audioState.clockTimer);
      audioState.clockTimer = null;
    }
    if (audioState.artilleryTimer) {
      clearTimeout(audioState.artilleryTimer);
      audioState.artilleryTimer = null;
    }
    if (audioState.trenchPadTimer) {
      clearInterval(audioState.trenchPadTimer);
      audioState.trenchPadTimer = null;
    }
    if (audioState.motifTimer) {
      clearInterval(audioState.motifTimer);
      audioState.motifTimer = null;
    }
    var nodes = audioState.ambientNodes;
    audioState.ambientNodes = [];
    for (var i = 0; i < nodes.length; i++) {
      try {
        if (nodes[i].stop) nodes[i].stop();
      } catch (e) {}
      try {
        if (nodes[i].disconnect) nodes[i].disconnect();
      } catch (e) {}
    }
    if (audioState.ambientGain) {
      try {
        audioState.ambientGain.disconnect();
      } catch (e) {}
      audioState.ambientGain = null;
    }
  }

  function startAmbientBed(name) {
    audioState.currentAmbient = name;
    if (!audioState.unlocked) return;
    var ctx = ensureAudioContext();
    if (!ctx) return;

    stopAmbientNodes();
    if (!name) return;

    var ambGain = ctx.createGain();
    ambGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    ambGain.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 1.1);
    ambGain.connect(audioState.masterGain);
    audioState.ambientGain = ambGain;

    var nodes = [];
    var now = ctx.currentTime;

    if (name === "classroom") {
      // Warm sunlit major-9th soft pad + felt-piano/music-box arpeggio (Fmaj7 -> C -> Dm7 -> Bbmaj7)
      var freqs = [174.61, 220, 261.63, 329.63];
      for (var i = 0; i < freqs.length; i++) {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freqs[i], now);
        g.gain.value = 0.042 / (i * 0.4 + 1);
        osc.connect(g);
        g.connect(ambGain);
        osc.start(now);
        nodes.push(osc, g);
      }

      var classChords = [
        [349.23, 440.0, 523.25, 659.25], // Fmaj7
        [261.63, 329.63, 392.0, 523.25], // C
        [293.66, 349.23, 440.0, 523.25], // Dm7
        [233.08, 293.66, 349.23, 440.0]  // Bbmaj7
      ];
      var cBar = 0;
      var playClassArp = function () {
        if (audioState.currentAmbient !== "classroom" || !audioState.unlocked || audioState.muted) return;
        var chord = classChords[cBar % classChords.length];
        cBar++;
        for (var n = 0; n < chord.length; n++) {
          (function (freq, delayMs) {
            setTimeout(function () {
              if (audioState.currentAmbient !== "classroom") return;
              playTone(freq, freq, 1.85, "sine", 0.032);
              playTone(freq * 2, freq * 2, 0.9, "triangle", 0.008);
            }, delayMs);
          })(chord[n], n * 780);
        }
      };
      playClassArp();
      audioState.motifTimer = setInterval(playClassArp, 3800);
    } else if (name === "apocalypse") {
      // Audible tense minor drone (laptop-friendly harmonics) + ash wind + solemn low cello pulse
      var apoFreqs = [55, 110, 130.81, 164.81];
      for (var a = 0; a < apoFreqs.length; a++) {
        var drone = ctx.createOscillator();
        var droneFilter = ctx.createBiquadFilter();
        var droneGain = ctx.createGain();
        drone.type = a === 0 ? "sawtooth" : "triangle";
        drone.frequency.setValueAtTime(apoFreqs[a], now);
        droneFilter.type = "lowpass";
        droneFilter.frequency.setValueAtTime(a === 0 ? 180 : 420, now);
        droneGain.gain.value = a === 0 ? 0.14 : (0.065 / (a * 0.4 + 1));
        drone.connect(droneFilter);
        droneFilter.connect(droneGain);
        droneGain.connect(ambGain);
        drone.start(now);
        nodes.push(drone, droneFilter, droneGain);
      }

      var noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 4);
      noise.loop = true;
      var nFilter = ctx.createBiquadFilter();
      nFilter.type = "bandpass";
      nFilter.frequency.setValueAtTime(420, now);
      nFilter.Q.value = 1.2;
      var nGain = ctx.createGain();
      nGain.gain.value = 0.28;
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(ambGain);
      noise.start(now);
      nodes.push(noise, nFilter, nGain);

      var apoBass = [110.0, 87.31, 82.41, 98.0]; // A2 -> F2 -> E2 -> G2
      var apoIdx = 0;
      audioState.motifTimer = setInterval(function () {
        if (audioState.currentAmbient !== "apocalypse" || !audioState.unlocked || audioState.muted) return;
        var f = apoBass[apoIdx % apoBass.length];
        apoIdx++;
        playTone(f, f * 0.995, 2.8, "triangle", 0.045);
        playTone(f * 1.5, f * 1.495, 2.4, "sine", 0.02);
      }, 4600);
    } else if (name === "brain") {
      // Cool crystalline AI hum with subtle beating harmonics
      var bFreqs = [110, 165.4, 330.8, 660];
      for (var j = 0; j < bFreqs.length; j++) {
        var bOsc = ctx.createOscillator();
        var bGain = ctx.createGain();
        bOsc.type = j === 0 ? "triangle" : "sine";
        bOsc.frequency.setValueAtTime(bFreqs[j], now);
        bGain.gain.value = j === 0 ? 0.07 : 0.025;
        bOsc.connect(bGain);
        bGain.connect(ambGain);
        bOsc.start(now);
        nodes.push(bOsc, bGain);
      }
    } else if (name === "cave") {
      // Warm campfire rumble + soft distant winter breeze
      var hearth = ctx.createBufferSource();
      hearth.buffer = createNoiseBuffer(ctx, 4);
      hearth.loop = true;
      var hFilter = ctx.createBiquadFilter();
      hFilter.type = "lowpass";
      hFilter.frequency.setValueAtTime(320, now);
      var hGain = ctx.createGain();
      hGain.gain.value = 0.34;
      hearth.connect(hFilter);
      hFilter.connect(hGain);
      hGain.connect(ambGain);
      hearth.start(now);
      nodes.push(hearth, hFilter, hGain);

      var warmOsc = ctx.createOscillator();
      var warmGain = ctx.createGain();
      warmOsc.type = "sine";
      warmOsc.frequency.setValueAtTime(146.83, now);
      warmGain.gain.value = 0.035;
      warmOsc.connect(warmGain);
      warmGain.connect(ambGain);
      warmOsc.start(now);
      nodes.push(warmOsc, warmGain);

      // Spacious ancient pentatonic bone-flute motif (D4, F4, G4, A4, C5)
      var fluteNotes = [293.66, 349.23, 392.0, 440.0, 523.25];
      var fluteIdx = 0;
      var playBoneFlute = function () {
        if (audioState.currentAmbient !== "cave" || !audioState.unlocked || audioState.muted) return;
        var f1 = fluteNotes[fluteIdx % fluteNotes.length];
        var f2 = fluteNotes[(fluteIdx + 2) % fluteNotes.length];
        fluteIdx++;
        playTone(f1, f1 * 1.003, 1.9, "sine", 0.032);
        setTimeout(function () {
          if (audioState.currentAmbient !== "cave") return;
          playTone(f2, f2 * 0.997, 2.2, "triangle", 0.024);
        }, 1250);
      };
      setTimeout(playBoneFlute, 900);
      audioState.motifTimer = setInterval(playBoneFlute, 5400);
    } else if (name === "blizzard") {
      // Howling high-altitude snow wind with slow LFO filter sweep + haunting cello/flute drone
      var wind = ctx.createBufferSource();
      wind.buffer = createNoiseBuffer(ctx, 4);
      wind.loop = true;
      var wFilter = ctx.createBiquadFilter();
      wFilter.type = "bandpass";
      wFilter.frequency.setValueAtTime(520, now);
      wFilter.Q.value = 2.6;

      var lfo = ctx.createOscillator();
      var lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.18, now);
      lfoGain.gain.setValueAtTime(240, now);
      lfo.connect(lfoGain);
      lfoGain.connect(wFilter.frequency);
      lfo.start(now);

      var wGain = ctx.createGain();
      wGain.gain.value = 0.32;
      wind.connect(wFilter);
      wFilter.connect(wGain);
      wGain.connect(ambGain);
      wind.start(now);
      nodes.push(wind, wFilter, wGain, lfo, lfoGain);

      var blizNotes = [146.83, 220.0, 293.66, 349.23, 261.63];
      var bIdx = 0;
      audioState.motifTimer = setInterval(function () {
        if (audioState.currentAmbient !== "blizzard" || !audioState.unlocked || audioState.muted) return;
        var f = blizNotes[bIdx % blizNotes.length];
        bIdx++;
        playTone(f, f * 0.996, 2.6, "sine", 0.032);
      }, 4800);
    } else if (name === "trench") {
      // Soft rain hiss + distant muffled artillery rumble + gentle vintage harmonica dyad
      var rain = ctx.createBufferSource();
      rain.buffer = createNoiseBuffer(ctx, 4);
      rain.loop = true;
      var rFilter = ctx.createBiquadFilter();
      rFilter.type = "bandpass";
      rFilter.frequency.setValueAtTime(980, now);
      rFilter.Q.value = 0.85;
      var rGain = ctx.createGain();
      rGain.gain.value = 0.24;
      rain.connect(rFilter);
      rFilter.connect(rGain);
      rGain.connect(ambGain);
      rain.start(now);
      nodes.push(rain, rFilter, rGain);

      var rumble = ctx.createOscillator();
      var rumbleGain = ctx.createGain();
      rumble.type = "sine";
      rumble.frequency.setValueAtTime(48, now);
      rumbleGain.gain.value = 0.06;
      rumble.connect(rumbleGain);
      rumbleGain.connect(ambGain);
      rumble.start(now);
      nodes.push(rumble, rumbleGain);

      // Warm melancholic vintage chord pad (clearly audible on laptop speakers)
      var hFreqs = [146.83, 220.0, 293.66, 349.23];
      for (var k = 0; k < hFreqs.length; k++) {
        var hOsc = ctx.createOscillator();
        var hG = ctx.createGain();
        hOsc.type = k === 0 ? "triangle" : "sine";
        hOsc.frequency.setValueAtTime(hFreqs[k], now);
        hG.gain.value = k === 0 ? 0.068 : (0.052 / (k * 0.35 + 1));
        hOsc.connect(hG);
        hG.connect(ambGain);
        hOsc.start(now);
        nodes.push(hOsc, hG);
      }

      // Gentle breathing melancholic accordion/harmonica dyad swells (Dm -> Bb -> Gm -> A)
      var trenchDyads = [
        [293.66, 349.23], // Dm
        [233.08, 293.66], // Bb
        [196.00, 233.08], // Gm
        [220.00, 277.18]  // A
      ];
      var tnIdx = 0;
      audioState.trenchPadTimer = setInterval(function () {
        if (audioState.currentAmbient !== "trench" || !audioState.unlocked || audioState.muted) return;
        var dyad = trenchDyads[tnIdx % trenchDyads.length];
        tnIdx++;
        playTone(dyad[0], dyad[0] * 0.998, 2.5, "triangle", 0.032);
        playTone(dyad[1], dyad[1] * 1.002, 2.4, "sine", 0.028);
      }, 4800);

      // Randomized distant Western Front artillery shelling every 4.5-8.5s
      var scheduleShell = function (delayMs) {
        audioState.artilleryTimer = setTimeout(function () {
          if (audioState.currentAmbient !== "trench") return;
          playDistantArtilleryBoom(false);
          scheduleShell(4500 + Math.random() * 4000);
        }, delayMs);
      };
      scheduleShell(2200 + Math.random() * 1800);
    } else if (name === "apartment") {
      // Cozy warm lo-fi chord hum + gentle vintage wall-clock tick-tock
      var aFreqs = [174.61, 220.0, 261.63];
      for (var m = 0; m < aFreqs.length; m++) {
        var aOsc = ctx.createOscillator();
        var aG = ctx.createGain();
        aOsc.type = "sine";
        aOsc.frequency.setValueAtTime(aFreqs[m], now);
        aG.gain.value = 0.028 / (m * 0.35 + 1);
        aOsc.connect(aG);
        aG.connect(ambGain);
        aOsc.start(now);
        nodes.push(aOsc, aG);
      }
      var tickOdd = false;
      audioState.clockTimer = setInterval(function () {
        if (!audioState.unlocked || audioState.muted) return;
        tickOdd = !tickOdd;
        playTone(tickOdd ? 920 : 740, tickOdd ? 860 : 680, 0.022, "triangle", 0.018);
      }, 1000);

      // Warm, playful Ghibli/Lo-fi electric piano chord cycle (Cmaj7 -> Am7 -> Fmaj7 -> G6)
      var aptChords = [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 329.63]  // G6
      ];
      var aptIdx = 0;
      var playAptChord = function () {
        if (audioState.currentAmbient !== "apartment" || !audioState.unlocked || audioState.muted) return;
        var ch = aptChords[aptIdx % aptChords.length];
        aptIdx++;
        for (var p = 0; p < ch.length; p++) {
          (function (freq, delay) {
            setTimeout(function () {
              if (audioState.currentAmbient !== "apartment") return;
              playTone(freq, freq, 1.9, "sine", 0.03);
              if (p === 3) playTone(freq * 2, freq * 2, 0.75, "triangle", 0.009);
            }, delay);
          })(ch[p], p * 140);
        }
      };
      setTimeout(playAptChord, 400);
      audioState.motifTimer = setInterval(playAptChord, 3600);
    }

    audioState.ambientNodes = nodes;
  }

  function playTone(freq, endFreq, duration, type, volume) {
    if (!audioState.unlocked || audioState.muted) return;
    var ctx = ensureAudioContext();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioState.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  var trenchFlash = {
    alpha: 0,
    x: 0.5,
    y: 0.24
  };

  function triggerHorizonFlash(intensity) {
    trenchFlash.alpha = Math.min(0.45, intensity || (0.24 + Math.random() * 0.14));
    trenchFlash.x = 0.16 + Math.random() * 0.68;
    trenchFlash.y = 0.18 + Math.random() * 0.18;
  }

  function playDistantArtilleryBoom(isCloseExplosion) {
    triggerHorizonFlash(isCloseExplosion ? 0.44 : (0.22 + Math.random() * 0.14));
    if (!audioState.unlocked || audioState.muted) return;
    var ctx = ensureAudioContext();
    if (!ctx) return;

    var doImpact = function () {
      if (!audioState.unlocked || audioState.muted) return;
      var t0 = ctx.currentTime;
      var dur = isCloseExplosion ? 2.1 : 1.75;

      // Deep muffled low-pass noise thud
      var src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(ctx, dur);
      var lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(isCloseExplosion ? 210 : 145, t0);
      lp.frequency.exponentialRampToValueAtTime(52, t0 + dur);
      var nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, t0);
      nGain.gain.linearRampToValueAtTime(isCloseExplosion ? 0.3 : 0.19, t0 + 0.05);
      nGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(lp);
      lp.connect(nGain);
      nGain.connect(audioState.masterGain);
      src.start(t0);
      src.stop(t0 + dur + 0.05);

      // Sub-bass rolling rumble (55Hz -> 24Hz)
      var sub = ctx.createOscillator();
      var subGain = ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(isCloseExplosion ? 64 : 55, t0);
      sub.frequency.exponentialRampToValueAtTime(24, t0 + dur);
      subGain.gain.setValueAtTime(0.0001, t0);
      subGain.gain.linearRampToValueAtTime(isCloseExplosion ? 0.24 : 0.15, t0 + 0.06);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      sub.connect(subGain);
      subGain.connect(audioState.masterGain);
      sub.start(t0);
      sub.stop(t0 + dur + 0.05);
    };

    if (isCloseExplosion) {
      doImpact();
    } else {
      // Optional ultra-soft distant descending shell whistle before impact
      if (Math.random() < 0.45) {
        playTone(480, 230, 0.34, "sine", 0.012);
        setTimeout(doImpact, 290);
      } else {
        doImpact();
      }
    }
  }

  function playHeartbeatPulse() {
    if (!audioState.unlocked || audioState.muted) return;
    // Lub-dub double thump
    playTone(72, 42, 0.14, "sine", 0.22);
    setTimeout(function () {
      playTone(62, 36, 0.18, "sine", 0.16);
    }, 170);
  }

  function stopFinaleSynth() {
    if (audioState.finaleSynthTimer) {
      clearTimeout(audioState.finaleSynthTimer);
      audioState.finaleSynthTimer = null;
    }
    var nodes = audioState.finaleSynthNodes;
    audioState.finaleSynthNodes = [];
    for (var i = 0; i < nodes.length; i++) {
      try { if (nodes[i].stop) nodes[i].stop(); } catch (e) {}
      try { if (nodes[i].disconnect) nodes[i].disconnect(); } catch (e) {}
    }
  }

  function startProceduralFinaleSwell() {
    if (!audioState.finalePlaying) return;
    var ctx = ensureAudioContext();
    if (!ctx) return;
    stopFinaleSynth();

    // Bittersweet D-minor -> Bb-major -> F-major -> C-major slow cinematic progression
    var chords = [
      { pad: [146.83, 220.0, 293.66, 349.23], melody: [587.33, 659.25, 698.46, 523.25] }, // Dm
      { pad: [116.54, 233.08, 293.66, 349.23], melody: [587.33, 523.25, 466.16, 440.0] }, // Bb
      { pad: [174.61, 220.0, 261.63, 349.23], melody: [440.0, 523.25, 698.46, 659.25] },  // F
      { pad: [130.81, 196.0, 261.63, 329.63], melody: [523.25, 587.33, 659.25, 440.0] }   // C
    ];
    var stepIndex = 0;

    function playBar() {
      if (!audioState.finalePlaying) return;
      var c = chords[stepIndex % chords.length];
      stepIndex++;
      var now = ctx.currentTime;
      var barSec = 4.0;

      // Warm string pad swell
      for (var i = 0; i < c.pad.length; i++) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(c.pad[i], now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(i === 0 ? 0.065 : 0.036, now + 1.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + barSec + 0.5);
        osc.connect(gain);
        gain.connect(audioState.masterGain);
        osc.start(now);
        osc.stop(now + barSec + 0.6);
        audioState.finaleSynthNodes.push(osc, gain);
      }

      // Delicate slow piano-like arpeggio notes
      for (var m = 0; m < c.melody.length; m++) {
        (function (freq, offsetSec) {
          var t0 = now + offsetSec;
          var pOsc = ctx.createOscillator();
          var pGain = ctx.createGain();
          pOsc.type = "sine";
          pOsc.frequency.setValueAtTime(freq, t0);
          pGain.gain.setValueAtTime(0.0001, t0);
          pGain.gain.linearRampToValueAtTime(0.055, t0 + 0.04);
          pGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.85);
          pOsc.connect(pGain);
          pGain.connect(audioState.masterGain);
          pOsc.start(t0);
          pOsc.stop(t0 + 1.9);
          audioState.finaleSynthNodes.push(pOsc, pGain);
        })(c.melody[m], m * 0.95);
      }

      // Keep node array bounded
      if (audioState.finaleSynthNodes.length > 64) {
        audioState.finaleSynthNodes = audioState.finaleSynthNodes.slice(-32);
      }

      audioState.finaleSynthTimer = setTimeout(playBar, barSec * 1000);
    }

    playBar();
  }

  function stopFinaleTrack() {
    audioState.finalePlaying = false;
    if (audioState.finaleFadeTimer) {
      clearInterval(audioState.finaleFadeTimer);
      audioState.finaleFadeTimer = null;
    }
    if (audioState.finaleAudioEl) {
      try {
        audioState.finaleAudioEl.pause();
        audioState.finaleAudioEl.currentTime = 0;
        audioState.finaleAudioEl.volume = 0;
      } catch (e) {}
      audioState.finaleAudioEl = null;
    }
    stopFinaleSynth();
  }

  function playFinaleTrack() {
    if (audioState.finalePlaying) return;
    stopAmbientNodes();
    audioState.currentAmbient = null;
    stopFinaleTrack();
    audioState.finalePlaying = true;

    var fallbackTriggered = false;
    var triggerFallback = function () {
      if (fallbackTriggered || !audioState.finalePlaying) return;
      fallbackTriggered = true;
      if (audioState.finaleFadeTimer) {
        clearInterval(audioState.finaleFadeTimer);
        audioState.finaleFadeTimer = null;
      }
      audioState.finaleAudioEl = null;
      startProceduralFinaleSwell();
    };

    try {
      var el = new Audio("assets/audio/call_of_silence.mp3");
      el.loop = true;
      el.volume = 0;
      el.muted = audioState.muted;
      audioState.finaleAudioEl = el;

      el.addEventListener("error", triggerFallback);

      var playPromise = el.play();
      var startFade = function () {
        if (!audioState.finalePlaying || audioState.finaleAudioEl !== el) return;
        var targetVol = 0.85;
        var startMs = Date.now();
        var fadeMs = 1800;
        audioState.finaleFadeTimer = setInterval(function () {
          if (!audioState.finalePlaying || audioState.finaleAudioEl !== el) {
            clearInterval(audioState.finaleFadeTimer);
            audioState.finaleFadeTimer = null;
            return;
          }
          var p = Math.min(1, (Date.now() - startMs) / fadeMs);
          el.volume = targetVol * p;
          if (p >= 1) {
            clearInterval(audioState.finaleFadeTimer);
            audioState.finaleFadeTimer = null;
          }
        }, 40);
      };

      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(startFade).catch(triggerFallback);
      } else {
        startFade();
      }
    } catch (e) {
      triggerFallback();
    }
  }

  var audioAPI = {
    unlock: function () {
      ensureAudioContext();
      if (audioState.currentAmbient && audioState.ambientNodes.length === 0) {
        startAmbientBed(audioState.currentAmbient);
      }
    },
    isMuted: function () {
      return audioState.muted;
    },
    setMuted: function (muted) {
      audioState.muted = !!muted;
      if (audioState.masterGain && audioState.ctx) {
        audioState.masterGain.gain.setTargetAtTime(
          audioState.muted ? 0 : 0.72,
          audioState.ctx.currentTime,
          0.05
        );
      }
      if (audioState.finaleAudioEl) {
        audioState.finaleAudioEl.muted = audioState.muted;
      }
      return audioState.muted;
    },
    toggleMute: function () {
      return this.setMuted(!audioState.muted);
    },
    setAmbient: function (name) {
      if (name === "finale_bgm") {
        playFinaleTrack();
        return;
      }
      stopFinaleTrack();
      if (audioState.unlocked) {
        ensureAudioContext();
      }
      if (name === audioState.currentAmbient && audioState.ambientNodes.length > 0) return;
      startAmbientBed(name);
    },
    playFinaleTrack: playFinaleTrack,
    stopFinaleTrack: stopFinaleTrack,
    playExplosionImpact: function () {
      playDistantArtilleryBoom(true);
    },
    playHarmonicaTune: function () {
      if (!audioState.unlocked || audioState.muted) return;
      var ctx = ensureAudioContext();
      if (!ctx) return;

      // Fragile, wistful 7-note solo rusty harmonica phrase (note 4 intentionally slightly flat/off-key!)
      var phrase = [
        { f: 293.66, t: 0.00, d: 0.65 }, // D4
        { f: 369.99, t: 0.62, d: 0.62 }, // F#4
        { f: 440.00, t: 1.22, d: 0.85 }, // A4
        { f: 385.50, t: 2.08, d: 0.58 }, // G4 slightly flat (rusty reed charm)
        { f: 369.99, t: 2.66, d: 0.62 }, // F#4
        { f: 329.63, t: 3.28, d: 0.68 }, // E4
        { f: 293.66, t: 3.96, d: 1.45 }  // D4 warm resolve
      ];

      var baseTime = ctx.currentTime + 0.04;
      for (var i = 0; i < phrase.length; i++) {
        var note = phrase[i];
        var t0 = baseTime + note.t;
        var dur = note.d;

        // Warm breathy reed timbre: triangle + gentle sawtooth through lowpass/bandpass
        var osc1 = ctx.createOscillator();
        var osc2 = ctx.createOscillator();
        var lfo = ctx.createOscillator();
        var lfoGain = ctx.createGain();
        var filter = ctx.createBiquadFilter();
        var gain1 = ctx.createGain();
        var gain2 = ctx.createGain();
        var env = ctx.createGain();

        osc1.type = "triangle";
        osc2.type = "sawtooth";
        osc1.frequency.setValueAtTime(note.f, t0);
        osc2.frequency.setValueAtTime(note.f * 1.003, t0); // subtle rusty reed beating

        // Gentle breath vibrato
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(5.1, t0);
        lfoGain.gain.setValueAtTime(3.6, t0);
        lfo.connect(lfoGain);
        lfoGain.connect(osc1.frequency);
        lfoGain.connect(osc2.frequency);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1180, t0);
        filter.Q.value = 1.5;

        gain1.gain.value = 0.78;
        gain2.gain.value = 0.22;

        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(0.085, t0 + 0.11);
        env.gain.setValueAtTime(0.075, t0 + Math.max(0.14, dur - 0.22));
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc1.connect(gain1);
        osc2.connect(gain2);
        gain1.connect(filter);
        gain2.connect(filter);
        filter.connect(env);
        env.connect(audioState.masterGain);

        osc1.start(t0);
        osc2.start(t0);
        lfo.start(t0);
        osc1.stop(t0 + dur + 0.04);
        osc2.stop(t0 + dur + 0.04);
        lfo.stop(t0 + dur + 0.04);
      }
    },
    playClick: function () {
      playTone(580, 740, 0.09, "sine", 0.06);
    },
    playPanelReveal: function () {
      playTone(320, 520, 0.14, "triangle", 0.055);
      setTimeout(function () {
        playTone(640, 720, 0.1, "sine", 0.038);
      }, 45);
    },
    playTypeTick: function (role) {
      if (role === "brain") {
        playTone(920, 880, 0.025, "square", 0.012);
      } else {
        playTone(440 + Math.random() * 60, 410, 0.024, "sine", 0.012);
      }
    },
    playLensToggle: function (toAi) {
      if (toAi) {
        playTone(280, 860, 0.24, "sawtooth", 0.055);
        setTimeout(function () {
          playTone(1120, 980, 0.12, "sine", 0.045);
        }, 90);
      } else {
        playTone(760, 310, 0.22, "triangle", 0.06);
      }
    },
    playClueCaptured: function () {
      playTone(523.25, 523.25, 0.22, "triangle", 0.11);
      setTimeout(function () { playTone(659.25, 659.25, 0.24, "triangle", 0.11); }, 95);
      setTimeout(function () { playTone(1046.5, 1046.5, 0.42, "sine", 0.12); }, 190);
    },
    playParchmentTear: function () {
      // Intentionally silent per user preference (visual parchment_tear transition preserved)
    },
    playGlitch: function () {
      playTone(160, 980, 0.08, "sawtooth", 0.065);
      setTimeout(function () { playTone(720, 120, 0.1, "square", 0.05); }, 70);
    },
    playDnaDecode: function () {
      // Shimmering crystalline base-pair decode chime
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        (function (freq, idx) {
          setTimeout(function () {
            playTone(freq, freq * 1.01, 0.32, "sine", 0.065);
          }, idx * 85);
        })(notes[i], i);
      }
    },
    playDnaDive: function () {
      if (!audioState.unlocked || audioState.muted) return;
      var ctx = ensureAudioContext();
      if (!ctx) return;
      var now = ctx.currentTime;

      // 1. Shimmering ascending harmonic arpeggio
      var arp = [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      for (var i = 0; i < arp.length; i++) {
        (function (freq, idx) {
          setTimeout(function () {
            playTone(freq, freq * 1.03, 0.36, "triangle", 0.055);
          }, idx * 95);
        })(arp[i], i);
      }

      // 2. Deep sub-bass temporal dive whoosh
      var sub = ctx.createOscillator();
      var subGain = ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(140, now);
      sub.frequency.exponentialRampToValueAtTime(36, now + 1.05);
      subGain.gain.setValueAtTime(0.001, now);
      subGain.gain.linearRampToValueAtTime(0.24, now + 0.35);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
      sub.connect(subGain);
      subGain.connect(audioState.masterGain);
      sub.start(now);
      sub.stop(now + 1.5);

      // 3. Filtered warp tunnel noise sweep
      var src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(ctx, 1.6);
      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 1.8;
      filter.frequency.setValueAtTime(220, now);
      filter.frequency.exponentialRampToValueAtTime(2200, now + 0.85);
      filter.frequency.exponentialRampToValueAtTime(180, now + 1.55);
      var nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.22, now + 0.72);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(audioState.masterGain);
      src.start(now);
      src.stop(now + 1.58);
    },
    playDoodleStroke: function () {
      var nowMs = Date.now();
      if (nowMs - audioState.lastStrokeTime < 75) return;
      audioState.lastStrokeTime = nowMs;
      playTone(210 + Math.random() * 90, 170, 0.045, "triangle", 0.025);
    },
    playThousandLayers: function () {
      if (!audioState.unlocked || audioState.muted) return;
      // Brief glitch stutter into soaring crystalline chord
      playTone(180, 920, 0.08, "sawtooth", 0.06);
      var chord = [261.63, 329.63, 392.0, 523.25, 659.25, 1046.5];
      for (var i = 0; i < chord.length; i++) {
        (function (freq, idx) {
          setTimeout(function () {
            playTone(freq, freq * 1.005, 1.35, "sine", 0.055);
          }, 110 + idx * 95);
        })(chord[i], i);
      }
    },
    startHeartbeat: function () {
      this.stopHeartbeat();
      audioState.heartbeatRateMs = 940;
      var tick = function () {
        playHeartbeatPulse();
        // Gradually accelerate tension down to 620ms
        audioState.heartbeatRateMs = Math.max(620, audioState.heartbeatRateMs - 22);
        audioState.heartbeatTimer = setTimeout(tick, audioState.heartbeatRateMs);
      };
      tick();
    },
    stopHeartbeat: function () {
      if (audioState.heartbeatTimer) {
        clearTimeout(audioState.heartbeatTimer);
        audioState.heartbeatTimer = null;
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. Stage Particle Engine (5 Presets)
     ------------------------------------------------------------------------ */
  var stageCanvas = null;
  var stageCtx = null;
  var particles = [];
  var currentPreset = "sunlight_dust";

  function spawnParticle(preset, w, h, randomPos) {
    var p = {
      x: Math.random() * w,
      y: randomPos ? Math.random() * h : h + 10,
      vx: 0,
      vy: 0,
      size: 2,
      alpha: 0.5,
      phase: Math.random() * Math.PI * 2,
      color: "#f6d598",
      kind: "dot",
      len: 10
    };

    if (preset === "sunlight_dust") {
      p.y = Math.random() * h;
      p.vx = 0.14 + Math.random() * 0.25;
      p.vy = -0.1 + Math.random() * 0.2;
      p.size = 1.2 + Math.random() * 2.4;
      p.alpha = 0.18 + Math.random() * 0.42;
      p.color = "#ffe6b3";
    } else if (preset === "ash_sparks") {
      p.y = randomPos ? Math.random() * h : h + 12;
      p.vx = -0.5 + Math.random() * 1.1;
      p.vy = -(0.6 + Math.random() * 1.6);
      p.size = 1.4 + Math.random() * 2.8;
      p.alpha = 0.35 + Math.random() * 0.55;
      p.color = Math.random() > 0.38 ? "#ff7a3b" : "#9c948c";
    } else if (preset === "data_stream") {
      p.y = randomPos ? Math.random() * h : -20;
      p.vx = 0;
      p.vy = 1.4 + Math.random() * 2.6;
      p.size = 1.2 + Math.random() * 1.4;
      p.len = 14 + Math.random() * 32;
      p.alpha = 0.18 + Math.random() * 0.45;
      p.color = Math.random() > 0.18 ? "#3ee7ff" : "#ff4b6e";
      p.kind = "line";
    } else if (preset === "snow_embers") {
      var isEmber = Math.random() < 0.42;
      p.y = randomPos ? Math.random() * h : (isEmber ? h + 10 : -10);
      p.vx = isEmber ? (-0.3 + Math.random() * 0.6) : (-0.7 - Math.random() * 0.8);
      p.vy = isEmber ? -(0.5 + Math.random() * 1.2) : (0.6 + Math.random() * 1.1);
      p.size = isEmber ? (1.5 + Math.random() * 2.2) : (1.6 + Math.random() * 2.6);
      p.alpha = 0.35 + Math.random() * 0.52;
      p.color = isEmber ? "#ff9d47" : "#e8f4ff";
    } else if (preset === "blizzard_fire") {
      var isSpark = Math.random() < 0.32;
      p.y = randomPos ? Math.random() * h : (isSpark ? h + 8 : -10);
      p.vx = isSpark ? (-0.8 + Math.random() * 1.6) : (-3.4 - Math.random() * 2.8);
      p.vy = isSpark ? -(1.2 + Math.random() * 2.1) : (1.6 + Math.random() * 2.2);
      p.size = isSpark ? (1.6 + Math.random() * 2.4) : (1.8 + Math.random() * 2.2);
      p.alpha = 0.35 + Math.random() * 0.55;
      p.color = isSpark ? "#ff6830" : "#dff2ff";
      p.kind = isSpark ? "dot" : "streak";
    } else if (preset === "trench_rain") {
      var roll = Math.random();
      var isLampGlow = roll < 0.13;
      var isWarAsh = !isLampGlow && roll < 0.25;
      p.y = randomPos ? Math.random() * h : (isLampGlow || isWarAsh ? h + 10 : -14);
      p.vx = isLampGlow ? (-0.18 + Math.random() * 0.36)
        : isWarAsh ? (-0.55 + Math.random() * 0.9)
        : (-1.6 - Math.random() * 1.1);
      p.vy = isLampGlow ? -(0.22 + Math.random() * 0.45)
        : isWarAsh ? -(0.35 + Math.random() * 0.75)
        : (5.8 + Math.random() * 3.8);
      p.size = isLampGlow ? (2.2 + Math.random() * 2.6)
        : isWarAsh ? (1.4 + Math.random() * 2.0)
        : (1.0 + Math.random() * 0.9);
      p.alpha = isLampGlow ? (0.28 + Math.random() * 0.38)
        : isWarAsh ? (0.26 + Math.random() * 0.36)
        : (0.24 + Math.random() * 0.34);
      p.color = isLampGlow ? "#f7b25a"
        : isWarAsh ? (Math.random() > 0.45 ? "#ff8744" : "#9c948c")
        : "#c2d8e8";
      p.kind = (isLampGlow || isWarAsh) ? "dot" : "streak";
    } else if (preset === "apartment_warm") {
      var isRedHint = Math.random() < 0.14;
      p.y = Math.random() * h;
      p.vx = -0.14 + Math.random() * 0.28;
      p.vy = -0.16 + Math.random() * 0.24;
      p.size = isRedHint ? (2.0 + Math.random() * 2.4) : (1.3 + Math.random() * 2.3);
      p.alpha = isRedHint ? (0.18 + Math.random() * 0.26) : (0.22 + Math.random() * 0.42);
      p.color = isRedHint ? "#ff5a6e" : "#ffe0a8";
    } else if (preset === "teardrop_cosmos" || preset === "thousand_layers") {
      var isDrop = Math.random() < 0.3;
      p.x = isDrop ? (w * 0.38 + Math.random() * w * 0.24) : Math.random() * w;
      p.y = randomPos ? Math.random() * h : (isDrop ? -12 : h + 12);
      p.vx = (w * 0.5 - p.x) * 0.0012;
      p.vy = isDrop ? (0.9 + Math.random() * 1.4) : -(0.25 + Math.random() * 0.65);
      p.size = isDrop ? (1.8 + Math.random() * 2.4) : (1.2 + Math.random() * 2.2);
      p.alpha = 0.32 + Math.random() * 0.58;
      p.color = isDrop ? "#fff0c4" : (Math.random() > 0.35 ? "#f5c26b" : "#56ebff");
    }
    return p;
  }

  function rebuildParticles(preset) {
    currentPreset = preset || "sunlight_dust";
    if (!stageCanvas) return;
    var w = stageCanvas.width || 960;
    var h = stageCanvas.height || 540;
    var count = currentPreset === "blizzard_fire" || currentPreset === "trench_rain" ? 95 : currentPreset === "data_stream" ? 65 : 58;
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push(spawnParticle(currentPreset, w, h, true));
    }
  }

  function drawStageParticles(time) {
    if (!stageCanvas || !stageCtx) return;
    var w = stageCanvas.width;
    var h = stageCanvas.height;
    stageCtx.clearRect(0, 0, w, h);

    // Distant orange-amber artillery horizon flash in trench_rain
    if (currentPreset === "trench_rain" && trenchFlash.alpha > 0.005) {
      stageCtx.save();
      var fx = trenchFlash.x * w;
      var fy = trenchFlash.y * h;
      var fg = stageCtx.createRadialGradient(fx, fy, 8, fx, fy, w * 0.46);
      fg.addColorStop(0, "rgba(255, 178, 92, " + trenchFlash.alpha.toFixed(3) + ")");
      fg.addColorStop(0.45, "rgba(220, 96, 44, " + (trenchFlash.alpha * 0.45).toFixed(3) + ")");
      fg.addColorStop(1, "rgba(220, 96, 44, 0)");
      stageCtx.fillStyle = fg;
      stageCtx.fillRect(0, 0, w, h);
      stageCtx.restore();
      trenchFlash.alpha *= 0.91;
    }

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx + Math.sin(time * 0.0014 + p.phase) * 0.28;
      p.y += p.vy;

      if (p.x < -30) p.x = w + 20;
      if (p.x > w + 30) p.x = -20;
      if (p.y < -40 && p.vy < 0) {
        particles[i] = spawnParticle(currentPreset, w, h, false);
        continue;
      }
      if (p.y > h + 40 && p.vy > 0) {
        particles[i] = spawnParticle(currentPreset, w, h, false);
        continue;
      }

      var twinkle = 0.65 + 0.35 * Math.sin(time * 0.003 + p.phase);
      stageCtx.save();
      stageCtx.globalAlpha = Math.max(0.05, Math.min(1, p.alpha * twinkle));
      stageCtx.fillStyle = p.color;
      stageCtx.strokeStyle = p.color;

      if (p.kind === "line") {
        stageCtx.lineWidth = p.size;
        stageCtx.beginPath();
        stageCtx.moveTo(p.x, p.y);
        stageCtx.lineTo(p.x, p.y - p.len);
        stageCtx.stroke();
      } else if (p.kind === "streak") {
        stageCtx.lineWidth = p.size * 0.7;
        stageCtx.beginPath();
        stageCtx.moveTo(p.x, p.y);
        stageCtx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2);
        stageCtx.stroke();
      } else {
        stageCtx.beginPath();
        stageCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        stageCtx.fill();
      }
      stageCtx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     3. Title Screen Floating Embers
     ------------------------------------------------------------------------ */
  var titleCanvas = null;
  var titleCtx = null;
  var titleEmbers = [];
  var titleActive = true;

  function initTitleEmbers() {
    if (!titleCanvas) return;
    var w = (titleCanvas.width = window.innerWidth);
    var h = (titleCanvas.height = window.innerHeight);
    titleEmbers = [];
    for (var i = 0; i < 64; i++) {
      titleEmbers.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: -0.25 + Math.random() * 0.5,
        vy: -(0.35 + Math.random() * 0.95),
        r: 1.1 + Math.random() * 2.6,
        alpha: 0.2 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.2
      });
    }
  }

  function drawTitleEmbers(time) {
    if (!titleActive || !titleCanvas || !titleCtx) return;
    var w = titleCanvas.width;
    var h = titleCanvas.height;
    titleCtx.clearRect(0, 0, w, h);

    for (var i = 0; i < titleEmbers.length; i++) {
      var e = titleEmbers[i];
      e.x += e.vx + Math.sin(time * 0.001 + e.phase) * 0.3;
      e.y += e.vy;
      if (e.y < -16) {
        e.y = h + 16;
        e.x = Math.random() * w;
      }
      var glow = 0.6 + 0.4 * Math.sin(time * 0.003 + e.phase);
      titleCtx.save();
      titleCtx.globalAlpha = e.alpha * glow;
      titleCtx.fillStyle = e.warm ? "#f5ae5c" : "#56e4ff";
      titleCtx.shadowBlur = 10;
      titleCtx.shadowColor = e.warm ? "#f59d42" : "#3ee7ff";
      titleCtx.beginPath();
      titleCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      titleCtx.fill();
      titleCtx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     4. Live Ultimate Brain Waveform Canvas
     ------------------------------------------------------------------------ */
  var waveCanvas = null;
  var waveCtx = null;
  var waveState = {
    currentTemp: 0.2,
    targetTemp: 0.2,
    pulse: 0
  };

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function drawBrainWaveform(time) {
    if (!waveCanvas || !waveCtx) return;
    var w = waveCanvas.width;
    var h = waveCanvas.height;
    waveCtx.clearRect(0, 0, w, h);

    // Smoothly approach target brainTemp
    waveState.currentTemp += (waveState.targetTemp - waveState.currentTemp) * 0.04;
    waveState.pulse *= 0.93;

    var t = Math.max(0, Math.min(1, waveState.currentTemp));
    // Interpolate cold cyan (#3ee7ff) -> warm gold (#f7c26b)
    var r = Math.round(lerp(62, 247, t));
    var g = Math.round(lerp(231, 194, t));
    var b = Math.round(lerp(255, 107, t));
    var strokeColor = "rgb(" + r + "," + g + "," + b + ")";

    // Subtle center baseline
    waveCtx.strokeStyle = "rgba(255,255,255,0.12)";
    waveCtx.lineWidth = 1;
    waveCtx.beginPath();
    waveCtx.moveTo(0, h / 2);
    waveCtx.lineTo(w, h / 2);
    waveCtx.stroke();

    // Main oscillating empathy waveform
    var midY = h / 2;
    var baseAmp = lerp(4.5, 12.5, t) + waveState.pulse * 11;
    var freq = lerp(0.085, 0.045, t);
    var speed = time * (0.0045 + t * 0.002);

    waveCtx.save();
    waveCtx.strokeStyle = strokeColor;
    waveCtx.lineWidth = 2;
    waveCtx.shadowBlur = 8 + t * 8;
    waveCtx.shadowColor = strokeColor;
    waveCtx.beginPath();

    for (var x = 0; x <= w; x += 2) {
      var norm = x / w;
      var env = Math.sin(norm * Math.PI); // Taper at edges
      var coldJagged = (1 - t) * Math.sin(x * 0.28 + speed * 2.1) * 2.2;
      var warmHarmonic = Math.sin(x * freq - speed) * baseAmp;
      var spike = waveState.pulse * Math.sin(x * 0.16 - speed * 2.4) * 7;
      var y = midY + (warmHarmonic + coldJagged + spike) * env;
      if (x === 0) waveCtx.moveTo(x, y);
      else waveCtx.lineTo(x, y);
    }
    waveCtx.stroke();
    waveCtx.restore();
  }

  /* ------------------------------------------------------------------------
     5. DNA Decode Pulse & Fullscreen 3D DNA Double-Helix Dive VFX
     ------------------------------------------------------------------------ */
  var dnaDecodeRaf = null;
  var dnaDiveRaf = null;

  function stopDnaDecode(overlayEl) {
    if (dnaDecodeRaf) {
      window.cancelAnimationFrame(dnaDecodeRaf);
      dnaDecodeRaf = null;
    }
    if (overlayEl) {
      overlayEl.classList.remove("active");
      overlayEl.classList.add("hidden");
    }
  }

  function triggerDnaDecode(overlayEl, canvasEl) {
    if (!overlayEl || !canvasEl) return;
    stopDnaDecode(overlayEl);

    var parent = overlayEl.parentElement;
    var rect = parent ? parent.getBoundingClientRect() : { width: 960, height: 540 };
    canvasEl.width = Math.max(320, Math.round(rect.width));
    canvasEl.height = Math.max(180, Math.round(rect.height));

    var ctx = canvasEl.getContext("2d");
    overlayEl.classList.remove("hidden");
    // Trigger CSS fade-in on next frame
    window.requestAnimationFrame(function () {
      overlayEl.classList.add("active");
    });

    var startTime = performance.now();
    var duration = 3200;
    var pairs = ["A-T", "G-C", "T-A", "C-G"];

    function frame(now) {
      var elapsed = now - startTime;
      var p = Math.min(1, elapsed / duration);
      var w = canvasEl.width;
      var h = canvasEl.height;
      ctx.clearRect(0, 0, w, h);

      // Horizontal holographic double helix ribbon across upper-middle band
      var cy = h * 0.42;
      var amp = h * 0.095;
      var alpha = p < 0.15 ? p / 0.15 : p > 0.82 ? (1 - p) / 0.18 : 1;

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha * 0.78);

      // Scanning vertical beam
      var scanX = (elapsed * 0.42) % (w + 160) - 80;
      var beam = ctx.createLinearGradient(scanX - 70, 0, scanX + 70, 0);
      beam.addColorStop(0, "rgba(62, 231, 255, 0)");
      beam.addColorStop(0.5, "rgba(62, 231, 255, 0.24)");
      beam.addColorStop(1, "rgba(62, 231, 255, 0)");
      ctx.fillStyle = beam;
      ctx.fillRect(scanX - 70, 0, 140, h);

      var steps = 34;
      for (var i = 0; i <= steps; i++) {
        var frac = i / steps;
        var x = w * 0.08 + frac * w * 0.84;
        var theta = frac * Math.PI * 4.5 - elapsed * 0.0042;
        var y1 = cy + Math.sin(theta) * amp;
        var y2 = cy - Math.sin(theta) * amp;
        var depth = (Math.cos(theta) + 1) * 0.5;

        // Base-pair rung
        ctx.strokeStyle = i % 2 === 0 ? "rgba(62, 231, 255, 0.45)" : "rgba(242, 190, 114, 0.48)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.stroke();

        // Strand A (Cyan)
        ctx.fillStyle = "#3ee7ff";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#3ee7ff";
        ctx.beginPath();
        ctx.arc(x, y1, 2.2 + depth * 2.6, 0, Math.PI * 2);
        ctx.fill();

        // Strand B (Warm Gold)
        ctx.fillStyle = "#f4be6a";
        ctx.shadowColor = "#f4be6a";
        ctx.beginPath();
        ctx.arc(x, y2, 2.2 + (1 - depth) * 2.6, 0, Math.PI * 2);
        ctx.fill();

        // Occasional ATCG label
        if (i % 5 === 0) {
          ctx.shadowBlur = 0;
          ctx.fillStyle = "rgba(214, 251, 255, 0.72)";
          ctx.font = "600 11px monospace";
          ctx.fillText(pairs[i % pairs.length], x - 10, Math.min(y1, y2) - 10);
        }
      }
      ctx.restore();

      if (p < 1) {
        dnaDecodeRaf = window.requestAnimationFrame(frame);
      } else {
        stopDnaDecode(overlayEl);
      }
    }

    dnaDecodeRaf = window.requestAnimationFrame(frame);
  }

  function playDnaDive(canvasEl, hudEl, yearEl, midCallback, doneCallback, targetYearLabel) {
    if (dnaDiveRaf) {
      window.cancelAnimationFrame(dnaDiveRaf);
      dnaDiveRaf = null;
    }
    if (!canvasEl) {
      if (midCallback) midCallback();
      if (doneCallback) doneCallback();
      return;
    }

    var parent = canvasEl.parentElement;
    var rect = parent ? parent.getBoundingClientRect() : { width: 960, height: 540 };
    canvasEl.width = Math.max(320, Math.round(rect.width));
    canvasEl.height = Math.max(180, Math.round(rect.height));
    var ctx = canvasEl.getContext("2d");

    var duration = 1650;
    var midFired = false;
    var startTime = performance.now();
    var bases = ["A", "T", "C", "G"];

    // Pre-generate radial warp stars
    var warpStars = [];
    for (var s = 0; s < 72; s++) {
      warpStars.push({
        angle: Math.random() * Math.PI * 2,
        dist: 0.08 + Math.random() * 0.85,
        speed: 0.6 + Math.random() * 1.4,
        warm: Math.random() > 0.45
      });
    }

    if (hudEl) hudEl.style.opacity = "1";

    function frame(now) {
      var elapsed = now - startTime;
      var t = Math.min(1, elapsed / duration);
      var w = canvasEl.width;
      var h = canvasEl.height;
      var cx = w * 0.5;
      var cy = h * 0.5;
      ctx.clearRect(0, 0, w, h);

      // Update countdown year telemetry (supports custom scene.diveYear label)
      if (yearEl && t < 0.6) {
        if (targetYearLabel) {
          yearEl.textContent = t < 0.25 ? "SYNCHRONIZING // " + targetYearLabel : "DIVE: " + targetYearLabel;
        } else {
          var yr = Math.round(Math.pow(t / 0.56, 1.5) * 300000);
          yearEl.textContent = "DIVE: -" + Math.min(300000, yr).toLocaleString("en-US") + " YR";
        }
      }

      // Fire midCallback right at peak golden-white flash
      if (!midFired && t >= 0.56) {
        midFired = true;
        if (hudEl) hudEl.style.opacity = "0";
        if (midCallback) midCallback();
      }

      // Phase 1: Deep cosmic tunnel + 3D spinning DNA double helix zooming forward
      if (t < 0.68) {
        var bgAlpha = t < 0.14 ? t / 0.14 : t > 0.56 ? Math.max(0, 1 - (t - 0.56) / 0.12) : 1;
        ctx.save();
        ctx.globalAlpha = bgAlpha;
        var bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.65);
        bg.addColorStop(0, "#10283d");
        bg.addColorStop(0.55, "#060c16");
        bg.addColorStop(1, "#020307");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Radial warp streaks
        for (var i = 0; i < warpStars.length; i++) {
          var st = warpStars[i];
          var d = ((st.dist + t * st.speed * 2.2) % 1.0) * Math.max(w, h) * 0.72;
          var dPrev = Math.max(0, d - (24 + t * 90));
          ctx.strokeStyle = st.warm ? "rgba(244, 194, 114, 0.55)" : "rgba(62, 231, 255, 0.58)";
          ctx.lineWidth = 1.2 + t * 1.4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(st.angle) * dPrev, cy + Math.sin(st.angle) * dPrev);
          ctx.lineTo(cx + Math.cos(st.angle) * d, cy + Math.sin(st.angle) * d);
          ctx.stroke();
        }

        // 3D-projected DNA double helix zooming into camera along Z
        var numPairs = 34;
        var focal = w * 0.52;
        var helixRadius = Math.min(w, h) * 0.24;
        var travel = t * 16; // forward camera acceleration

        for (var k = numPairs; k >= 1; k--) {
          var z = k * 0.58 - (travel % 0.58) - t * 6.5;
          if (z < 0.35) continue;
          var scale = focal / (z * 140);
          var angle = k * 0.46 + t * 11.5;

          var x1 = cx + Math.cos(angle) * helixRadius * scale;
          var y1 = cy + Math.sin(angle) * helixRadius * 0.72 * scale;
          var x2 = cx - Math.cos(angle) * helixRadius * scale;
          var y2 = cy - Math.sin(angle) * helixRadius * 0.72 * scale;

          var depthAlpha = Math.max(0.08, Math.min(1, 1.35 - z / 16));
          ctx.globalAlpha = bgAlpha * depthAlpha;

          // Connecting base-pair rung
          var rungGrad = ctx.createLinearGradient(x1, y1, x2, y2);
          rungGrad.addColorStop(0, "rgba(62, 231, 255, 0.85)");
          rungGrad.addColorStop(0.5, "rgba(255, 245, 220, 0.75)");
          rungGrad.addColorStop(1, "rgba(244, 190, 106, 0.88)");
          ctx.strokeStyle = rungGrad;
          ctx.lineWidth = Math.max(1, 2.2 * scale);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          // Strand 1 node (Cyan)
          var rNode = Math.max(2, 6.2 * scale);
          ctx.fillStyle = "#48ebff";
          ctx.shadowBlur = 14;
          ctx.shadowColor = "#3ee7ff";
          ctx.beginPath();
          ctx.arc(x1, y1, rNode, 0, Math.PI * 2);
          ctx.fill();

          // Strand 2 node (Gold)
          ctx.fillStyle = "#f7c26b";
          ctx.shadowColor = "#f7c26b";
          ctx.beginPath();
          ctx.arc(x2, y2, rNode, 0, Math.PI * 2);
          ctx.fill();

          // Floating base-pair glyph on close rungs
          if (scale > 0.75 && k % 2 === 0) {
            ctx.shadowBlur = 0;
            ctx.fillStyle = "rgba(255, 244, 214, 0.85)";
            ctx.font = "700 " + Math.min(22, Math.round(12 * scale)) + "px monospace";
            ctx.fillText(bases[k % 4], (x1 + x2) * 0.5 - 5, (y1 + y2) * 0.5 + 4);
          }
        }
        ctx.restore();
      }

      // Phase 2: Peak warm golden-white temporal flash into the prehistoric cave
      if (t > 0.44) {
        var flashAlpha = 0;
        if (t <= 0.58) {
          flashAlpha = (t - 0.44) / 0.14;
        } else {
          flashAlpha = Math.max(0, 1 - (t - 0.58) / 0.42);
        }
        ctx.save();
        ctx.globalAlpha = flashAlpha;
        var flash = ctx.createRadialGradient(cx, cy, 20, cx, cy, w * 0.75);
        flash.addColorStop(0, "#ffffff");
        flash.addColorStop(0.45, "#ffe4b0");
        flash.addColorStop(1, "#e89844");
        ctx.fillStyle = flash;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      if (t < 1) {
        dnaDiveRaf = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
        dnaDiveRaf = null;
        if (doneCallback) doneCallback();
      }
    }

    dnaDiveRaf = window.requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     6. Main Animation Loop & Resize
     ------------------------------------------------------------------------ */
  var rafId = null;

  function resizeCanvases() {
    if (stageCanvas && stageCanvas.parentElement) {
      var rect = stageCanvas.parentElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        stageCanvas.width = Math.round(rect.width);
        stageCanvas.height = Math.round(rect.height);
      }
    }
    if (titleCanvas && titleActive) {
      titleCanvas.width = window.innerWidth;
      titleCanvas.height = window.innerHeight;
    }
  }

  function loop(time) {
    drawTitleEmbers(time);
    drawStageParticles(time);
    drawBrainWaveform(time);
    rafId = window.requestAnimationFrame(loop);
  }

  window.FX = {
    audio: audioAPI,
    init: function (stageEl, titleEl, waveEl) {
      stageCanvas = stageEl;
      stageCtx = stageEl ? stageEl.getContext("2d") : null;
      titleCanvas = titleEl;
      titleCtx = titleEl ? titleEl.getContext("2d") : null;
      waveCanvas = waveEl;
      waveCtx = waveEl ? waveEl.getContext("2d") : null;

      resizeCanvases();
      initTitleEmbers();
      rebuildParticles(currentPreset);

      window.addEventListener("resize", resizeCanvases);
      if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    },
    setPreset: function (fxName) {
      rebuildParticles(fxName);
    },
    setBrainTemp: function (val) {
      waveState.targetTemp = Math.max(0, Math.min(1, Number(val) || 0));
    },
    pulseWaveform: function (strength) {
      waveState.pulse = Math.min(1.5, waveState.pulse + (strength || 0.9));
    },
    setTitleActive: function (active) {
      titleActive = !!active;
      if (titleActive) initTitleEmbers();
    },
    triggerDnaDecode: triggerDnaDecode,
    stopDnaDecode: stopDnaDecode,
    playDnaDive: playDnaDive,
    triggerThousandLayers: function (el) {
      if (!el) return;
      el.classList.remove("hidden", "active");
      void el.offsetWidth;
      el.classList.add("active");
      setTimeout(function () {
        el.classList.remove("active");
        el.classList.add("hidden");
      }, 1950);
    },
    triggerScreenShake: function (el) {
      if (!el) return;
      el.classList.remove("micro-shake");
      void el.offsetWidth;
      el.classList.add("micro-shake");
      setTimeout(function () {
        el.classList.remove("micro-shake");
      }, 460);
    },
    resize: resizeCanvases
  };
})();
