/* VIRTUAL SCIENCE LAB 3D - Procedural Web Audio Sound Engine */
(function (VSL) {
  'use strict';

  let audioCtx = null;

  function getContext() {
    const st = VSL.State && VSL.State.getState();
    if (st && !st.soundEnabled) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try { audioCtx = new Ctx(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freqStart, freqEnd, duration, type, volume) {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(volume || 0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) { /* ignore audio errors */ }
  }

  function playNotes(notes, type, step) {
    const ctx = getContext();
    if (!ctx) return;
    notes.forEach((freq, idx) => {
      setTimeout(() => playTone(freq, freq, step || 0.11, type || 'triangle', 0.07), idx * 75);
    });
  }

  function playNoisePour() {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const dur = 0.35;
      const bufferSize = Math.floor(ctx.sampleRate * dur);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.35;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + dur);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch (e) { /* ignore */ }
  }

  function play(kind) {
    switch (kind) {
      case 'click': playTone(620, 880, 0.055, 'sine', 0.05); break;
      case 'success': playNotes([523.25, 659.25, 783.99], 'triangle', 0.12); break;
      case 'error': playNotes([220, 175], 'sawtooth', 0.12); break;
      case 'pour': playNoisePour(); break;
      case 'spark': playTone(320, 120, 0.14, 'square', 0.05); break;
      case 'badge': playNotes([587.33, 739.99, 880, 1174.66], 'sine', 0.14); break;
      default: playTone(520, 640, 0.05, 'sine', 0.04);
    }
  }

  VSL.Sound = { play };
})(window.VSL = window.VSL || {});
